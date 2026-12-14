"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Loading screen: a dark, full-screen headline reel. One giant word per beat
 * (the HR pipeline), a real progress counter that waits for fonts and assets,
 * a neon-blue flash at 100%, then the screen lifts away.
 */

const MIN_MS = 1900; // long enough to read the reel
const WORDS = ["Screen.", "Interview.", "Hire.", "Onboard.", "Keep."];
const COLORS = ["#eef4ff", "#62c6ff", "#eef4ff", "#8fe3ff", "#3d8bff"];

export default function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const underRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const under = underRef.current;
    if (!root || !under) return;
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

    // Reduced motion (or animation gate off): no loader at all.
    if (!html.classList.contains("js-anim")) {
      hide();
      return;
    }

    window.addEventListener("scroll", pin, { passive: true });

    // React (dev / StrictMode) mounts effects twice. Anything async below must stop when this
    // run is cleaned up, otherwise two copies fight over the same DOM and the words flicker.
    let cancelled = false;

    const ctx = gsap.context(() => {
      const o = { p: 0 };
      let wordIdx = -1;
      let finished = false;

      // Words hard-cut with a small scale "pop". Opacity never drops, so nothing blinks.
      const showWord = (i: number, pop = true) => {
        const el = wordRef.current;
        if (!el) return;
        el.textContent = WORDS[i];
        el.style.color = COLORS[i];
        if (!pop) return;
        gsap.fromTo(
          el,
          { scale: 1.12, yPercent: 6 },
          { scale: 1, yPercent: 0, duration: 0.2, ease: "power4.out", overwrite: true }
        );
      };

      // The server-rendered first word stays hidden until the real font is ready, then appears
      // in place (no fallback-font flash, no fade-out/fade-in blink).
      const revealFirst = () => {
        if (wordRef.current) wordRef.current.style.visibility = "visible";
      };
      Promise.race([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise<void>((res) => setTimeout(res, 800)),
      ]).then(() => {
        if (!cancelled) requestAnimationFrame(revealFirst);
      });

      const render = () => {
        if (countRef.current) countRef.current.textContent = String(Math.round(o.p));
        if (barRef.current) barRef.current.style.transform = `scaleX(${o.p / 100})`;
        const idx = Math.min(WORDS.length - 1, Math.floor(o.p / 20));
        if (idx !== wordIdx) {
          const first = wordIdx === -1;
          wordIdx = idx;
          showWord(idx, !first);
        }
      };

      render();
      gsap.to(o, { p: 88, duration: 1.8, ease: "none", onUpdate: render });

      const loaded = new Promise<void>((res) => {
        if (document.readyState === "complete") res();
        else window.addEventListener("load", () => res(), { once: true });
      });
      const fonts = document.fonts?.ready ?? Promise.resolve();
      const minTime = new Promise<void>((res) => setTimeout(res, MIN_MS));
      const cap = new Promise<void>((res) => setTimeout(res, 6000)); // never hang on a slow asset

      Promise.race([Promise.all([loaded, fonts, minTime]), cap]).then(() => {
        if (cancelled || finished) return;
        finished = true;
        gsap.killTweensOf(o);
        gsap.to(o, {
          p: 100,
          duration: 0.4,
          ease: "power2.out",
          onUpdate: render,
          onComplete: () => {
            const tl = gsap.timeline({ onComplete: hide });
            // punch: flash to neon blue, hold, then lift both curtains
            tl.to(root, { backgroundColor: "#2f6dff", duration: 0.12, ease: "none" })
              .to(wordRef.current, { color: "#ffffff", textShadow: "0 0 40px #8fe3ff, 0 0 90px #62c6ff", duration: 0.12, ease: "none" }, "<")
              .to({}, { duration: 0.4 })
              .to(root, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "lift")
              .to(under, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "lift+=0.1")
              .call(() => html.classList.remove("is-loading"), [], "lift+=0.45");
          },
        });
      });
    });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", pin);
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* glowing sky-blue curtain sits behind and lifts a beat later */}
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
          <p className="pl-logo"><b>MIP</b>M.I. PRANTO</p>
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
