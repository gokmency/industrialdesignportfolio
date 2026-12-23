"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Shot } from "@/lib/media";

export type RingItem = { slug: string; title: string; note: string };

type Props = {
  shots: Shot[];
  ring: RingItem[];
  cta: { href: string; label: string };
  children: React.ReactNode;
};

type Size = { W: number; R: number; Z: number; P: number; GAP: number; mobile: boolean };
type Slot = { col: number; y: number; h: number; shot: Shot };
type Col = { phi: number; L: number; off: number };

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const outCubic = (t: number) => 1 - (1 - t) ** 3;
const noise = (i: number) => {
  const s = Math.sin(i * 91.17) * 15731.743;
  return s - Math.floor(s);
};

function measure(): Size {
  const mobile = innerWidth < 760;
  if (mobile) return { W: 150, R: 560, Z: 330, P: 760, GAP: 22, mobile };
  const k = Math.max(1, innerWidth / 1440);
  const kk = Math.min(k, 1.35);
  return { W: Math.round(250 * kk), R: Math.round(900 * k), Z: Math.round(540 * k), P: Math.round(1100 * k), GAP: Math.round(34 * kk), mobile };
}

/**
 * Deal the pictures onto the inside of a cylinder: columns all the way round,
 * each one a stack of cards. A picture never sits next to itself.
 */
function build(shots: Shot[], z: Size) {
  const step = (((z.W + z.GAP + 14) / z.R) * 180) / Math.PI;
  const n = Math.max(8, Math.round(360 / step));
  const tall = z.mobile ? Math.max(1100, innerHeight * 2.4) : 2300 * Math.max(1, innerWidth / 1440);
  const cols: Col[] = [];
  const slots: Slot[] = [];
  const used = new Map<string, number>();
  const byCol: Slot[][] = [];
  let cursor = 0;

  for (let c = 0; c < n; c++) {
    const mine: Slot[] = [];
    let y = 0;
    while (y < tall) {
      const near = new Set<string>();
      for (const s of mine.slice(-3)) near.add(s.shot.src);
      const above = mine.slice(-2).map((s) => s.shot.slug);
      for (const other of [byCol[c - 1], c === n - 1 ? byCol[0] : undefined, byCol[c - 2]]) {
        other?.forEach((s) => {
          if (Math.abs(s.y - y) < z.W * 2.6) near.add(s.shot.src);
        });
      }
      let pick = -1;
      let best = Infinity;
      for (let i = 0; i < shots.length; i++) {
        const k = (cursor + i) % shots.length;
        const s = shots[k];
        if (near.has(s.src) || above.includes(s.slug)) continue;
        const u = used.get(s.src) ?? 0;
        if (u < best) {
          best = u;
          pick = k;
        }
      }
      if (pick < 0) pick = cursor % shots.length;
      cursor = pick + 1;
      const shot = shots[pick];
      used.set(shot.src, (used.get(shot.src) ?? 0) + 1);
      const h = Math.round(z.W * clamp(shot.h / shot.w, 0.62, 1.3));
      const slot = { col: c, y, h, shot };
      mine.push(slot);
      slots.push(slot);
      y += h + z.GAP;
    }
    byCol.push(mine);
    cols.push({ phi: (360 / n) * c, L: y, off: (c * 211) % 430 });
  }
  return { cols, slots };
}

