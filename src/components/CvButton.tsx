"use client";

import { useEffect, useRef, type MouseEvent } from "react";

/*
 * "Nervous catcher" download button.
 * Animation and sound design adapted from StickMan by Ahmed Shamim (https://stick-man-ui.vercel.app/),
 * re-drawn in this site's palette. A stick figure stands on the button, misjudges a falling résumé,
 * gets squashed, staggers, and shoves it into the button; then the real PDF downloads.
 * Every frame is derived from elapsed time, so a background tab can never queue up late gags.
 */

type Pt = [number, number];
type Key = [time: number, pose: string, x: number, y: number, alpha: number];
type Pose = { points: Pt[]; x: number; y: number; alpha: number };

const DURATION = 9.5; // seconds of animation
const DELIVER_AT = 6.7; // the file is in the button: start the real download
const GROUND = 328; // scene y the figure stands on; mapped to the button's top edge
const ANCHOR_X = 500; // scene x mapped to the button's right edge

// Each pose: head, neck, hip, left elbow/hand, right elbow/hand, knees/feet.
const POSES: Record<string, Pt[]> = {
  peek: [[-5,-42],[-3,-31],[0,-15],[-13,-24],[-18,-40],[8,-22],[15,-39],[-10,-8],[-16,0],[7,-8],[15,0]],
  stand: [[0,-67],[0,-56],[0,-29],[-8,-43],[-8,-31],[9,-43],[10,-32],[-5,-14],[-10,0],[6,-14],[11,0]],
  ready: [[0,-68],[0,-56],[0,-29],[-19,-49],[-28,-65],[19,-49],[28,-65],[-9,-14],[-17,0],[9,-14],[17,0]],
  left: [[-6,-67],[-4,-55],[0,-28],[-22,-48],[-29,-65],[14,-47],[25,-64],[-15,-17],[-26,0],[6,-13],[17,0]],
  right: [[6,-67],[4,-55],[0,-28],[-14,-47],[-25,-64],[22,-48],[29,-65],[-6,-13],[-17,0],[15,-17],[26,0]],
  confident: [[0,-70],[0,-58],[0,-30],[-20,-56],[-27,-72],[20,-56],[27,-72],[-8,-15],[-17,0],[8,-15],[17,0]],
  panic: [[0,-63],[0,-51],[0,-26],[-21,-60],[-24,-82],[21,-60],[24,-82],[-16,-14],[-26,0],[16,-14],[26,0]],
  squashed: [[0,-13],[0,-9],[0,-5],[-12,-7],[-20,-5],[12,-7],[20,-5],[-19,-5],[-30,0],[19,-5],[30,0]],
  lift: [[0,-39],[0,-28],[0,-15],[-22,-22],[-23,-46],[22,-22],[23,-46],[-16,-8],[-25,0],[16,-8],[25,0]],
  carry: [[0,-55],[0,-43],[0,-24],[-25,-39],[-24,-67],[25,-39],[24,-67],[-11,-12],[-18,0],[11,-12],[18,0]],
  stepL: [[-3,-54],[-2,-42],[0,-24],[-27,-38],[-26,-66],[23,-38],[22,-66],[-14,-14],[-24,0],[8,-9],[15,-3]],
  stepR: [[3,-54],[2,-42],[0,-24],[-23,-38],[-22,-66],[27,-38],[26,-66],[-8,-9],[-15,-3],[14,-14],[24,0]],
  push: [[9,-57],[7,-45],[13,-26],[-12,-49],[-33,-63],[-7,-38],[-32,-51],[0,-14],[-14,0],[22,-14],[29,0]],
  spent: [[-8,-49],[-3,-37],[3,-23],[-12,-23],[-15,-14],[8,-23],[12,-13],[-5,-11],[-13,0],[12,-11],[20,0]],
  proud: [[0,-64],[0,-52],[0,-27],[-12,-39],[-13,-28],[14,-48],[18,-62],[-6,-14],[-13,0],[7,-14],[14,0]],
};

