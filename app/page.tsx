import FlowDiagram from "@/components/FlowDiagram";
import ApiTester from "@/components/ApiTester";

export default function Home() {
  return (
    <main
      style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        padding: "0",
      }}
    >
      {/* Header */}
      <header
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(6, 10, 20, 0.8)",
          backdropFilter: "blur(10px)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: 10,
              height: 10,
              background: "var(--cyan)",
              boxShadow: "0 0 10px var(--cyan)",
              animation: "pulse-dot 2s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 800,
              fontSize: "18px",
              color: "var(--cyan)",
              letterSpacing: "0.05em",
            }}
          >
            x402
          </span>
          <span
            style={{
              fontSize: "12px",
              color: "var(--text-muted)",
              letterSpacing: "0.05em",
            }}
          >
            / Protocol Demo
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span className="badge badge-yellow">Testnet · Base Sepolia</span>
          <a
            href="https://github.com/coinbase/x402"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "11px",
              color: "var(--text-muted)",
              textDecoration: "none",
              letterSpacing: "0.05em",
            }}
          >
            GitHub →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section
        style={{
          padding: "80px 32px 64px",
          maxWidth: "960px",
          margin: "0 auto",
        }}
      >
        <div style={{ marginBottom: "16px" }}>
          <span className="badge badge-cyan">HTTP 402 · Payment Required</span>
        </div>
        <h1
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(36px, 6vw, 72px)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: "24px",
            color: "var(--text)",
          }}
        >
          Internet-Native
          <br />
          <span
            style={{
              color: "var(--cyan)",
              textShadow: "0 0 40px rgba(0, 212, 255, 0.4)",
            }}
          >
            Payments
          </span>{" "}
          Over HTTP
        </h1>
        <p
          style={{
            fontSize: "16px",
            color: "var(--text-muted)",
            lineHeight: 1.7,
            maxWidth: "580px",
            marginBottom: "32px",
          }}
        >
          x402 revives the forgotten HTTP 402 status code to enable instant
          stablecoin micropayments — no accounts, no API keys, no middlemen.
          Just a signed USDC transfer in a header.
        </p>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Protocol", value: "x402 v2" },
            { label: "Network", value: "Base Sepolia" },
            { label: "Token", value: "USDC" },
            { label: "Scheme", value: "ERC-3009 exact" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontSize: "10px",
                  color: "var(--text-dim)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "4px",
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "var(--cyan)",
                  fontWeight: 600,
                }}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, var(--border), transparent)",
        }}
      />

      {/* Main content */}
      <div
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        {/* Protocol flow section */}
        <section style={{ padding: "64px 0 48px" }}>
          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                fontSize: "10px",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              01 / Protocol Flow
            </div>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "28px",
                color: "var(--text)",
                marginBottom: "12px",
              }}
            >
              How x402 Works
            </h2>
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-muted)",
                lineHeight: 1.6,
                maxWidth: "540px",
              }}
            >
              A standard HTTP round-trip, extended with a payment handshake.
              The client pays once, the server verifies once — no sessions, no
              subscriptions.
            </p>
          </div>
          <FlowDiagram />
        </section>

        {/* Roles section */}
        <section style={{ padding: "0 0 64px" }}>
          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                fontSize: "10px",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              02 / Participants
            </div>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "28px",
                color: "var(--text)",
              }}
            >
              Four Roles in the Protocol
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {[
              {
                role: "Buyer",
                icon: "⬡",
                color: "var(--cyan)",
                desc: "Requests a resource and signs a USDC payment payload. Can be a human developer or an autonomous AI agent.",
              },
              {
                role: "Seller",
                icon: "◈",
                color: "var(--green)",
                desc: "Serves the API or content. Returns HTTP 402 if no payment is present, forwards to Facilitator for verification.",
              },
              {
                role: "Facilitator",
                icon: "◎",
                color: "var(--yellow)",
                desc: "Verifies the EIP-712 signed payload and settles the USDC transfer on-chain. Coinbase CDP hosts one for free.",
              },
              {
                role: "Blockchain",
                icon: "⬡",
                color: "var(--text-muted)",
                desc: "The settlement layer. Base (EVM) or Solana. The USDC transfer is final and on-chain.",
              },
            ].map((item) => (
              <div
                key={item.role}
                className="card-hover"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  padding: "20px",
                }}
              >
                <div
                  style={{
                    fontSize: "20px",
                    color: item.color,
                    marginBottom: "8px",
                    lineHeight: 1,
                  }}
                >
                  {item.icon}
                </div>
                <div
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: "14px",
                    color: item.color,
                    marginBottom: "8px",
                    letterSpacing: "0.05em",
                  }}
                >
                  {item.role}
                </div>
                <p
                  style={{
                    fontSize: "11px",
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Code snippets */}
        <section style={{ padding: "0 0 64px" }}>
          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                fontSize: "10px",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              03 / Implementation
            </div>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "28px",
                color: "var(--text)",
              }}
            >
              Server + Client Code
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {/* Server side */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "10px 16px",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span className="badge badge-green">Seller · Server</span>
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                  app/api/weather/route.ts
                </span>
              </div>
              <pre
                className="code-block"
                style={{
                  margin: 0,
                  border: "none",
                  fontSize: "11px",
                  color: "var(--text)",
                  lineHeight: 1.7,
                }}
              >
                <span style={{ color: "var(--text-dim)" }}>{"// Protect a Next.js route with x402\n"}</span>
                <span style={{ color: "var(--cyan)" }}>{"import"}</span>
                {" { withX402 } "}
                <span style={{ color: "var(--cyan)" }}>{"from"}</span>
                {' "@x402/next";\n'}
                {"\n"}
                <span style={{ color: "var(--text-dim)" }}>{"// Your normal handler\n"}</span>
                <span style={{ color: "var(--cyan)" }}>{"const"}</span>
                {" handler = "}
                <span style={{ color: "var(--cyan)" }}>{"async"}</span>
                {" (req) => {\n"}
                {"  "}
                <span style={{ color: "var(--cyan)" }}>{"return"}</span>
                {" NextResponse.json(data);\n"}
                {"};\n\n"}
                <span style={{ color: "var(--text-dim)" }}>{"// Wrap with x402 — done!\n"}</span>
                <span style={{ color: "var(--cyan)" }}>{"export const"}</span>
                {" GET = "}
                <span style={{ color: "var(--green)" }}>{"withX402"}</span>
                {"(handler, {\n"}
                {"  accepts: [{\n"}
                {"    scheme: "}
                <span style={{ color: "var(--yellow)" }}>{'"exact"'}</span>
                {",\n"}
                {"    price: "}
                <span style={{ color: "var(--yellow)" }}>{'"$0.001"'}</span>
                {",\n"}
                {"    network: "}
                <span style={{ color: "var(--yellow)" }}>{'"eip155:84532"'}</span>
                {",\n"}
                {"    payTo: address,\n"}
                {"  }]\n"}
                {"}, server);"}
              </pre>
            </div>

            {/* Client side */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "10px 16px",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span className="badge badge-cyan">Buyer · Client</span>
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                  scripts/buy.ts
                </span>
              </div>
              <pre
                className="code-block"
                style={{
                  margin: 0,
                  border: "none",
                  fontSize: "11px",
                  color: "var(--text)",
                  lineHeight: 1.7,
                }}
              >
                <span style={{ color: "var(--text-dim)" }}>{"// Auto-pay with x402/fetch\n"}</span>
                <span style={{ color: "var(--cyan)" }}>{"import"}</span>
                {" { wrapFetchWithPayment,\n"}
                {"  x402Client } "}
                <span style={{ color: "var(--cyan)" }}>{"from"}</span>
                {' "@x402/fetch";\n'}
                {"\n"}
                <span style={{ color: "var(--cyan)" }}>{"const"}</span>
                {" client = "}
                <span style={{ color: "var(--cyan)" }}>{"new"}</span>
                {" x402Client();\n"}
                <span style={{ color: "var(--green)" }}>{"registerExactEvmScheme"}</span>
                {"(client, { signer });\n\n"}
                <span style={{ color: "var(--cyan)" }}>{"const"}</span>
                {" fetchWithPayment =\n"}
                {"  "}
                <span style={{ color: "var(--green)" }}>{"wrapFetchWithPayment"}</span>
                {"(fetch, client);\n\n"}
                <span style={{ color: "var(--text-dim)" }}>{"// 402 → sign → retry handled!\n"}</span>
                <span style={{ color: "var(--cyan)" }}>{"const"}</span>
                {" res = "}
                <span style={{ color: "var(--cyan)" }}>{"await"}</span>
                {" fetchWithPayment(\n"}
                {"  "}
                <span style={{ color: "var(--yellow)" }}>{'"https://api.example.com/weather"'}</span>
                {"\n"}
                {");"}
              </pre>
            </div>
          </div>
        </section>

        {/* Live demo section */}
        <section style={{ padding: "0 0 80px" }}>
          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                fontSize: "10px",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              04 / Live Demo
            </div>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "28px",
                color: "var(--text)",
                marginBottom: "12px",
              }}
            >
              Try the Protocol
            </h2>
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-muted)",
                lineHeight: 1.6,
                maxWidth: "540px",
              }}
            >
              Configure{" "}
              <code
                style={{
                  background: "var(--surface-2)",
                  padding: "1px 6px",
                  color: "var(--cyan)",
                  fontSize: "12px",
                }}
              >
                BUYER_PRIVATE_KEY
              </code>{" "}
              in{" "}
              <code
                style={{
                  background: "var(--surface-2)",
                  padding: "1px 6px",
                  color: "var(--text)",
                  fontSize: "12px",
                }}
              >
                .env.local
              </code>{" "}
              with a Base Sepolia wallet that holds test USDC, then fire a
              paid request below.
            </p>
          </div>

          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "32px",
            }}
          >
            <ApiTester />
          </div>

          {/* Setup hint */}
          <div
            style={{
              marginTop: "16px",
              padding: "16px",
              background: "rgba(0, 212, 255, 0.03)",
              border: "1px dashed var(--border)",
              fontSize: "12px",
              color: "var(--text-muted)",
              lineHeight: 1.7,
            }}
          >
            <strong style={{ color: "var(--cyan)" }}>Setup</strong>
            {" — "}
            Copy{" "}
            <code
              style={{
                background: "var(--surface-2)",
                padding: "1px 6px",
                fontSize: "11px",
              }}
            >
              .env.local.example
            </code>{" "}
            to{" "}
            <code
              style={{
                background: "var(--surface-2)",
                padding: "1px 6px",
                fontSize: "11px",
              }}
            >
              .env.local
            </code>
            {" and fill in your wallet address "}(
            <code style={{ color: "var(--cyan)", fontSize: "11px" }}>
              PAYMENT_RECIPIENT
            </code>
            ) and a test buyer key (
            <code style={{ color: "var(--cyan)", fontSize: "11px" }}>
              BUYER_PRIVATE_KEY
            </code>
            ). Get test USDC from the{" "}
            <a
              href="https://faucet.circle.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--cyan)", textDecoration: "none" }}
            >
              Circle USDC faucet
            </a>
            .
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "24px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "11px",
          color: "var(--text-dim)",
        }}
      >
        <span>
          x402 Protocol ·{" "}
          <a
            href="https://docs.cdp.coinbase.com/x402/welcome"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
          >
            docs.cdp.coinbase.com
          </a>
        </span>
        <span>Base Sepolia Testnet · USDC · ERC-3009</span>
      </footer>
    </main>
  );
}
