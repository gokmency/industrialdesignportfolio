import { Figure } from "@/components/Figure";
import { Showcase } from "@/components/Showcase";
import { WordLight } from "@/components/WordLight";
import { WorkBrowser } from "@/components/WorkBrowser";
import { profile, projectBySlug, projects, type Project } from "@/data/site";

const featured = ["ranova", "y-collection", "cube-light", "startup-kitchenette", "wall-decor", "h-collection"]
  .map((s) => projectBySlug(s))
  .filter((p): p is Project => Boolean(p));

const toolCount = profile.toolkit.reduce((n, g) => n + g.items.length, 0);

export default function Home() {
  return (
    <>
      <Showcase items={featured} />

      <section className="statement" aria-label="About">
        <p className="eyebrow">Burak Yüzgüç — {profile.title}</p>
        <WordLight text={`${profile.bio} ${profile.bioClose}`} />
      </section>

      <section id="profile" className="sec" aria-labelledby="profile-h">
        <header className="sec-head">
          <h2 id="profile-h">Profile</h2>
          <span className="sec-aside">Programs, experience, education</span>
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
            <h3 className="panel-h">
              Programs <span>{toolCount}</span>
            </h3>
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
                  <span className="tl-date">{v.dates || "Founder"}</span>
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
          <h2 id="work-h">Work</h2>
          <span className="sec-aside">{projects.length} projects</span>
        </header>
        <WorkBrowser initialView="index" />
      </section>

      <section id="contact" className="sec sec--contact" aria-labelledby="contact-h">
        <header className="sec-head">
          <h2 id="contact-h">Contact</h2>
        </header>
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
        </ul>
      </section>
    </>
  );
}
