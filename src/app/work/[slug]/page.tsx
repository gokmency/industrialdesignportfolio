import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure, metaFor } from "@/components/Figure";
import { ScaleBars } from "@/components/ScaleBars";
import { Tile } from "@/components/Tile";
import { VariantViewer } from "@/components/VariantViewer";
import { categoryById, projectBySlug, projectIndex, projects } from "@/data/site";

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
  const siblings = projects.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);
  const m = metaFor(p.cover.src);
  const contain = p.coverFit === "contain";

  return (
    <article className="pj">
      <figure className={`pj-hero ${contain ? "is-contain" : ""}`} style={{ background: m.bg }}>
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          fill
          priority
          sizes="100vw"
          placeholder={m.blur && !contain ? "blur" : "empty"}
          blurDataURL={m.blur || undefined}
          style={{ objectFit: contain ? "contain" : "cover", objectPosition: p.coverPos ?? "50% 50%" }}
        />
      </figure>

      <p className="pj-kicker">{cat.label}</p>
      <span className="pj-rule" aria-hidden="true" />

      <header className="pj-intro">
        <h1 className="display display--md">{p.title}</h1>
        <div className="pj-text">
          <p>{p.summary}</p>
          {p.body ? <p>{p.body}</p> : null}
          <dl className="meta">
            <div>
              <dt>Category</dt>
              <dd>{cat.title}</dd>
            </div>
            <div>
              <dt>Project type</dt>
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
            {p.brief?.map((b) => (
              <div key={b.label} className="meta-wide">
                <dt>{b.label}</dt>
                <dd>{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {p.variants ? (
        <section className="pj-sec">
          <h2 className="pj-h">Patterns and colours</h2>
          <VariantViewer variants={p.variants} />
        </section>
      ) : null}

      {p.scale ? (
        <section className="pj-sec">
          <h2 className="pj-h">Principal dimensions</h2>
          <ScaleBars items={p.scale} />
        </section>
      ) : null}

      {p.drawing ? (
        <section className="pj-sec">
          <h2 className="pj-h">Drawing</h2>
          <div className="pj-sheet" data-reveal>
            <Figure media={p.drawing} sizes="(max-width: 1100px) 100vw, 1100px" fit="contain" />
          </div>
        </section>
      ) : null}

      {p.specs || p.swatches ? (
        <section className="pj-sec">
          <h2 className="pj-h">Specification</h2>
          <div className="pj-spec" data-reveal>
            {p.specs ? (
              <dl className="meta meta--rows">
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
        </section>
      ) : null}

      {p.layers ? (
        <section className="pj-sec">
          <h2 className="pj-h">Materials and construction</h2>
          {p.exploded ? (
            <div className="pj-sheet" data-reveal>
              <Figure media={p.exploded} sizes="(max-width: 1100px) 100vw, 1100px" />
            </div>
          ) : null}
          <ol className="layers">
            {p.layers.map((l) => (
              <li key={l.title} data-reveal>
                <span className="layer-img">
                  <Figure media={l.media} sizes="(max-width: 760px) 100vw, 33vw" fit="contain" ratio="4 / 3" caption={false} />
                </span>
                <h3>{l.title}</h3>
                <dl className="meta meta--rows">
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
        </section>
      ) : null}

      {p.gallery?.length ? (
        <ul className="stack" aria-label="Images">
          {p.gallery.map((g) => (
            <li key={g.src} data-reveal>
              <Figure media={g} sizes="(max-width: 1100px) 100vw, 1100px" />
            </li>
          ))}
        </ul>
      ) : null}

      {p.process ? (
        <section className="pj-sec">
          <h2 className="pj-h">Grasshopper definition</h2>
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
            <p className="cap">Inputs on the left, geometry out on the right.</p>
          </div>
        </section>
      ) : null}

      {p.link ? (
        <p className="pj-out" data-reveal>
          <a href={p.link.href} target="_blank" rel="noreferrer" className="more">
            {p.link.label}
          </a>
        </p>
      ) : null}

      {siblings.length ? (
        <section className="pj-sec pj-more">
          <h2 className="pj-h">More {cat.label.toLowerCase() === "100kraft" ? "from 100KRAFT" : `in ${cat.label}`}</h2>
          <ul className="grid">
            {siblings.map((s) => (
              <li key={s.slug} data-reveal>
                <Tile p={s} sizes="(max-width: 760px) 50vw, 33vw" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav className="pj-nav" aria-label="Project navigation">
        <Link href={`/#${p.category}`} className="pj-back">
          Back
        </Link>
        <Link href={`/work/${next.slug}`} className="pj-next">
          <span>Next project</span> {next.title}
        </Link>
      </nav>
    </article>
  );
}
