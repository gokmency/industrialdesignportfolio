import Image from "next/image";
import media from "@/data/media.json";
import type { Media } from "@/data/site";

type Meta = { w: number; h: number; bg: string; dark: boolean; blur: string };
const table = media as Record<string, Meta>;

export const metaFor = (src: string): Meta =>
  table[src] ?? { w: 1600, h: 1000, bg: "#e9e8e4", dark: false, blur: "" };

type Props = {
  media: Media;
  sizes: string;
  fit?: "cover" | "contain";
  /** Fixed aspect for the plate; omit to use the image's own ratio. */
  ratio?: string;
  priority?: boolean;
  className?: string;
  caption?: string | false;
  index?: string;
};

/** An image on a plate tinted with the image's own edge colour, so cut-out renders sit flush. */
export function Figure({ media: m, sizes, fit = "cover", ratio, priority, className, caption, index }: Props) {
  const meta = metaFor(m.src);
  const text = caption === false ? undefined : (caption ?? m.caption);
  return (
    <figure className={`fig ${className ?? ""}`}>
      <div
        className={`plate ${fit === "contain" ? "is-contain" : ""}`}
        style={{ background: meta.bg, aspectRatio: ratio ?? `${meta.w} / ${meta.h}` }}
        data-dark={meta.dark || undefined}
      >
        <Image
          src={m.src}
          alt={m.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder={meta.blur && fit === "cover" ? "blur" : "empty"}
          blurDataURL={meta.blur || undefined}
          style={{ objectFit: fit }}
        />
      </div>
      {text ? (
        <figcaption className="cap">
          {index ? <span className="cap-n">{index}</span> : null}
          <span>{text}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
