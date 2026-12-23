"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`hdr ${scrolled ? "is-scrolled" : ""}`}>
      <Link href="/" className="hdr-name" aria-label={`${profile.name}, home`}>
        {profile.name}
      </Link>
      <nav className="hdr-nav" aria-label="Main">
        {nav.map((n) => {
          const on = pathname === n.href || pathname.startsWith(`${n.href}/`);
          return (
            <Link key={n.href} href={n.href} className={on ? "is-active" : undefined} aria-current={on ? "page" : undefined}>
              {n.label}
            </Link>
          );
        })}
        <a className="hdr-cv" href={profile.pdf.href} target="_blank" rel="noreferrer">
          CV
        </a>
      </nav>
    </header>
  );
}
