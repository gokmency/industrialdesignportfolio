"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#cv", label: "CV" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  // close the phone menu whenever the route or hash changes
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <header className={`hd ${open ? "is-open" : ""}`}>
      <Link href="/" className="mark" aria-label={`${profile.name}, home`} onClick={() => setOpen(false)}>
        <span>{profile.first}</span>
        <b>{profile.last}</b>
      </Link>
      <button
        type="button"
        className="hd-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr">{open ? "Close menu" : "Open menu"}</span>
        <span className="bars" aria-hidden="true" />
      </button>
      <nav id="site-nav" className="hd-nav" aria-label="Main">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            aria-current={n.href === path ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {n.label}
          </Link>
        ))}
        <a className="hd-cta" href={profile.pdf.href} target="_blank" rel="noreferrer">
          Portfolio PDF
        </a>
      </nav>
    </header>
  );
}
