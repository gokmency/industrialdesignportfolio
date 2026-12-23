"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Media } from "@/data/site";
import { metaFor } from "@/components/Figure";

/** Editorial gallery; any figure opens full screen, arrows and Esc work. */
export function Gallery({ items, start = 2, fit = "cover" }: { items: Media[]; start?: number; fit?: "cover" | "contain" }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const show = useCallback((i: number, el: HTMLElement) => {
    opener.current = el;
    setOpen(i);
  }, []);

  const close = useCallback(() => {
    setOpen(null);
    dialog.current?.close();
    opener.current?.focus();
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (open === null || !d) return;
    if (!d.open) d.showModal();
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, items.length]);

  const cur = open === null ? null : items[open];

  return (
    <>
      <div className="gallery">
        {items.map((m, i) => {
          const meta = metaFor(m.src);
          const wide = meta.w / meta.h > 1.55;
          return (
            <figure key={m.src} className={`gal ${wide ? "gal--wide" : ""}`} data-reveal>
              <button type="button" className="gal-btn" onClick={(e) => show(i, e.currentTarget)} aria-label={`Enlarge: ${m.caption ?? m.alt}`}>
                <span className={`plate ${fit === "contain" ? "is-contain" : ""}`} style={{ background: meta.bg, aspectRatio: `${meta.w} / ${meta.h}` }}>
                  <Image
                    src={m.src}
                    alt={m.alt}
                    fill
                    sizes={wide ? "(max-width: 760px) 100vw, 90vw" : "(max-width: 760px) 100vw, 45vw"}
                    style={{ objectFit: fit }}
                    placeholder={meta.blur ? "blur" : "empty"}
                    blurDataURL={meta.blur || undefined}
                  />
                </span>
              </button>
              <figcaption className="cap">
                <span className="cap-n">Fig. {String(i + start).padStart(2, "0")}</span>
                <span>{m.caption ?? m.alt}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <dialog ref={dialog} className="lightbox" onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && close()} aria-label="Image viewer">
        {cur ? (
          <div className="lb-inner">
            <div className="lb-img">
              <Image key={cur.src} src={cur.src} alt={cur.alt} fill sizes="100vw" style={{ objectFit: "contain" }} />
            </div>
            <div className="lb-bar">
              <span className="cap-n">
                {String((open ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <span className="lb-cap">{cur.caption ?? cur.alt}</span>
              <span className="lb-ctrl">
                <button type="button" onClick={() => setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length))} aria-label="Previous image">
                  ←
                </button>
                <button type="button" onClick={() => setOpen((i) => (i === null ? i : (i + 1) % items.length))} aria-label="Next image">
                  →
                </button>
                <button type="button" onClick={close} aria-label="Close viewer">
                  Close
                </button>
              </span>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
