import type { Metadata } from "next";
import Image from "next/image";
import { metaFor } from "@/components/Figure";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: profile.bio,
  alternates: { canonical: "/about" },
};

export default function About() {
  const m = metaFor(profile.portrait.src);
  return (
    <article className="ab">
      <header className="ab-head">
        <h1 className="display">About</h1>
      </header>

      <div className="ab-grid">
        <figure className="ab-portrait" data-reveal>
          <span className="ab-plate" style={{ background: m.bg }}>
            <Image src={profile.portrait.src} alt={profile.portrait.alt} fill priority sizes="(max-width: 760px) 100vw, 40vw" style={{ objectFit: "cover" }} />
          </span>
        </figure>
        <div className="ab-text" data-reveal>
          <p className="ab-lead">{profile.bio}</p>
          <p>{profile.bioClose}</p>
          <dl className="meta">
            <div>
              <dt>Disciplines</dt>
              <dd>{profile.disciplines.join(", ")}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}</dd>
            </div>
          </dl>
          <a className="btn" href={profile.pdf.href} target="_blank" rel="noreferrer">
            Download portfolio <span className="btn-note">{profile.pdf.size}</span>
          </a>
        </div>
      </div>

      <section className="cv cv--full" aria-labelledby="exp-h">
        <div className="cv-block" data-reveal>
          <h2 id="exp-h" className="h2">
            Experience
          </h2>
          <ul className="rows">
            {profile.experience.map((e) => (
              <li key={e.company} className="row">
                <span className="row-date">{e.dates}</span>
                <span className="row-main">
                  <span className="row-title">
                    {e.role}, {e.company}
                  </span>
                  {e.notes.map((n) => (
                    <span key={n} className="row-note">
                      {n}
                    </span>
                  ))}
                  <ul className="row-list">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="cv-block" data-reveal>
          <h2 className="h2">Studios</h2>
          <ul className="rows">
            {profile.ventures.map((v) => (
              <li key={v.company} className="row">
                <span className="row-date">{v.dates || "—"}</span>
                <span className="row-main">
                  <span className="row-title">
                    {v.role}, {v.company}
                  </span>
                  <span className="row-sub">{v.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
