import Image from "next/image";
import Link from "next/link";
import { BucketRender } from "@/components/BucketRender";
import { WorkBrowser } from "@/components/WorkBrowser";
import { Figure } from "@/components/Figure";
import { profile, projects } from "@/data/site";

const toolCount = profile.toolkit.reduce((n, g) => n + g.items.length, 0);

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <div className="hero-top">
          <h1 id="hero-name" className="hero-name">
            <span className="line">
              <span>{profile.first}</span>
            </span>
            <span className="line">
              <span>{profile.last}</span>
            </span>
          </h1>
          <div className="hero-side">
            <p className="hero-role">{profile.title}</p>
            <ul className="hero-disc">
              {profile.disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="hero-plate">
          <BucketRender src="/images/ranova/ranova-hero-render.webp" focusX={0.62} focusY={0.72}>
            <Image
              className="hero-img"
              src="/images/ranova/ranova-hero-render.webp"
              alt="Ránova, a 12 m mono-hull passenger vessel, rendered on dark water."
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "62% 72%" }}
            />
          </BucketRender>
          <figcaption className="cap hero-cap">
            <span className="cap-n">Fig. 01</span>
            <span>Ránova, 12 m passenger vessel, 2026</span>
            <Link href="/work/ranova" className="cap-link">
              View project <span aria-hidden="true">→</span>
            </Link>
          </figcaption>
        </figure>
      </section>

      <section id="profile" className="sec" aria-labelledby="profile-h">
        <header className="sec-head">
          <span className="sec-n">01</span>
          <h2 id="profile-h">Profile</h2>
        </header>

        <div className="profile">
          <div className="profile-lead" data-reveal>
            <p className="lead">{profile.bio}</p>
            <p className="lead lead--muted">{profile.bioClose}</p>
          </div>
          <aside className="profile-card" data-reveal>
            <Figure media={profile.portrait} sizes="(max-width: 760px) 40vw, 220px" caption={false} />
            <dl className="facts">
              <div>
                <dt>Role</dt>
                <dd>{profile.title}</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>B.A. Industrial Design, Yeditepe University</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>100KRAFT, Antalya</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="cv">
          <div className="cv-block" data-reveal>
            <h3 className="cv-h">
              Toolkit <span className="cv-count">{toolCount} programs</span>
            </h3>
            <ul className="tools">
              {profile.toolkit.map((g) => (
                <li key={g.group} className="tools-row">
                  <span className="tools-group">{g.group}</span>
                  <span className="tools-items">
                    {g.items.map((t) => (
                      <span key={t} className="tool">
                        {t}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cv-block" data-reveal>
            <h3 className="cv-h">Experience</h3>
            <ol className="rows">
              {profile.experience.map((e) => (
                <li key={e.company} className="row">
                  <span className="row-date">{e.dates}</span>
                  <div className="row-body">
                    <p className="row-title">
                      {e.role}, <em>{e.company}</em>
                    </p>
                    {e.notes.length ? (
                      <p className="row-notes">
                        {e.notes.map((n) => (
                          <span key={n}>{n}</span>
                        ))}
                      </p>
                    ) : null}
                    <ul className="row-list">
                      {e.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="cv-block" data-reveal>
            <h3 className="cv-h">Studios</h3>
            <ol className="rows">
              {profile.ventures.map((v) => (
                <li key={v.company} className="row">
                  <span className="row-date">{v.dates || "Founder"}</span>
                  <div className="row-body">
                    <p className="row-title">
                      {v.role}, <em>{v.company}</em>
                    </p>
                    <p className="row-text">{v.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="cv-split">
            <div className="cv-block" data-reveal>
              <h3 className="cv-h">Education</h3>
              <ol className="rows">
                {profile.education.map((e) => (
                  <li key={e.school} className="row">
                    <span className="row-date">{e.dates}</span>
                    <div className="row-body">
                      <p className="row-title">{e.school}</p>
                      {e.detail ? <p className="row-text">{e.detail}</p> : null}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="cv-block" data-reveal>
              <h3 className="cv-h">Languages</h3>
              <ol className="rows">
                {profile.languages.map((l) => (
                  <li key={l.name} className="row">
                    <span className="row-date">{l.level}</span>
                    <div className="row-body">
                      <p className="row-title">{l.name}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a className="pdf" href={profile.pdf.href} target="_blank" rel="noreferrer">
                <span>Download {profile.pdf.label}</span>
                <span className="pdf-meta">{profile.pdf.size}</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="sec" aria-labelledby="work-h">
        <header className="sec-head">
          <span className="sec-n">02</span>
          <h2 id="work-h">Work</h2>
          <span className="sec-aside">{projects.length} projects</span>
        </header>
        <WorkBrowser />
      </section>

      <section id="contact" className="sec sec--contact" aria-labelledby="contact-h">
        <header className="sec-head">
          <span className="sec-n">03</span>
          <h2 id="contact-h">Contact</h2>
        </header>
        <div className="contact">
          <p className="contact-line" data-reveal>
            For design, modeling, visualization or production work:
          </p>
          <a className="contact-mail" href={`mailto:${profile.contact.email}`} data-reveal>
            {profile.contact.email}
          </a>
          <ul className="contact-list" data-reveal>
            <li>
              <span>Phone</span>
              <a href={profile.contact.phoneHref}>{profile.contact.phone}</a>
            </li>
            {profile.contact.links.map((l) => (
              <li key={l.label}>
                <span>{l.label}</span>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.handle} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
            <li>
              <span>Portfolio</span>
              <a href={profile.pdf.href} target="_blank" rel="noreferrer">
                {profile.pdf.size} <span aria-hidden="true">↓</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
