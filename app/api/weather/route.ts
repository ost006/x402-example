import { NextRequest, NextResponse } from "next/server";
import { withX402 } from "@x402/next";
import { resourceServer, PAYMENT_RECIPIENT, NETWORK } from "@/lib/x402";

const WEATHER_DATA = [
  { city: "Seoul", weather: "Partly Cloudy", temperature: 8, humidity: 65, wind: "NW 12km/h" },
  { city: "Tokyo", weather: "Sunny", temperature: 15, humidity: 45, wind: "SE 8km/h" },
  { city: "New York", weather: "Rainy", temperature: 5, humidity: 80, wind: "NE 22km/h" },
  { city: "London", weather: "Foggy", temperature: 9, humidity: 90, wind: "W 5km/h" },
  { city: "Sydney", weather: "Clear", temperature: 24, humidity: 55, wind: "SW 15km/h" },
];

async function handler(req: NextRequest) {
  const city = req.nextUrl.searchParams.get("city") ?? "Seoul";
  const data = WEATHER_DATA.find(
    (d) => d.city.toLowerCase() === city.toLowerCase()
  ) ?? WEATHER_DATA[0];

  // return NextResponse.json({ error: "Internal Server Error (intentional test)" }, { status: 500 });

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    ...data,
    source: "x402 Paid Weather API",
  });
}

// withX402 wraps the handler and only settles payment after a successful response
export const GET = withX402(
  handler,
  {
    accepts: [
      {
        scheme: "exact",
        price: "$0.001",
        network: NETWORK,
        payTo: PAYMENT_RECIPIENT,
      },
    ],
    description: "Real-time weather data for major cities — paid via x402",
    mimeType: "application/json",
  },
  resourceServer,
);
