"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import {
  categories,
  categoryById,
  pad,
  projects,
  type CategoryId,
} from "@/data/site";
import { metaFor } from "@/components/Figure";

type Filter = "all" | CategoryId;
type View = "grid" | "index";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function WorkBrowser({
  initialView = "grid",
}: { initialView?: View } = {}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<View>(initialView);
  const gridRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  // read ?category= once, so a detail page can link back to its group
  useEffect(() => {
    gsap.registerPlugin(Flip);
    const c = new URLSearchParams(window.location.search).get("category");
    if (!c || !categories.some((x) => x.id === c)) return;
    const id = requestAnimationFrame(() => setFilter(c as CategoryId));
    return () => cancelAnimationFrame(id);
  }, []);

  const counts = useMemo(() => {
    const m = new Map<Filter, number>([["all", projects.length]]);
    for (const p of projects) m.set(p.category, (m.get(p.category) ?? 0) + 1);
    return m;
  }, []);

  const choose = useCallback(
    (next: Filter) => {
      if (next === filter) return;
      if (
        gridRef.current &&
        view === "grid" &&
        !document.documentElement.classList.contains("rm")
      ) {
        flipState.current = Flip.getState(
          gridRef.current.querySelectorAll(".card"),
        );
      }
      setFilter(next);
      const url = new URL(window.location.href);
      if (next === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", next);
      window.history.replaceState(
        null,
        "",
        url.pathname + url.search + url.hash,
      );
    },
    [filter, view],
  );

  useIsoLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !gridRef.current) return;
    flipState.current = null;
    Flip.from(state, {
      targets: gridRef.current.querySelectorAll(".card"),
      duration: 0.7,
      ease: "power3.inOut",
      absolute: true,
      scale: false,
      stagger: 0.012,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.25, ease: "power3.out" },
        ),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.25 }),
    });
  }, [filter]);

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);
  let bigCount = 0;
  const current = filter === "all" ? null : categoryById(filter);

  return (
    <div className="work">
      <div className="work-bar">
        <div
          className="filters"
          role="toolbar"
          aria-label="Filter work by category"
        >
          {(["all", ...categories.map((c) => c.id)] as Filter[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`filter ${filter === id ? "is-on" : ""}`}
              aria-pressed={filter === id}
              onClick={() => choose(id)}
            >
              {id === "all" ? "All" : categoryById(id).label}
              <sup>{pad(counts.get(id) ?? 0)}</sup>
            </button>
          ))}
        </div>
        <div className="views" role="group" aria-label="Layout">
          <button
            type="button"
            aria-pressed={view === "grid"}
            className={view === "grid" ? "is-on" : ""}
            onClick={() => setView("grid")}
          >
            Grid
          </button>
          <button
            type="button"
            aria-pressed={view === "index"}
            className={view === "index" ? "is-on" : ""}
            onClick={() => setView("index")}
          >
            Index
          </button>
        </div>
      </div>

      <p className="work-intro" aria-live="polite">
        {current ? (
          <>
            <strong>{current.title}.</strong> {current.intro}
          </>
        ) : (
          <>
            <strong>{projects.length} works</strong> across marine, furniture,
            lighting, computational and concept design.
          </>
        )}
      </p>

      {view === "grid" ? (
        <ul
          className={`grid ${filter === "all" ? "grid--all" : ""}`}
          ref={gridRef}
        >
          {visible.map((p) => {
            const n = projects.indexOf(p) + 1;
            const meta = metaFor(p.cover.src);
            const big = filter === "all" && p.feature;
            // big cards alternate sides so the small ones pack around them
            const side = big && bigCount++ % 2 === 1 ? "card--right" : "";
            return (
              <li
                key={p.slug}
                className={`card ${big ? "card--big" : ""} ${side}`}
                data-flip-id={p.slug}
              >
                <Link href={`/work/${p.slug}`} className="card-link">
                  <div
                    className={`card-plate ${p.coverFit === "contain" ? "is-contain" : ""}`}
                    style={{ background: meta.bg }}
                  >
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes={
                        big
                          ? "(max-width: 760px) 100vw, 66vw"
                          : "(max-width: 760px) 50vw, (max-width: 1100px) 50vw, 33vw"
                      }
                      style={{
                        objectFit: p.coverFit ?? "cover",
                        objectPosition: p.coverPos,
                      }}
                      placeholder={
                        meta.blur && p.coverFit !== "contain" ? "blur" : "empty"
                      }
                      blurDataURL={meta.blur || undefined}
                    />
                    <span className="crop" aria-hidden="true" />
                  </div>
                  <div className="card-meta">
                    <span className="card-n">P.{pad(n)}</span>
                    <span className="card-title">{p.title}</span>
                    <span className="card-sub">
                      {categoryById(p.category).label}
                      {p.year ? ` · ${p.year}` : ""}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <IndexList items={visible} />
      )}
    </div>
  );
}

function IndexGroup({
  show,
  id,
  children,
}: {
  show: boolean;
  id: CategoryId;
  children: React.ReactNode;
}) {
  if (!show) return <>{children}</>;
  const c = categoryById(id);
  const n = projects.filter((p) => p.category === id).length;
  return (
    <>
      <li className="index-group">
        <span>{c.title}</span>
        <span>{pad(n)}</span>
      </li>
      {children}
    </>
  );
}

function IndexList({ items }: { items: typeof projects }) {
  const grouped = new Set(items.map((p) => p.category)).size > 1;
  const [hover, setHover] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = preview.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX + 24);
      y(e.clientY - 90);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const active = items.find((p) => p.slug === hover);

  return (
    <>
      <ol className="index">
        <li className="index-head" aria-hidden="true">
          <span>No.</span>
          <span>Title</span>
          <span>Type</span>
          <span>Category</span>
          <span>Year</span>
        </li>
        {items.map((p, k) => (
          <IndexGroup
            key={p.slug}
            show={grouped && (k === 0 || items[k - 1].category !== p.category)}
            id={p.category}
          >
            <li>
              <Link
                href={`/work/${p.slug}`}
                className="index-row"
                onPointerEnter={() => setHover(p.slug)}
                onPointerLeave={() =>
                  setHover((h) => (h === p.slug ? null : h))
                }
                onFocus={() => setHover(p.slug)}
                onBlur={() => setHover(null)}
              >
                <span
                  className="index-thumb"
                  style={{ background: metaFor(p.cover.src).bg }}
                  aria-hidden="true"
                >
                  <Image
                    src={p.cover.src}
                    alt=""
                    fill
                    sizes="96px"
                    style={{ objectFit: p.coverFit ?? "cover" }}
                  />
                </span>
                <span className="index-n">
                  P.{pad(projects.indexOf(p) + 1)}
                </span>
                <span className="index-title">{p.title}</span>
                <span className="index-type">{p.type}</span>
                <span className="index-cat">
                  {categoryById(p.category).label}
                </span>
                <span className="index-year">{p.year ?? "—"}</span>
              </Link>
            </li>
          </IndexGroup>
        ))}
      </ol>
      <div
        ref={preview}
        className={`peek ${active ? "is-on" : ""}`}
        aria-hidden="true"
      >
        {items.map((p) => (
          <div
            key={p.slug}
            className={`peek-img ${p.slug === hover ? "is-on" : ""}`}
            style={{ background: metaFor(p.cover.src).bg }}
          >
            <Image
              src={p.cover.src}
              alt=""
              fill
              sizes="280px"
              style={{ objectFit: p.coverFit ?? "cover" }}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </>
  );
}
