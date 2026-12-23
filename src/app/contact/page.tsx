import type { Metadata } from "next";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, phone and links for Burak Yüzgüç, industrial designer.",
};

export default function ContactPage() {
  return (
    <section className="sec sec--contact sec--page" aria-labelledby="contact-h">
      <header className="sec-head">
        <h1 id="contact-h">Contact</h1>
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
  );
}
