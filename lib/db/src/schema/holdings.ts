import { pgTable, serial, text, numeric, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const holdingsTable = pgTable("holdings", {
  id: serial("id").primaryKey(),
  coin_id: text("coin_id").notNull(),
  coin_name: text("coin_name").notNull(),
  coin_symbol: text("coin_symbol").notNull(),
  coin_image: text("coin_image").notNull(),
  quantity: numeric("quantity", { precision: 28, scale: 10 }).notNull(),
  purchase_price: numeric("purchase_price", { precision: 28, scale: 10 }).notNull(),
  purchase_date: text("purchase_date"),
  fees: numeric("fees", { precision: 28, scale: 10 }),
  notes: text("notes"),
  tags: text("tags"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

export const insertHoldingSchema = createInsertSchema(holdingsTable).omit({ id: true, created_at: true });
export type InsertHolding = z.infer<typeof insertHoldingSchema>;
export type Holding = typeof holdingsTable.$inferSelect;
