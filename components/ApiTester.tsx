"use client";

import { useState } from "react";

interface ApiResult {
  success: boolean;
  statusCode?: number;
  elapsedMs?: number;
  data?: unknown;
  paymentReceipt?: Record<string, unknown> | null;
  walletAddress?: string;
  error?: string;
}

const ENDPOINTS = [
  {
    path: "/api/weather",
    label: "Weather API",
    price: "$0.001",
    description: "Real-time weather for major cities",
    params: "?city=Seoul",
  },
  {
    path: "/api/news",
    label: "News API",
    price: "$0.005",
    description: "Premium crypto & AI news feed",
    params: "",
  },
];

export default function ApiTester() {
  const [selectedEndpoint, setSelectedEndpoint] = useState(ENDPOINTS[0]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResult | null>(null);
  const [rawMode, setRawMode] = useState(false);

  const handleTest = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/demo/pay-and-fetch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          endpoint: selectedEndpoint.path + selectedEndpoint.params,
        }),
      });

      const data: ApiResult = await res.json();
      setResult(data);
    } catch (err) {
      setResult({
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRawTest = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(selectedEndpoint.path + selectedEndpoint.params);
      const headers: Record<string, string> = {};
      res.headers.forEach((v, k) => {
        headers[k] = v;
      });

      let body: unknown;
      try {
        body = await res.json();
      } catch {
        body = await res.text();
      }

      setResult({
        success: res.ok,
        statusCode: res.status,
        data: { body, headers },
        error: res.ok ? undefined : `HTTP ${res.status}`,
      });
    } catch (err) {
      setResult({
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Endpoint selector */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div
          style={{
            fontSize: "10px",
            color: "var(--text-muted)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "4px",
          }}
        >
          Select Endpoint
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {ENDPOINTS.map((ep) => (
            <button
              key={ep.path}
              onClick={() => {
                setSelectedEndpoint(ep);
                setResult(null);
              }}
              style={{
                background:
                  selectedEndpoint.path === ep.path
                    ? "rgba(0, 212, 255, 0.1)"
                    : "var(--surface-2)",
                border: `1px solid ${selectedEndpoint.path === ep.path ? "var(--cyan)" : "var(--border)"}`,
                color:
                  selectedEndpoint.path === ep.path
                    ? "var(--cyan)"
                    : "var(--text-muted)",
                padding: "8px 16px",
                cursor: "pointer",
                fontSize: "12px",
                fontFamily: "inherit",
                transition: "all 0.2s",
              }}
            >
              {ep.label}
              <span
                style={{
                  marginLeft: "8px",
                  opacity: 0.7,
                  fontSize: "10px",
                }}
              >
                {ep.price}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Endpoint info */}
      <div
        style={{
          background: "var(--surface-2)",
          border: "1px solid var(--border)",
          padding: "16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
          <span className="badge badge-cyan">GET</span>
          <code
            style={{
              color: "var(--cyan)",
              fontSize: "13px",
            }}
          >
            {selectedEndpoint.path}
            <span style={{ color: "var(--text-muted)" }}>
              {selectedEndpoint.params}
            </span>
          </code>
        </div>
        <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
          {selectedEndpoint.description}
        </div>
        <div
          style={{
            marginTop: "8px",
            fontSize: "11px",
            color: "var(--yellow)",
          }}
        >
          Price: {selectedEndpoint.price} USDC · Network: Base Sepolia (testnet)
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <button
          className="btn-primary"
          onClick={handleTest}
          disabled={loading}
        >
          {loading && !rawMode ? "⟳ Processing Payment..." : "⚡ Pay & Fetch (Auto)"}
        </button>
        <button
          className="btn-secondary"
          onClick={() => {
            setRawMode(true);
            handleRawTest();
          }}
          disabled={loading}
        >
          {loading && rawMode ? "⟳ Fetching..." : "🔍 Raw Request (No Payment)"}
        </button>
      </div>

      {/* Hint */}
      {!result && (
        <div
          style={{
            fontSize: "11px",
            color: "var(--text-dim)",
            padding: "12px",
            background: "var(--surface-2)",
            border: "1px dashed var(--border)",
          }}
        >
          <strong style={{ color: "var(--text-muted)" }}>⚡ Pay &amp; Fetch:</strong>{" "}
          Uses BUYER_PRIVATE_KEY from .env.local to automatically sign and pay via x402.
          <br />
          <strong style={{ color: "var(--text-muted)" }}>🔍 Raw Request:</strong>{" "}
          Sends request without payment — server will respond with HTTP 402.
        </div>
      )}

      {/* Result */}
      {result && (
        <div
          className="animate-fade-in-up"
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          {/* Status bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 16px",
              background: result.success
                ? "rgba(0, 255, 136, 0.05)"
                : "rgba(255, 68, 102, 0.05)",
              border: `1px solid ${result.success ? "rgba(0, 255, 136, 0.3)" : "rgba(255, 68, 102, 0.3)"}`,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: result.success ? "var(--green)" : "var(--red)",
                boxShadow: `0 0 8px ${result.success ? "var(--green)" : "var(--red)"}`,
              }}
            />
            <span
              style={{
                color: result.success ? "var(--green)" : "var(--red)",
                fontSize: "12px",
                fontWeight: 600,
              }}
            >
              {result.success ? "PAYMENT SUCCESSFUL" : "PAYMENT REQUIRED / ERROR"}
            </span>
            {result.statusCode && (
              <span
                className={`badge ${result.statusCode === 200 ? "badge-green" : result.statusCode === 402 ? "badge-yellow" : "badge-red"}`}
              >
                {result.statusCode}
              </span>
            )}
            {result.elapsedMs && (
              <span style={{ fontSize: "11px", color: "var(--text-muted)", marginLeft: "auto" }}>
                {result.elapsedMs}ms
              </span>
            )}
          </div>

          {/* Wallet info */}
          {result.walletAddress && (
            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
              <span style={{ color: "var(--text-dim)" }}>Buyer wallet: </span>
              <code style={{ color: "var(--cyan)" }}>{result.walletAddress}</code>
            </div>
          )}

          {/* Payment receipt */}
          {result.paymentReceipt && (
            <div>
              <div
                style={{
                  fontSize: "10px",
                  color: "var(--text-muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                Payment Receipt
              </div>
              <pre
                className="code-block terminal-scroll"
                style={{
                  maxHeight: "120px",
                  color: "var(--green)",
                  fontSize: "11px",
                }}
              >
                {JSON.stringify(result.paymentReceipt, null, 2)}
              </pre>
            </div>
          )}

          {/* Response data */}
          <div>
            <div
              style={{
                fontSize: "10px",
                color: "var(--text-muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "6px",
              }}
            >
              Response Data
            </div>
            <pre
              className="code-block terminal-scroll"
              style={{
                maxHeight: "280px",
                color: result.success ? "var(--text)" : "var(--yellow)",
                fontSize: "11px",
              }}
            >
              {JSON.stringify(result.data ?? { error: result.error }, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
