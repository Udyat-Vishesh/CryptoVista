import { Router } from "express";

const router = Router();

function generateInsights(coinId: string) {
  // Deterministic mock based on coinId hash for consistent results
  const hash = coinId.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const sentiments = ["bullish", "bearish", "neutral"] as const;
  const actions = ["buy", "hold", "sell", "wait"] as const;
  const trends = ["Uptrend", "Downtrend", "Sideways", "Breakout pending"];
  const momentums = ["Strong", "Moderate", "Weak", "Diverging"];
  const volatilities = ["High", "Medium", "Low", "Extreme"];

  const sentiment = sentiments[hash % 3];
  const suggestedAction = actions[hash % 4];
  const confidence = 45 + (hash % 46);
  const riskScore = 20 + (hash % 70);
  const priceBase = 1000 + (hash % 50000);
  const support = priceBase * 0.92;
  const resistance = priceBase * 1.12;

  const summaries: Record<string, string> = {
    bullish: `${coinId.charAt(0).toUpperCase() + coinId.slice(1)} shows strong bullish momentum with increasing on-chain activity. Volume is trending above its 20-day average, suggesting accumulation by institutional players. Key support levels are holding, and the recent consolidation appears constructive.`,
    bearish: `${coinId.charAt(0).toUpperCase() + coinId.slice(1)} faces headwinds with declining network activity and sell pressure from short-term holders. The current price action shows distribution patterns, and macro uncertainty adds to downside risk.`,
    neutral: `${coinId.charAt(0).toUpperCase() + coinId.slice(1)} is trading in a consolidation range with mixed signals across timeframes. Market participants appear cautious as the asset establishes a new equilibrium zone between key support and resistance levels.`,
  };

  const technicalSignals = [
    { indicator: "RSI (14)", signal: hash % 2 === 0 ? "Bullish" : "Bearish", value: `${45 + (hash % 40)}` },
    { indicator: "MACD", signal: hash % 3 === 0 ? "Bullish" : hash % 3 === 1 ? "Bearish" : "Neutral", value: hash % 3 === 0 ? "Positive crossover" : "Negative divergence" },
    { indicator: "EMA 50/200", signal: hash % 2 === 0 ? "Bullish" : "Bearish", value: hash % 2 === 0 ? "Golden cross" : "Death cross" },
    { indicator: "Bollinger Bands", signal: "Neutral", value: hash % 2 === 0 ? "Near upper band" : "Near middle band" },
    { indicator: "Volume", signal: hash % 2 === 0 ? "Bullish" : "Neutral", value: hash % 2 === 0 ? "Above 20D avg" : "Below 20D avg" },
    { indicator: "Stochastic RSI", signal: hash % 3 === 0 ? "Overbought" : hash % 3 === 1 ? "Oversold" : "Neutral", value: `${20 + (hash % 60)}` },
  ];

  return {
    coin_id: coinId,
    sentiment,
    confidence,
    risk_score: riskScore,
    trend: trends[hash % trends.length],
    momentum: momentums[hash % momentums.length],
    support_level: Math.round(support * 100) / 100,
    resistance_level: Math.round(resistance * 100) / 100,
    suggested_action: suggestedAction,
    summary: summaries[sentiment],
    volume_analysis: hash % 2 === 0
      ? "Volume is expanding, confirming the price move. Whale activity detected with large on-chain transfers."
      : "Volume is contracting, suggesting consolidation. Watch for a volume-driven breakout.",
    volatility: volatilities[hash % volatilities.length],
    technical_signals: technicalSignals,
  };
}

// GET /api/insights/:coinId
router.get("/:coinId", async (req, res) => {
  const { coinId } = req.params;
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  res.json(generateInsights(coinId));
});

export default router;
