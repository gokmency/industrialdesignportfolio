import Link from "next/link";
import { FloatCta } from "@/components/FloatCta";
import { profile } from "@/data/site";

export function SiteFooter() {
  const { contact } = profile;
  return (
    <>
      <footer className="ft" id="contact">
        <nav aria-label="Pages">
          <ul className="pills">
            <li>
              <Link href="/#work" className="pill">
                work
              </Link>
            </li>
            <li>
              <Link href="/#cv" className="pill">
                cv
              </Link>
            </li>
            <li>
              <Link href="/about" className="pill">
                about
              </Link>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="pill">
                email
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="pill">
                phone
              </a>
            </li>
            {contact.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="pill">
                  {l.label.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="ft-c">
          © {profile.name} {new Date().getFullYear()} · <a href={`mailto:${contact.email}`}>{contact.email}</a> · {contact.phone}
        </p>
      </footer>
      <FloatCta href={`mailto:${contact.email}`} label="Get in touch" />
    </>
  );
}
