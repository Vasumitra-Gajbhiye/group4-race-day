"use client";

import { motion } from "motion/react";
import { flagged, group, testByKey } from "@/lib/data";

const spreadUp = Math.round((group.compEndSd / group.compBaseSd - 1) * 100);

const NOTES = [
  {
    n: "01", tag: "Flexibility", title: "Fix the flat lane",
    proof: `Sit & reach: median +${testByKey.sr.medianDiff} cm, ${testByKey.sr.declined}/10 went backwards`,
    act: "10 minutes of hamstring and lower-back stretching after every session, done together, not optional. Retest monthly.",
  },
  {
    n: "02", tag: "Upper body", title: "Strength for everyone, not just the strong",
    proof: `Push-ups: median +${testByKey.pu.medianDiff} reps, ${testByKey.pu.declined} declined · Med ball: ${testByKey.mbt.declined}/10 declined`,
    act: "Three push-up ladders a week, scaled with incline or knee push-ups so everyone can log reps, plus chest-pass drills with the medicine ball.",
  },
  {
    n: "03", tag: "Spread", title: "Close the gap, don't just raise the top",
    proof: `Spread +${spreadUp}%, almost all of it from one front-runner`,
    act: "Pair each of the top 3 with one of the bottom 3. The group goal: the bottom 3 should improve more than the top 3.",
  },
  {
    n: "04", tag: "Keep", title: "Keep what worked",
    proof: `Beep test ${testByKey.beep.improved}/10 up · Broad jump ${testByKey.sbj.improved}/10 up`,
    act: "Keep the shared runs and plyometric work. These were the only sessions that lifted almost everyone.",
  },
  {
    n: "05", tag: "Data", title: "Measure like it matters",
    proof: `${flagged.length} entries flagged · one "%" reached 2400%`,
    act: "Same tester and warm-up each time, blanks instead of zeros, short weekly check-ins, and z-scores or absolute change instead of % change.",
  },
];

export default function Coach() {
  return (
    <div className="scene">
      <div className="kicker">08 · Coach&apos;s notes</div>
      <h2 className="h2">What we&apos;d train <span className="volt">next block.</span></h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 18, marginTop: 36 }}>
        {NOTES.map((c, k) => (
          <motion.div
            key={c.n}
            className="card"
            initial={{ opacity: 0, y: 60, rotate: k % 2 ? 3 : -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            whileHover={{ y: -8, borderColor: "rgba(61,224,255,.6)" }}
            transition={{ delay: 0.25 + k * 0.12, type: "spring", stiffness: 120, damping: 14 }}
            style={{ padding: 22, display: "flex", flexDirection: "column", gap: 14, minHeight: 450 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="h1 volt" style={{ fontSize: 54 }}>{c.n}</span>
              <span className="pill mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase" }}>{c.tag}</span>
            </div>
            <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.15 }}>{c.title}</div>
            <div className="mono" style={{ fontSize: 12.5, lineHeight: 1.5, color: "var(--coral)", background: "rgba(255,61,139,.08)", borderRadius: 10, padding: "10px 12px" }}>
              EVIDENCE · {c.proof}
            </div>
            <div style={{ fontSize: 16.5, lineHeight: 1.5, color: "var(--ink-2)", marginTop: "auto" }}>
              <span className="mono volt" style={{ fontSize: 12, display: "block", marginBottom: 6, letterSpacing: ".1em" }}>DRILL →</span>
              {c.act}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
