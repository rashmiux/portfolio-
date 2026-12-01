"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./ScrambleText.module.css";

// Look-alike swaps per letter, so the jumble reads like "c#4x!ty", "cl@r!7y".
const LOOKALIKES: Record<string, string> = {
  a: "a4@^x",
  c: "c(<k{",
  i: "i!1|;",
  l: "l1|!#/",
  r: "r2?x7/",
  t: "t7+†f",
  y: "y7vj?",
};
const FALLBACK = "#!?*x4";
const FRAME_MS = 70;
const HOLD = 0.45; // share of the run spent purely jumbling before letters lock

const pick = (s: string) => s[Math.floor(Math.random() * s.length)];
const variant = (ch: string) => pick(LOOKALIKES[ch.toLowerCase()] ?? FALLBACK);

type Props = {
  text: string;
  /** Time (ms) from jumble to the fully resolved word. */
  duration?: number;
  /** Keep replaying while the word is on screen. */
  loop?: boolean;
  /** With `loop`, how long (ms) the real word stays readable between runs. */
  pause?: number;
};

/**
 * Cycles through jumbled look-alike variations of `text` (e.g. "c#4x!ty"),
 * then settles left to right into the real word. Plays whenever it scrolls
 * into view; with `loop` it repeats while visible and pauses when scrolled
 * away or the tab is hidden. Screen readers and reduced-motion users always
 * get the real word.
 */
export default function ScrambleText({
  text,
  duration = 1500,
  loop = false,
  pause = 3000,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const sizerRef = useRef<HTMLSpanElement>(null);
  const glyphsRef = useRef<HTMLSpanElement>(null);
  const letters = Array.from(text);
  const [display, setDisplay] = useState(letters);

  // A jumble wider than the real word is squeezed to fit, so it can never
  // collide with the words around it.
  useLayoutEffect(() => {
    const sizer = sizerRef.current;
    const glyphs = glyphsRef.current;
    if (!sizer || !glyphs) return;
    const ratio = sizer.offsetWidth / glyphs.scrollWidth;
    glyphs.style.transform = `translateX(-50%) scaleX(${Math.min(1, ratio)})`;
  }, [display]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = Array.from(text);
    let frameTimer: number | undefined;
    let pauseTimer: number | undefined;
    let inView = false;
    let running = false;

    const stop = () => {
      running = false;
      window.clearInterval(frameTimer);
      window.clearTimeout(pauseTimer);
      setDisplay(chars);
    };

    const play = () => {
      window.clearInterval(frameTimer);
      window.clearTimeout(pauseTimer);
      running = true;
      const start = performance.now();
      setDisplay(chars.map(variant));
      frameTimer = window.setInterval(() => {
        const progress = (performance.now() - start) / duration;
        const settle = Math.max(0, (progress - HOLD) / (1 - HOLD));
        const locked = Math.floor(settle * (chars.length + 1));
        if (locked < chars.length) {
          setDisplay(chars.map((ch, i) => (i < locked ? ch : variant(ch))));
          return;
        }
        window.clearInterval(frameTimer);
        setDisplay(chars);
        if (loop) pauseTimer = window.setTimeout(play, pause);
        else running = false;
      }, FRAME_MS);
    };

    // Runs only while on screen and the tab is visible; restarts fresh
    // with a jumble when either comes back.
    const update = () => {
      const active = inView && !document.hidden;
      if (active && !running) play();
      else if (!active && running) stop();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        // without loop, every re-entry replays once
        if (inView && !loop) play();
        else update();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", update);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.clearInterval(frameTimer);
      window.clearTimeout(pauseTimer);
    };
  }, [text, duration, loop, pause]);

  return (
    <span ref={ref} className={styles.wrap}>
      {/* sizer holds the real word's width so the headline never shifts;
          the jumble is centred over it */}
      <span ref={sizerRef} className={styles.sizer} aria-hidden="true">
        {text}
      </span>
      <span ref={glyphsRef} className={styles.glyphs} aria-hidden="true">
        {display.join("")}
      </span>
      <span className={styles.srOnly}>{text}</span>
    </span>
  );
}
