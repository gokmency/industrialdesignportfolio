"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/site";

const nav = [
  { href: "/#work", label: "work" },
  { href: "/#cv", label: "cv" },
  { href: "/#studio", label: "100kraft" },
  { href: "/about", label: "about" },
];

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="hd">
      <Link href="/" className="pill pill--mark">
        burakyuzguc
      </Link>
      <nav className="hd-nav" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="pill" aria-current={n.href === path ? "page" : undefined}>
            {n.label}
          </Link>
        ))}
        <a className="pill pill--dark" href={profile.pdf.href} target="_blank" rel="noreferrer">
          portfolio pdf
        </a>
      </nav>
    </header>
  );
}