const KEYS: Key[] = [
  [0,"peek",402,335,0],[.25,"peek",420,328,1],[.55,"stand",448,328,1],
  [.85,"ready",467,328,1],[1.18,"left",447,328,1],[1.40,"ready",447,328,1],
  [1.75,"right",500,328,1],[1.95,"ready",500,328,1],
  [2.20,"left",476,328,1],[2.45,"confident",484,328,1],
  [2.85,"confident",484,328,1],[3.08,"panic",484,328,1],
  [3.22,"panic",484,328,1],[3.36,"squashed",484,328,1],
  [4.05,"squashed",484,328,1],[4.45,"lift",484,328,1],
  [4.85,"carry",484,328,1],[5.15,"stepL",476,328,1],
  [5.43,"stepR",465,328,1],[5.71,"stepL",454,328,1],
  [5.98,"stepR",443,328,1],[6.22,"carry",437,328,1],
  [6.52,"push",437,328,1],[6.82,"spent",443,328,1],
  [7.24,"spent",443,328,1],[7.52,"proud",443,328,1],
  [8.92,"proud",443,328,1],[9.45,"peek",408,337,0],
];

// Foley cues: [seconds, sound]
const CUES: [number, string][] = [
  [.48,"step"],[.78,"step"],[1.14,"scuff"],[1.62,"scuff"],[2.12,"scuff"],
  [2.9,"air"],[3.36,"heavy"],[4.16,"strain"],[4.95,"step"],[5.23,"step"],
  [5.51,"step"],[5.79,"step"],[6.3,"scuff"],[6.72,"land"],
];

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const interval = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

function poseAt(t: number): Pose {
  let a = KEYS[0], b = KEYS[1];
  for (let i = 0; i < KEYS.length - 1; i++) { a = KEYS[i]; b = KEYS[i + 1]; if (t <= b[0]) break; }
  const f = smooth(interval(t, a[0], b[0]));
  const points = POSES[a[1]].map((p, i) => p.map((v, j) => mix(v, POSES[b[1]][i][j], f)) as Pt);
  const shake = t > 4.05 && t < 4.85 ? Math.sin(t * 65) * .7 : 0;
  return { points, x: mix(a[2], b[2], f) + shake, y: mix(a[3], b[3], f), alpha: mix(a[4], b[4], f) };
}

const limbPath = (a: Pt, b: Pt, c: Pt, bend = 1) =>
  `M${a} Q${(a[0] + b[0]) / 2 + bend} ${(a[1] + b[1]) / 2} ${b} Q${(b[0] + c[0]) / 2 - bend} ${(b[1] + c[1]) / 2} ${c}`;

function fileAt(t: number, p: Pose) {
  // The file hovers long enough for the catcher to overthink its landing...
  if (t < 2.85) return { x: 484 + Math.sin(t * 4) * 8, y: 60 + smooth(interval(t, .7, 2.85)) * 33, angle: Math.sin(t * 4) * 5 };
  // ...then drops, landing on him.
  if (t < 3.36) { const f = interval(t, 2.85, 3.36); return { x: 484, y: 93 + 177 * f * f, angle: 0 }; }
  if (t < 4.05) return { x: 484, y: 270, angle: 0 };
  if (t < 6.22) { const hand = p.points[4]; return { x: p.x + hand[0] + 24, y: p.y + hand[1] - 56, angle: t > 4.85 ? Math.sin(t * 13) * 4 : 0 }; }
  // One final shove down into the button, behind its top edge.
  const f = smooth(interval(t, 6.22, 6.78));
  return { x: mix(437, 355, f), y: mix(205, GROUND + 14, f) - Math.sin(f * Math.PI) * 25, angle: Math.sin(f * Math.PI) * -18 };
}

