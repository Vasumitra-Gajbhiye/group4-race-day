"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import Start from "./scenes/Start";
import Brief from "./scenes/Brief";
import Scoreboard from "./scenes/Scoreboard";
import FalseStart from "./scenes/FalseStart";
import Race from "./scenes/Race";
import Spread from "./scenes/Spread";
import Splits from "./scenes/Splits";
import Field from "./scenes/Field";
import Coach from "./scenes/Coach";
import Finish from "./scenes/Finish";

const SCENES = [
  { title: "Start", C: Start },
  { title: "The brief", C: Brief },
  { title: "Scoreboard", C: Scoreboard },
  { title: "False start", C: FalseStart },
  { title: "The race", C: Race },
  { title: "Spread check", C: Spread },
  { title: "Event splits", C: Splits },
  { title: "The field", C: Field },
  { title: "Coach's notes", C: Coach },
  { title: "Finish", C: Finish },
];

const LIMIT = 7 * 60;

function useStageScale() {
  const [s, setS] = useState(1);
  useEffect(() => {
    const fit = () => setS(Math.min(window.innerWidth / 1600, window.innerHeight / 900));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return s;
}

export default function Deck() {
  const [i, setI] = useState(0);
  const [black, setBlack] = useState(false);
  const [dir, setDir] = useState(1);
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const scale = useStageScale();
  const touch = useRef<number | null>(null);

  const go = useCallback((n: number) => {
    setI((cur) => {
      const next = Math.max(0, Math.min(SCENES.length - 1, n));
      setDir(next >= cur ? 1 : -1);
      return next;
    });
    setRunning(true);
  }, []);

  // resume the current stage after an accidental reload
  useEffect(() => {
    const n = parseInt(window.location.hash.replace("#", ""), 10);
    if (n >= 1 && n <= SCENES.length) setI(n - 1);
  }, []);
  useEffect(() => {
    window.history.replaceState(null, "", `#${i + 1}`);
  }, [i]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // clicker "start show" sends F5 / Shift+F5: go fullscreen instead of reloading
      if (e.key === "F5") {
        e.preventDefault();
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        return;
      }
      // clicker "blank screen" sends B or "."
      if (e.key === "b" || e.key === "B" || e.key === ".") { setBlack((v) => !v); return; }
      if (black) { setBlack(false); return; }
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); go(i + 1); }
      else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); go(i - 1); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(SCENES.length - 1);
      else if (e.key.toLowerCase() === "f") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.();
      } else if (e.key.toLowerCase() === "t") { setSecs(0); setRunning(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go, black]);

  const { C } = SCENES[i];
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  const timerCls = secs >= LIMIT ? "late over" : secs >= LIMIT - 60 ? "late" : "";

  return (
    <div
      className="viewport"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}
    >
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <div className="gridlines" />

        <div className="hud top">
          <div className="brand"><span className="dot" />Group 04 · Fitness report</div>
          <div style={{ display: "flex", gap: 12 }}>
            <span className={`pill timer ${timerCls}`} title="Presentation clock · press T to reset">⏱ {mm}:{ss} / 07:00</span>
            <span className="pill volt">Stage {String(i + 1).padStart(2, "0")}/{SCENES.length}</span>
          </div>
        </div>

        <AnimatePresence mode="popLayout" custom={dir}>
          <motion.div
            key={i}
            style={{ position: "absolute", inset: 0 }}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1], delay: 0.18 } }}
            exit={{ opacity: 0, x: -dir * 60, transition: { duration: 0.25 } }}
          >
            <C />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          <motion.div
            key={`wipe-${i}`}
            className="wipe"
            initial={{ clipPath: dir > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }}
            animate={{ clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)", "inset(0 0 0 100%)"] }}
            transition={{ duration: 0.6, times: [0, 0.45, 1], ease: "easeInOut" }}
            style={{ display: i === 0 && secs === 0 ? "none" : "flex" }}
          >
            <span style={{ flex: 0.08 }} /><span style={{ flex: 1 }} /><span style={{ flex: 0.04 }} />
          </motion.div>
        </AnimatePresence>

        <div className="hud bottom">
          <span>{SCENES[i].title}</span>
          <div className="lap">
            {SCENES.map((s, k) => (
              <button key={k} aria-label={`Go to ${s.title}`} className={k === i ? "now" : k < i ? "done" : ""} onClick={() => go(k)} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="navbtn" aria-label="Previous" disabled={i === 0} onClick={() => go(i - 1)}>←</button>
            <button className="navbtn" aria-label="Next" disabled={i === SCENES.length - 1} onClick={() => go(i + 1)}>→</button>
          </div>
        </div>
        <div className="grain" />
        {black && <div onClick={() => setBlack(false)} style={{ position: "absolute", inset: 0, zIndex: 100, background: "#000" }} />}
      </div>
    </div>
  );
}
