import { Router } from "express";
import { db, watchlistTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// GET /api/watchlist
router.get("/", async (req, res) => {
  try {
    const items = await db.select().from(watchlistTable).orderBy(watchlistTable.added_at);
    res.json(
      items.map((item) => ({
        ...item,
        added_at: item.added_at.toISOString(),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch watchlist");
    res.status(500).json({ error: "Failed to fetch watchlist" });
  }
});

// POST /api/watchlist
router.post("/", async (req, res) => {
  try {
    const body = req.body;
    const [created] = await db
      .insert(watchlistTable)
      .values({
        coin_id: body.coin_id,
        coin_name: body.coin_name,
        coin_symbol: body.coin_symbol,
        coin_image: body.coin_image,
      })
      .onConflictDoNothing()
      .returning();

    if (!created) {
      // Already exists
      const existing = await db.select().from(watchlistTable).where(eq(watchlistTable.coin_id, body.coin_id));
      const item = existing[0];
      return res.status(201).json({ ...item, added_at: item.added_at.toISOString() });
    }

    res.status(201).json({ ...created, added_at: created.added_at.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Failed to add to watchlist");
    res.status(500).json({ error: "Failed to add to watchlist" });
  }
});

// DELETE /api/watchlist/:coinId
router.delete("/:coinId", async (req, res) => {
  try {
    const { coinId } = req.params;
    await db.delete(watchlistTable).where(eq(watchlistTable.coin_id, coinId));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to remove from watchlist");
    res.status(500).json({ error: "Failed to remove from watchlist" });
  }
});

export default router;
