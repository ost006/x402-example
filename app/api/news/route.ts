import { NextRequest, NextResponse } from "next/server";
import { withX402 } from "@x402/next";
import { resourceServer, PAYMENT_RECIPIENT, NETWORK } from "@/lib/x402";

const NEWS_ITEMS = [
  {
    id: 1,
    title: "x402 Protocol Reaches 10,000 Transactions Milestone",
    summary: "The open HTTP payment standard co-developed by Coinbase has processed over 10,000 micropayments since launch, signaling strong adoption among AI agents and API providers.",
    category: "Crypto",
    publishedAt: "2026-02-20T09:00:00Z",
  },
  {
    id: 2,
    title: "Base Network TVL Surpasses $5 Billion",
    summary: "Coinbase's Layer 2 network continues to grow as more developers build DeFi applications leveraging its low fees and high throughput.",
    category: "DeFi",
    publishedAt: "2026-02-20T08:30:00Z",
  },
  {
    id: 3,
    title: "AI Agents Now Autonomously Paying for Data via Crypto",
    summary: "A new wave of autonomous AI agents is leveraging stablecoin micropayments to access premium data sources, bypassing traditional API key systems.",
    category: "AI",
    publishedAt: "2026-02-20T07:45:00Z",
  },
  {
    id: 4,
    title: "USDC Surpasses $50B Market Cap Amid Stablecoin Boom",
    summary: "Circle's USD Coin reaches a new all-time high in circulating supply as on-chain commerce accelerates globally.",
    category: "Stablecoins",
    publishedAt: "2026-02-20T06:00:00Z",
  },
];

async function handler(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const items = category
    ? NEWS_ITEMS.filter((n) => n.category.toLowerCase() === category.toLowerCase())
    : NEWS_ITEMS;

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    total: items.length,
    articles: items,
    source: "x402 Paid News API",
  });
}

export const GET = withX402(
  handler,
  {
    accepts: [
      {
        scheme: "exact",
        price: "$0.005",
        network: NETWORK,
        payTo: PAYMENT_RECIPIENT,
      },
    ],
    description: "Premium crypto & AI news feed — paid via x402",
    mimeType: "application/json",
  },
  resourceServer,
);
