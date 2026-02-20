"use client";

import { useState, useEffect } from "react";

const STEPS = [
  {
    id: 1,
    from: "Client",
    to: "Server",
    label: "GET /api/weather",
    type: "request",
    color: "var(--cyan)",
  },
  {
    id: 2,
    from: "Server",
    to: "Client",
    label: "HTTP 402 + PAYMENT-REQUIRED",
    type: "response-402",
    color: "var(--yellow)",
  },
  {
    id: 3,
    from: "Client",
    to: "Wallet",
    label: "Sign EIP-712 payload",
    type: "sign",
    color: "var(--text-muted)",
  },
  {
    id: 4,
    from: "Client",
    to: "Server",
    label: "GET /api/weather + PAYMENT-SIGNATURE",
    type: "request-paid",
    color: "var(--cyan)",
  },
  {
    id: 5,
    from: "Server",
    to: "Facilitator",
    label: "Verify & settle on-chain",
    type: "settle",
    color: "var(--text-muted)",
  },
  {
    id: 6,
    from: "Server",
    to: "Client",
    label: "HTTP 200 + data",
    type: "response-200",
    color: "var(--green)",
  },
];

export default function FlowDiagram() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    if (activeStep >= STEPS.length) {
      setTimeout(() => {
        setActiveStep(0);
        setIsPlaying(false);
      }, 1200);
      return;
    }
    const timer = setTimeout(() => {
      setActiveStep((s) => s + 1);
    }, 900);
    return () => clearTimeout(timer);
  }, [activeStep, isPlaying]);

  const handlePlay = () => {
    setActiveStep(0);
    setIsPlaying(true);
  };

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        padding: "32px",
      }}
    >
      {/* Actors */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        {["Client", "Server", "Facilitator", "Wallet"].map((actor) => (
          <div
            key={actor}
            style={{
              textAlign: "center",
              padding: "12px 8px",
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              fontSize: "11px",
              letterSpacing: "0.1em",
              color: "var(--text-muted)",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background:
                  actor === "Client"
                    ? "var(--cyan)"
                    : actor === "Server"
                      ? "var(--green)"
                      : actor === "Facilitator"
                        ? "var(--yellow)"
                        : "var(--text-muted)",
                margin: "0 auto 8px",
                boxShadow:
                  actor === "Client"
                    ? "0 0 8px var(--cyan)"
                    : actor === "Server"
                      ? "0 0 8px var(--green)"
                      : "none",
              }}
            />
            {actor}
          </div>
        ))}
      </div>

      {/* Steps */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {STEPS.map((step, i) => {
          const isActive = i < activeStep;
          const isCurrent = i === activeStep - 1 && isPlaying;

          const actors = ["Client", "Server", "Facilitator", "Wallet"];
          const fromIdx = actors.indexOf(step.from);
          const toIdx = actors.indexOf(step.to);
          const isLeft = fromIdx < toIdx;

          return (
            <div
              key={step.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                opacity: isActive || !isPlaying ? 1 : 0.3,
                transition: "opacity 0.4s ease",
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: isActive ? step.color : "var(--surface-2)",
                  border: `1px solid ${isActive ? step.color : "var(--border)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  color: isActive ? "var(--bg)" : "var(--text-muted)",
                  fontWeight: 700,
                  flexShrink: 0,
                  boxShadow: isCurrent ? `0 0 12px ${step.color}` : "none",
                  transition: "all 0.3s ease",
                }}
              >
                {step.id}
              </div>

              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: isActive
                    ? `linear-gradient(${isLeft ? "90deg" : "270deg"}, transparent, ${step.color})`
                    : "var(--surface-2)",
                  position: "relative",
                  overflow: "hidden",
                  transition: "background 0.3s ease",
                }}
              >
                {isCurrent && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: `linear-gradient(${isLeft ? "90deg" : "270deg"}, transparent, ${step.color}, transparent)`,
                      animation: "flow-right 0.8s ease-out forwards",
                    }}
                  />
                )}
              </div>

              <div
                style={{
                  fontSize: "11px",
                  color: isActive ? step.color : "var(--text-dim)",
                  fontFamily: "JetBrains Mono, monospace",
                  transition: "color 0.3s ease",
                  minWidth: 0,
                  flex: 2,
                }}
              >
                <span style={{ color: "var(--text-dim)", marginRight: 8 }}>
                  {step.from} → {step.to}
                </span>
                {step.label}
              </div>

              {step.type === "response-402" && (
                <span className="badge badge-yellow">402</span>
              )}
              {step.type === "response-200" && (
                <span className="badge badge-green">200</span>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
        <button className="btn-primary" onClick={handlePlay} disabled={isPlaying}>
          {isPlaying ? "⟳ Simulating..." : "▶ Simulate Flow"}
        </button>
        <button
          className="btn-secondary"
          onClick={() => {
            setActiveStep(STEPS.length);
            setIsPlaying(false);
          }}
        >
          Show All
        </button>
        <button
          className="btn-secondary"
          onClick={() => {
            setActiveStep(0);
            setIsPlaying(false);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
