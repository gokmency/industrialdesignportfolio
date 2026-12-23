import Image from "next/image";
import Link from "next/link";
import { metaFor } from "@/components/Figure";
import type { Project } from "@/data/site";

/** Square project tile: the picture, then the name underneath. */
export function Tile({ p, sizes, priority }: { p: Project; sizes: string; priority?: boolean }) {
  const m = metaFor(p.cover.src);
  const contain = p.coverFit === "contain";
  return (
    <Link href={`/work/${p.slug}`} className="tile">
      <span className={`tile-img ${contain ? "is-contain" : ""}`} style={{ background: m.bg }}>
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
      <span className="tile-title">{p.title}</span>
    </Link>
  );
}
