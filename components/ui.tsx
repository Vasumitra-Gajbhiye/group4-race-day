"use client";

import { animate, motion } from "motion/react";
import { useEffect, useState } from "react";

export function CountUp({ to, from = 0, d = 2, delay = 0, prefix = "", suffix = "", signed = false }: {
  to: number; from?: number; d?: number; delay?: number; prefix?: string; suffix?: string; signed?: boolean;
}) {
  const [v, setV] = useState(from);
  useEffect(() => {
    const c = animate(from, to, { duration: 1.2, delay, ease: [0.2, 0.8, 0.2, 1], onUpdate: setV });
    return () => c.stop();
  }, [to, from, delay]);
  const sign = signed ? (v > 0.0001 ? "+" : v < -0.0001 ? "−" : "") : v < 0 ? "−" : "";
  return <>{prefix}{sign}{Math.abs(v).toFixed(d)}{suffix}</>;
}

export function Delta({ v, d = 1, unit = "", size = 18 }: { v: number; d?: number; unit?: string; size?: number }) {
  const up = v > 0;
  const flat = v === 0;
  return (
    <span className="mono" style={{ color: flat ? "var(--ink-3)" : up ? "var(--volt)" : "var(--coral)", fontSize: size, fontWeight: 700, whiteSpace: "nowrap" }}>
      {flat ? "■" : up ? "▲" : "▼"} {up ? "+" : flat ? "±" : "−"}{Math.abs(v).toFixed(d)}{unit}
    </span>
  );
}

export function Reveal({ children, delay = 0, y = 20, style }: { children: React.ReactNode; delay?: number; y?: number; style?: React.CSSProperties }) {
  return (
    <motion.div initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }} style={style}>
      {children}
    </motion.div>
  );
}
