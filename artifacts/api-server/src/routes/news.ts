import { Router } from "express";

const router = Router();

const MOCK_NEWS = [
  {
    id: "1",
    title: "Bitcoin Surpasses $70,000 as Institutional Demand Soars",
    body: "Bitcoin has surpassed the $70,000 mark for the first time in months, driven by a surge in institutional demand and positive sentiment following recent ETF approvals. Analysts predict continued momentum as more traditional finance players enter the market.",
    url: "https://example.com/bitcoin-70k",
    image_url: null,
    source: "CryptoVista News",
    published_at: new Date(Date.now() - 1 * 3600000).toISOString(),
    categories: ["Bitcoin", "Markets"],
    tags: ["BTC", "institutional", "ETF"],
  },
  {
    id: "2",
    title: "Ethereum Layer 2 Solutions Record All-Time High Transaction Volume",
    body: "Ethereum Layer 2 networks including Arbitrum, Optimism, and Base have collectively processed a record number of daily transactions, highlighting the growing adoption of scaling solutions and reducing congestion on the main chain.",
    url: "https://example.com/eth-l2-record",
    image_url: null,
    source: "DeFi Insider",
    published_at: new Date(Date.now() - 3 * 3600000).toISOString(),
    categories: ["Ethereum", "Layer 2"],
    tags: ["ETH", "Layer2", "Arbitrum", "Optimism"],
  },
  {
    id: "3",
    title: "SEC Commissioner Signals Friendlier Regulatory Approach to Crypto",
    body: "A senior SEC commissioner indicated the agency may adopt a more collaborative approach to cryptocurrency regulation, potentially clearing the path for new financial products and reducing uncertainty for digital asset companies.",
    url: "https://example.com/sec-crypto-friendly",
    image_url: null,
    source: "Regulatory Watch",
    published_at: new Date(Date.now() - 6 * 3600000).toISOString(),
    categories: ["Regulation"],
    tags: ["SEC", "regulation", "compliance"],
  },
  {
    id: "4",
    title: "DeFi Total Value Locked Crosses $100 Billion Milestone",
    body: "Decentralized finance protocols have collectively surpassed $100 billion in total value locked, a milestone that underscores the sector's resilience and growing institutional participation despite market volatility.",
    url: "https://example.com/defi-tvl-100b",
    image_url: null,
    source: "DeFi Pulse",
    published_at: new Date(Date.now() - 12 * 3600000).toISOString(),
    categories: ["DeFi"],
    tags: ["DeFi", "TVL", "liquidity"],
  },
  {
    id: "5",
    title: "Solana NFT Marketplace Dominates Weekly Trading Volume",
    body: "Solana-based NFT marketplaces have overtaken Ethereum rivals in weekly trading volume for the third consecutive week, as low fees and fast transactions attract both creators and collectors.",
    url: "https://example.com/solana-nft-volume",
    image_url: null,
    source: "NFT Weekly",
    published_at: new Date(Date.now() - 18 * 3600000).toISOString(),
    categories: ["NFT", "Altcoins"],
    tags: ["SOL", "NFT", "marketplace"],
  },
  {
    id: "6",
    title: "AI Tokens Surge as ChatGPT Integration with Blockchain Announced",
    body: "AI-themed cryptocurrency tokens rallied sharply after a major tech company announced plans to integrate blockchain-based identity verification with its AI platform, sparking renewed investor interest in the AI crypto sector.",
    url: "https://example.com/ai-tokens-surge",
    image_url: null,
    source: "AI & Crypto Today",
    published_at: new Date(Date.now() - 24 * 3600000).toISOString(),
    categories: ["AI", "Altcoins"],
    tags: ["AI", "tokens", "integration"],
  },
  {
    id: "7",
    title: "Bitcoin Mining Difficulty Reaches New All-Time High",
    body: "Bitcoin's mining difficulty has adjusted to a new all-time high, reflecting growing competition among miners and the network's increasing hash rate. This milestone is seen as a bullish indicator for Bitcoin's long-term security.",
    url: "https://example.com/btc-mining-difficulty",
    image_url: null,
    source: "Mining Report",
    published_at: new Date(Date.now() - 36 * 3600000).toISOString(),
    categories: ["Bitcoin"],
    tags: ["BTC", "mining", "hashrate"],
  },
  {
    id: "8",
    title: "Web3 Gaming Sector Attracts $2 Billion in Venture Capital Q3 2024",
    body: "Venture capital investment in Web3 gaming has reached $2 billion in Q3 2024, making it one of the most funded segments in the blockchain industry. Investors are betting on the convergence of gaming, NFTs, and decentralized economies.",
    url: "https://example.com/web3-gaming-vc",
    image_url: null,
    source: "GameFi Report",
    published_at: new Date(Date.now() - 48 * 3600000).toISOString(),
    categories: ["Web3"],
    tags: ["gaming", "Web3", "venture capital"],
  },
  {
    id: "9",
    title: "Stablecoin Market Cap Hits $180 Billion Amid Dollar Demand",
    body: "The total market capitalization of stablecoins has reached $180 billion, driven by increased demand for dollar-denominated assets in emerging markets and growing use in cross-border payments.",
    url: "https://example.com/stablecoin-180b",
    image_url: null,
    source: "Stable Report",
    published_at: new Date(Date.now() - 60 * 3600000).toISOString(),
    categories: ["Markets"],
    tags: ["stablecoin", "USDT", "USDC"],
  },
  {
    id: "10",
    title: "Ripple Wins Key Legal Battle, XRP Price Jumps 15%",
    body: "Ripple Labs secured a favorable ruling in its ongoing legal dispute, causing XRP to surge 15% in 24 hours. The decision is seen as a landmark moment for crypto regulatory clarity in the United States.",
    url: "https://example.com/ripple-ruling-xrp",
    image_url: null,
    source: "Legal Crypto Review",
    published_at: new Date(Date.now() - 72 * 3600000).toISOString(),
    categories: ["Regulation", "Altcoins"],
    tags: ["XRP", "Ripple", "legal", "SEC"],
  },
];

// GET /api/news
router.get("/", async (req, res) => {
  const { category, q } = req.query as { category?: string; q?: string };

  let results = [...MOCK_NEWS];

  if (category) {
    results = results.filter((a) =>
      a.categories.some((c) => c.toLowerCase() === category.toLowerCase())
    );
  }

  if (q) {
    const query = q.toLowerCase();
    results = results.filter(
      (a) =>
        a.title.toLowerCase().includes(query) ||
        a.body.toLowerCase().includes(query) ||
        a.tags.some((t) => t.toLowerCase().includes(query))
    );
  }

  res.json(results);
});

export default router;
