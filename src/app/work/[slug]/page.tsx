import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure, metaFor } from "@/components/Figure";
import { Gallery } from "@/components/Gallery";
import { ScaleBars } from "@/components/ScaleBars";
import { VariantViewer } from "@/components/VariantViewer";
import { categoryById, pad, projectBySlug, projectIndex, projects } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  const cat = categoryById(p.category);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.title} — Burak Yüzgüç`,
      description: p.summary,
      images: [{ url: p.cover.src, alt: p.cover.alt }],
      type: "article",
      section: cat.title,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();

  const i = projectIndex(p.slug);
  const cat = categoryById(p.category);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const siblings = projects.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  const coverMeta = metaFor(p.cover.src);
  const fit = p.coverFit ?? "cover";
  const ratio = coverMeta.w / coverMeta.h;
  const narrow = fit === "cover" && ratio < 1.2;
  // a portrait cover leaves half the row empty, so the About text sits beside it
  const split = narrow && Boolean(p.body);
  // figure numbering runs through the page
  let fig = 1;
  const nextFig = () => pad(++fig);

  return (
    <article className="pj">
      <header className="pj-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/#work">Work</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/?category=${p.category}#work`}>{cat.label}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{p.title}</span>
        </nav>
        <div className="pj-title">
          <span className="pj-n">
            P.{pad(i + 1)} <span className="pj-of">/ {pad(projects.length)}</span>
          </span>
          <h1>{p.title}</h1>
        </div>
        <div className="pj-intro">
          <p className="pj-summary">{p.summary}</p>
          <dl className="pj-meta">
            <div>
              <dt>Category</dt>
              <dd>{cat.title}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{p.type}</dd>
            </div>
            {p.year ? (
              <div>
                <dt>Year</dt>
                <dd>{p.year}</dd>
              </div>
            ) : null}
            {p.credit ? (
              <div>
                <dt>Studio</dt>
                <dd>{p.credit}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </header>

      {split ? (
        <div className="pj-split">
          <section className="pj-body pj-body--side">
            <h2 className="pj-h">About</h2>
            <p className="lead">{p.body}</p>
          </section>
        <figure
          className="pj-hero pj-hero--narrow"
          style={{ ["--r" as string]: ratio }}
        >
          <div
            className="plate"
            style={{
              background: coverMeta.bg,
              aspectRatio: `${coverMeta.w} / ${coverMeta.h}`,
            }}
          >
            <Image
              src={p.cover.src}
              alt={p.cover.alt}
              fill
              priority
              sizes="100vw"
              style={{ objectFit: fit }}
              placeholder={coverMeta.blur ? "blur" : "empty"}
              blurDataURL={coverMeta.blur || undefined}
            />
          </div>
          <figcaption className="cap">
            <span className="cap-n">Fig. 01</span>
            <span>{p.cover.caption ?? p.title}</span>
          </figcaption>
        </figure>
        </div>
      ) : (
        <figure
          className={`pj-hero ${fit === "contain" ? "pj-hero--contain" : ""} ${narrow ? "pj-hero--narrow" : ""}`}
          style={{ ["--r" as string]: ratio }}
        >
          <div
            className={`plate ${fit === "contain" ? "is-contain" : ""}`}
            style={{
              background: coverMeta.bg,
              aspectRatio: fit === "contain" ? "16 / 9" : `${coverMeta.w} / ${coverMeta.h}`,
            }}
          >
            <Image
              src={p.cover.src}
              alt={p.cover.alt}
              fill
              priority
              sizes="100vw"
              style={{ objectFit: fit }}
              placeholder={coverMeta.blur && fit === "cover" ? "blur" : "empty"}
              blurDataURL={coverMeta.blur || undefined}
            />
          </div>
          <figcaption className="cap">
            <span className="cap-n">Fig. 01</span>
            <span>{p.cover.caption ?? p.title}</span>
          </figcaption>
        </figure>
      )}

      {p.body && !split ? (
        <section className="pj-sec pj-body" data-reveal>
          <h2 className="pj-h">About</h2>
          <p className="lead">{p.body}</p>
        </section>
      ) : null}

      {p.brief ? (
        <section className="pj-sec" aria-label="Brief">
          <h2 className="pj-h">Brief</h2>
          <dl className="brief">
            {p.brief.map((b) => (
              <div key={b.label} data-reveal>
                <dt>{b.label}</dt>
                <dd>{b.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {p.variants ? (
        <section className="pj-sec">
          <h2 className="pj-h">Patterns & colours</h2>
          <VariantViewer variants={p.variants} />
        </section>
      ) : null}

      {p.scale ? (
        <section className="pj-sec">
          <h2 className="pj-h">Principal dimensions</h2>
          <ScaleBars items={p.scale} />
        </section>
      ) : null}

      {p.drawing || p.specs ? (
        <section className={`pj-sec pj-tech ${p.drawing ? "" : "pj-tech--solo"} ${p.drawing && !p.specs && !p.swatches ? "pj-tech--full" : ""}`}>
          <h2 className="pj-h">{p.drawing ? "Drawing & specification" : "Specification"}</h2>
          <div className="tech">
            {p.drawing ? (
              <div className="tech-drawing" data-reveal>
                <Figure media={p.drawing} sizes="(max-width: 900px) 100vw, 60vw" fit="contain" index={`Fig. ${nextFig()}`} />
              </div>
            ) : null}
            {p.specs || p.swatches ? (
              <div className="tech-side" data-reveal>
                {p.specs ? (
                  <dl className="specs">
                    {p.specs.map((s) => (
                      <div key={s.label}>
                        <dt>{s.label}</dt>
                        <dd>{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {p.swatches ? (
                  <div className="swatches">
                    <p className="swatches-h">Glazes</p>
                    <ul>
                      {p.swatches.map((s) => (
                        <li key={s.name}>
                          <span className="tile" style={{ ["--t" as string]: s.hex, ["--g" as string]: s.grout }} aria-hidden="true" />
                          {s.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {p.layers ? (
        <section className="pj-sec">
          <h2 className="pj-h">Materials & construction</h2>
          <div className={`build ${p.exploded ? "" : "build--plain"}`}>
            {p.exploded ? (
              <div className="build-view" data-reveal>
                <Figure media={p.exploded} sizes="(max-width: 900px) 100vw, 55vw" index={`Fig. ${nextFig()}`} />
              </div>
            ) : null}
            <ol className="layers">
              {p.layers.map((l, k) => (
                <li key={l.title} className="layer" data-reveal>
                  <div className="layer-head">
                    <span className="layer-thumb">
                      <Figure media={l.media} sizes="140px" fit="contain" caption={false} />
                    </span>
                    <span>
                      <span className="layer-n">Layer {pad(k + 1)}</span>
                      <h3>{l.title}</h3>
                    </span>
                  </div>
                  <dl className="specs">
                    {l.rows.map(([a, b]) => (
                      <div key={a}>
                        <dt>{a}</dt>
                        <dd>{b}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {p.gallery?.length ? (
        <section className="pj-sec">
          <h2 className="pj-h">Views & details</h2>
          <Gallery items={p.gallery} start={fig + 1} />
        </section>
      ) : null}

      {p.process ? (
        <section className="pj-sec">
          <h2 className="pj-h">Process</h2>
          <div className="process" data-reveal>
            <div className="process-scroll" tabIndex={0} aria-label="Grasshopper definition, scrollable">
              <Image
                src={p.process.src}
                alt={p.process.alt}
                width={metaFor(p.process.src).w}
                height={metaFor(p.process.src).h}
                sizes="(max-width: 760px) 1600px, 100vw"
              />
            </div>
            <p className="cap">
              <span className="cap-n">Grasshopper</span>
              <span>The definition behind the form: inputs on the left, geometry out on the right.</span>
            </p>
          </div>
        </section>
      ) : null}

      {p.link ? (
        <section className="pj-sec pj-link" data-reveal>
          <a href={p.link.href} target="_blank" rel="noreferrer" className="outlink">
            {p.link.label} <span aria-hidden="true">↗</span>
          </a>
        </section>
      ) : null}

      {siblings.length ? (
        <section className="pj-sec pj-more">
          <h2 className="pj-h">More in {cat.label}</h2>
          <ul className="more">
            {siblings.map((s) => {
              const m = metaFor(s.cover.src);
              return (
                <li key={s.slug} data-reveal>
                  <Link href={`/work/${s.slug}`} className="more-link">
                    <span className={`plate ${s.coverFit === "contain" ? "is-contain" : ""}`} style={{ background: m.bg, aspectRatio: "4 / 3" }}>
                      <Image src={s.cover.src} alt={s.cover.alt} fill sizes="(max-width: 760px) 50vw, 25vw" style={{ objectFit: s.coverFit ?? "cover" }} />
                    </span>
                    <span className="more-title">{s.title}</span>
                    <span className="more-sub">{s.year ?? s.type}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <nav className="pager" aria-label="Project navigation">
        <Link href={`/work/${prev.slug}`} className="pager-prev">
          <span className="pager-k">← Previous</span>
          <span className="pager-t">{prev.title}</span>
        </Link>
        <Link href={`/work/${next.slug}`} className="pager-next">
          <span className="pager-k">Next →</span>
          <span className="pager-t">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
