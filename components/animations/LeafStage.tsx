"use client";

import { useRef } from "react";
import Image from "next/image";
import { registerGsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";
import {
  leafDefs,
  seeded,
  LEAF_BASE_H,
  LEAF_ORIGIN_X,
  LEAF_ORIGIN_Y,
} from "./leafConfig";

/* ────────────────────────────────────────────────────────────────────────────
 * LeafStage — the signature animation.
 *
 * ONE set of leaf elements, ONE coordinated system:
 *
 *   Phase A (time, on load)     leaves fly in from different edges on curved paths,
 *                               tumbling and fluttering, and settle in the mortar.
 *                               Headline / description / CTAs reveal as they settle.
 *   Phase B (scroll, scrubbed)  the very same leaves lift out of the mortar, travel across
 *                               the screen and arrange themselves around the Ojas emblem
 *                               in the About section. Driven by GSAP ScrollTrigger.
 *
 * Positions are kept in stage-local (document) coordinates, so after the transition the
 * leaves simply scroll with the About section — no reset, no duplicates, no hand-off.
 *
 * Anchors in the DOM:
 *   [data-bowl]         → the opening of the mortar (hero)
 *   [data-leaf-target]  → the centre of the About emblem
 *   [data-hero-reveal]  → hero copy that appears as the leaves settle
 * ──────────────────────────────────────────────────────────────────────────── */

type Vec = { x: number; y: number };
interface LeafPlan {
  spawn: Vec; // intro start (stage coords of the leaf's base point)
  bowl: Vec; // resting place in the mortar
  target: Vec; // resting place in the About composition
  ctrlIntro: Vec;
  ctrl1: Vec; // scroll bezier controls
  ctrl2: Vec;
  rotSpawn: number;
  rotBowl: number;
  rotTarget: number;
  scaleBowl: number;
  scaleTarget: number;
  scaleSpawn: number;
  introDelay: number; // seconds
  introDur: number;
  scrollDelay: number; // 0..1 of scroll progress
  scrollSpan: number;
  flutter: number;
  phase: number;
}

const INTRO_TOTAL = 3.9; // seconds (last leaf lands)
const TEXT_AT = 2.35; // hero copy starts as the bulk of the leaves settle

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut3 = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOut4 = (t: number) => 1 - Math.pow(1 - t, 4);
const easeInOut2 = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeInOut3 = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function quad(a: Vec, c: Vec, b: Vec, t: number): Vec {
  const u = 1 - t;
  return { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y };
}
function cubic(a: Vec, c1: Vec, c2: Vec, b: Vec, t: number): Vec {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
    y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
  };
}

