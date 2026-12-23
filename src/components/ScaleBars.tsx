import type { Project } from "@/data/site";

/** Dimensions drawn to one scale, like a dimension chain on the sheet. */
export function ScaleBars({ items }: { items: NonNullable<Project["scale"]> }) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <ol className="scale" data-reveal>
      {items.map((d, i) => (
        <li key={d.label} className="scale-row" style={{ ["--w" as string]: d.value / max, ["--i" as string]: i }}>
          <span className="scale-label">{d.label}</span>
          <span className="scale-track">
            <span className="scale-dim">
              <span className="scale-val">
                {d.value} {d.unit}
              </span>
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
