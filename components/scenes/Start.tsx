"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";

export default function Start() {
  const [lit, setLit] = useState(0); // 0..5 red, 6 = go
  useEffect(() => {
    const ts = [1, 2, 3, 4, 5].map((n) => setTimeout(() => setLit(n), 250 + n * 380));
    ts.push(setTimeout(() => setLit(6), 250 + 5 * 380 + 650));
    return () => ts.forEach(clearTimeout);
  }, []);
  const go = lit === 6;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 120, damping: 14 });

  return (
    <div
      className="scene"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
    >
      {/* start lights */}
      <div style={{ display: "flex", gap: 18, marginTop: 8 }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} style={{ width: 46, padding: 6, borderRadius: 12, background: "#040a14", border: "1px solid var(--line-2)", display: "grid", gap: 6 }}>
            {[0, 1].map((r) => (
              <motion.div
                key={r}
                animate={{
                  background: go ? (r === 1 ? "#3de0ff" : "#13203a") : lit >= n ? "#ff3b1f" : "#13203a",
                  boxShadow: go ? (r === 1 ? "0 0 22px #3de0ff" : "none") : lit >= n ? "0 0 22px #ff3b1f" : "none",
                }}
                transition={{ duration: 0.12 }}
                style={{ width: 34, height: 34, borderRadius: "50%" }}
              />
            ))}
          </div>
        ))}
        <motion.div
          className="mono"
          animate={{ opacity: go ? 1 : 0.5, color: go ? "#3de0ff" : "#7d8278" }}
          style={{ alignSelf: "center", marginLeft: 18, fontSize: 15, letterSpacing: "0.14em" }}
        >
          {go ? "GO ▶ PRESS → TO START" : "LIGHTS…"}
        </motion.div>
      </div>

      <div style={{ position: "absolute", left: 72, bottom: 150 }}>
        <motion.div className="kicker" initial={{ opacity: 0 }} animate={{ opacity: go ? 1 : 0 }} transition={{ delay: 0.1 }}>
          Endline assessment · Group presentation
        </motion.div>
        <motion.h1
          className="h1"
          initial={{ opacity: 0, scale: 1.25, filter: "blur(18px)" }}
          animate={go ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ type: "spring", stiffness: 160, damping: 16 }}
          style={{ fontSize: 180, transformOrigin: "left bottom", marginTop: 18 }}
        >
          Group 4<br />
          <span className="volt">Results.</span>
        </motion.h1>
        <motion.p
          className="lede"
          initial={{ opacity: 0, y: 16 }}
          animate={go ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35 }}
          style={{ marginTop: 22, maxWidth: 640 }}
        >
          Baseline → endline. How far did Group 04 move, <b>and did we move together?</b>
        </motion.p>
      </div>

      {/* race bib */}
      <motion.div
        initial={{ y: 600, rotate: 18 }}
        animate={go ? { y: 0, rotate: -6 } : {}}
        transition={{ type: "spring", stiffness: 70, damping: 12, delay: 0.15 }}
        style={{ position: "absolute", right: 120, top: 190, perspective: 900 }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          style={{ rotateX: rx, rotateY: ry }}
        >
          <Bib />
        </motion.div>
      </motion.div>

      <motion.div
        className="mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: go ? 1 : 0 }}
        transition={{ delay: 0.6 }}
        style={{ position: "absolute", right: 72, bottom: 96, display: "flex", gap: 10, fontSize: 13, letterSpacing: ".08em" }}
      >
        {["10 athletes", "5 events", "2 checkpoints"].map((t) => (
          <span key={t} className="pill">{t}</span>
        ))}
      </motion.div>
    </div>
  );
}

function Bib() {
  return (
    <div style={{ width: 520, background: "var(--paper)", color: "#111", borderRadius: 22, padding: "22px 28px 26px", boxShadow: "0 30px 60px rgba(11,18,32,.18)", border: "1px solid rgba(11,18,32,.08)", position: "relative" }}>
      {[[16, 16], [488, 16], [16, 330], [488, 330]].map(([x, y], k) => (
        <div key={k} style={{ position: "absolute", left: x, top: y, width: 16, height: 16, borderRadius: "50%", border: "3px solid #9a9a92", background: "#dcdad2" }} />
      ))}
      <div style={{ background: "var(--volt)", borderRadius: 10, padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--display)", fontSize: 30, letterSpacing: "0.02em" }}>
        <span>GROUP 04</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: 13, fontWeight: 700 }}>WAVE A · FITNESS</span>
      </div>
      <div style={{ fontFamily: "var(--display)", fontSize: 230, lineHeight: 0.95, textAlign: "center", letterSpacing: "-0.01em", marginTop: 8 }}>04</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", fontFamily: "var(--mono)", fontSize: 13, fontWeight: 700, letterSpacing: ".08em", padding: "0 26px" }}>
        <div>
          BASELINE → ENDLINE
          <div style={{ fontWeight: 400, color: "#55554f", marginTop: 4 }}>MB · SR · BJ · PU · BT</div>
        </div>
        <div style={{ display: "flex", gap: 2, height: 40, alignItems: "stretch" }}>
          {"3121231311221312".split("").map((w, k) => (
            <span key={k} style={{ width: Number(w) * 2, background: k % 2 ? "transparent" : "#111" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
