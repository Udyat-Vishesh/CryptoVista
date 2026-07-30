import { Router } from "express";
import { cache, TTL } from "../lib/cache";

const router = Router();

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

async function cgFetch(path: string, cacheKey: string, ttlMs: number) {
  // Return fresh cache if available
  const fresh = cache.get<any>(cacheKey);
  if (fresh !== undefined) return fresh;

  const url = `${COINGECKO_BASE}${path}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });

  if (res.status === 429) {
    // Rate limited — serve stale if we have it
    const stale = cache.getStale<any>(cacheKey);
    if (stale !== undefined) return stale;
    throw new Error(`CoinGecko error 429: ${path}`);
  }

  if (!res.ok) throw new Error(`CoinGecko error ${res.status}: ${path}`);

  const data = await res.json();
  cache.set(cacheKey, data, ttlMs);
  return data;
}

function qs(params: Record<string, any>): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) p.set(k, String(v));
  }
  const str = p.toString();
  return str ? `?${str}` : "";
}

// GET /api/coins/markets
router.get("/markets", async (req, res) => {
  try {
    const {
      vs_currency = "usd",
      page = "1",
      per_page = "100",
      category,
      order = "market_cap_desc",
      sparkline = "true",
    } = req.query as Record<string, string>;

    const params: Record<string, any> = {
      vs_currency,
      order,
      per_page: Math.min(parseInt(per_page) || 100, 250),
      page: parseInt(page) || 1,
      sparkline,
      price_change_percentage: "1h,7d,30d",
    };
    if (category) params.category = category;

    const qStr = qs(params);
    const key = `markets${qStr}`;
    const data = await cgFetch(`/coins/markets${qStr}`, key, TTL.MARKETS);
    res.json(data);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch coin markets");
    res.status(500).json({ error: "Failed to fetch coin markets" });
  }
});

// GET /api/coins/search
router.get("/search", async (req, res) => {
  try {
    const { q } = req.query as { q: string };
    if (!q) return res.json([]);
    const qStr = qs({ query: q });
    const data = await cgFetch(`/search${qStr}`, `search:${q}`, TTL.SEARCH);
    res.json(data.coins ?? []);
  } catch (err) {
    req.log.error({ err }, "Failed to search coins");
    res.status(500).json({ error: "Failed to search coins" });
  }
});

// GET /api/coins/top-gainers-losers
router.get("/top-gainers-losers", async (req, res) => {
  try {
    const { vs_currency = "usd" } = req.query as Record<string, string>;
    const qStr = qs({
      vs_currency,
      order: "market_cap_desc",
      per_page: 100,
      page: 1,
      sparkline: false,
      price_change_percentage: "24h",
    });
    const data = await cgFetch(
      `/coins/markets${qStr}`,
      `gainers:${vs_currency}`,
      TTL.GAINERS
    );
    const sorted = [...data].sort(
      (a: any, b: any) =>
        (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)
    );
    res.json({
      gainers: sorted.slice(0, 10),
      losers: sorted.slice(-10).reverse(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch top gainers/losers");
    res.status(500).json({ error: "Failed to fetch top gainers/losers" });
  }
});

// GET /api/coins/:id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const qStr = qs({
      localization: false,
      tickers: false,
      market_data: true,
      community_data: true,
      developer_data: true,
    });
    const data = await cgFetch(`/coins/${id}${qStr}`, `coin:${id}`, TTL.COIN);
    res.json({
      id: data.id,
      symbol: data.symbol,
      name: data.name,
      image: data.image,
      market_cap_rank: data.market_cap_rank ?? null,
      description: data.description?.en ?? "",
      categories: data.categories ?? [],
      links: {
        homepage: data.links?.homepage ?? [],
        repos_url: { github: data.links?.repos_url?.github ?? [] },
        twitter_screen_name: data.links?.twitter_screen_name ?? null,
        subreddit_url: data.links?.subreddit_url ?? null,
      },
      market_data: {
        current_price: data.market_data?.current_price ?? {},
        market_cap: data.market_data?.market_cap ?? {},
        total_volume: data.market_data?.total_volume ?? {},
        high_24h: data.market_data?.high_24h ?? {},
        low_24h: data.market_data?.low_24h ?? {},
        price_change_percentage_24h: data.market_data?.price_change_percentage_24h ?? null,
        price_change_percentage_7d: data.market_data?.price_change_percentage_7d ?? null,
        price_change_percentage_30d: data.market_data?.price_change_percentage_30d ?? null,
        price_change_percentage_1y: data.market_data?.price_change_percentage_1y ?? null,
        circulating_supply: data.market_data?.circulating_supply ?? null,
        total_supply: data.market_data?.total_supply ?? null,
        max_supply: data.market_data?.max_supply ?? null,
        ath: data.market_data?.ath ?? {},
        atl: data.market_data?.atl ?? {},
        ath_change_percentage: data.market_data?.ath_change_percentage ?? {},
      },
      developer_data: {
        stars: data.developer_data?.stars ?? null,
        forks: data.developer_data?.forks ?? null,
        pull_requests_merged: data.developer_data?.pull_requests_merged ?? null,
        commit_count_4_weeks: data.developer_data?.commit_count_4_weeks ?? null,
      },
      community_data: {
        twitter_followers: data.community_data?.twitter_followers ?? null,
        reddit_subscribers: data.community_data?.reddit_subscribers ?? null,
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch coin");
    res.status(500).json({ error: "Failed to fetch coin" });
  }
});

// GET /api/coins/:id/history/:days
router.get("/:id/history/:days", async (req, res) => {
  try {
    const { id, days } = req.params;
    const vs_currency = (req.query.vs_currency as string) || "usd";
    const interval = days === "1" ? "hourly" : days === "max" ? "daily" : undefined;
    const params: Record<string, any> = { vs_currency, days };
    if (interval) params.interval = interval;
    const qStr = qs(params);
    const ttl = days === "1" ? TTL.HISTORY_1D : TTL.HISTORY;
    const data = await cgFetch(
      `/coins/${id}/market_chart${qStr}`,
      `history:${id}:${days}:${vs_currency}`,
      ttl
    );
    res.json(data);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch coin history");
    res.status(500).json({ error: "Failed to fetch coin history" });
  }
});

// GET /api/coins/:id/ohlc/:days
router.get("/:id/ohlc/:days", async (req, res) => {
  try {
    const { id, days } = req.params;
    const vs_currency = (req.query.vs_currency as string) || "usd";
    const qStr = qs({ vs_currency, days });
    const data = await cgFetch(
      `/coins/${id}/ohlc${qStr}`,
      `ohlc:${id}:${days}:${vs_currency}`,
      TTL.OHLC
    );
    const candles = (data ?? []).map((c: number[]) => ({
      time: Math.floor(c[0] / 1000),
      open: c[1],
      high: c[2],
      low: c[3],
      close: c[4],
    }));
    res.json(candles);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch OHLC data");
    res.status(500).json({ error: "Failed to fetch OHLC data" });
  }
});

export default router;
