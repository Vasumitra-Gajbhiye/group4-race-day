"use client";

import katex from "katex";
import { motion } from "motion/react";
import { athletes, flagged, group, testByKey } from "@/lib/data";
import { Reveal } from "../ui";

const tex = (s: string) => ({ __html: katex.renderToString(s, { displayMode: true, throwOnError: false }) });

const MIN = -60, MAX = 500;
const X = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;

export default function FalseStart() {
  const worst = [...flagged].sort((a, b) => b.pct - a.pct);
  const rank = Object.fromEntries([...athletes].sort((a, b) => a.sheetAvgPct - b.sheetAvgPct).map((a, r) => [a.bib, r]));
  return (
    <div className="scene">
      <div className="kicker">03 · False start</div>
      <h2 className="h2">The sheet&apos;s <span className="coral">&ldquo;Average %&rdquo;</span> is broken.</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 40, marginTop: 30 }}>
        <div>
          <p className="lede" style={{ fontSize: 20 }}>
            Each athlete&apos;s score is their average <b>% change</b> across five events. A % change divides by the baseline, so <b>tiny or zero baselines explode</b>.
          </p>

          {/* strip of the sheet's Average % */}
          <div className="card" style={{ marginTop: 18, padding: "18px 26px 18px" }}>
            <div className="mono muted" style={{ fontSize: 12, letterSpacing: ".1em" }}>SHEET &ldquo;AVERAGE %&rdquo; PER ATHLETE</div>
            <div style={{ position: "relative", height: 150, marginTop: 14 }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 62, height: 2, background: "var(--line-2)" }} />
              {[0, 100, 200, 300, 400, 500].map((t) => (
                <div key={t} className="mono muted" style={{ position: "absolute", left: `${X(t)}%`, top: 128, fontSize: 11, transform: "translateX(-50%)" }}>
                  <div style={{ width: 1, height: 8, background: "var(--line-2)", margin: "0 auto 4px" }} />{t}%
                </div>
              ))}
              {athletes.map((a, k) => (
                <motion.div
                  key={a.bib}
                  initial={{ left: `${X(0)}%`, opacity: 0 }}
                  animate={{ left: `${X(a.sheetAvgPct)}%`, opacity: 1 }}
                  transition={{ delay: 0.4 + k * 0.05, type: "spring", stiffness: 60, damping: 12 }}
                  title={`#${a.bib}: ${a.sheetAvgPct}%`}
                  style={{
                    position: "absolute", top: [0, 24, 48, 72, 96][rank[a.bib] % 5], width: 28, height: 24, marginLeft: -14, borderRadius: 6,
                    display: "grid", placeItems: "center", fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700,
                    background: a.sheetAvgPct > 250 ? "var(--coral)" : "var(--paper)", color: "#111", border: "2px solid #07101f",
                  }}
                >
                  {a.bib}
                </motion.div>
              ))}
            </div>
            <div className="note" style={{ marginTop: 8 }}>
              Range: <b>{group.sheetAvgRange[0]}%</b> to <b>{group.sheetAvgRange[1]}%</b>. The two outliers come from one event each.
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
            {worst.slice(0, 4).map((f, k) => (
              <Reveal key={`${f.bib}${f.key}`} delay={0.9 + k * 0.1}>
                <div className="card" style={{ padding: "11px 16px", borderColor: "rgba(255,61,139,.35)" }}>
                  <div className="mono" style={{ fontSize: 12, color: "var(--coral)", letterSpacing: ".08em" }}>⚑ #{f.bib} · {testByKey[f.key].label.toUpperCase()}</div>
                  <div className="mono" style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>
                    {f.base} → {f.end} <span className="muted" style={{ fontSize: 15 }}>= {f.pct}%</span>
                  </div>
                  <div className="note" style={{ fontSize: 13, marginTop: 4 }}>{f.flag}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.5}>
          <div className="card" style={{ padding: 30, borderColor: "rgba(61,224,255,.35)", height: "100%" }}>
            <div className="mono volt" style={{ fontSize: 13, letterSpacing: ".12em" }}>OUR FIX · ONE COMMON UNIT</div>
            <div style={{ fontSize: 22, fontWeight: 600, marginTop: 14 }}>Score every result against the group&apos;s baseline</div>
            <div style={{ margin: "8px 0 2px" }} dangerouslySetInnerHTML={tex(String.raw`z = \frac{x - \mu_{\text{base}}}{\sigma_{\text{base}}}`)} />
            <p className="note" style={{ fontSize: 16 }}>
              <span className="mono volt">x</span> is a raw result. <span className="mono">μ</span> and <span className="mono">σ</span> are the group&apos;s baseline mean and standard deviation for that event. <b>z = +1</b> means one standard deviation better than the group&apos;s starting average.
            </p>
            <div style={{ margin: "10px 0 2px" }} dangerouslySetInnerHTML={tex(String.raw`S = \frac{1}{5}\sum_{t=1}^{5} z_t`)} />
            <p className="note" style={{ fontSize: 16 }}>
              Each athlete&apos;s <b>composite score S</b> averages their five z-scores, so each event counts equally and nothing divides by zero. We use the median when outliers could distort the average, and we <span className="coral">⚑ flag</span> {flagged.length} suspicious entries instead of quietly trusting them.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
