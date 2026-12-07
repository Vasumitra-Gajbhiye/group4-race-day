"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { athletes, group } from "@/lib/data";
import { CountUp } from "../ui";

const MIN = -1.25, MAX = 2.5;
const W = 1180;
const X = (v: number) => ((v - MIN) / (MAX - MIN)) * W;
const LANE = 52;

export default function Race() {
  const [run, setRun] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const lanes = [...athletes].sort((a, b) => b.zBase - a.zBase);
  const h = lanes.length * LANE;

  return (
    <div className="scene">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
        <div>
          <div className="kicker">04 · The race</div>
          <h2 className="h2"><span className="volt">{group.improvedCount} of 10</span> moved forward.</h2>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="mono muted" style={{ fontSize: 12, letterSpacing: ".1em" }}>GROUP AVERAGE COMPOSITE (S)</div>
          <div className="h1" style={{ fontSize: 64, marginTop: 6 }}>
            0.00<span style={{ textTransform: "none" }}>σ</span> → <span className="volt"><CountUp key={run} to={group.compEndMean} signed delay={0.6} /><span style={{ textTransform: "none" }}>σ</span></span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 18, marginTop: 26 }}>
        {/* lane labels */}
        <div style={{ width: 70, paddingTop: 0 }}>
          {lanes.map((a) => (
            <div key={a.bib} className="mono" style={{ height: LANE, display: "flex", alignItems: "center", fontSize: 13, color: "var(--ink-2)" }}>
              LANE <b style={{ color: "var(--ink)", marginLeft: 6 }}>{a.bib}</b>
            </div>
          ))}
        </div>

        <div style={{ position: "relative", width: W, height: h + 34 }}>
          {/* track */}
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: h, borderRadius: 14, background: "linear-gradient(90deg, #7a301d, var(--clay-2) 60%, #7a301d)" }} />
          {lanes.map((_, k) => (
            <div key={k} style={{ position: "absolute", left: 0, width: W, top: k * LANE, height: 2, background: "rgba(255,255,255,.4)", display: k ? "block" : "none" }} />
          ))}
          {/* reference lines */}
          {[
            { v: 0, label: "BASELINE AVG", c: "rgba(255,255,255,.85)" },
            { v: group.compEndMean, label: "ENDLINE AVG", c: "var(--volt)" },
          ].map((r) => (
            <div key={r.label} style={{ position: "absolute", left: X(r.v), top: -6, height: h + 12, borderLeft: `2px dashed ${r.c}` }}>
              <div className="mono" style={{ position: "absolute", top: h + 14, left: r.v === 0 ? -128 : 6, width: 122, textAlign: r.v === 0 ? "right" : "left", fontSize: 11, color: r.c, letterSpacing: ".08em" }}>{r.label}</div>
            </div>
          ))}
          {[-1, 1, 2].map((t) => (
            <div key={t} className="mono" style={{ position: "absolute", left: X(t), top: h + 14, transform: "translateX(-50%)", fontSize: 11, color: "var(--ink-3)" }}>{t > 0 ? "+" : ""}{t}σ</div>
          ))}

          {lanes.map((a, k) => {
            const up = a.zGain > 0;
            const y = k * LANE + LANE / 2;
            const x0 = X(a.zBase), x1 = X(a.zEnd);
            return (
              <div key={`${a.bib}-${run}`}>
                {/* ghost at baseline */}
                <div style={{ position: "absolute", left: x0 - 9, top: y - 9, width: 18, height: 18, borderRadius: "50%", border: "2px dashed rgba(255,255,255,.7)" }} />
                {/* trail */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: Math.abs(x1 - x0) }}
                  transition={{ delay: 0.6 + k * 0.08, duration: 1.4, ease: [0.3, 0.7, 0.2, 1] }}
                  style={{
                    position: "absolute", top: y - 3, height: 6, borderRadius: 3, left: up ? x0 : undefined, right: up ? undefined : W - x0,
                    background: up ? "linear-gradient(90deg, transparent, var(--volt))" : "linear-gradient(270deg, transparent, var(--coral))",
                  }}
                />
                {/* runner */}
                <motion.div
                  initial={{ left: x0 - 22 }}
                  animate={{ left: x1 - 22 }}
                  transition={{ delay: 0.6 + k * 0.08, duration: 1.4, ease: [0.3, 0.7, 0.2, 1] }}
                  onMouseEnter={() => setHover(a.bib)}
                  onMouseLeave={() => setHover(null)}
                  style={{
                    position: "absolute", top: y - 18, width: 44, height: 36, borderRadius: 8, cursor: "default", zIndex: 2,
                    background: up ? "var(--volt)" : "var(--coral)", color: "#0c0d0b", border: "2px solid #0c0d0b",
                    display: "grid", placeItems: "center", fontFamily: "var(--display)", fontSize: 20,
                  }}
                >
                  {a.bib}
                </motion.div>
                <motion.div
                  className="mono"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 + k * 0.08 }}
                  style={{ position: "absolute", top: y - 9, left: Math.max(x0, x1) > W - 110 ? Math.min(x0, x1) - 96 : Math.max(x0, x1) + 30, fontSize: 13, fontWeight: 700, color: up ? "var(--volt)" : "var(--coral)", background: "rgba(12,13,11,.82)", padding: "2px 7px", borderRadius: 6 }}
                >
                  {up ? "▲ +" : "▼ −"}{Math.abs(a.zGain).toFixed(2)}σ
                </motion.div>
                {hover === a.bib && (
                  <div className="tip" style={{ left: x1, top: y - 18 }}>
                    <b>#{a.bib}</b><br />
                    S baseline {a.zBase.toFixed(2)} → endline {a.zEnd.toFixed(2)}<br />
                    change {a.zGain > 0 ? "+" : "−"}{Math.abs(a.zGain).toFixed(2)}σ
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", paddingBottom: 30 }}>
          <p className="note" style={{ fontSize: 15 }}>
            Dashed ring = where each athlete started. Runner = where they finished. Lanes sorted by starting position.
          </p>
          <button className="pill" onClick={() => setRun((r) => r + 1)} style={{ alignSelf: "flex-start", fontFamily: "var(--mono)", fontSize: 12 }}>↻ RE-RUN</button>
        </div>
      </div>
    </div>
  );
}
