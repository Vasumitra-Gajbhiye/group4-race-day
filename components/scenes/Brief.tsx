"use client";

import { motion } from "motion/react";

const BASE = [0.12, 0.2, 0.28, 0.34, 0.42, 0.5, 0.56, 0.64, 0.72, 0.8];

function Lane({ mode }: { mode: "together" | "runaway" }) {
  const end = BASE.map((x, k) => (mode === "together" ? x + 0.12 : k >= 8 ? x + 0.17 : x + 0.015));
  const good = mode === "together";
  return (
    <div style={{ position: "relative", height: 120, borderRadius: 14, background: "linear-gradient(180deg, var(--clay), #082849)", overflow: "hidden" }}>
      {[1, 2, 3].map((l) => (
        <div key={l} style={{ position: "absolute", left: 0, right: 0, top: l * 30, height: 2, background: "rgba(255,255,255,.35)" }} />
      ))}
      {BASE.map((x, k) => (
        <motion.div
          key={k}
          initial={{ left: `${x * 100}%` }}
          animate={{ left: [`${x * 100}%`, `${end[k] * 100}%`, `${end[k] * 100}%`, `${x * 100}%`] }}
          transition={{ duration: 4, times: [0, 0.4, 0.85, 1], repeat: Infinity, delay: 0.6 + k * 0.03, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: 14 + (k % 3) * 30,
            width: 26,
            height: 26,
            marginLeft: -13,
            borderRadius: "50%",
            background: !good && k >= 8 ? "var(--coral)" : "var(--volt)",
            border: "2px solid #07101f",
          }}
        />
      ))}
      <div className="mono" style={{ position: "absolute", right: 14, bottom: 8, fontSize: 12, color: "rgba(255,255,255,.7)", letterSpacing: ".1em" }}>
        {good ? "WHOLE PACK SHIFTS" : "TOP 20% RUN AWAY"}
      </div>
    </div>
  );
}

export default function Brief() {
  const cards = [
    { big: "AVG ↑", t: "Raise the group's average", d: "Measured against our own baseline, not against other groups." },
    { big: "SD ≈", t: "Keep the spread similar", d: "Standard deviation tells us whether we improved together, or whether a few people pulled ahead." },
  ];
  return (
    <div className="scene">
      <div className="kicker">01 · The brief</div>
      <h2 className="h2" style={{ fontSize: 96 }}>
        Move the average.<br />
        <span className="volt">Keep the pack together.</span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginTop: 44 }}>
        {cards.map((c, k) => (
          <motion.div
            key={c.big}
            className="card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + k * 0.15 }}
            style={{ padding: 28, display: "grid", gap: 18 }}
          >
            <div style={{ display: "flex", gap: 22, alignItems: "baseline" }}>
              <div className="h1" style={{ fontSize: 64, whiteSpace: "nowrap", minWidth: 150, color: k ? "var(--ink)" : "var(--volt)" }}>{c.big}</div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 600 }}>{c.t}</div>
                <div className="note" style={{ fontSize: 16, marginTop: 4 }}>{c.d}</div>
              </div>
            </div>
            <Lane mode={k ? "runaway" : "together"} />
            <div className="mono" style={{ fontSize: 13, letterSpacing: ".08em", color: k ? "var(--coral)" : "var(--volt)" }}>
              {k ? "✕ AVERAGE UP, SPREAD BLOWS OUT" : "✓ AVERAGE UP, SPREAD HOLDS"}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
