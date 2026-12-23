import { profile } from "@/data/site";

export function SiteFooter() {
  const { contact } = profile;
  return (
    <footer className="ft" id="contact">
      <div className="ft-main">
        <h2 className="ft-h">get in touch</h2>
        <div className="ft-body">
          <p className="ft-lead">
            For projects, production work or a copy of the full portfolio, write to{" "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <dl className="ft-list">
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </dd>
            </div>
            {contact.links.map((l) => (
              <div key={l.label}>
                <dt>{l.label}</dt>
                <dd>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.handle}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="ft-c">
        © {profile.name} {new Date().getFullYear()}
      </p>
    </footer>
  );
}
