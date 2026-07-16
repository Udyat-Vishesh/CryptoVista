import { Router } from "express";
import { db, holdingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

async function getLivePrices(coinIds: string[]): Promise<Record<string, number>> {
  if (coinIds.length === 0) return {};
  try {
    const ids = coinIds.join(",");
    const res = await fetch(
      `${COINGECKO_BASE}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return {};
    return await res.json();
  } catch {
    return {};
  }
}

// GET /api/portfolio/holdings
router.get("/holdings", async (req, res) => {
  try {
    const holdings = await db.select().from(holdingsTable).orderBy(holdingsTable.created_at);
    res.json(
      holdings.map((h) => ({
        ...h,
        quantity: parseFloat(h.quantity),
        purchase_price: parseFloat(h.purchase_price),
        fees: h.fees != null ? parseFloat(h.fees) : null,
        created_at: h.created_at.toISOString(),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch holdings");
    res.status(500).json({ error: "Failed to fetch holdings" });
  }
});

// POST /api/portfolio/holdings
router.post("/holdings", async (req, res) => {
  try {
    const body = req.body;
    const [created] = await db
      .insert(holdingsTable)
      .values({
        coin_id: body.coin_id,
        coin_name: body.coin_name,
        coin_symbol: body.coin_symbol,
        coin_image: body.coin_image,
        quantity: String(body.quantity),
        purchase_price: String(body.purchase_price),
        purchase_date: body.purchase_date ?? null,
        fees: body.fees != null ? String(body.fees) : null,
        notes: body.notes ?? null,
        tags: body.tags ?? null,
      })
      .returning();
    res.status(201).json({
      ...created,
      quantity: parseFloat(created.quantity),
      purchase_price: parseFloat(created.purchase_price),
      fees: created.fees != null ? parseFloat(created.fees) : null,
      created_at: created.created_at.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create holding");
    res.status(500).json({ error: "Failed to create holding" });
  }
});

// PUT /api/portfolio/holdings/:id
router.put("/holdings/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const body = req.body;
    const updateData: Record<string, any> = {};
    if (body.quantity != null) updateData.quantity = String(body.quantity);
    if (body.purchase_price != null) updateData.purchase_price = String(body.purchase_price);
    if (body.purchase_date !== undefined) updateData.purchase_date = body.purchase_date;
    if (body.fees !== undefined) updateData.fees = body.fees != null ? String(body.fees) : null;
    if (body.notes !== undefined) updateData.notes = body.notes;
    if (body.tags !== undefined) updateData.tags = body.tags;

    const [updated] = await db
      .update(holdingsTable)
      .set(updateData)
      .where(eq(holdingsTable.id, id))
      .returning();

    if (!updated) return res.status(404).json({ error: "Holding not found" });
    res.json({
      ...updated,
      quantity: parseFloat(updated.quantity),
      purchase_price: parseFloat(updated.purchase_price),
      fees: updated.fees != null ? parseFloat(updated.fees) : null,
      created_at: updated.created_at.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update holding");
    res.status(500).json({ error: "Failed to update holding" });
  }
});

// DELETE /api/portfolio/holdings/:id
router.delete("/holdings/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = await db.delete(holdingsTable).where(eq(holdingsTable.id, id)).returning();
    if (deleted.length === 0) return res.status(404).json({ error: "Holding not found" });
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete holding");
    res.status(500).json({ error: "Failed to delete holding" });
  }
});

// GET /api/portfolio/summary
router.get("/summary", async (req, res) => {
  try {
    const holdings = await db.select().from(holdingsTable).orderBy(holdingsTable.created_at);
    if (holdings.length === 0) {
      return res.json({
        total_value: 0,
        total_invested: 0,
        total_pnl: 0,
        total_pnl_percentage: 0,
        day_pnl: 0,
        day_pnl_percentage: 0,
        holdings_count: 0,
        best_performer: null,
        worst_performer: null,
        holdings: [],
      });
    }

    const coinIds = [...new Set(holdings.map((h) => h.coin_id))];
    const priceData = await getLivePrices(coinIds);

    let totalValue = 0;
    let totalInvested = 0;
    let dayPnl = 0;

    const enriched = holdings.map((h) => {
      const qty = parseFloat(h.quantity);
      const buyPrice = parseFloat(h.purchase_price);
      const fees = h.fees != null ? parseFloat(h.fees) : 0;
      const prices = priceData[h.coin_id];
      const currentPrice: number = prices?.usd ?? buyPrice;
      const change24h: number = prices?.usd_24h_change ?? 0;

      const currentValue = qty * currentPrice;
      const costBasis = qty * buyPrice + fees;
      const pnl = currentValue - costBasis;
      const pnlPct = costBasis > 0 ? (pnl / costBasis) * 100 : 0;
      const prevDayValue = currentValue / (1 + change24h / 100);
      const holdingDayPnl = currentValue - prevDayValue;

      totalValue += currentValue;
      totalInvested += costBasis;
      dayPnl += holdingDayPnl;

      return {
        id: h.id,
        coin_id: h.coin_id,
        coin_name: h.coin_name,
        coin_symbol: h.coin_symbol,
        coin_image: h.coin_image,
        quantity: qty,
        purchase_price: buyPrice,
        current_price: currentPrice,
        current_value: currentValue,
        cost_basis: costBasis,
        pnl,
        pnl_percentage: pnlPct,
        allocation_percentage: 0,
        purchase_date: h.purchase_date ?? null,
        notes: h.notes ?? null,
        tags: h.tags ?? null,
      };
    });

    // Compute allocations
    enriched.forEach((h) => {
      h.allocation_percentage = totalValue > 0 ? (h.current_value / totalValue) * 100 : 0;
    });

    const totalPnl = totalValue - totalInvested;
    const totalPnlPct = totalInvested > 0 ? (totalPnl / totalInvested) * 100 : 0;
    const dayPnlPct = totalValue > 0 ? (dayPnl / (totalValue - dayPnl)) * 100 : 0;

    const sorted = [...enriched].sort((a, b) => b.pnl_percentage - a.pnl_percentage);
    const bestPerformer = sorted[0]
      ? { coin_id: sorted[0].coin_id, coin_name: sorted[0].coin_name, pnl_percentage: sorted[0].pnl_percentage }
      : null;
    const worstPerformer = sorted[sorted.length - 1]
      ? {
          coin_id: sorted[sorted.length - 1].coin_id,
          coin_name: sorted[sorted.length - 1].coin_name,
          pnl_percentage: sorted[sorted.length - 1].pnl_percentage,
        }
      : null;

    res.json({
      total_value: totalValue,
      total_invested: totalInvested,
      total_pnl: totalPnl,
      total_pnl_percentage: totalPnlPct,
      day_pnl: dayPnl,
      day_pnl_percentage: dayPnlPct,
      holdings_count: holdings.length,
      best_performer: bestPerformer,
      worst_performer: worstPerformer,
      holdings: enriched,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch portfolio summary");
    res.status(500).json({ error: "Failed to fetch portfolio summary" });
  }
});

export default router;
