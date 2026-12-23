import Link from "next/link";
import { Tile } from "@/components/Tile";
import { categories, profile, projects } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="intro">
        <h1 className="display">Bridging digital design and real-world manufacturing.</h1>
        <p className="intro-sub">
          {profile.name} · {profile.title} · {profile.disciplines.join(", ")}
        </p>
      </section>

      <section className="cv" id="cv" aria-labelledby="cv-h">
        <h2 id="cv-h" className="sr">
          Curriculum vitae
        </h2>

        <div className="cv-block" data-reveal>
          <h3 className="h2">Experience</h3>
          <ul className="rows">
            {profile.experience.map((e) => (
              <li key={e.company} className="row">
                <span className="row-date">{e.dates}</span>
                <span className="row-main">
                  <span className="row-title">
                    {e.role}, {e.company}
                  </span>
                  <span className="row-sub">{e.bullets[0]}</span>
                </span>
              </li>
            ))}
            {profile.ventures.map((v) => (
              <li key={v.company} className="row">
                <span className="row-date">{v.dates || "Founder"}</span>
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

        <div className="cv-block" data-reveal>
          <h3 className="h2">Programs</h3>
          <ul className="rows">
            {profile.toolkit.map((t) => (
              <li key={t.group} className="row">
                <span className="row-date">{t.group}</span>
                <span className="row-main">
                  <span className="row-title">{t.items.join(", ")}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cv-block" data-reveal>
          <h3 className="h2">Education</h3>
          <ul className="rows">
            {profile.education.map((e) => (
              <li key={e.school} className="row">
                <span className="row-date">{e.dates}</span>
                <span className="row-main">
                  <span className="row-title">{e.school}</span>
                  {e.detail ? <span className="row-sub">{e.detail}</span> : null}
                </span>
              </li>
            ))}
            <li className="row">
              <span className="row-date">Languages</span>
              <span className="row-main">
                <span className="row-title">
                  {profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}
                </span>
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="work" id="work" aria-labelledby="work-h">
        <h2 id="work-h" className="sr">
          Work
        </h2>
        <nav className="cats" aria-label="Categories">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`}>
              {c.label}
              <sup>{projects.filter((p) => p.category === c.id).length}</sup>
            </a>
          ))}
        </nav>
        {categories.map((c, ci) => {
          const list = projects.filter((p) => p.category === c.id);
          return (
            <section key={c.id} id={c.id} className={`cat cat--${c.id}`} aria-labelledby={`${c.id}-h`}>
              <header className="cat-head" data-reveal>
                <h3 id={`${c.id}-h`} className="h2">
                  {c.title}
                </h3>
                <p className="cat-intro">{c.intro}</p>
              </header>
              <ul className="grid">
                {list.map((p, i) => (
                  <li key={p.slug} data-reveal style={{ ["--d" as string]: i % 3 }}>
                    <Tile
                      p={p}
                      priority={ci === 0 && i < 3}
                      sizes={
                        c.id === "archive"
                          ? "(max-width: 760px) 50vw, 25vw"
                          : "(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 440px"
                      }
                    />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </section>

      <section className="about-line" data-reveal>
        <p className="display display--md">
          {profile.name} is an industrial designer and the founder of{" "}
          <a href="https://www.100kraft.com" target="_blank" rel="noreferrer">
            100KRAFT
          </a>
          , a product design, prototyping and mould-making studio in Antalya.
        </p>
        <Link href="/about" className="more">
          More about Burak
        </Link>
      </section>
    </>
  );
}
