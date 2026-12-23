import { Figure } from "@/components/Figure";
import Image from "next/image";
import Link from "next/link";
import { metaFor } from "@/components/Figure";
import { profile, projectBySlug, projects, type Project } from "@/data/site";

const selected = ["ranova", "y-collection", "startup-kitchenette", "h-collection", "cube-light", "wall-decor"]
  .map((s) => projectBySlug(s))
  .filter((p): p is Project => Boolean(p));

export default function Home() {
  return (
    <>
      <section className="intro" aria-labelledby="intro-h">
        <h1 id="intro-h" className="intro-eyebrow">
          {profile.name}, <span>{profile.title.toLowerCase()}</span>
        </h1>
        <p className="intro-text">{profile.bio}</p>
        <nav className="intro-jump" aria-label="On this page">
          <a href="#profile">Programs &amp; experience</a>
          <Link href="/work">{projects.length} projects</Link>
          <a href={profile.pdf.href} target="_blank" rel="noreferrer">
            Download CV <span>{profile.pdf.size}</span>
          </a>
        </nav>
      </section>

      <section id="profile" className="sec" aria-labelledby="profile-h">
        <header className="sec-head">
          <h2 id="profile-h">Profile</h2>
        </header>

        <div className="panels">
          <aside className="panel panel--id" data-reveal>
            <Figure media={profile.portrait} sizes="(max-width: 760px) 50vw, 260px" caption={false} />
            <dl className="facts">
              <div>
                <dt>Role</dt>
                <dd>{profile.title}</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>100KRAFT, Antalya</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}</dd>
              </div>
            </dl>
            <a className="pdf" href={profile.pdf.href} target="_blank" rel="noreferrer">
              <span>Download CV</span>
              <span className="pdf-meta">{profile.pdf.size}</span>
            </a>
          </aside>

          <div className="panel panel--tools" data-reveal>
            <h3 className="panel-h">Programs</h3>
            <ul className="tools">
              {profile.toolkit.map((g) => (
                <li key={g.group}>
                  <span className="tools-group">{g.group}</span>
                  <span className="tools-items">{g.items.join(", ")}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel panel--exp" data-reveal>
            <h3 className="panel-h">Experience</h3>
            <ol className="tl">
              {profile.experience.map((e) => (
                <li key={e.company}>
                  <span className="tl-date">{e.dates}</span>
                  <p className="tl-title">
                    {e.role} <em>— {e.company}</em>
                  </p>
                  <ul className="tl-list">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
              {profile.ventures.map((v) => (
                <li key={v.company}>
                  {v.dates ? <span className="tl-date">{v.dates}</span> : null}
                  <p className="tl-title">
                    {v.role} <em>— {v.company}</em>
                  </p>
                  <p className="tl-text">{v.detail}</p>
                </li>
              ))}
            </ol>

            <h3 className="panel-h panel-h--gap">Education</h3>
            <ol className="tl">
              {profile.education.map((e) => (
                <li key={e.school}>
                  <span className="tl-date">{e.dates}</span>
                  <p className="tl-title">{e.school}</p>
                  {e.detail ? <p className="tl-text">{e.detail}</p> : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="work" className="sec" aria-labelledby="work-h">
        <header className="sec-head">
          <h2 id="work-h">Selected work</h2>
          <Link href="/work" className="sec-more">
            All {projects.length} projects <span aria-hidden="true">→</span>
          </Link>
        </header>
        <ul className="sel">
          {selected.map((p) => {
            const meta = metaFor(p.cover.src);
            return (
              <li key={p.slug} data-reveal>
                <Link href={`/work/${p.slug}`} className="sel-link">
                  <span className={`sel-plate ${p.coverFit === "contain" ? "is-contain" : ""}`} style={{ background: meta.bg }}>
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      style={{ objectFit: p.coverFit ?? "cover", objectPosition: p.coverPos }}
                    />
                  </span>
                  <span className="sel-meta">
                    <span className="sel-title">{p.title}</span>
                    <span className="sel-sub">{p.type}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="contact" className="sec sec--contact" aria-labelledby="contact-h">
        <header className="sec-head">
          <h2 id="contact-h">Contact</h2>
          <Link href="/contact" className="sec-more">
            All details <span aria-hidden="true">→</span>
          </Link>
        </header>
        <a className="contact-mail" href={`mailto:${profile.contact.email}`} data-reveal>
          {profile.contact.email}
        </a>
      </section>
    </>
  );
}
