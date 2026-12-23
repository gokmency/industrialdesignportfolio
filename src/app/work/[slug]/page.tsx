import type { Metadata } from "next";
import Image from "next/image";
import { ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure, metaFor } from "@/components/Figure";
import { ScaleBars } from "@/components/ScaleBars";
import { SectionIndex } from "@/components/SectionIndex";
import { VariantViewer } from "@/components/VariantViewer";
import { categoryById, profile, projectBySlug, projectIndex, projects, type Media } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.title} — Burak Yüzgüç`,
      description: p.summary,
      images: [{ url: p.cover.src, alt: p.cover.alt }],
      type: "article",
    },
  };
}

type Sec = { id: string; label: string; kicker: string; title: string; text?: string; body: React.ReactNode };

const pic = (m: Media, sizes = "(max-width: 900px) 100vw, 1100px", fit: "cover" | "contain" = "cover") => (
  <Figure media={m} sizes={sizes} fit={fit} caption={false} className="cs-fig" />
);

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();

  const i = projectIndex(p.slug);
  const cat = categoryById(p.category);
  const next = projects[(i + 1) % projects.length];
  const m = metaFor(p.cover.src);
  const contain = p.coverFit === "contain";

  const secs: Sec[] = [];
  if (p.variants)
    secs.push({
      id: "variants",
      label: "Patterns",
      kicker: "Patterns",
      title: "Three patterns, four concrete colours",
      text: "Pick a pattern and a colour; the panel changes in place.",
      body: <VariantViewer variants={p.variants} />,
    });
  if (p.scale)
    secs.push({
      id: "scale",
      label: "Dimensions",
      kicker: "Dimensions",
      title: "Principal dimensions",
      text: "Drawn to one scale, with a person for reference.",
      body: <ScaleBars items={p.scale} />,
    });
  if (p.drawing)
    secs.push({
      id: "drawing",
      label: "Drawing",
      kicker: "Drawing",
      title: p.drawing.caption ?? "Technical drawing",
      body: pic(p.drawing, undefined, "contain"),
    });
  if (p.specs || p.swatches)
    secs.push({
      id: "spec",
      label: "Specification",
      kicker: "Specification",
      title: p.swatches ? "Sizes and glazes" : "Specification",
      body: (
        <div className="cs-spec">
          {p.specs ? (
            <dl className="rows rows--tight">
              {p.specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {p.swatches ? (
            <ul className="glazes" aria-label="Glazes">
              {p.swatches.map((s) => (
                <li key={s.name}>
                  <span className="glaze" style={{ background: s.hex }} aria-hidden="true" />
                  {s.name}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ),
    });
  if (p.exploded)
    secs.push({
      id: "build",
      label: "Construction",
      kicker: "Construction",
      title: p.exploded.caption ?? "Exploded view",
      body: pic(p.exploded),
    });
  p.layers?.forEach((l, k) =>
    secs.push({
      id: `layer-${k + 1}`,
      label: l.title,
      kicker: `Layer ${k + 1}`,
      title: l.title,
      text: l.rows.map(([a, b]) => `${a}: ${b}.`).join(" "),
      body: pic(l.media, undefined, "contain"),
    }),
  );
  p.gallery?.forEach((g, k) =>
    secs.push({
      id: `view-${k + 1}`,
      label: g.caption ?? `View ${k + 1}`,
      kicker: "View",
      title: g.caption ?? `View ${k + 1}`,
      body: pic(g),
    }),
  );
  if (p.process)
    secs.push({
      id: "process",
      label: "Grasshopper",
      kicker: "Process",
      title: "The Grasshopper definition",
      text: "Inputs on the left, geometry out on the right. Scroll sideways to follow it.",
      body: (
        <div className="process-scroll" tabIndex={0} aria-label="Grasshopper definition, scrollable">
          <Image src={p.process.src} alt={p.process.alt} width={metaFor(p.process.src).w} height={metaFor(p.process.src).h} sizes="(max-width: 760px) 1600px, 100vw" />
        </div>
      ),
    });

  const index = [
    { id: "overview", label: "Overview" },
    ...(p.body ? [{ id: "intro", label: "Introduction" }] : []),
    ...secs.map((s) => ({ id: s.id, label: s.label })),
    { id: "contact-cta", label: "Work with Burak" },
    { id: "next", label: "Next project" },
  ];

  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
    <article className="cs">
      <nav className="rail" aria-label="All projects">
        <ul>
          {projects.map((x) => {
            const xm = metaFor(x.cover.src);
            return (
              <li key={x.slug}>
                <Link href={`/work/${x.slug}`} className={x.slug === p.slug ? "is-on" : ""} aria-current={x.slug === p.slug ? "page" : undefined} title={x.title}>
                  <span className="sr">{x.title}</span>
                  <Image src={x.cover.src} alt="" fill sizes="64px" style={{ objectFit: x.coverFit === "contain" ? "contain" : "cover", background: xm.bg }} />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <SectionIndex items={index} />

      <div className="cs-main">
        <header className="cs-head" id="overview">
          <p className="cs-name">{p.title}</p>
          <h1 className="cs-title">{p.summary}</h1>
          <dl className="rows rows--tight cs-meta">
            {p.year ? (
              <div>
                <dt>Year</dt>
                <dd>{p.year}</dd>
              </div>
            ) : null}
            <div>
              <dt>Category</dt>
              <dd>
                <Link href={`/#${p.category}`} className="u">
                  {cat.title}
                </Link>
              </dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{p.type}</dd>
            </div>
            {p.credit ? (
              <div>
                <dt>Studio</dt>
                <dd>{p.credit}</dd>
              </div>
            ) : null}
            {p.brief?.map((b) => (
              <div key={b.label}>
                <dt>{b.label}</dt>
                <dd>{b.text}</dd>
              </div>
            ))}
          </dl>
        </header>

        <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
        <figure className={`cs-hero ${contain ? "is-contain" : ""}`} style={{ background: m.bg, aspectRatio: contain ? "16 / 10" : `${m.w} / ${m.h}` }}>
          <Image
            src={p.cover.src}
            alt={p.cover.alt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 1160px"
            placeholder={m.blur && !contain ? "blur" : "empty"}
            blurDataURL={m.blur || undefined}
            style={{ objectFit: contain ? "contain" : "cover" }}
          />
        </figure>
        </ViewTransition>

        {p.body ? (
          <section className="cs-text" id="intro" data-reveal>
            <p className="cs-kicker">Introduction</p>
            <p>{p.body}</p>
          </section>
        ) : null}

        {secs.map((s) => (
          <section key={s.id} id={s.id} className="cs-sec">
            <div className="cs-text" data-reveal>
              <p className="cs-kicker">{s.kicker}</p>
              <h2 className="cs-h">{s.title}</h2>
              {s.text ? <p>{s.text}</p> : null}
            </div>
            <div className="cs-body" data-reveal>
              {s.body}
            </div>
          </section>
        ))}

        <section className="cs-text cs-cta" id="contact-cta" data-reveal>
          <p>For design, modeling, visualization or production work, write to Burak and the conversation starts there.</p>
          <p>
            <a className="u" href={`mailto:${profile.contact.email}`}>
              {profile.contact.email}
            </a>
          </p>
          {p.link ? (
            <p>
              <a className="u" href={p.link.href} target="_blank" rel="noreferrer">
                {p.link.label}
              </a>
            </p>
          ) : null}
        </section>

        <Link href={`/work/${next.slug}`} className="cs-next" id="next">
          <span className="cs-kicker">Next</span>
          <span className="cs-next-t">{next.title}</span>
          <span className="cs-next-s">
            {next.type}
            {next.year ? `, ${next.year}` : ""}
          </span>
        </Link>
      </div>
    </article>
    </ViewTransition>
  );
}
