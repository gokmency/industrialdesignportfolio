import { ViewTransition } from "react";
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
    <ViewTransition enter="page-in" exit="page-out" default="none">
    <article className="ab">
      <header className="cs-head">
        <p className="cs-name">About</p>
        <h1 className="cs-title">{profile.bio}</h1>
        <p className="ab-close">{profile.bioClose}</p>
      </header>

      <figure className="ab-portrait" style={{ background: m.bg }} data-reveal>
        <Image src={profile.portrait.src} alt={profile.portrait.alt} fill priority sizes="(max-width: 760px) 100vw, 520px" style={{ objectFit: "cover" }} />
      </figure>

      <section className="cs-text" data-reveal>
        <h2 className="lbl">Experience</h2>
        <dl className="rows">
          {profile.experience.map((e) => (
            <div key={e.company}>
              <dt>{e.dates}</dt>
              <dd>
                <span className="row-t">
                  {e.role}, {e.company}
                </span>
                {e.notes.map((n) => (
                  <span key={n} className="row-s">
                    {n}
                  </span>
                ))}
                <ul className="row-list">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cs-text" data-reveal>
        <h2 className="lbl">Contact</h2>
        <dl className="rows">
          <div>
            <dt>Email</dt>
            <dd>
              <a className="u" href={`mailto:${profile.contact.email}`}>
                {profile.contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a className="u" href={profile.contact.phoneHref}>
                {profile.contact.phone}
              </a>
            </dd>
          </div>
          {profile.contact.links.map((l) => (
            <div key={l.label}>
              <dt>{l.label}</dt>
              <dd>
                <a className="u" href={l.href} target="_blank" rel="noreferrer">
                  {l.handle}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
    </ViewTransition>
  );
}
