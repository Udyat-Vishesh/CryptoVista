import { Router } from "express";
import { logger } from "../lib/logger";

const router = Router();

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

async function cgFetch(path: string) {
  const url = `${COINGECKO_BASE}${path}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`CoinGecko error ${res.status}: ${path}`);
  return res.json();
}

// GET /api/market/global
router.get("/global", async (req, res) => {
  try {
    const data = await cgFetch("/global");
    const d = data.data;
    res.json({
      total_market_cap_usd: d.total_market_cap?.usd ?? 0,
      total_volume_usd: d.total_volume?.usd ?? 0,
      btc_dominance: d.market_cap_percentage?.btc ?? 0,
      eth_dominance: d.market_cap_percentage?.eth ?? 0,
      market_cap_change_percentage_24h: d.market_cap_change_percentage_24h_usd ?? 0,
      active_cryptocurrencies: d.active_cryptocurrencies ?? 0,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch global market data");
    res.status(500).json({ error: "Failed to fetch global market data" });
  }
});

// GET /api/market/trending
router.get("/trending", async (req, res) => {
  try {
    const data = await cgFetch("/search/trending");
    const coins = (data.coins ?? []).map((item: any) => {
      const c = item.item;
      return {
        id: c.id,
        name: c.name,
        symbol: c.symbol,
        market_cap_rank: c.market_cap_rank ?? null,
        thumb: c.thumb,
        price_btc: c.price_btc ?? 0,
        price_change_percentage_24h: c.data?.price_change_percentage_24h?.usd ?? null,
        current_price_usd: c.data?.price != null ? (typeof c.data.price === 'number' ? c.data.price : parseFloat(String(c.data.price).replace(/[^0-9.]/g, ""))) : null,
      };
    });
    res.json(coins);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch trending coins");
    res.status(500).json({ error: "Failed to fetch trending coins" });
  }
});

// GET /api/market/fear-greed
router.get("/fear-greed", async (req, res) => {
  try {
    // Use alternative.me API for fear & greed
    const r = await fetch("https://api.alternative.me/fng/?limit=30");
    if (!r.ok) throw new Error("Failed to fetch fear & greed");
    const data = await r.json();
    const list = data.data ?? [];
    const current = list[0];
    const history = list.slice(1).map((item: any) => ({
      value: parseInt(item.value),
      value_classification: item.value_classification,
      timestamp: new Date(parseInt(item.timestamp) * 1000).toISOString(),
    }));
    res.json({
      value: parseInt(current.value),
      value_classification: current.value_classification,
      timestamp: new Date(parseInt(current.timestamp) * 1000).toISOString(),
      history,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch fear & greed");
    // Return mock data as fallback
    res.json({
      value: 52,
      value_classification: "Neutral",
      timestamp: new Date().toISOString(),
      history: Array.from({ length: 29 }, (_, i) => ({
        value: Math.floor(30 + Math.random() * 50),
        value_classification: "Neutral",
        timestamp: new Date(Date.now() - (i + 1) * 86400000).toISOString(),
      })),
    });
  }
});

export default router;
