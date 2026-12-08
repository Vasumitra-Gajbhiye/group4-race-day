"use client";

import { motion } from "motion/react";
import { athletes, TEST_ORDER, testByKey } from "@/lib/data";
import { CountUp, Delta } from "../ui";

const decimals = (u: string) => (u === "cm" ? 1 : 1);

export default function Scoreboard() {
  return (
    <div className="scene">
      <div className="kicker">02 · Scoreboard</div>
      <h2 className="h2">Four averages up. <span className="coral">One stuck.</span></h2>

      <div style={{ marginTop: 34, borderTop: "1px solid var(--line-2)" }}>
        <div className="mono" style={{ display: "grid", gridTemplateColumns: COLS, padding: "12px 0", fontSize: 12, letterSpacing: ".1em", color: "var(--ink-3)", textTransform: "uppercase" }}>
          <span>Event</span><span>Baseline avg</span><span>Endline avg</span><span>Avg change</span><span>Median change</span><span>Who improved (each dot = 1 athlete)</span>
        </div>
        {TEST_ORDER.map((k, r) => {
          const t = testByKey[k];
          const diffs = athletes.map((a) => a.tests[k].diff).sort((a, b) => b - a);
          return (
            <motion.div
              key={k}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + r * 0.12 }}
              style={{ display: "grid", gridTemplateColumns: COLS, alignItems: "center", padding: "14px 0", borderTop: "1px solid var(--line)" }}
            >
              <div>
                <div className="h1" style={{ fontSize: 38, whiteSpace: "nowrap" }}>{t.label}</div>
                <div className="mono muted" style={{ fontSize: 12, marginTop: 4 }}>{t.unit}</div>
              </div>
              <div className="mono" style={{ fontSize: 26, color: "var(--ink-2)" }}>{t.baseMean.toFixed(decimals(t.unit))}</div>
              <div className="mono" style={{ fontSize: 26, fontWeight: 700 }}>
                <CountUp from={t.baseMean} to={t.endMean} d={decimals(t.unit)} delay={0.5 + r * 0.12} />
              </div>
              <Delta v={t.meanDiff} size={22} />
              <Delta v={t.medianDiff} size={22} />
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {diffs.map((d, j) => (
                  <motion.span
                    key={j}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 + r * 0.12 + j * 0.04, type: "spring", stiffness: 400, damping: 15 }}
                    title={`${d > 0 ? "+" : ""}${d} ${t.unit}`}
                    style={{
                      width: 22, height: 22, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 11, color: "#07101f", fontWeight: 800,
                      background: d > 0 ? "var(--volt)" : d < 0 ? "var(--coral)" : "var(--ink-3)",
                    }}
                  >
                    {d > 0 ? "▲" : d < 0 ? "▼" : "■"}
                  </motion.span>
                ))}
                <span className="mono" style={{ marginLeft: 12, fontSize: 18, fontWeight: 700 }}>{t.improved}/10</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.p className="note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} style={{ marginTop: 14, fontSize: 17, maxWidth: 1400 }}>
        <b>Read the median, not just the average.</b> Push-ups look like +{testByKey.pu.meanDiff} reps on average, but the typical athlete added just {testByKey.pu.medianDiff}. Sit &amp; reach
        looks like a {Math.abs(testByKey.sr.meanDiff).toFixed(1)} cm drop, but the median athlete was roughly flat (+{testByKey.sr.medianDiff.toFixed(1)} cm). A couple of extreme values move the averages.
      </motion.p>
    </div>
  );
}

const COLS = "380px 160px 160px 160px 180px 1fr";
