"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  /** Focus of the cover crop, 0–1. */
  focusX?: number;
  focusY?: number;
  children: React.ReactNode;
};

/**
 * Replays the image the way a V-Ray frame comes in: buckets spiral out from
 * the centre, each one showing a coarse pass before it resolves.
 * The real <Image> sits underneath and takes over when the pass ends.
 */
export function BucketRender({ src, focusX = 0.5, focusY = 0.5, children }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"idle" | "rendering" | "done">("idle");
  const [pct, setPct] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    // reduced motion: CSS shows the photo as is and hides the canvas and HUD
    if (root.classList.contains("rm")) return;
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let cancelled = false;
    const image = new window.Image();
    image.decoding = "async";
    image.src = src;

    const start = () => {
      if (cancelled) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = el.clientWidth;
      const h = el.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;

      // cover crop
      const ir = image.naturalWidth / image.naturalHeight;
      const cr = cv.width / cv.height;
      let sw = image.naturalWidth;
      let sh = image.naturalHeight;
      let sx = 0;
      let sy = 0;
      if (ir > cr) {
        sw = sh * cr;
        sx = (image.naturalWidth - sw) * focusX;
      } else {
        sh = sw / cr;
        sy = (image.naturalHeight - sh) * focusY;
      }

      // full-res frame and a coarse "first pass"
      const full = document.createElement("canvas");
      full.width = cv.width;
      full.height = cv.height;
      full.getContext("2d")!.drawImage(image, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
      const coarse = document.createElement("canvas");
      const cw = Math.max(1, Math.round(cv.width / 22));
      const ch = Math.max(1, Math.round(cv.height / 22));
      coarse.width = cw;
      coarse.height = ch;
      coarse.getContext("2d")!.drawImage(full, 0, 0, cw, ch);

      const bucket = Math.round((w > 700 ? 72 : 48) * dpr);
      const cols = Math.ceil(cv.width / bucket);
      const rows = Math.ceil(cv.height / bucket);
      const cx = (cols - 1) / 2;
      const cy = (rows - 1) / 2;
      const order: { x: number; y: number; d: number }[] = [];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const dx = x - cx;
          const dy = (y - cy) * 1.15;
          // spiral: distance first, then angle
          const a = (Math.atan2(dy, dx) + Math.PI) / (Math.PI * 2);
          order.push({ x, y, d: Math.hypot(dx, dy) + a * 0.9 });
        }
      order.sort((a, b) => a.d - b.d);

      ctx.fillStyle = "#0e1114";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.imageSmoothingEnabled = false;

      const total = order.length;
      const duration = Math.min(2200, 900 + total * 9);
      const threads = 8;
      const stage = 0.42; // share of a bucket's life spent in the coarse pass
      const life = (duration / total) * threads * 1.6;
      const t0 = performance.now();
      const drawn = new Uint8Array(total);
      setState("rendering");

      const bracket = (x: number, y: number) => {
        const s = bucket;
        const k = Math.round(s * 0.22);
        ctx.strokeStyle = "rgba(255,255,255,0.85)";
        ctx.lineWidth = Math.max(1, dpr);
        ctx.beginPath();
        ctx.moveTo(x, y + k); ctx.lineTo(x, y); ctx.lineTo(x + k, y);
        ctx.moveTo(x + s - k, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s, y + k);
        ctx.moveTo(x + s, y + s - k); ctx.lineTo(x + s, y + s); ctx.lineTo(x + s - k, y + s);
        ctx.moveTo(x + k, y + s); ctx.lineTo(x, y + s); ctx.lineTo(x, y + s - k);
        ctx.stroke();
      };

      const tick = (now: number) => {
        if (cancelled) return;
        const t = now - t0;
        let done = 0;
        for (let i = 0; i < total; i++) {
          const startAt = (i / total) * (duration - life);
          const local = (t - startAt) / life;
          if (local < 0) break;
          const b = order[i];
          const x = b.x * bucket;
          const y = b.y * bucket;
          if (local >= 1) {
            if (drawn[i] !== 2) {
              ctx.drawImage(full, x, y, bucket, bucket, x, y, bucket, bucket);
              drawn[i] = 2;
            }
            done++;
            continue;
          }
          // coarse pass, then the final pixels with the bucket outline on top
          const fx = (x / cv.width) * cw;
          const fy = (y / cv.height) * ch;
          const fs = (bucket / cv.width) * cw;
          const fsy = (bucket / cv.height) * ch;
          if (local < stage) ctx.drawImage(coarse, fx, fy, fs, fsy, x, y, bucket, bucket);
          else ctx.drawImage(full, x, y, bucket, bucket, x, y, bucket, bucket);
          drawn[i] = 1;
          bracket(x + 0.5, y + 0.5);
        }
        setPct(Math.round((done / total) * 100));
        setTime(Math.max(0, t));
        if (done < total) raf = requestAnimationFrame(tick);
        else {
          ctx.drawImage(full, 0, 0);
          setState("done");
        }
      };
      raf = requestAnimationFrame(tick);
    };

    // start once the image is decoded and the hero is on screen
    image
      .decode()
      .then(start)
      .catch(() => setState("done"));
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [src, focusX, focusY]);

  return (
    <div ref={wrap} className={`render render--${state}`}>
      {children}
      <canvas ref={canvas} className="render-canvas" aria-hidden="true" />
      <div className="render-hud" aria-hidden="true">
        <span className="render-dot" />
        <span>{state === "done" ? "Rendered" : "Rendering"}</span>
        <span className="render-bar">
          <span style={{ transform: `scaleX(${state === "done" ? 1 : pct / 100})` }} />
        </span>
        <span className="render-num">{state === "done" ? "100" : String(pct).padStart(2, "0")}%</span>
        <span className="render-time">
          {(state === "done" && time === 0 ? 0 : time / 1000).toFixed(1)}s
        </span>
      </div>
    </div>
  );
}