export function World({ shots, ring, cta, children }: Props) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const ringRef = useRef<HTMLElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const pauseRef = useRef<HTMLButtonElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const caseRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const ready = useRef<number[]>([]);
  const hovered = useRef(-1);
  const dragged = useRef(0);
  const pausedRef = useRef(false);

  const [layout, setLayout] = useState<{ z: Size; cols: Col[]; slots: Slot[] } | null>(null);
  const [paused, setPaused] = useState(false);

  // lay the wall out for this screen; again only when crossing the phone width
  useEffect(() => {
    let last = innerWidth < 760;
    const make = () => {
      const z = measure();
      setLayout({ z, ...build(shots, z) });
    };
    make();
    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        const now = innerWidth < 760;
        if (now !== last || !now) {
          last = now;
          make();
        }
      }, 140);
    };
    addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      removeEventListener("resize", onResize);
    };
  }, [shots]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (!layout) return;
    const hero = heroRef.current!;
    const stage = stageRef.current!;
    const world = worldRef.current!;
    const center = centerRef.current!;
    const button = ctaRef.current!;
    const ringEl = ringRef.current!;
    const hint = hintRef.current!;
    const pause = pauseRef.current!;
    const chip = chipRef.current!;
    const html = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { z, cols, slots } = layout;
    const cards = cardRefs.current;
    const cases = caseRefs.current;
    const lift = new Float32Array(slots.length);
    const shown = new Uint8Array(slots.length);
    const lastOpacity = new Float32Array(slots.length).fill(-1);
    world.style.perspective = `${z.P}px`;

    // the cards closest to the middle decide when the wall may appear
    const order = slots
      .map((s, i) => {
        const c = cols[s.col];
        const dx = Math.min(s.col, cols.length - s.col) * (z.W + z.GAP);
        const dy = (((s.y + c.off) % c.L) + c.L) % c.L - c.L / 2 + s.h / 2;
        return { i, d: dx * dx + dy * dy };
      })
      .sort((a, b) => a.d - b.d)
      .slice(0, z.mobile ? 8 : 14)
      .map((o) => o.i);

    html.dataset.hero = "on";
    const header = document.querySelector<HTMLElement>(".hd");
    let headState = "";
    const float = document.querySelector<HTMLElement>(".float-cta");
    float?.classList.add("home");
    float?.classList.remove("on");

    let W = innerWidth;
    let H = innerHeight;
    let stageH = stage.offsetHeight;
    let centerH = center.offsetHeight;
    const onResize = () => {
      W = innerWidth;
      H = innerHeight;
      stageH = stage.offsetHeight;
      centerH = center.offsetHeight;
    };
    addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize).catch(() => {});

    // motion state
    let yaw = 0; // degrees the wall has turned
    let spin = 0; // extra turn speed from a drag or a sideways wheel
    let edge = 0; // extra turn speed near the screen edges
    let pace = 1; // 1 drifting, lower while the cursor moves or rests on a card
    let drift = 0; // pixels the columns have slid
    let lookX = 0;
    let lookY = 0;
    let aimX = 0;
    let aimY = 0;
    let fx = 0;
    let mouseOn = false;
    let mouseAt = -1e9;
    let q = 0;
    let start = 0;
    const born = performance.now();
    let prev = born;
    let docked = false;
    let bounce: Animation | null = null;

    // the project ring at the bottom
    let ringPos = 0;
    let ringVel = 0;
    let ringSlow = 1;
    let ringHover = false;
    let ringDrag = false;
    let ringMoved = 0;
    let ringX = 0;
    let ringPlaced = false;

    // dragging the wall
    let holding = false;
    let axis = 0;
    let touch = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still) return;
      fx = (e.clientX / W) * 2 - 1;
      const fy = (e.clientY / H) * 2 - 1;
      if (!holding) {
        aimX = fx * 24;
        aimY = fy;
      }
      mouseOn = true;
      mouseAt = performance.now();
      if (hovered.current >= 0) chip.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
    };
    const onLeave = () => {
      mouseOn = false;
      aimX = 0;
      aimY = 0;
      edge = 0;
      chip.classList.remove("on");
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && !still) {
        spin -= e.deltaX * 0.9;
        e.preventDefault();
      }
    };
    const onDown = (e: PointerEvent) => {
      holding = true;
      dragged.current = 0;
      downX = lastX = e.clientX;
      downY = e.clientY;
      spin = 0;
      touch = e.pointerType !== "mouse";
      axis = touch ? 0 : 1;
    };
    const onDrag = (e: PointerEvent) => {
      if (!holding) return;
      if (!axis) {
        const dx = Math.abs(e.clientX - downX);
        const dy = Math.abs(e.clientY - downY);
        if (dx + dy < 8) return;
        axis = dx > dy * 1.2 ? 1 : -1;
        lastX = e.clientX;
      }
      if (axis < 0) return;
      const d = e.clientX - lastX;
      lastX = e.clientX;
      dragged.current += Math.abs(d);
      if (dragged.current > 6 && !world.hasPointerCapture(e.pointerId)) {
        try {
          world.setPointerCapture(e.pointerId);
        } catch {}
        world.classList.add("grab");
      }
      yaw += d * 0.09;
      spin += (d * 6 - spin) * (touch ? 0.35 : 1);
    };
    const onUp = () => {
      holding = false;
      world.classList.remove("grab");
    };

    const ringEnter = () => (ringHover = true);
    const ringLeave = () => {
      ringHover = false;
      ringDrag = false;
    };
    const ringDown = (e: PointerEvent) => {
      ringDrag = true;
      ringMoved = 0;
      ringX = e.clientX;
    };
    const ringMove = (e: PointerEvent) => {
      if (!ringDrag) return;
      const d = e.clientX - ringX;
      ringX = e.clientX;
      ringMoved += Math.abs(d);
      if (ringMoved > 6 && !ringEl.hasPointerCapture(e.pointerId)) {
        try {
          ringEl.setPointerCapture(e.pointerId);
        } catch {}
      }
      ringPos += d;
      ringVel = d * 60;
    };
    const ringUp = () => (ringDrag = false);
    const ringClick = (e: MouseEvent) => {
      if (ringMoved > 6) e.preventDefault();
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    addEventListener("blur", onLeave);
    stage.addEventListener("wheel", onWheel, { passive: false });
    world.addEventListener("pointerdown", onDown);
    world.addEventListener("pointermove", onDrag);
    world.addEventListener("pointerup", onUp);
    world.addEventListener("pointercancel", onUp);
    ringEl.addEventListener("pointerenter", ringEnter);
    ringEl.addEventListener("pointerleave", ringLeave);
    ringEl.addEventListener("pointerdown", ringDown);
    ringEl.addEventListener("pointermove", ringMove);
    ringEl.addEventListener("pointerup", ringUp);
    ringEl.addEventListener("pointercancel", ringUp);
    ringEl.addEventListener("click", ringClick, true);

    // the contact button leaves the hero and settles at the bottom of the screen
    const dock = (on: boolean) => {
      if (!float) return;
      bounce?.cancel();
      bounce = null;
      const from = button.getBoundingClientRect();
      if (on) {
        button.style.visibility = "hidden";
        float.classList.add("on");
        html.dataset.hero = "off";
        if (still) return;
        const to = float.getBoundingClientRect();
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top - to.top;
        bounce = float.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)`, easing: "cubic-bezier(.55,0,.9,.45)" },
            { transform: "translate(0, 0) scale(.94, 1.1)", offset: 0.62, easing: "cubic-bezier(.2,.8,.2,1)" },
            { transform: "translate(0, 3px) scale(1.16, .8)", offset: 0.74, easing: "cubic-bezier(.3,0,.3,1)" },
            { transform: "translate(0, -4px) scale(.95, 1.06)", offset: 0.87, easing: "cubic-bezier(.3,0,.3,1)" },
            { transform: "none" },
          ],
          { duration: 720 },
        );
      } else {
        const to = float.getBoundingClientRect();
        const done = () => {
          float.classList.remove("on");
          html.dataset.hero = "on";
          button.style.visibility = "";
          bounce = null;
        };
        if (still) return done();
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top - to.top;
        bounce = float.animate([{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px)` }], {
          duration: 320,
          easing: "cubic-bezier(.4,0,.2,1)",
        });
        bounce.onfinish = done;
      }
    };

    let raf = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!start && (now - born > 1200 || order.every((i) => ready.current[i]))) start = now;
      const t = start ? (now - start) / 1000 : 0;
      const box = hero.getBoundingClientRect();
      const goal = clamp(-box.top / (H * 0.9));
      q = still || Math.abs(goal - q) < 5e-4 ? goal : q + (goal - q) * (1 - Math.exp(-dt / 0.1));
      const stopped = still || pausedRef.current;

      if (box.top > -hero.offsetHeight) {
        if (!holding) {
          spin *= 0.04 ** dt;
          const recent = now - mouseAt < 900;
          pace += ((hovered.current >= 0 ? 0 : recent ? 0.35 : 1) - pace) * (1 - 0.05 ** dt);
          const atEdge = mouseOn && now - mouseAt > 450 && Math.abs(fx) > 0.78 && hovered.current < 0;
          edge += ((atEdge ? Math.sign(fx) * 14 * Math.min(1, (Math.abs(fx) - 0.78) / 0.2) : 0) - edge) * (1 - 0.02 ** dt);
          yaw += ((stopped ? 0 : 7) * pace + spin + edge) * dt;
        }
        if (!stopped) drift += 22 * pace * dt;
        const ease = 1 - 4e-4 ** dt;
        lookX += (aimX - lookX) * ease;
        lookY += (aimY - lookY) * ease;
        world.style.perspectiveOrigin = `50% ${(50 + lookY * 9).toFixed(2)}%`;
        const turn = yaw - lookX;
        const shift = -lookY * 70;
        const reach = z.mobile ? null : (1000 * z.R) / 900;
        const diag = Math.hypot(W, H) / 1.7;

        for (let i = 0; i < slots.length; i++) {
          const el = cards[i];
          if (!el) continue;
          const s = slots[i];
          const c = cols[s.col];
          const a = ((((c.phi + turn) % 360) + 540) % 360) - 180;
          let on = Math.abs(a) <= 82 && q < 1;
          let op = 0;
          if (on) {
            const rad = (a * Math.PI) / 180;
            let x = z.R * Math.sin(rad);
            const depth = z.Z - z.R * Math.cos(rad);
            let y = ((((s.y + c.off - drift) % c.L) + c.L) % c.L) - c.L / 2 + s.h / 2 + shift;
            if (Math.abs(y) > (reach ?? c.L / 2 + 200)) on = false;
            else {
              const k = z.P / (z.P - depth);
              const sx = x * k;
              const sy = y * k;
              const dist = Math.hypot(sx, sy);
              const dir = dist < 40 ? noise(i + 13) * Math.PI * 2 : Math.atan2(sy, sx);
              const open = smooth(clamp((q - Math.min(1, dist / 900) * 0.3) / 0.7));
              if (open > 0.995) on = false;
              else {
                const push = ((Math.max(0, diag - dist) + 250) / k) * open;
                const delay = Math.abs(a) / 82 + Math.abs(y) / 1400;
                const intro = still ? 1 : outCubic(clamp((t - 0.1 - delay * 0.9) / 0.9));
                x += Math.cos(dir) * push;
                y += Math.sin(dir) * push;
                lift[i] += ((hovered.current === i && q < 0.2 ? 1 : 0) - lift[i]) * (1 - 0.001 ** dt);
                const zz = depth - (1 - intro) * 500 + 160 * open + lift[i] * 70;
                if (zz > z.P * 0.7) on = false;
                else {
                  const loaded = ready.current[i] ? clamp((now - ready.current[i]) / 220) : 0;
                  op = intro * Math.min(1, (z.P * 0.7 - zz) / 250) * loaded;
                  el.style.transform = `translate3d(${(x - z.W / 2).toFixed(1)}px,${(y - s.h / 2).toFixed(1)}px,${zz.toFixed(1)}px) rotateY(${(-a).toFixed(2)}deg)`;
                }
              }
            }
          }
          if (+on !== shown[i]) {
            shown[i] = +on;
            el.style.visibility = on ? "visible" : "hidden";
          }
          if (on) {
            const o = Math.round(op * 1000) / 1000;
            if (o !== lastOpacity[i]) {
              lastOpacity[i] = o;
              el.style.opacity = String(o);
            }
          }
        }

        // name, line and button in the middle
        const c = outCubic(clamp((q - 0.45) / 0.4));
        center.style.opacity = c.toFixed(3);
        center.style.transform = `translate(-50%, calc(-50% + ${((1 - c) * 14).toFixed(1)}px))`;
        center.style.pointerEvents = c > 0.5 ? "auto" : "none";
        const bh = button.offsetHeight || 56;
        const y0 = stageH / 2 - bh / 2;
        const y1 = stageH / 2 - 90 + centerH / 2 + 36;
        button.style.opacity = clamp((t - 1.2) / 0.5).toFixed(3);
        button.style.transform = `translate(-50%, ${(y0 + (y1 - y0) * smooth(q)).toFixed(1)}px)`;
        hint.style.opacity = t > 1.8 && q < 0.04 ? "1" : "0";

        ringEl.style.opacity = c.toFixed(3);
        ringEl.style.transform = `translateY(${((1 - c) * 16).toFixed(1)}px)`;
        ringEl.style.pointerEvents = c > 0.5 ? "auto" : "none";
        if (c > 0) {
          ringSlow += ((ringHover ? 0.1 : 1) - ringSlow) * (1 - 0.001 ** dt);
          if (!ringDrag) {
            ringVel *= 0.03 ** dt;
            ringPos += ((stopped ? 0 : -45) * ringSlow + ringVel) * dt;
          }
          const cw = cases[0]?.offsetWidth || 219;
          const rr = W < 760 ? 900 : 1600;
          const stepA = (cw + 8) / rr;
          const total = cases.length * stepA;
          if (!ringPlaced) {
            ringPlaced = true;
            ringPos = rr * (total / 2 - Math.asin(Math.min(0.99, (W / 2 - cw / 2 - 16) / rr)));
          }
          for (let i = 0; i < cases.length; i++) {
            const el = cases[i];
            if (!el) continue;
            const a = ((((i * stepA + ringPos / rr) % total) + total) % total) - total / 2;
            const vis = Math.abs(rr * Math.sin(a)) < W / 2 + cw && Math.abs(a) < 1.2;
            el.style.visibility = vis ? "visible" : "hidden";
            if (vis)
              el.style.transform = `translate3d(${(W / 2 - cw / 2 + rr * Math.sin(a)).toFixed(1)}px,0,${(rr * (1 - Math.cos(a))).toFixed(1)}px) rotateY(${((-a * 180) / Math.PI).toFixed(2)}deg)`;
          }
        }
      }

      const hs = box.bottom < H * 0.5 ? "stuck" : scrollY < 8 ? "top" : "away";
      if (hs !== headState && header) {
        headState = hs;
        header.dataset.state = hs;
      }

      const gone = docked ? box.bottom < H + 8 : box.bottom < H - 8;
      if (gone !== docked && (t > 1.7 || box.bottom < H * 0.5)) {
        docked = gone;
        if (float) dock(docked);
        pause.classList.toggle("gone", docked);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      bounce?.cancel();
      removeEventListener("resize", onResize);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      removeEventListener("blur", onLeave);
      stage.removeEventListener("wheel", onWheel);
      world.removeEventListener("pointerdown", onDown);
      world.removeEventListener("pointermove", onDrag);
      world.removeEventListener("pointerup", onUp);
      world.removeEventListener("pointercancel", onUp);
      ringEl.removeEventListener("pointerenter", ringEnter);
      ringEl.removeEventListener("pointerleave", ringLeave);
      ringEl.removeEventListener("pointerdown", ringDown);
      ringEl.removeEventListener("pointermove", ringMove);
      ringEl.removeEventListener("pointerup", ringUp);
      ringEl.removeEventListener("pointercancel", ringUp);
      ringEl.removeEventListener("click", ringClick, true);
      if (header) delete header.dataset.state;
      float?.classList.remove("home");
      float?.classList.add("on");
      delete html.dataset.hero;
    };
  }, [layout]);

  const enter = (i: number, title: string, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovered.current = i;
    const chip = chipRef.current;
    if (!chip) return;
    chip.textContent = `${title} · project`;
    chip.classList.add("on");
    chip.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
  };
  const leave = (i: number) => {
    if (hovered.current === i) hovered.current = -1;
    chipRef.current?.classList.remove("on");
  };

  return (
    <section ref={heroRef} className="wh-hero" aria-label="Introduction" data-world="">
      <div ref={stageRef} className="wh-stage">
        <div ref={worldRef} className="wh-world" aria-hidden="true">
          {layout?.slots.map((s, i) => (
            <Link
              key={`${layout.z.W}-${i}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              href={`/work/${s.shot.slug}`}
              prefetch={false}
              tabIndex={-1}
              draggable={false}
              className="wc3"
              style={{ width: layout.z.W, height: s.h, background: s.shot.bg }}
              onPointerEnter={(e) => enter(i, s.shot.title, e)}
              onPointerLeave={() => leave(i)}
              onClick={(e) => {
                if (dragged.current > 6) e.preventDefault();
              }}
            >
              <Image
                src={s.shot.src}
                alt=""
                fill
                draggable={false}
                sizes={`${Math.round(layout.z.W * 1.6)}px`}
                onLoad={() => {
                  if (!ready.current[i]) ready.current[i] = performance.now();
                }}
              />
            </Link>
          ))}
        </div>

        <div ref={centerRef} className="wh-center">
          {children}
        </div>

        <a ref={ctaRef} className="wh-cta" href={cta.href}>
          {cta.label}
        </a>

        <nav ref={ringRef} className="wh-ring" aria-label="Projects">
          {ring.map((r, i) => (
            <Link
              key={r.slug}
              ref={(el) => {
                caseRefs.current[i] = el;
              }}
              href={`/work/${r.slug}`}
              className="rc"
              draggable={false}
              aria-label={`${r.title}, ${r.note}`}
            >
              <span className="rc-n">{r.title}</span>
              <span className="rc-dot">
                <span className="rc-dt">Project</span>
              </span>
              <span className="rc-f">{r.note}</span>
            </Link>
          ))}
        </nav>

        <p ref={hintRef} className="wh-hint" aria-hidden="true">
          <span className="hint-mouse">Move to look around, scroll to open</span>
          <span className="hint-touch">Drag to look around, scroll to open</span>
        </p>
        <span ref={chipRef} className="wh-chip" aria-hidden="true" />
      </div>
      <button
        ref={pauseRef}
        type="button"
        className="wh-pause"
        aria-pressed={paused}
        onClick={() => setPaused((v) => !v)}
      >
        <span className={`pause-ico ${paused ? "is-play" : ""}`} aria-hidden="true" />
        {paused ? "Play motion" : "Pause motion"}
      </button>
    </section>
  );
}
