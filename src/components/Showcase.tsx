"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categoryById, pad, type Project } from "@/data/site";

const HOLD = 5200;

/** Full-bleed showroom: featured work crossfades with a slow push-in; the bars are the clock. */
export function Showcase({ items }: { items: Project[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || document.documentElement.classList.contains("rm")) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % items.length), HOLD);
    return () => window.clearTimeout(t);
  }, [i, paused, items.length]);

  const cur = items[i];
  return (
    <section
      className="show"
      aria-roledescription="carousel"
      aria-label="Selected work"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {items.map((p, k) => (
        <div key={p.slug} className={`show-slide ${k === i ? "is-on" : ""}`} aria-hidden={k !== i}>
          <Image
            src={p.cover.src}
            alt={k === i ? p.cover.alt : ""}
            fill
            priority={k === 0}
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: p.coverPos ?? "50% 50%" }}
          />
        </div>
      ))}
      <div className="show-shade" aria-hidden="true" />

      <div className="show-top">
        <h1 className="show-name">
          <span>Burak</span> <span>Yüzgüç</span>
        </h1>
        <p className="show-role">Industrial designer — marine, product, parametric, visualization.</p>
      </div>

      <div className="show-bottom">
        <Link href={`/work/${cur.slug}`} className="show-cur" key={cur.slug}>
          <span className="show-k">
            {pad(i + 1)} / {pad(items.length)} · {categoryById(cur.category).label}
          </span>
          <span className="show-title">{cur.title}</span>
          <span className="show-go">
            View project <span aria-hidden="true">→</span>
          </span>
        </Link>
        <div className="show-bars" role="tablist" aria-label="Choose a project">
          {items.map((p, k) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={p.title}
              className={`show-bar ${k === i ? "is-on" : ""} ${k < i ? "is-past" : ""} ${paused ? "is-paused" : ""}`}
              onClick={() => setI(k)}
              style={{ ["--hold" as string]: `${HOLD}ms` }}
            >
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
