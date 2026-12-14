"use client";

import { useEffect } from "react";

type Counter = HTMLElement & { run?: number };

/**
 * Everything the page reveals on scroll. Keep in sync with the `.fx` rules in globals.css,
 * which hide these from first paint (the class is set by the gate script in layout.tsx).
 */
const REVEAL = "section .tag,section h2,section .lead,.stats>div,.rv";

/** Scroll reveals, stat counters, smooth in-page links and hero chip placement. */
export default function LandingFx() {
  useEffect(() => {
    const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T & Element>(s)] as T[];
    const html = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];
    html.classList.add("fx-live"); // tells the gate's failsafe that reveals are running

    // In-page links (#about, #contact, ...) scroll smoothly without putting the #id in the URL.
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    const onAnchorClick = (ev: MouseEvent) => {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      const a = (ev.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (id && !target) return;
      ev.preventDefault();
      const behavior: ScrollBehavior = still ? "auto" : "smooth";
      if (!target || id === "top") window.scrollTo({ top: 0, behavior });
      else target.scrollIntoView({ behavior, block: "start" });
    };
    document.addEventListener("click", onAnchorClick);
    cleanups.push(() => document.removeEventListener("click", onAnchorClick));

    const fillBars = (el: Element, delay = 0) =>
      el.querySelectorAll<HTMLElement>("s[data-w]").forEach((s) => {
        s.style.transitionDelay = `${delay + 0.25}s`;
        s.style.width = s.dataset.w + "%";
      });

    const counters = $$<Counter>("[data-n]");
    const countUp = (el: Counter) => {
      const n = +el.dataset.n!;
      const id = (el.run = (el.run || 0) + 1), t0 = performance.now(), dur = Math.min(1800, 700 + n * 8);
      const step = (t: number) => {
        if (el.run !== id) return;
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = String(Math.round(n * (1 - (1 - p) ** 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    // Reduced motion (or the gate's failsafe already gave up): show everything as-is.
    if (still || !html.classList.contains("fx")) {
      $$(REVEAL).forEach((el) => fillBars(el));
    } else {
      counters.forEach((el) => (el.textContent = "0"));

      // Reveal once, as each element scrolls into view. Elements that arrive together get a short
      // stagger in reading order, so a row of cards cascades instead of popping in at once.
      const io = new IntersectionObserver(
        (entries) => {
          const arriving = entries
            .filter((en) => en.isIntersecting)
            .map((en) => ({ el: en.target as HTMLElement, r: en.boundingClientRect }))
            .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
          arriving.forEach(({ el }, i) => {
            const d = Math.min(i, 6) * 0.08;
            el.style.setProperty("--d", `${d}s`);
            el.classList.add("in");
            fillBars(el, d);
            el.querySelectorAll<Counter>("[data-n]").forEach((c) => setTimeout(() => countUp(c), d * 1000 + 150));
            io.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );

      // Wait for the loading screen to lift, so the first reveals play where the visitor can see them.
      const start = () => $$(REVEAL).forEach((el) => io.observe(el));
      if (html.classList.contains("is-loading")) {
        const mo = new MutationObserver(() => {
          if (html.classList.contains("is-loading")) return;
          mo.disconnect();
          start();
        });
        mo.observe(html, { attributes: true, attributeFilter: ["class"] });
        cleanups.push(() => mo.disconnect());
      } else start();
      cleanups.push(() => io.disconnect());
    }

    // Hero fact cards sit at fixed points on the portrait, whatever its rendered size.
    const ph = document.querySelector<HTMLElement>(".photo")!;
    const chips = $$(".chip"), img = ph.querySelector("img")!;
    const place = () => {
      const vw = html.clientWidth, pr = ph.getBoundingClientRect(), PW = ph.clientWidth;
      const Wi = img.clientWidth, Hi = img.clientHeight, il = img.offsetLeft, it = img.offsetTop, m = vw < 700;
      const L: [number, number, string][] = m
        ? [[0.34, 0.5, "r"], [0.68, 0.66, "l"], [0.3, 0.84, "r"]] // below the face on phones
        : [[0.32, 0.12, "r"], [0.24, 0.4, "r"], [0.16, 0.68, "r"]];
      // On the two-column layout the badges may reach into the column gap, but never over the hero text.
      const minX = m ? -pr.left + 8 : -20, maxX = vw - pr.left - 8;
      chips.forEach((c, i) => {
        const [fx, fy, side] = L[i], cw = c.offsetWidth, ch = c.offsetHeight;
        let x = il + Wi * fx - (side == "r" ? cw : 0);
        const y = it + Hi * fy - ch / 2;
        if (m) x = side == "r" ? Math.max(4, Math.min(x, PW - cw - 4)) : Math.min(PW - cw - 4, x);
        x = Math.max(minX, Math.min(x, maxX - cw));
        c.style.left = x + "px";
        c.style.top = y + "px";
      });
    };
    const pro = new ResizeObserver(place);
    pro.observe(ph);
    if (img.complete) place();
    else img.addEventListener("load", place);
    cleanups.push(() => {
      pro.disconnect();
      img.removeEventListener("load", place);
    });

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
