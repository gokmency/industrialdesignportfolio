"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/site";

/** Pick a pattern and a concrete colour; the panel swaps in place. */
export function VariantViewer({ variants }: { variants: NonNullable<Project["variants"]> }) {
  const [pattern, setPattern] = useState(variants.patterns[0].id);
  const [colour, setColour] = useState(variants.colours[0].id);
  const key = `${pattern}-${colour}`;
  const cur = variants.images[key];
  return (
    <div className="variants" data-reveal>
      <div className="variants-stage">
        {Object.entries(variants.images).map(([k, m]) => (
          <div key={k} className={`variants-img ${k === key ? "is-on" : ""}`}>
            <Image src={m.src} alt={k === key ? m.alt : ""} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: "cover" }} loading={k.startsWith(variants.patterns[0].id) ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
      <div className="variants-ui">
        <p className="variants-now" aria-live="polite">
          {cur?.alt}
        </p>
        <fieldset>
          <legend>Pattern</legend>
          <div className="seg">
            {variants.patterns.map((p) => (
              <button key={p.id} type="button" aria-pressed={pattern === p.id} className={pattern === p.id ? "is-on" : ""} onClick={() => setPattern(p.id)}>
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Colour</legend>
          <div className="dots">
            {variants.colours.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={colour === c.id}
                className={colour === c.id ? "is-on" : ""}
                onClick={() => setColour(c.id)}
                style={{ ["--c" as string]: c.hex }}
              >
                <span className="dot" aria-hidden="true" />
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
