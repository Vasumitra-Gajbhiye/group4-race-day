"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { athletes, SHORT, TEST_ORDER, testByKey, trim } from "@/lib/data";

const Z = 1.6; // bar scale cap in σ

export default function Field() {
  const [flip, setFlip] = useState<string | null>(null);
  return (
    <div className="scene">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
        <div>
          <div className="kicker">07 · The field</div>
          <h2 className="h2">Every athlete, five events.</h2>
        </div>
        <p className="note" style={{ maxWidth: 430, textAlign: "right" }}>
          Bars = change in z per event (up = better). Click a bib for raw numbers. <b>Bib numbers are randomly assigned</b>, so no names are shown.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20, marginTop: 30 }}>
        {athletes.map((a, k) => {
          const open = flip === a.bib;
          const up = a.zGain > 0;
          return (
            <motion.button
              key={a.bib}
              initial={{ opacity: 0, y: 40, rotate: (k % 2 ? 1 : -1) * 6 }}
              animate={{ opacity: 1, y: 0, rotate: (k % 2 ? 1 : -1) * 1.2, rotateY: open ? 180 : 0 }}
              whileHover={{ y: -6, rotate: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 16, opacity: { delay: 0.1 + k * 0.05 }, y: { delay: 0.1 + k * 0.05, type: "spring", stiffness: 140, damping: 16 } }}
              onClick={() => setFlip(open ? null : a.bib)}
              style={{ position: "relative", height: 256, transformStyle: "preserve-3d", textAlign: "left" }}
            >
              {/* front */}
              <div style={{ ...face, background: "var(--paper)", color: "#111" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: up ? "var(--volt)" : "var(--coral)", borderRadius: 8, padding: "6px 10px" }}>
                  <span style={{ fontFamily: "var(--display)", fontSize: 18 }}>ATHLETE</span>
                  <span className="mono" style={{ fontSize: 13, fontWeight: 700 }}>{up ? "▲ +" : "▼ −"}{Math.abs(a.zGain).toFixed(2)}σ</span>
                </div>
                <div style={{ fontFamily: "var(--display)", fontSize: 72, lineHeight: 1, textAlign: "center", marginTop: 6 }}>{a.bib}</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, height: 90, marginTop: 6, position: "relative" }}>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 45, height: 1, background: "#bbb" }} />
                  {TEST_ORDER.map((t) => {
                    const r = a.tests[t];
                    const dz = r.zEnd - r.zBase;
                    const h = Math.min(Math.abs(dz) / Z, 1) * 42;
                    return (
                      <div key={t} style={{ position: "relative" }} title={`${testByKey[t].label}: ${trim(r.base)} → ${trim(r.end)}`}>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: Math.max(h, 2) }}
                          transition={{ delay: 0.5 + k * 0.05 }}
                          className={r.flag ? "hatch" : ""}
                          style={{
                            position: "absolute", left: 4, right: 4, borderRadius: dz >= 0 ? "4px 4px 0 0" : "0 0 4px 4px",
                            top: dz >= 0 ? undefined : 45, bottom: dz >= 0 ? 45 : undefined,
                            backgroundColor: dz > 0 ? "#0a7fa8" : dz < 0 ? "#d61f6e" : "#999",
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="mono" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, fontSize: 11, textAlign: "center", color: "#555", marginTop: 6 }}>
                  {TEST_ORDER.map((t) => <span key={t}>{SHORT[t]}{a.tests[t].flag ? "⚑" : ""}</span>)}
                </div>
              </div>
              {/* back */}
              <div style={{ ...face, background: "var(--bg-2)", border: "1px solid var(--line-2)", transform: "rotateY(180deg)" }}>
                <div style={{ fontFamily: "var(--display)", fontSize: 30 }}>#{a.bib} <span className="muted" style={{ fontSize: 16 }}>raw results</span></div>
                <div className="mono" style={{ fontSize: 12.5, marginTop: 10, display: "grid", gap: 7 }}>
                  {TEST_ORDER.map((t) => {
                    const r = a.tests[t];
                    return (
                      <div key={t} style={{ display: "flex", justifyContent: "space-between", gap: 6 }}>
                        <span className="muted">{SHORT[t]}{r.flag ? <span className="coral">⚑</span> : ""}</span>
                        <span>{trim(r.base)} → <b style={{ color: r.diff > 0 ? "var(--volt)" : r.diff < 0 ? "var(--coral)" : "var(--ink-3)" }}>{trim(r.end)}</b></span>
                      </div>
                    );
                  })}
                  <div style={{ borderTop: "1px solid var(--line-2)", paddingTop: 7, display: "flex", justifyContent: "space-between" }}>
                    <span className="muted">S</span><span>{a.zBase.toFixed(2)} → {a.zEnd.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
      <div className="mono muted" style={{ marginTop: 18, fontSize: 12 }}>MB medicine ball · SR sit &amp; reach · BJ broad jump · PU push-ups · BT beep test · ⚑ flagged (hatched)</div>
    </div>
  );
}

const face: React.CSSProperties = { position: "absolute", inset: 0, borderRadius: 16, padding: 14, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", color: "var(--ink)", boxShadow: "0 12px 30px rgba(11,18,32,.14)", border: "1px solid rgba(11,18,32,.08)" };
