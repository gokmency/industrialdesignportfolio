"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";

const nav = [
  { href: "/#profile", label: "Profile", id: "profile" },
  { href: "/#work", label: "Work", id: "work" },
  { href: "/#contact", label: "Contact", id: "contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  const current = pathname === "/" ? active : pathname.startsWith("/work") ? "work" : null;

  return (
    <header className={`hdr ${scrolled ? "is-scrolled" : ""}`}>
      <Link href="/" className="hdr-name" aria-label={`${profile.name}, home`}>
        {profile.name}
        <span className="hdr-role">{profile.title}</span>
      </Link>
      <nav className="hdr-nav" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.id} href={n.href} className={current === n.id ? "is-active" : undefined}>
            {n.label}
          </Link>
        ))}
      </nav>
      <a className="hdr-cv" href={profile.pdf.href} target="_blank" rel="noreferrer">
        CV<span aria-hidden="true"> ↓</span>
      </a>
    </header>
  );
}
