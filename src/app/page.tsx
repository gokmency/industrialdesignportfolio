import Image from "next/image";
import { metaFor } from "@/components/Figure";
import { Wall } from "@/components/Wall";
import { WorkCard } from "@/components/WorkCard";
import { categories, profile, projects } from "@/data/site";
import { allShots, balance } from "@/lib/media";

const ratio = (src: string) => {
  const m = metaFor(src);
  return m.h / m.w;
};

export default function Home() {
  const programs = profile.toolkit.flatMap((g) => g.items.map((name) => ({ name, group: g.group })));

  const strip = (
    <div className="strip" aria-label="Programs">
      <div className="strip-track">
        {[0, 1].map((dup) => (
          <ul key={dup} className="strip-set" aria-hidden={dup === 1 || undefined}>
            {programs.map((pr) => (
              <li key={pr.name} className="strip-card">
                <span className="strip-name">{pr.name}</span>
                <span className="strip-group">{pr.group}</span>
                <span className="strip-dot" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <Wall shots={allShots()} strip={strip}>
        <span className="intro-face">
          <Image src={profile.portrait.src} alt="" fill sizes="64px" style={{ objectFit: "cover" }} />
        </span>
        <h1 className="intro-h">
          {profile.name}, {profile.title.toLowerCase()}
        </h1>
        <p className="intro-p">
          Boats, tile furniture, cast concrete, lighting, parametric forms and 3D visualization, from first sketch to production.
        </p>
        <a className="pill pill--big" href={profile.pdf.href} target="_blank" rel="noreferrer">
          Download portfolio
        </a>
      </Wall>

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
                  <span className="row-s">{e.bullets.join(" ")}</span>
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
                    <li key={p.slug} data-reveal>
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
                      <div key={p.slug} data-reveal>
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
    </>
  );
}