const SCENE = `
<svg viewBox="0 0 640 380" fill="none" overflow="visible">
<defs><clipPath id="sm-file-clip"><rect x="-2000" y="-2000" width="4640" height="${2000 + GROUND}"/></clipPath></defs>
<g data-person opacity="0" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path data-cape fill="var(--sm-cape)" stroke="var(--sm-cape-line)" stroke-width="1.5"/><path data-cape-fold stroke="var(--sm-cape-line)" stroke-width="1"/>
<path data-body stroke-width="3"/><path data-arm-left stroke-width="2.5"/><path data-arm-right stroke-width="2.8"/>
<path data-leg-left stroke-width="2.8"/><path data-leg-right stroke-width="2.5"/>
<path data-foot-left fill="currentColor" stroke-width="1.3"/><path data-foot-right fill="currentColor" stroke-width="1.3"/>
<path data-palm-left fill="var(--sm-bg)" stroke-width="1.5"/><path data-palm-right fill="var(--sm-bg)" stroke-width="1.5"/>
<g data-head-group><circle data-head r="12" fill="var(--sm-bg)" stroke-width="2.5"/><g data-face><path data-eyes stroke-width="2.1"/><path data-brows stroke-width="1.4"/><path data-mouth stroke-width="1.4"/><path data-cheeks d="M-8 3l2 1m10-1 2 1" stroke="var(--sm-cheek)" stroke-width="2.3" opacity="0"/></g></g>
<g data-thumb opacity="0" stroke-width="1.2"><path d="M-3 2V-6L1-11V-18Q1-21 4-20Q7-19 6-15L5-10H12Q15-10 14-6L12 1Q12 3 9 3H1L-3 2Z" fill="currentColor" stroke="currentColor"/><path d="M0-5V1M7-6H12" stroke="var(--sm-bg)"/></g>
<path data-sweat opacity="0" stroke-width="1.3"/><path data-effort opacity="0" stroke-width="1.2"/>
</g>
<g clip-path="url(#sm-file-clip)"><g data-file opacity="0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M-24 0H9l15 15v41h-48z" fill="var(--sm-bg)"/><path d="M9 0v15h15M-13 31H12M-13 39H4"/>
<text x="-18" y="25" font-size="8" font-weight="700" fill="var(--sm-accent)" stroke="none" font-family="sans-serif">CV</text>
</g></g>
<g data-impact opacity="0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m-35-9-8-5m8 13-10 2m80-10 8-5m-8 13 10 2"/></g>
</svg>`;

/** Procedural foley: every sound is synthesised with Web Audio, created only after the click. */
class Foley {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private voices = new Set<AudioScheduledSourceNode>();

  start() {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx ??= new Ctx();
    if (!this.master) {
      this.master = this.ctx.createGain();
      this.master.gain.value = 1.6;
      this.master.connect(this.ctx.destination);
    }
    this.ctx.resume().catch(() => {});
  }

  close() {
    for (const v of this.voices) try { v.stop(); } catch {}
    this.voices.clear();
    this.ctx?.close().catch(() => {});
    this.ctx = null;
    this.master = null;
  }

  private layer(duration: number, volume: number, frequency: number, end = frequency,
    { noise = true, q = .7, attack = .004, pulse = 0 } = {}) {
    const c = this.ctx, master = this.master;
    if (!c || !master || c.state !== "running") return;
    const at = c.currentTime, g = c.createGain(), f = c.createBiquadFilter();
    let s: AudioScheduledSourceNode;
    if (noise) {
      const src = c.createBufferSource();
      const b = c.createBuffer(1, Math.ceil(c.sampleRate * duration), c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        const t = i / c.sampleRate;
        d[i] = (Math.random() * 2 - 1) * (pulse ? .3 + .7 * Math.sin(t * pulse * Math.PI) ** 2 : 1);
      }
      src.buffer = b;
      s = src;
    } else {
      const osc = c.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, at);
      osc.frequency.exponentialRampToValueAtTime(end, at + duration);
      s = osc;
    }
    f.type = noise ? "bandpass" : "lowpass";
    f.Q.value = q;
    f.frequency.setValueAtTime(noise ? frequency : 1800, at);
    if (noise) f.frequency.exponentialRampToValueAtTime(end, at + duration);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(volume, at + Math.min(attack, duration * .4));
    g.gain.exponentialRampToValueAtTime(.0001, at + duration);
    s.connect(f).connect(g).connect(master);
    this.voices.add(s);
    s.onended = () => { this.voices.delete(s); s.disconnect(); f.disconnect(); g.disconnect(); };
    s.start(at);
    s.stop(at + duration);
  }

  play(name: string) {
    const thud = (v = .22) => { this.layer(.16, v, 95, 42, { noise: false }); this.layer(.065, v * .6, 320); };
    switch (name) {
      case "step": this.layer(.055, .075, 520); break;
      case "scuff": this.layer(.14, .10, 950, 450, { pulse: 35 }); break;
      case "strain": this.layer(.38, .065, 260, 430, { q: 5, pulse: 27 }); this.layer(.3, .05, 850, 550, { pulse: 40 }); break;
      case "land": thud(); break;
      case "heavy": thud(.32); this.layer(.25, .10, 180, 80); break;
      case "air": this.layer(.40, .12, 700, 2400, { attack: .14 }); break;
    }
  }
}

