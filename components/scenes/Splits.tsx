"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { athletes, TEST_ORDER, testByKey, trim, type TestKey } from "@/lib/data";
import { Delta } from "../ui";

const TAKE: Record<TestKey, { head: string; body: string }> = {
  beep: { head: "Our best event", body: "8 of 10 ran more shuttles. Shared cardio sessions lifted nearly everyone, not just the fit few." },
  sbj: { head: "Solid, broad gains", body: "7 of 10 jumped further, with a typical gain of about 13 cm. Leg power responded well to training." },
  pu: { head: "The average flatters us", body: "The typical gain is ~1–2 reps, and 4 athletes declined. Two big jumps carry the average, and one of them comes from a flagged 0 baseline." },
  mbt: { head: "Split down the middle", body: "5 up, 5 down. Gains and losses roughly cancel out, so upper-body power didn't move as a group." },
  sr: { head: "The flat lane", body: "Flexibility barely moved: half the group regressed. The average is dragged further down by one flagged 19.7 cm drop." },
};
const ORDER: TestKey[] = ["beep", "sbj", "pu", "mbt", "sr"];

export default function Splits() {
  const [k, setK] = useState<TestKey>("beep");
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 5) setK(ORDER[n - 1]);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  const t = testByKey[k];
  const rows = [...athletes].sort((a, b) => b.tests[k].diff - a.tests[k].diff);
  const vals = athletes.flatMap((a) => [a.tests[k].base, a.tests[k].end]);
  const lo = Math.min(...vals), hi = Math.max(...vals), pad = (hi - lo) * 0.06;
  const W = 820;
  const X = (v: number) => ((v - (lo - pad)) / (hi - lo + 2 * pad)) * W;
  const ticks = niceTicks(lo - pad, hi + pad, 5);

  return (
    <div className="scene">
      <div className="kicker">06 · Event splits</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
        <h2 className="h2">Event by event</h2>
        <div style={{ display: "flex", gap: 8 }}>
          {ORDER.map((key, n) => (
            <button
              key={key}
              onClick={() => setK(key)}
              className="pill"
              style={{ fontFamily: "var(--mono)", fontSize: 13, background: key === k ? "var(--volt)" : "transparent", color: key === k ? "#07101f" : "var(--ink-2)", borderColor: key === k ? "var(--volt)" : undefined, fontWeight: 700 }}
            >
              <span style={{ opacity: 0.6 }}>{n + 1}</span> {testByKey[key].label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 48, marginTop: 30 }}>
        <div style={{ width: W + 60, position: "relative" }}>
          <div style={{ position: "relative", marginLeft: 60, height: rows.length * 50 + 30 }}>
            {ticks.map((v) => (
              <div key={v} style={{ position: "absolute", left: X(v), top: 0, bottom: 24, borderLeft: "1px solid var(--line)" }}>
                <span className="mono muted" style={{ position: "absolute", bottom: -22, transform: "translateX(-50%)", fontSize: 11 }}>{v}</span>
              </div>
            ))}
            <AnimatePresence mode="popLayout">
              {rows.map((a, r) => {
                const res = a.tests[k];
                const up = res.diff > 0, flat = res.diff === 0;
                const c = flat ? "var(--ink-3)" : up ? "var(--volt)" : "var(--coral)";
                const x0 = X(res.base), x1 = X(res.end);
                return (
                  <motion.div
                    key={`${k}-${a.bib}`}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: r * 0.03 }}
                    style={{ position: "absolute", left: 0, right: 0, top: r * 50, height: 50 }}
                  >
                    <span className="mono" style={{ position: "absolute", left: -60, top: 16, fontSize: 13, color: "var(--ink-2)" }}>#{a.bib}{res.flag && <span className="coral"> ⚑</span>}</span>
                    <motion.div
                      initial={{ left: x0, width: 0 }}
                      animate={{ left: Math.min(x0, x1), width: Math.abs(x1 - x0) }}
                      transition={{ delay: 0.15 + r * 0.04, duration: 0.7 }}
                      className={res.flag ? "hatch" : ""}
                      style={{ position: "absolute", top: 22, height: 6, borderRadius: 3, background: res.flag ? undefined : c, backgroundColor: res.flag ? "rgba(255,61,139,.5)" : undefined, opacity: 0.8 }}
                    />
                    <div title={`baseline ${res.base}`} style={{ position: "absolute", left: x0 - 8, top: 17, width: 16, height: 16, borderRadius: "50%", background: "var(--bg)", border: "2px solid var(--ink-3)" }} />
                    <motion.div
                      initial={{ left: x0 - 10 }}
                      animate={{ left: x1 - 10 }}
                      transition={{ delay: 0.15 + r * 0.04, duration: 0.7 }}
                      title={`endline ${res.end}`}
                      style={{ position: "absolute", top: 15, width: 20, height: 20, borderRadius: "50%", background: c, border: "2px solid #07101f", outline: res.flag ? "2px dashed var(--coral)" : undefined, outlineOffset: 3 }}
                    />
                    <span className="mono" style={{ position: "absolute", left: Math.max(x0, x1) + 18, top: 16, fontSize: 12, color: c, whiteSpace: "nowrap" }}>
                      {trim(res.base)} → {trim(res.end)}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          <div className="mono muted" style={{ marginLeft: 60, marginTop: 10, fontSize: 12 }}>○ baseline  ● endline · {t.unit} · ⚑ flagged entry</div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={k} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ flex: 1 }}>
            <div className="h1" style={{ fontSize: 58 }}>{t.label}</div>
            <div className="mono volt" style={{ fontSize: 15, marginTop: 10, letterSpacing: ".06em" }}>{TAKE[k].head.toUpperCase()}</div>
            <p className="lede" style={{ fontSize: 19, marginTop: 10 }}>{TAKE[k].body}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 24 }}>
              {[
                { l: "Improved", v: <span className="mono" style={{ fontSize: 26, fontWeight: 700 }}>{t.improved}/10</span> },
                { l: "Median change", v: <Delta v={t.medianDiff} unit={` ${t.unit}`} size={22} /> },
                { l: "Avg change", v: <Delta v={t.meanDiff} unit={` ${t.unit}`} size={22} /> },
                { l: "Median, flags excluded", v: <Delta v={t.cleanMedianDiff} unit={` ${t.unit}`} size={22} /> },
              ].map((s) => (
                <div key={s.l} className="card" style={{ padding: "14px 16px" }}>
                  <div className="mono muted" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase" }}>{s.l}</div>
                  <div style={{ marginTop: 6 }}>{s.v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hint">Press 1–5 to switch events</div>
    </div>
  );
}

function niceTicks(a: number, b: number, n: number) {
  const step0 = (b - a) / n;
  const mag = 10 ** Math.floor(Math.log10(step0));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0)!;
  const out: number[] = [];
  for (let v = Math.ceil(a / step) * step; v <= b; v += step) out.push(+v.toFixed(6));
  return out;
}

void TEST_ORDER;
