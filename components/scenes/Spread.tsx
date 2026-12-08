"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { athletes, group, mean, sd } from "@/lib/data";
import { Reveal } from "../ui";

const MIN = -1.25, MAX = 2.5, W = 940;
const X = (v: number) => ((v - MIN) / (MAX - MIN)) * W;

export default function Spread() {
  const [drop, setDrop] = useState(false);
  const star = group.biggestGainer;
  const pool = athletes.filter((a) => !(drop && a.bib === star));
  const rows = [
    { key: "zBase" as const, label: "BASELINE", c: "var(--paper)" },
    { key: "zEnd" as const, label: "ENDLINE", c: "var(--volt)" },
  ];
  const stats = rows.map((r) => ({ m: mean(pool.map((a) => a[r.key])), s: sd(pool.map((a) => a[r.key])) }));
  const change = (stats[1].s / stats[0].s - 1) * 100;
  const runnerUp = [...athletes].sort((a, b) => b.zBase - a.zBase)[1];

  return (
    <div className="scene">
      <div className="kicker">05 · Spread check</div>
      <h2 className="h2">The pack stretched, <span className="coral">from the front.</span></h2>

      <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
        <div style={{ width: W }}>
          {rows.map((r, ri) => (
            <div key={r.key} style={{ marginBottom: 34 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="mono" style={{ fontSize: 13, letterSpacing: ".1em", color: r.c }}>{r.label}</span>
                <span className="mono" style={{ fontSize: 15 }}>
                  mean <b>{Math.abs(stats[ri].m) < 0.005 ? "" : stats[ri].m > 0 ? "+" : "−"}{Math.abs(stats[ri].m).toFixed(2)}σ</b> · spread (SD) <b style={{ color: r.c }}>{stats[ri].s.toFixed(2)}</b>
                </span>
              </div>
              <div style={{ position: "relative", height: 110, marginTop: 10, borderRadius: 14, background: "var(--bg-2)", border: "1px solid var(--line)" }}>
                {/* ±1 SD band */}
                <motion.div
                  animate={{ left: X(stats[ri].m - stats[ri].s), width: X(stats[ri].m + stats[ri].s) - X(stats[ri].m - stats[ri].s) }}
                  transition={{ type: "spring", stiffness: 90, damping: 16 }}
                  style={{ position: "absolute", top: 10, bottom: 10, borderRadius: 10, background: ri ? "rgba(61,224,255,.12)" : "rgba(242,240,232,.08)", borderLeft: `2px solid ${r.c}`, borderRight: `2px solid ${r.c}` }}
                />
                <motion.div animate={{ left: X(stats[ri].m) }} style={{ position: "absolute", top: 0, bottom: 0, width: 2, background: r.c, opacity: 0.7 }} />
                {athletes.map((a, k) => {
                  const gone = drop && a.bib === star;
                  return (
                    <motion.div
                      key={a.bib}
                      initial={{ left: X(0) - 17, opacity: 0 }}
                      animate={{ left: X(a[r.key]) - 17, opacity: gone ? 0.15 : 1, scale: gone ? 0.7 : 1 }}
                      transition={{ delay: gone ? 0 : 0.3 + ri * 0.5 + k * 0.03, type: "spring", stiffness: 80, damping: 13 }}
                      style={{
                        position: "absolute", top: 38 + ((k % 3) - 1) * 18, width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center",
                        fontFamily: "var(--mono)", fontSize: 12, fontWeight: 700, color: "#07101f", border: "2px solid #07101f",
                        background: a.bib === star ? "var(--coral)" : r.c,
                      }}
                    >
                      {a.bib}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
          <div style={{ position: "relative", height: 20, marginTop: -22 }}>
            {[-1, 0, 1, 2].map((t) => (
              <span key={t} className="mono muted" style={{ position: "absolute", left: X(t), transform: "translateX(-50%)", fontSize: 11 }}>{t > 0 ? "+" : ""}{t}σ</span>
            ))}
          </div>
          <p className="note" style={{ marginTop: 10 }}>Shaded band = mean ± 1 SD of the composite score S. A wider band means a more spread-out group.</p>
        </div>

        <div style={{ flex: 1, display: "grid", gap: 18, alignContent: "start" }}>
          <div className="card" style={{ padding: 24 }}>
            <div className="mono muted" style={{ fontSize: 12, letterSpacing: ".1em" }}>SPREAD (SD) CHANGE</div>
            <motion.div key={String(drop)} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="h1" style={{ fontSize: 96, marginTop: 8, color: change > 5 ? "var(--coral)" : "var(--volt)" }}>
              {change > 0 ? "+" : "−"}{Math.abs(change).toFixed(0)}%
            </motion.div>
            <div className="mono" style={{ fontSize: 15, marginTop: 4 }}>{stats[0].s.toFixed(2)} → {stats[1].s.toFixed(2)}</div>
            <button
              className={`pill ${drop ? "volt" : ""}`}
              onClick={() => setDrop((d) => !d)}
              style={{ marginTop: 18, fontFamily: "var(--mono)", fontSize: 13, letterSpacing: ".06em" }}
            >
              {drop ? `↺ PUT #${star} BACK` : `✕ TAKE OUT #${star}`}
            </button>
          </div>
          <Reveal delay={0.6}>
            <p className="note" style={{ fontSize: 17 }}>
              <b>#{star}</b> started as our strongest athlete and gained the most (+{athletes.find((a) => a.bib === star)!.zGain.toFixed(2)}σ). Leave them out and the spread barely moves ({group.baseSdWithoutBiggest.toFixed(2)} → {group.endSdWithoutBiggest.toFixed(2)}).
              That is the pattern the brief warned about: <b>the top got better faster</b>.
            </p>
          </Reveal>
          <Reveal delay={0.8}>
            <p className="note" style={{ fontSize: 17 }}>
              Meanwhile <b>#{runnerUp.bib}</b>, our second-strongest at baseline, went backwards ({runnerUp.zGain.toFixed(2)}σ). The three weakest at baseline gained <b>+{group.bottomMeanGain.toFixed(2)}σ</b> on average versus <b>+{group.topMeanGain.toFixed(2)}σ</b> for the top three. The back of the pack kept up but didn&apos;t close the gap.
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
