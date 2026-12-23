import Image from "next/image";
import { ViewTransition } from "react";
import { metaFor } from "@/components/Figure";
import { World } from "@/components/World";
import { WorkCard } from "@/components/WorkCard";
import { categories, profile, projects } from "@/data/site";
import { allShots, balance } from "@/lib/media";

const ratio = (src: string) => {
  const m = metaFor(src);
  return m.h / m.w;
};

export default function Home() {
  const ring = projects
    .filter((p) => p.category !== "archive")
    .map((p) => ({ slug: p.slug, title: p.title, note: p.type }));

  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="page">
      <World shots={allShots()} ring={ring} cta={{ href: `mailto:${profile.contact.email}`, label: "Get in touch" }}>
        <span className="wh-mark">
          <Image src={profile.portrait.src} alt="" fill sizes="50px" style={{ objectFit: "cover" }} />
        </span>
        <h1 className="wh-lead">
          {profile.name}, {profile.title.toLowerCase()}
        </h1>
        <p className="wh-lead wh-now">
          Boats, tile furniture, cast concrete, lighting, parametric forms and 3D visualization, from first sketch to production.
        </p>
      </World>

      <section className="cv" id="cv" aria-label="Curriculum vitae">
        <div className="cv-block" data-reveal>
          <h2 className="lbl">Experience</h2>
          <dl className="rows">
            {profile.experience.map((e) => (
              <div key={e.company}>
                <dt>{e.dates}</dt>
                <dd>
                  <span className="row-t">
                    {e.role}, {e.company}
                  </span>
                  <span className="row-s">{e.bullets[0]}</span>
                </dd>
              </div>
            ))}
            {profile.ventures.map((v) => (
              <div key={v.company}>
                <dt>{v.dates || "Founder"}</dt>
                <dd>
                  <span className="row-t">
                    {v.role}, {v.company}
                  </span>
                  <span className="row-s">{v.detail}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="cv-block" data-reveal>
          <h2 className="lbl">Programs</h2>
          <dl className="rows">
            {profile.toolkit.map((t) => (
              <div key={t.group}>
                <dt>{t.group}</dt>
                <dd>
                  <span className="row-t">{t.items.join(", ")}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="cv-block" data-reveal>
          <h2 className="lbl">Education</h2>
          <dl className="rows">
            {profile.education.map((e) => (
              <div key={e.school}>
                <dt>{e.dates}</dt>
                <dd>
                  <span className="row-t">{e.school}</span>
                  {e.detail ? <span className="row-s">{e.detail}</span> : null}
                </dd>
              </div>
            ))}
            <div>
              <dt>Languages</dt>
              <dd>
                <span className="row-t">{profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="work" id="work" aria-label="Work">
        {categories.map((c, ci) => {
          const list = projects.filter((p) => p.category === c.id);
          const head = (
            <header className="work-head" data-reveal>
              <h2 className="lbl">
                {c.title} <span className="lbl-n">{list.length}</span>
              </h2>
              <p className="work-intro">{c.intro}</p>
            </header>
          );
          if (c.id === "archive") {
            return (
              <section key={c.id} id={c.id} className="work-cat">
                {head}
                <ul className="favs">
                  {list.map((p) => (
                    <li key={p.slug}>
                      <WorkCard p={p} ratio="3 / 4" sizes="(max-width: 760px) 45vw, 16vw" />
                    </li>
                  ))}
                </ul>
              </section>
            );
          }
          const [left, right] = balance(list, (p) => ratio(p.cover.src));
          return (
            <section key={c.id} id={c.id} className="work-cat">
              {head}
              <div className="mason">
                {[left, right].map((col, k) => (
                  <div key={k} className="mason-col">
                    {col.map((p, i) => (
                      <div key={p.slug}>
                        <WorkCard p={p} priority={ci === 0 && i === 0} sizes="(max-width: 760px) 100vw, 50vw" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </section>
      </div>
    </ViewTransition>
  );
}
