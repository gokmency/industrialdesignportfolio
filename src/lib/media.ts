import { metaFor } from "@/components/Figure";
import { projects, type Media, type Project } from "@/data/site";

export type Shot = Media & { w: number; h: number; bg: string; slug: string; title: string };

/** Every picture on the site, cover first, tagged with the project it belongs to. */
export function allShots(): Shot[] {
  const seen = new Set<string>();
  const out: Shot[] = [];
  const add = (m: Media | undefined, p: Project) => {
    if (!m || seen.has(m.src)) return;
    seen.add(m.src);
    const meta = metaFor(m.src);
    out.push({ ...m, w: meta.w, h: meta.h, bg: meta.bg, slug: p.slug, title: p.title });
  };
  for (const p of projects) {
    if (p.category === "archive") continue; // small files, kept off the wall
    add(p.cover, p);
    p.gallery?.slice(0, 3).forEach((g) => add(g, p));
    if (p.variants) Object.values(p.variants.images).slice(0, 4).forEach((g) => add(g, p));
  }
  return out;
}

/** Split items into two columns of about equal height, keeping reading order. */
export function balance<T>(items: T[], height: (t: T) => number): [T[], T[]] {
  const cols: [T[], T[]] = [[], []];
  const h = [0, 0];
  for (const it of items) {
    const i = h[0] <= h[1] ? 0 : 1;
    cols[i].push(it);
    h[i] += height(it) + 0.12;
  }
  return cols;
}
