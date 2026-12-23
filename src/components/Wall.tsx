"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Shot } from "@/lib/media";

const COLS = 10;
const STEP = 21; // degrees between columns

type Props = { shots: Shot[]; children: React.ReactNode; strip: React.ReactNode };

/**
 * A curved wall of pictures seen from inside. The cursor turns it a little;
 * scrolling pushes it past the viewer and lets the introduction through.
 */
export function Wall({ shots, children, strip }: Props) {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  // deal the pictures into columns, each starting at a different height
  const cols = Array.from({ length: COLS }, (_, c) =>
    Array.from({ length: 10 }, (_, k) => shots[(c * 11 + k * 5 + c * k * 3) % shots.length]),
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const still = html.classList.contains("rm");
    let tx = 0;
    let ty = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;
    let pointer = false;

    const size = () => {
      const w = el.clientWidth;
      const R = Math.max(380, w * 0.52);
      const cw = Math.min(240, R * ((STEP * Math.PI) / 180) * 0.78);
      el.style.setProperty("--R", `${R}px`);
      el.style.setProperty("--D", `${R * 0.46}px`);
      el.style.setProperty("--cw", `${cw}px`);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = true;
      tx = (e.clientX / innerWidth - 0.5) * 22;
      ty = (e.clientY / innerHeight - 0.5) * -8;
    };

    const tick = (t: number) => {
      if (!pointer && !still) {
        tx = Math.sin(t / 5200) * 9;
        ty = Math.cos(t / 7000) * 2;
      }
      rx += (ty - rx) * 0.06;
      ry += (tx - ry) * 0.06;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      el.style.setProperty("--rx", `${rx.toFixed(3)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(3)}deg`);
      el.style.setProperty("--p", p.toFixed(4));
      el.toggleAttribute("data-open", p > 0.55);
      html.dataset.hero = r.bottom > innerHeight * 0.6 ? "on" : "off";
      raf = requestAnimationFrame(tick);
    };

    size();
    addEventListener("resize", size);
    addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      delete html.dataset.hero;
    };
  }, []);

  return (
    <section ref={root} className={`wall ${paused ? "is-paused" : ""}`} aria-label="Introduction">
      <div className="wall-stage">
        <div className="wall-scene" aria-hidden="true">
          <div className="wall-ring">
            {cols.map((col, c) => (
              <div
                key={c}
                className="wall-col"
                style={{
                  ["--a" as string]: `${(c - (COLS - 1) / 2) * STEP}deg`,
                  ["--off" as string]: `${((c * 97) % 300) - 150}px`,
                  ["--dur" as string]: `${70 + ((c * 17) % 40)}s`,
                  ["--dir" as string]: c % 2 ? "reverse" : "normal",
                }}
              >
                <div className="wall-track">
                  {[...col, ...col].map((s, k) => (
                    <div key={k} className="wall-card" style={{ aspectRatio: `${s.w} / ${s.h}`, background: s.bg }}>
                      <Image src={s.src} alt="" fill sizes="240px" style={{ objectFit: "cover" }} loading={k < 3 ? "eager" : "lazy"} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="wall-intro">{children}</div>
        <div className="wall-strip">{strip}</div>

        <p className="wall-hint" aria-hidden="true">
          <span className="hint-mouse">Move the cursor to look around. </span>Scroll to open.
        </p>
        <button type="button" className="pill pill--ghost wall-pause" aria-pressed={paused} onClick={() => setPaused((v) => !v)}>
          <span className="pause-ico" aria-hidden="true" />
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
    </section>
  );
}
