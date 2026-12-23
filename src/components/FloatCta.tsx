"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * The contact pill that floats at the bottom of every page. On the home page
 * the picture wall hands it over once the wall has scrolled away; near the
 * footer it steps aside.
 */
export function FloatCta({ href, label }: { href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const path = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.querySelector("[data-world]")) el.classList.add("on");
    const foot = document.querySelector(".ft");
    if (!foot) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("foot", e.isIntersecting), { rootMargin: "0px 0px -40px 0px" });
    io.observe(foot);
    return () => io.disconnect();
  }, [path]);

  return (
    <a ref={ref} className="float-cta" href={href}>
      {label}
    </a>
  );
}
