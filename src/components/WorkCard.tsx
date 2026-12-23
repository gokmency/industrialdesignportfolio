import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { metaFor } from "@/components/Figure";
import { categoryById, type Project } from "@/data/site";

/** Picture at its own proportions, name and tag underneath. The picture grows into the project page. */
export function WorkCard({ p, sizes, priority, ratio }: { p: Project; sizes: string; priority?: boolean; ratio?: string }) {
  const m = metaFor(p.cover.src);
  const contain = p.coverFit === "contain";
  const tag = p.year ?? categoryById(p.category).label;
  return (
    <Link href={`/work/${p.slug}`} className="wc">
      <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
        <span className={`wc-img ${contain ? "is-contain" : ""}`} style={{ background: m.bg, aspectRatio: ratio ?? `${m.w} / ${m.h}` }}>
          <span className="wc-zoom">
            <Image
              src={p.cover.src}
              alt={p.cover.alt}
              fill
              sizes={sizes}
              priority={priority}
              placeholder={m.blur && !contain ? "blur" : "empty"}
              blurDataURL={m.blur || undefined}
              style={{ objectFit: contain ? "contain" : "cover", objectPosition: p.coverPos ?? "50% 50%" }}
            />
          </span>
        </span>
      </ViewTransition>
      <span className="wc-cap">
        <span className="wc-row">
          <span className="wc-title">{p.title}</span>
          <span className="wc-tag">{tag}</span>
        </span>
        <span className="wc-sub">{p.type}</span>
      </span>
    </Link>
  );
}
