"use client";

import { useEffect, useRef } from "react";

/**
 * Loading screen in the site's own palette: a light, full-screen headline reel.
 * One giant word per beat (the HR pipeline) in navy and the accent blue, a real
 * progress counter that waits for fonts and assets, an accent-blue flash at 100%
 * (everything on it turns white together), then the screen lifts away.
 *
 * Runs on the browser's own Web Animations API (no animation library), and only
 * once per browser session: the gate script in layout.tsx skips it on reloads.
 */

const MIN_MS = 1900; // long enough to read the reel
const WORDS = ["Screen.", "Interview.", "Hire.", "Onboard.", "Keep."];
// Navy ink and the accent blue, as in the hero name. Both pass WCAG AA on the cream background.
const COLORS = ["var(--ink)", "var(--accent)", "var(--ink)", "var(--accent)", "var(--ink)"];
const SEEN_KEY = "mip-pl";

const POWER4_OUT = "cubic-bezier(0.165, 0.84, 0.44, 1)";
const POWER4_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";

export default function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const underRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const under = underRef.current;
    const word = wordRef.current;
    if (!root || !under || !word) return;
    const html = document.documentElement;

    // While loading, keep the page pinned to the top (the scrollbar stays visible, so no layout jump).
    // "instant" matters: the page has smooth scrolling, which would otherwise let it drift while pinned.
    const pin = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const hide = () => {
      window.removeEventListener("scroll", pin);
      root.style.display = "none";
      under.style.display = "none";
      html.classList.remove("is-loading");
    };

    // Reduced motion, or already seen this session: no loader at all.
    if (!html.classList.contains("js-anim")) {
      hide();
      return;
    }

    window.addEventListener("scroll", pin, { passive: true });

    // React (dev / StrictMode) mounts effects twice. Anything async below must stop when this
    // run is cleaned up, otherwise two copies fight over the same DOM and the words flicker.
    let cancelled = false;
    let raf = 0;
    const timers: number[] = [];
    const anims: Animation[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    let p = 0;
    let wordIdx = -1;

    // Words hard-cut with a small scale "pop". Opacity never drops, so nothing blinks.
    const showWord = (i: number, pop: boolean) => {
      word.textContent = WORDS[i];
      word.style.color = COLORS[i];
      if (!pop) return;
      anims.push(
        word.animate(
          [{ transform: "translateY(6%) scale(1.12)" }, { transform: "none" }],
          { duration: 200, easing: POWER4_OUT },
        ),
      );
    };

    const render = () => {
      if (countRef.current) countRef.current.textContent = String(Math.round(p));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p / 100})`;
      const idx = Math.min(WORDS.length - 1, Math.floor(p / 20));
      if (idx !== wordIdx) {
        const first = wordIdx === -1;
        wordIdx = idx;
        showWord(idx, !first);
      }
    };

    // Tween p from `from` to `to` over `ms`, then call `done`.
    const tween = (from: number, to: number, ms: number, ease: (t: number) => number, done?: () => void) => {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const step = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - t0) / ms);
        p = from + (to - from) * ease(t);
        render();
        if (t < 1) raf = requestAnimationFrame(step);
        else done?.();
      };
      raf = requestAnimationFrame(step);
    };

    // The server-rendered first word stays hidden until the real font is ready, then appears
    // in place (no fallback-font flash, no fade-out/fade-in blink).
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fonts, new Promise<void>((res) => later(res, 800))]).then(() => {
      if (!cancelled) requestAnimationFrame(() => (word.style.visibility = "visible"));
    });

    render();
    tween(0, 88, 1800, (t) => t);

    const loaded = new Promise<void>((res) => {
      if (document.readyState === "complete") res();
      else window.addEventListener("load", () => res(), { once: true });
    });
    const minTime = new Promise<void>((res) => later(res, MIN_MS));
    const cap = new Promise<void>((res) => later(res, 6000)); // never hang on a slow asset

    const finish = () => {
      if (cancelled) return;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}

      // punch: flash to the accent blue (CSS flips every text colour to white), hold, then lift both curtains
      root.classList.add("pl-done");
      anims.push(word.animate([{ color: "#ffffff" }], { duration: 120, fill: "forwards", easing: "linear" }));

      const lift = (el: HTMLElement, delay: number) => {
        const a = el.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], {
          duration: 900,
          delay,
          easing: POWER4_IN_OUT,
          fill: "forwards",
        });
        anims.push(a);
        return a;
      };
      lift(root, 520);
      lift(under, 620).finished.then(() => !cancelled && hide(), () => {});
      later(() => html.classList.remove("is-loading"), 520 + 450);
    };

    Promise.race([Promise.all([loaded, fonts, minTime]), cap]).then(() => {
      if (cancelled) return;
      tween(p, 100, 400, (t) => 1 - (1 - t) * (1 - t), finish);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.cancel());
      window.removeEventListener("scroll", pin);
    };
  }, []);

  return (
    <>
      {/* navy curtain sits behind and lifts a beat later */}
      <div ref={underRef} data-preloader-under aria-hidden className="preloader-curtain" />
      <div
        ref={rootRef}
        data-preloader
        role="status"
        aria-live="polite"
        aria-label="Loading the portfolio"
        className="preloader-curtain"
      >
        <div className="pl-top">
          {/* eslint-disable-next-line @next/next/no-img-element -- same logo file as the header, already cached */}
          <p className="pl-logo"><span className="logo-mark"><img src="/logo-mark.webp" width={123} height={192} alt="" /></span>Mohshin Imam Pranto</p>
          <p className="pl-sub">HR Generalist</p>
        </div>

        <div className="pl-mid" aria-hidden>
          <p ref={wordRef} className="pl-word" style={{ color: COLORS[0], visibility: "hidden" }}>
            {WORDS[0]}
          </p>
        </div>

        <div className="pl-bot">
          <div className="pl-row">
            <p className="pl-sub">loading the rulebook…</p>
            <p className="pl-count">
              <span ref={countRef}>0</span>
              <em>%</em>
            </p>
          </div>
          <div className="pl-track">
            <span ref={barRef} />
          </div>
        </div>
      </div>
    </>
  );
}
