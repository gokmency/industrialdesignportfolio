"use client";

import { useEffect, useState } from "react";

/** Ticks on the right edge, one per section; the one in view shows its name. */
export function SectionIndex({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="sx" aria-label="Sections on this page">
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <button
              type="button"
              className={i.id === active ? "is-on" : ""}
              aria-current={i.id === active ? "true" : undefined}
              onClick={() => document.getElementById(i.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              <span className="sx-label">{i.label}</span>
              <span className="sx-tick" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
