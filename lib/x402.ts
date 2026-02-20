import { x402ResourceServer, HTTPFacilitatorClient } from "@x402/core/server";
import { registerExactEvmScheme } from "@x402/evm/exact/server";

// Facilitator URL: https://www.x402.org/facilitator works on Base Sepolia (testnet)
// For mainnet, use: https://api.cdp.coinbase.com/platform/v2/x402 (requires CDP API key)
const FACILITATOR_URL =
  process.env.FACILITATOR_URL ?? "https://www.x402.org/facilitator";

export const PAYMENT_RECIPIENT =
  (process.env.PAYMENT_RECIPIENT as `0x${string}`) ??
  "0x0000000000000000000000000000000000000000";

// Network: Base Sepolia (testnet)
// For mainnet: "eip155:8453"
export const NETWORK = "eip155:84532";

const facilitatorClient = new HTTPFacilitatorClient({ url: FACILITATOR_URL });

export const resourceServer = new x402ResourceServer(facilitatorClient);
registerExactEvmScheme(resourceServer);
