# x402 Protocol Demo

A working demonstration of the [x402 HTTP payment protocol](https://www.x402.org) built with **Next.js 15** and **TypeScript**.

x402 revives the forgotten HTTP 402 "Payment Required" status code to enable instant, on-chain USDC micropayments directly over HTTP — no accounts, no API keys, no subscriptions.

## What's Inside

| Feature | Description |
|---------|-------------|
| **Seller API** | `/api/weather` and `/api/news` — protected with `@x402/next`'s `withX402` wrapper |
| **Buyer Client** | `/api/demo/pay-and-fetch` — server-side buyer using `@x402/fetch` that automatically handles the 402 flow |
| **Middleware** | `middleware.ts` — protects `/api/protected/*` using `paymentProxy` |
| **UI Demo** | Interactive flow diagram + live pay-and-fetch tester |

## Protocol Flow

```
Client → GET /api/weather
Server → HTTP 402 + PAYMENT-REQUIRED header (price, network, address)
Client → Sign EIP-712 payload with wallet
Client → GET /api/weather + PAYMENT-SIGNATURE header
Server → Verify via Facilitator → settle on-chain
Server → HTTP 200 + data
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

- `PAYMENT_RECIPIENT` — your EVM wallet address to receive USDC on Base Sepolia
- `BUYER_PRIVATE_KEY` — private key of a Base Sepolia wallet with test USDC
- `FACILITATOR_URL` — leave as `https://www.x402.org/facilitator` for testnet

### 3. Get Test USDC

1. Add Base Sepolia to MetaMask (Chain ID: 84532)
2. Get test USDC: [Circle USDC Faucet](https://faucet.circle.com) → select Base Sepolia
3. Export the private key and paste into `BUYER_PRIVATE_KEY`

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## API Endpoints

### `GET /api/weather?city=Seoul`

Protected with x402. Costs **$0.001 USDC** per request.

```bash
# Without payment → HTTP 402
curl http://localhost:3000/api/weather

# With @x402/fetch → pays automatically, returns data
```

### `GET /api/news`

Protected with x402. Costs **$0.005 USDC** per request.

### `POST /api/demo/pay-and-fetch`

Server-side buyer that automatically handles the 402 payment flow.

```json
{ "endpoint": "/api/weather?city=Tokyo" }
```

## SDK Packages Used

| Package | Purpose |
|---------|---------|
| `@x402/next` | `withX402` route wrapper + `paymentProxy` middleware |
| `@x402/core` | `x402ResourceServer` + `HTTPFacilitatorClient` |
| `@x402/evm` | EVM (Base) payment scheme — EIP-712 + ERC-3009 |
| `@x402/fetch` | Buyer-side fetch wrapper with auto-payment handling |
| `viem` | EVM wallet signer (`privateKeyToAccount`) |

## Mainnet Setup

To accept real payments on Base mainnet:

1. Create a [Coinbase Developer Platform](https://cdp.coinbase.com/) account
2. Get CDP API keys
3. Update `lib/x402.ts`:
   - Change `NETWORK` to `"eip155:8453"`
   - Set `FACILITATOR_URL` to `https://api.cdp.coinbase.com/platform/v2/x402`

## Resources

- [x402 Docs](https://docs.cdp.coinbase.com/x402/welcome)
- [x402 GitHub](https://github.com/coinbase/x402)
- [x402 Discord](https://discord.gg/cdp)
- [Base Sepolia Explorer](https://sepolia.basescan.org)
