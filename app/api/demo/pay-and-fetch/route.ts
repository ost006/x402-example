import { NextRequest, NextResponse } from "next/server";
import { wrapFetchWithPayment, x402Client, x402HTTPClient } from "@x402/fetch";
import { registerExactEvmScheme } from "@x402/evm/exact/client";
import { privateKeyToAccount } from "viem/accounts";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const privateKey = process.env.BUYER_PRIVATE_KEY;

  if (!privateKey) {
    return NextResponse.json(
      {
        error: "BUYER_PRIVATE_KEY environment variable is not set.",
        hint: "Set a Base Sepolia wallet private key with test USDC in .env.local",
      },
      { status: 500 },
    );
  }

  let body: { endpoint: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { endpoint } = body;
  if (!endpoint) {
    return NextResponse.json({ error: "endpoint is required" }, { status: 400 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const targetUrl = `${baseUrl}${endpoint}`;

  try {
    const signer = privateKeyToAccount(privateKey as `0x${string}`);

    const client = new x402Client();
    registerExactEvmScheme(client, { signer });

    const fetchWithPayment = wrapFetchWithPayment(fetch, client);

    const startTime = Date.now();
    const response = await fetchWithPayment(targetUrl, { method: "GET" });
    const elapsed = Date.now() - startTime;

    const responseData = await response.json();

    // Extract payment receipt from response headers
    const httpClient = new x402HTTPClient(client);
    let paymentReceipt: Record<string, unknown> | null = null;
    try {
      paymentReceipt = httpClient.getPaymentSettleResponse(
        (name) => response.headers.get(name),
      ) as Record<string, unknown>;
    } catch {
      // Payment receipt might not always be available
    }

    return NextResponse.json({
      success: true,
      statusCode: response.status,
      elapsedMs: elapsed,
      data: responseData,
      paymentReceipt,
      walletAddress: signer.address,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 },
    );
  }
}