export function LeafStage({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const { gsap, ScrollTrigger } = registerGsap();
    // phones: don't re-measure on every address-bar show/hide (it makes the scrubbed motion jump)
    ScrollTrigger.config({ ignoreMobileResize: true });
    let introTl: gsap.core.Timeline | null = null;
    const reduced = prefersReducedMotion();

    const leafEls = Array.from(stage.querySelectorAll<HTMLElement>("[data-leaf]"));
    const state = { introT: reduced ? INTRO_TOTAL + 5 : 0, scroll: 0 };
    let plans: LeafPlan[] = [];
    let active = leafEls.length;
    let inView = true;
    let heroDone = reduced;
    let idle = 0;

    /* ── measure anchors & build a plan for every leaf ───────────────────── */
    const measure = () => {
      const bowlEl = stage.querySelector<HTMLElement>("[data-bowl]");
      const targetEl = stage.querySelector<HTMLElement>("[data-leaf-target]");
      if (!bowlEl || !targetEl) return;
      const sr = stage.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      const tablet = vw >= 768 && vw < 1100;
      active = mobile ? leafEls.length : tablet ? 12 : leafEls.length;

      const br = bowlEl.getBoundingClientRect();
      const tr = targetEl.getBoundingClientRect();
      const bowl = { cx: br.left - sr.left + br.width / 2, cy: br.top - sr.top + br.height / 2, rx: br.width / 2, ry: br.height / 2 };
      const tgt = { cx: tr.left - sr.left + tr.width / 2, cy: tr.top - sr.top + tr.height / 2, r: tr.width / 2 };

      const rnd = seeded(20240611);
      const p: LeafPlan[] = [];
      for (let i = 0; i < leafEls.length; i++) {
        const def = leafDefs[i % leafDefs.length];
        const r = rnd;

        /* leaf size scales with the mortar so it always feels in proportion */
        const lenBowl = bowl.rx * 2 * (0.23 + 0.15 * def.size);
        const scaleBowl = lenBowl / LEAF_BASE_H;

        /* — resting place in the mortar: a fanned bunch, bases tucked behind the front rim — */
        const k = active > 1 ? (i % active) / (active - 1) : 0.5; // 0..1 across the opening
        const jitter = (r() - 0.5) * 0.1;
        const ux = clamp(lerp(-0.72, 0.72, ((k * 7 + (i % 3) * 0.17) % 1)) + jitter, -0.78, 0.78);
        const edgeY = bowl.ry * Math.sqrt(Math.max(0, 1 - ux * ux)); // front lip height at this x
        const bowlPt = { x: bowl.cx + ux * bowl.rx * 0.92, y: bowl.cy + edgeY + 16 + r() * 8 };
        const rotBowl = ux * 62 + (r() - 0.5) * 18;

        /* — resting place around the About emblem — */
        const ang = ((i % active) / active) * Math.PI * 2 - Math.PI / 2 + (r() - 0.5) * 0.22;
        const ringR = tgt.r * (mobile ? 0.98 : 1.0);
        const tPt = { x: tgt.cx + Math.cos(ang) * ringR, y: tgt.cy + Math.sin(ang) * ringR };
        const rotTarget = (ang * 180) / Math.PI + 90 + (r() - 0.5) * 18;
        const lenT = tgt.r * (0.5 + 0.38 * def.size) * (mobile ? 0.8 : 1);
        const scaleTarget = lenT / LEAF_BASE_H;

        /* — intro: enter from different edges of the viewport — */
        const side = i % 4;
        const spawn: Vec =
          side === 0
            ? { x: r() * vw, y: -vh * (0.25 + r() * 0.25) } // from above
            : side === 1
              ? { x: -vw * (0.1 + r() * 0.2), y: vh * (0.05 + r() * 0.55) } // from the left
              : side === 2
                ? { x: vw * (1.08 + r() * 0.2), y: vh * (0.0 + r() * 0.6) } // from the right
                : { x: vw * (0.1 + r() * 0.8), y: -vh * (0.1 + r() * 0.2) }; // from above, nearer
        const mid = { x: (spawn.x + bowlPt.x) / 2, y: (spawn.y + bowlPt.y) / 2 };
        const dx = bowlPt.x - spawn.x, dy = bowlPt.y - spawn.y;
        const dist = Math.hypot(dx, dy) || 1;
        const bend = (r() > 0.5 ? 1 : -1) * dist * (0.22 + r() * 0.3);
        const ctrlIntro = { x: mid.x + (-dy / dist) * bend, y: mid.y + (dx / dist) * bend - vh * 0.12 };

        /* — scroll transit: lift up out of the mortar, sweep, then settle — */
        const lift = bowl.rx * (0.9 + r() * 1.3);
        const sway = (r() - 0.5) * vw * 0.5;
        const ctrl1 = { x: bowlPt.x + sway * 0.5, y: bowlPt.y - lift };
        const ctrl2 = { x: tPt.x + sway * 0.7 + (r() - 0.5) * 140, y: tPt.y - vh * (0.22 + r() * 0.22) };

        p.push({
          spawn,
          bowl: bowlPt,
          target: tPt,
          ctrlIntro,
          ctrl1,
          ctrl2,
          rotSpawn: rotBowl + (r() > 0.5 ? 1 : -1) * (260 + r() * 360),
          rotBowl,
          rotTarget,
          scaleBowl,
          scaleTarget,
          scaleSpawn: scaleBowl * (1.15 + def.depth * 0.45),
          introDelay: 0.35 + (i / leafEls.length) * 1.75 + r() * 0.35,
          introDur: 1.45 + r() * 0.65,
          scrollDelay: r() * 0.3,
          scrollSpan: 0.62 + r() * 0.08,
          flutter: 0.28 + r() * 0.3,
          phase: r() * Math.PI * 2,
        });
      }
      plans = p;
    };

    /* ── draw: pure function of (introT, scroll, time) ───────────────────── */
    const draw = (time: number) => {
      const sr = state.scroll;
      for (let i = 0; i < leafEls.length; i++) {
        const el = leafEls[i];
        const pl = plans[i];
        if (!pl || i >= active) {
          el.style.display = "none";
          continue;
        }
        el.style.display = "";

        let pos: Vec, rot: number, sc: number, sx = 1, op = 1;
        const introLocal = clamp((state.introT - pl.introDelay) / pl.introDur);

        if (introLocal < 1 || sr <= 0) {
          /* Phase A — fly in & settle (also the resting state while scroll = 0) */
          const t = easeOut3(introLocal);
          pos = quad(pl.spawn, pl.ctrlIntro, pl.bowl, t);
          rot = lerp(pl.rotSpawn, pl.rotBowl, easeOut4(introLocal));
          sc = lerp(pl.scaleSpawn, pl.scaleBowl, easeOut3(introLocal));
          op = clamp(introLocal / 0.12);
          const flap = Math.sin(introLocal * Math.PI) * pl.flutter;
          sx = 1 - flap * Math.abs(Math.sin(introLocal * Math.PI * 4.5 + pl.phase));
          /* soft gravity settle at the end */
          if (introLocal > 0.82 && introLocal < 1) {
            const s = (introLocal - 0.82) / 0.18;
            rot += Math.sin(s * Math.PI * 2) * 3 * (1 - s);
          }
          /* idle: a barely-there sway once settled, only while the hero is in view */
          if (introLocal >= 1 && heroDone && !reduced) rot += Math.sin(time * 0.9 + pl.phase) * 1.4 * idle;
        } else {
          /* Phase B — lift out, travel, arrange */
          const lt = clamp((sr - pl.scrollDelay) / pl.scrollSpan);
          const e = easeInOut3(lt);
          pos = cubic(pl.bowl, pl.ctrl1, pl.ctrl2, pl.target, e);
          const wobble = Math.sin(e * Math.PI) * 24 * Math.sin(pl.phase + e * 6);
          const delta = ((((pl.rotTarget - pl.rotBowl) % 360) + 540) % 360) - 180; // shortest way round
          rot = pl.rotBowl + delta * easeInOut2(lt) + wobble;
          if (!reduced) rot += Math.sin(time * 0.9 + pl.phase) * 1.4 * idle * (1 - e);
          const arc = Math.sin(e * Math.PI);
          sc = lerp(pl.scaleBowl, pl.scaleTarget, e) * (1 + arc * 0.18);
          sx = 1 - arc * pl.flutter * Math.abs(Math.sin(e * Math.PI * 3 + pl.phase)) * 0.9;
          if (lt >= 1 && !reduced) rot += Math.sin(time * 0.8 + pl.phase) * 1.2;
        }

        el.style.opacity = String(op);
        el.style.transform = `translate3d(${(pos.x - LEAF_ORIGIN_X).toFixed(1)}px,${(pos.y - LEAF_ORIGIN_Y).toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${(sc * sx).toFixed(3)},${sc.toFixed(3)})`;
      }
    };

    /* ── hero copy: revealed in coordination with the leaves settling ───── */
    const reveal = Array.from(stage.querySelectorAll<HTMLElement>("[data-hero-reveal]"));
    const bowlScene = stage.querySelector<HTMLElement>("[data-mortar]");
    if (reduced) {
      gsap.set(reveal, { opacity: 1, y: 0, clearProps: "transform" });
    } else {
      gsap.set(reveal, { opacity: 0, y: 36 });
      if (bowlScene) gsap.set(bowlScene, { opacity: 0, y: 40, scale: 0.96, transformOrigin: "50% 80%" });
    }

    measure();
    draw(0);

    const ctx = gsap.context(() => {
      /* Phase A — time-based master timeline */
      if (!reduced) {
        const intro = gsap.timeline({ defaults: { ease: "none" } });
        introTl = intro;
        if (bowlScene) intro.to(bowlScene, { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: "power3.out" }, 0);
        intro.to(state, { introT: INTRO_TOTAL + 1, duration: INTRO_TOTAL + 1, onUpdate: () => draw(performance.now() / 1000) }, 0);
        intro.to(reveal, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.16 }, TEXT_AT);
        const idleObj = { v: 0 };
        intro.to(idleObj, { v: 1, duration: 1.2, onUpdate: () => { idle = idleObj.v; }, onComplete: () => { heroDone = true; } }, INTRO_TOTAL);
      }

      /* Phase B — scroll-scrubbed transition Hero → About, on the same leaves */
      const endPos = () => {
        const sr = stage.getBoundingClientRect();
        const t = stage.querySelector<HTMLElement>("[data-leaf-target]");
        if (!t) return window.innerHeight;
        const tr = t.getBoundingClientRect();
        const centreDoc = tr.top + tr.height / 2 - sr.top + (sr.top + window.scrollY);
        return Math.max(window.innerHeight * 0.8, centreDoc - window.innerHeight * 0.52);
      };

      /* scroll-controlled motion is kept even with reduced motion (it only moves when the visitor scrolls) */
      {
        gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => endPos(),
            scrub: window.innerWidth < 768 ? 0.35 : 0.9,
            onUpdate: (self) => {
              /* if the visitor scrolls before the intro has finished, finish it instantly so the hand-off never jumps */
              if (self.progress > 0.01 && introTl && introTl.progress() < 1) introTl.progress(1);
            },
            invalidateOnRefresh: true,
          },
        }).to(state, { scroll: 1, ease: "none", onUpdate: () => draw(performance.now() / 1000) });

      }
      if (!reduced) {
        /* hero copy drifts and fades as the leaves lift away */
        const copy = stage.querySelector<HTMLElement>("[data-hero-copy]");
        if (copy) {
          gsap.to(copy, {
            yPercent: -14,
            opacity: 0.0,
            ease: "none",
            scrollTrigger: { trigger: stage, start: "top top", end: () => window.innerHeight * 0.85, scrub: true },
          });
        }
        /* background foliage parallax */
        stage.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = parseFloat(el.dataset.parallax || "0.2");
          gsap.to(el, {
            y: () => -window.innerHeight * amt,
            ease: "none",
            scrollTrigger: { trigger: stage, start: "top top", end: () => window.innerHeight * 1.2, scrub: true },
          });
        });
      }

      /* only run the idle ticker while the stage is on screen */
      ScrollTrigger.create({
        trigger: stage,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (inView = self.isActive),
      });
    }, stage);

    /* tiny ticker for the idle sway (cheap: writes 14 transforms) */
    const tick = () => {
      if (reduced || !inView || !heroDone) return;
      draw(performance.now() / 1000);
    };
    gsap.ticker.add(tick);

    /* re-measure on refresh / resize / fonts */
    const onRefresh = () => {
      measure();
      draw(performance.now() / 1000);
    };
    ScrollTrigger.addEventListener("refreshInit", onRefresh);
    ScrollTrigger.addEventListener("refresh", onRefresh);
    const late = window.setTimeout(() => ScrollTrigger.refresh(), 900);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.clearTimeout(late);
      window.removeEventListener("load", onLoad);
      ScrollTrigger.removeEventListener("refreshInit", onRefresh);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(tick);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={stageRef} className="relative isolate">
      {children}
      {/* The leaf layer sits between the mortar's back (z-1) and the mortar's front lip (z-3). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
        {leafDefs.map((d, i) => (
          <div key={i} data-leaf className="leaf opacity-0" style={{ width: 100, height: 214 }}>
            <Image src={`/leaves/leaf-${d.species}.svg`} alt="" width={100} height={214} unoptimized draggable={false} className="h-full w-full select-none" />
          </div>
        ))}
      </div>
    </div>
  );
}
