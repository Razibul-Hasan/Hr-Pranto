"use client";

import { useEffect } from "react";

type Rv = { el: HTMLElement; dx: number; dy: number; off: number; bars: HTMLElement[] };
type Counter = HTMLElement & { run?: number };

/** Scroll-scrubbed reveals, parallax, stat counters and hero chip placement for the landing page. */
export default function LandingFx() {
  useEffect(() => {
    const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T & Element>(s)] as T[];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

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

    $$(".hero-txt>*,section .tag,section h2,section .lead,.stats>div").forEach((el) => el.classList.add("rv"));
    $$(".tl>.job,.minor>.job:first-child,.about>.frame").forEach((el) => el.classList.add("fl"));
    $$(".minor>.job:last-child,.about>div:not(.frame),.cgrid>.card").forEach((el) => el.classList.add("fr"));

    const rvs: Rv[] = $$(".rv").map((el) => {
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      return {
        el,
        dx: el.classList.contains("fl") ? -90 : el.classList.contains("fr") ? 90 : 0,
        dy: el.matches(".fl,.fr") ? 0 : 70,
        off: (el.matches(".skills>.card,.imp>.card,.edu>.ed,.stats>div") ? sib % 4 : 0) * 0.12,
        bars: $$<HTMLElement>("s[data-w]").filter((s) => el.contains(s)),
      };
    });
    const fill = (o: Rv, on: boolean) => o.bars.forEach((s) => (s.style.width = on ? s.dataset.w + "%" : "0"));

    const ht = document.querySelector<HTMLElement>(".hero-txt")!;
    const ph = document.querySelector<HTMLElement>(".photo")!;
    const hs = $$("section h2");
    let tick = 0;
    const scrub = () => {
      tick = 0;
      const vh = innerHeight, y = scrollY;
      for (const o of rvs) {
        const r = o.el.getBoundingClientRect();
        if (r.top > vh * 1.2 || r.bottom < -vh * 0.5) {
          if (r.top > vh) o.el.style.opacity = "0";
          continue;
        }
        let p = (vh - r.top) / (vh * 0.42) - o.off;
        p = Math.max(0, Math.min(1, p));
        const e = 1 - (1 - p) ** 3;
        o.el.style.opacity = String(e);
        o.el.style.transform = `translate(${o.dx * (1 - e)}px,${o.dy * (1 - e)}px)`;
        fill(o, p > 0.7);
      }
      if (y < vh * 1.2) {
        ht.style.translate = `0 ${y * 0.35}px`;
        ht.style.opacity = String(Math.max(0, 1 - y / (vh * 0.8)));
        ph.style.translate = `0 ${y * 0.15}px`;
      }
      hs.forEach((h) => {
        const r = h.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        h.style.translate = `${((r.top + r.height / 2) / vh - 0.5) * -80}px 0`;
      });
    };
    if (still) {
      rvs.forEach((o) => fill(o, true));
    } else {
      const onScroll = () => {
        if (!tick) {
          tick = 1;
          requestAnimationFrame(scrub);
        }
      };
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("resize", scrub);
      scrub();
      cleanups.push(() => {
        removeEventListener("scroll", onScroll);
        removeEventListener("resize", scrub);
      });
    }

    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          const el = en.target as Counter, n = +el.dataset.n!;
          if (!en.isIntersecting) {
            el.run = 0;
            if (!still) el.textContent = "0";
            return;
          }
          if (still) {
            el.textContent = String(n);
            return;
          }
          const id = (el.run = (el.run || 0) + 1), t0 = performance.now(), dur = Math.min(1600, 500 + n * 8);
          const step = (t: number) => {
            if (el.run !== id) return;
            const p = Math.min(1, (t - t0) / dur);
            el.textContent = String(Math.floor(n * p));
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = String(n);
          };
          requestAnimationFrame(step);
        }),
      { threshold: 0.6 },
    );
    $$("[data-n]").forEach((el) => cio.observe(el));
    cleanups.push(() => cio.disconnect());

    const chips = $$(".chip"), img = ph.querySelector("img")!;
    const place = () => {
      const vw = document.documentElement.clientWidth, pr = ph.getBoundingClientRect(), PW = ph.clientWidth;
      const Wi = img.clientWidth, Hi = img.clientHeight, il = img.offsetLeft, it = img.offsetTop, m = vw < 700;
      const L: [number, number, string][] = m
        ? [[0.3, 0.3, "r"], [0.66, 0.54, "l"], [0.2, 0.74, "r"]]
        : [[0.32, 0.12, "r"], [0.24, 0.4, "r"], [0.16, 0.68, "r"]];
      const minX = -pr.left + 8, maxX = vw - pr.left - 8;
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