const DOWNLOAD_ICON = '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>';
const CHECK_ICON = '<path d="m5 12 5 5 9-10"/>';

type Props = {
  href: string;
  fileName?: string;
  label?: string;
  className?: string;
  /** Colours for the figure: "light" for light backgrounds, "dark" for navy sections. */
  tone?: "light" | "dark";
};

export default function CvButton({
  href,
  fileName = "Mohshin-Imam-Pranto-Resume.pdf",
  label = "Get Resume / CV",
  className = "",
  tone = "light",
}: Props) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);
  const liveRef = useRef<HTMLSpanElement>(null);
  const state = useRef({ running: false, delivered: false, raf: 0, reset: 0, stage: null as HTMLDivElement | null, foley: null as Foley | null });

  useEffect(() => {
    const s = state.current;
    const stop = () => {
      cancelAnimationFrame(s.raf);
      clearTimeout(s.reset);
      s.stage?.remove();
      s.stage = null;
      s.foley?.close();
      s.foley = null;
      s.running = false;
    };
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, []);

  const save = () => {
    const a = document.createElement("a");
    a.href = href;
    a.download = fileName;
    document.body.append(a);
    a.click();
    a.remove();
  };

  const setIcon = (path: string) => { if (iconRef.current) iconRef.current.innerHTML = path; };
  const announce = (text: string) => { if (liveRef.current) liveRef.current.textContent = text; };

  const deliver = () => {
    const s = state.current;
    if (s.delivered) return;
    s.delivered = true;
    save();
    announce("Résumé download started.");
  };

  const finish = () => {
    const s = state.current, btn = btnRef.current;
    s.running = false;
    cancelAnimationFrame(s.raf);
    s.stage?.remove();
    s.stage = null;
    if (!btn) return;
    btn.classList.remove("is-running");
    btn.classList.add("is-done");
    btn.removeAttribute("aria-busy");
    btn.style.transform = "";
    if (fillRef.current) fillRef.current.style.transform = "scaleX(1)";
    if (labelRef.current) labelRef.current.textContent = "Downloaded";
    setIcon(CHECK_ICON);
    if (iconRef.current) iconRef.current.style.display = "";
    s.reset = window.setTimeout(() => {
      btn.classList.remove("is-done");
      btn.style.minWidth = "";
      if (fillRef.current) fillRef.current.style.transform = "scaleX(0)";
      if (labelRef.current) labelRef.current.textContent = label;
      setIcon(DOWNLOAD_ICON);
    }, 2600);
  };

  const start = () => {
    const s = state.current, btn = btnRef.current;
    if (!btn) return;
    clearTimeout(s.reset);
    s.running = true;
    s.delivered = false;
    btn.style.minWidth = `${btn.getBoundingClientRect().width}px`; // label changes must not resize it
    btn.classList.remove("is-done");
    btn.classList.add("is-running");
    btn.setAttribute("aria-busy", "true");
    setIcon(DOWNLOAD_ICON);
    announce("Preparing your résumé.");

    // Sound needs a user gesture, which this click is.
    try { (s.foley ??= new Foley()).start(); } catch { s.foley = null; }

    const stage = document.createElement("div");
    stage.className = `sm-stage sm-${tone}`;
    stage.setAttribute("aria-hidden", "true");
    stage.innerHTML = SCENE.replaceAll("sm-file-clip", `sm-file-clip-${Math.random().toString(36).slice(2)}`);
    document.body.append(stage);
    s.stage = stage;

    const q = <T extends Element = SVGElement>(sel: string) => stage.querySelector(sel) as T;
    const el = {
      person: q("[data-person]"), file: q("[data-file]"), impact: q("[data-impact]"),
      headGroup: q("[data-head-group]"), head: q("[data-head]"), face: q("[data-face]"),
      eyes: q("[data-eyes]"), brows: q("[data-brows]"), mouth: q("[data-mouth]"), cheeks: q("[data-cheeks]"),
      thumb: q("[data-thumb]"), sweat: q("[data-sweat]"), effort: q("[data-effort]"),
      cape: q("[data-cape]"), capeFold: q("[data-cape-fold]"), body: q("[data-body]"),
      armL: q("[data-arm-left]"), armR: q("[data-arm-right]"), legL: q("[data-leg-left]"), legR: q("[data-leg-right]"),
      palmL: q("[data-palm-left]"), palmR: q("[data-palm-right]"), footL: q("[data-foot-left]"), footR: q("[data-foot-right]"),
    };
    const set = (e: Element, k: string, v: string | number) => e.setAttribute(k, String(v));

    const render = (t: number) => {
      // Keep the scene pinned to the button, even if the page scrolls or resizes mid-gag.
      const r = btn.getBoundingClientRect(), k = r.height / 48;
      // Full-width (mobile) buttons: stage the gag at the right third instead of the far edge,
      // and never let the file and dust overshoot the viewport.
      const edge = Math.min(r.width > 260 ? r.left + r.width * 0.78 : r.right, innerWidth - 30 * k);
      stage.style.transform = `translate(${edge - ANCHOR_X * k}px,${r.top - GROUND * k}px) scale(${k})`;

      const p = poseAt(t), v = p.points;
      const approval = smooth(interval(t, 7.28, 7.60)) * (1 - smooth(interval(t, 8.92, 9.14)));
      const tilt = t < 2.85 ? -9 : t < 3.36 ? 0 : t < 6.7 ? 7 : mix(13, -8, smooth(interval(t, 7.24, 7.6)));
      set(el.headGroup, "transform", `rotate(${tilt} ${v[0][0]} ${v[0][1]})`);
      set(el.thumb, "opacity", approval);
      set(el.thumb, "transform", `translate(${v[6][0]} ${v[6][1]}) scale(${.8 + .2 * approval})`);
      set(el.person, "transform", `translate(${p.x} ${p.y})`);
      set(el.person, "opacity", p.alpha);
      set(el.head, "cx", v[0][0]);
      set(el.head, "cy", v[0][1]);

      const neck = v[1], hip = v[2];
      // The cape trails the previous position, then settles with a diminishing flick.
      const prev = poseAt(Math.max(0, t - .14)), drift = clamp((prev.x - p.x) * 1.4, -13, 13);
      const flutter = Math.sin(t * 8 - 1) * (t > 4.05 && t < 6.7 ? 3 : 1.3);
      const tail = hip[0] - 24 + drift;
      set(el.cape, "d", `M${neck[0] - 2} ${neck[1] + 2} Q${neck[0] - 16 + drift} ${neck[1] + 8} ${tail} ${hip[1] + 8 + flutter} Q${tail + 8} ${hip[1] + 5} ${tail + 12} ${hip[1] + 12} Q${hip[0] - 3} ${hip[1] + 8} ${neck[0] + 3} ${neck[1] + 3} Z`);
      set(el.capeFold, "d", `M${neck[0] - 4} ${neck[1] + 7} Q${hip[0] - 12 + drift / 2} ${hip[1] - 2} ${tail + 10} ${hip[1] + 7 + flutter / 2}`);
      set(el.body, "d", `M${neck} Q${neck[0] + 4} ${(neck[1] + hip[1]) / 2} ${hip}`);
      set(el.armL, "d", limbPath(neck, v[3], v[4], -2));
      set(el.armR, "d", limbPath(neck, v[5], v[6], 2));
      set(el.legL, "d", limbPath(hip, v[7], v[8], -1.8));
      set(el.legR, "d", limbPath(hip, v[9], v[10], 1.8));
      for (const [palm, foot, hand, toe, dir] of [[el.palmL, el.footL, v[4], v[8], -1], [el.palmR, el.footR, v[6], v[10], 1]] as const) {
        set(palm, "d", `M${hand[0] - 3} ${hand[1] + 2} q-2 -5 1 -5 q2 -1 3 2 l2 -1 q3 1 0 4 q-3 2 -6 0`);
        set(palm, "opacity", dir === 1 ? 1 - approval : 1);
        set(foot, "d", `M${toe[0] - dir * 2} ${toe[1] - 3} q${dir * 4} -1 ${dir * 8} 2 q${dir * 2} 2 -1 2 h${-dir * 9} Z`);
      }

      const surprised = t > 2.92 && t < 3.4, strained = t >= 3.4 && t < 6.7, embarrassed = t >= 6.7;
      set(el.face, "transform", `translate(${v[0][0]} ${v[0][1] + (t < 2.92 ? -2 : 0)})`);
      set(el.eyes, "d", strained ? "M-6 -2l3 2-3 1 M3 -2l-3 2 3 1" : surprised ? "M-5 -3v3 M2 -3v3" : "M-5 -1v.8 M2 -1v.8");
      set(el.brows, "d", surprised ? "M-8 -6q3 -3 5 -1 M0 -7q3 -2 5 1" : strained ? "M-8 -5l5 2 M0 -3l5 -2" : embarrassed ? "M-8 -4q3 -2 5 0 M0 -5l5 2" : "M-8 -5q3 -2 5 0 M0 -6q3 -1 5 1");
      set(el.mouth, "d", surprised ? "M-2 4q-3 0 -2 4q2 3 4 0q1 -4 -2 -4Z" : strained ? "M-5 6q4 -5 8 0l-1 2h-6Z" : embarrassed ? `M-5 5q4 ${mix(-1, 5, approval)} 8 -1` : "M-4 5q3 2 6 -1");
      set(el.cheeks, "opacity", embarrassed ? .65 : 0);
      set(el.sweat, "opacity", surprised || (strained && t > 4.1) ? .85 : 0);
      set(el.sweat, "d", `M${v[0][0] + 16} ${v[0][1] - 4}q5 4 1 7m4 1q3 3 0 5`);
      const load = smooth(interval(t, 4.05, 4.3)) * (1 - smooth(interval(t, 6.15, 6.5)));
      set(el.effort, "opacity", load * .65);
      set(el.effort, "d", `M${v[8][0] - 10} -2l-5 -3m7 8h-9 M${v[10][0] + 10} -2l5 -3m-7 8h9`);

      const f = fileAt(t, p);
      set(el.file, "opacity", smooth(interval(t, .65, .95)));
      set(el.file, "transform", `translate(${f.x} ${f.y}) rotate(${f.angle} 0 28)`);
      const hit = t >= 3.30 && t < 3.58, landed = t >= 6.62 && t < 6.96;
      set(el.impact, "opacity", hit ? Math.sin(interval(t, 3.3, 3.58) * Math.PI) : landed ? Math.sin(interval(t, 6.62, 6.96) * Math.PI) : 0);
      set(el.impact, "transform", hit ? `translate(484 ${GROUND - 3})` : `translate(355 ${GROUND + 2})`);

      // The button takes the hit with a little squash.
      if (landed) {
        const g = interval(t, 6.62, 6.96);
        btn.style.transform = `scale(${1 + Math.sin(g * Math.PI * 2) * .06 * (1 - g)},${1 - Math.sin(g * Math.PI * 2) * .1 * (1 - g)})`;
      } else btn.style.transform = "";

      const progress = Math.round(t < 3.36 ? mix(0, 65, interval(t, 0, 3.36)) : t < 4.05 ? 65 : t < 6.7 ? mix(65, 99, interval(t, 4.05, 6.7)) : 100);
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${progress / 100})`;
      if (labelRef.current) labelRef.current.textContent = t < .65 ? "Hold on…" : t < DELIVER_AT ? `Preparing ${progress}%` : "Delivered!";
      if (iconRef.current) iconRef.current.style.display = t >= .3 && t <= DELIVER_AT ? "none" : "";
      if (t > DELIVER_AT) setIcon(CHECK_ICON);
    };

    const t0 = performance.now();
    let last = -.01;
    const tick = (now: number) => {
      if (!s.running) return;
      const t = (now - t0) / 1000;
      render(Math.min(t, DURATION));
      if (t >= DELIVER_AT) deliver();
      for (const [at, name] of CUES) if (at > last && at <= t && t - at < .15) s.foley?.play(name);
      last = t;
      if (t < DURATION) s.raf = requestAnimationFrame(tick);
      else finish();
    };
    s.raf = requestAnimationFrame(tick);
  };

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Modified clicks keep their normal meaning (open the PDF in a new tab, and so on).
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const s = state.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      save();
      announce("Résumé download started.");
      return;
    }
    // Impatient second click: skip the show and hand over the file now.
    if (s.running) { deliver(); return; }
    start();
  };

  return (
    <>
      <a ref={btnRef} className={`btn cv-btn ${className}`} href={href} target="_blank" rel="noopener" type="application/pdf" onClick={onClick}>
        <span ref={fillRef} className="cv-fill" aria-hidden="true" />
        <span className="cv-content">
          <svg ref={iconRef} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: DOWNLOAD_ICON }} />
          <span ref={labelRef}>{label}</span>
        </span>
      </a>
      <span ref={liveRef} className="sr" role="status" aria-live="polite" />
    </>
  );
}
