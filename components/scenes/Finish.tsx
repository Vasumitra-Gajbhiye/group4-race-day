"use client";

import { motion } from "motion/react";
import { useMemo } from "react";
import { group } from "@/lib/data";
import { CountUp } from "../ui";

export default function Finish() {
  const spreadUp = (group.compEndSd / group.compBaseSd - 1) * 100;
  const bits = useMemo(
    () => Array.from({ length: 70 }, (_, k) => ({
      x: Math.random() * 1600, d: Math.random() * 1.2, r: Math.random() * 720 - 360, s: 6 + Math.random() * 10,
      c: ["#d4ff3a", "#ff5a36", "#f2f0e8"][k % 3], dur: 2.4 + Math.random() * 2,
    })),
    []
  );

  return (
    <div className="scene" style={{ overflow: "hidden" }}>
      {/* confetti */}
      {bits.map((b, k) => (
        <motion.span
          key={k}
          initial={{ y: -40, x: b.x, rotate: 0, opacity: 1 }}
          animate={{ y: 960, rotate: b.r, opacity: [1, 1, 0] }}
          transition={{ delay: 0.5 + b.d, duration: b.dur, ease: "easeIn" }}
          style={{ position: "absolute", left: 0, top: 0, width: b.s, height: b.s * 0.45, background: b.c, borderRadius: 2 }}
        />
      ))}

      {/* checkered finish strip */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        style={{ position: "absolute", right: 220, top: 84, bottom: 84, width: 72, transformOrigin: "top", borderRadius: 6,
          backgroundImage: "conic-gradient(#f2f0e8 25%, #0c0d0b 0 50%, #f2f0e8 0 75%, #0c0d0b 0)", backgroundSize: "36px 36px", opacity: 0.9 }}
      />

      <div className="kicker">09 · Finish</div>
      <motion.h1
        className="h1"
        initial={{ x: -300, opacity: 0, skewX: -12 }}
        animate={{ x: 0, opacity: 1, skewX: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
        style={{ fontSize: 230, marginTop: 20 }}
      >
        Fin<span className="volt">ish.</span>
      </motion.h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 360px)", gap: 22, marginTop: 30 }}>
        {[
          { v: <><CountUp to={group.compEndMean} signed delay={0.6} /><span style={{ textTransform: "none" }}>σ</span></>, l: "group average moved forward", c: "var(--volt)" },
          { v: <><CountUp to={group.improvedCount} d={0} delay={0.8} />/10</>, l: "athletes improved overall", c: "var(--volt)" },
          { v: <><CountUp to={spreadUp} d={0} signed delay={1} />%</>, l: "spread, almost all from one front-runner", c: "var(--coral)" },
        ].map((s, k) => (
          <motion.div key={k} className="card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + k * 0.15 }} style={{ padding: "22px 24px" }}>
            <div className="h1" style={{ fontSize: 72, color: s.c }}>{s.v}</div>
            <div className="note" style={{ fontSize: 16, marginTop: 8 }}>{s.l}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="h1"
        style={{ position: "absolute", right: 340, bottom: 120, fontSize: 64, textAlign: "right" }}
      >
        Questions?<br /><span className="mono muted" style={{ fontSize: 14, letterSpacing: ".1em" }}>GROUP 04 · Q&amp;A</span>
      </motion.div>
    </div>
  );
}
