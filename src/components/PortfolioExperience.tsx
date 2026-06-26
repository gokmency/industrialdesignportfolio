"use client";

import Image from "next/image";
import {
  ArrowUp,
  ArrowUpRight,
  Download,
  ExternalLink,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  archiveWorks,
  computational,
  livingSpaces,
  objectLighting,
  profile,
  ranova,
  type ImageAsset,
} from "@/data/portfolio";

type PageKey = "design" | "about" | "contact";

type GalleryWork = {
  title: string;
  category: string;
  year: string;
  description: string;
  image: ImageAsset;
};

const navItems: Array<{ href: string; label: string; key: PageKey }> = [
  { href: "/design", label: "Design", key: "design" },
  { href: "/about", label: "About", key: "about" },
  { href: "/contact", label: "Contact", key: "contact" },
];

const makeWork = (
  title: string,
  category: string,
  year: string,
  image: ImageAsset,
  description: string,
): GalleryWork => ({
  title,
  category,
  year,
  image,
  description,
});

const galleryWorks: GalleryWork[] = [
  makeWork(
    "Ránova",
    "Marine design",
    "2026",
    ranova.hero,
    "Passenger boat concept shaped around hull, cabin and production logic.",
  ),
  makeWork(
    "Ránova Front",
    "Transportation",
    "2026",
    ranova.front,
    "Front render study for stance, glazing and cabin volume.",
  ),
  makeWork(
    "Technical Plan",
    "Drawing",
    "2026",
    ranova.drawing,
    "Dimensioned plan and elevation drawing for scale communication.",
  ),
  ...ranova.details.map((detail) =>
    makeWork(
      detail.label,
      "Marine detail",
      "2026",
      detail.image,
      "Ránova detail view from the passenger vessel design system.",
    ),
  ),
  ...ranova.construction.map((item) =>
    makeWork(
      item.title,
      "Construction",
      "2026",
      item.image,
      item.lines[0] ?? "Material and production detail study.",
    ),
  ),
  makeWork(
    "Top View",
    "Marine layout",
    "2026",
    {
      src: "/images/ranova/ranova-top-view.webp",
      alt: "Top view render of Ránova passenger boat.",
    },
    "Top view composition showing deck proportion and passenger layout.",
  ),
  makeWork(
    "Ránova Index Aft",
    "Marine render",
    "2026",
    {
      src: "/images/hero/ranova-index-aft.webp",
      alt: "Aft render of the Ránova vessel.",
    },
    "Aft render used as a compact visual index for the vessel.",
  ),
  makeWork(
    "Ránova Index Side",
    "Marine render",
    "2026",
    {
      src: "/images/hero/ranova-index-side.webp",
      alt: "Side render of the Ránova vessel.",
    },
    "Side composition focused on hull line and cabin silhouette.",
  ),
  makeWork(
    "Kitchenette",
    "Interior product",
    "2025",
    livingSpaces.kitchenette.hero,
    "Compact kitchenette system for startup office environments.",
  ),
  ...livingSpaces.kitchenette.images.map((image, index) =>
    makeWork(
      ["Workstation Detail", "Storage Detail", "Dimension Render"][index] ??
        "Kitchenette Detail",
      "Furniture system",
      "2025",
      image,
      "Compact kitchen and workstation detail study.",
    ),
  ),
  makeWork(
    "Kitchenette Transform",
    "Furniture system",
    "2025",
    {
      src: "/images/living-spaces/kitchenette-transform-views.webp",
      alt: "Kitchenette transform view sequence.",
    },
    "Transformation sequence for compact storage and workstation use.",
  ),
  makeWork(
    "Kitchenette Line Views",
    "Drawing",
    "2025",
    {
      src: "/images/living-spaces/kitchenette-line-views.webp",
      alt: "Line views of the kitchenette design.",
    },
    "Line view sheet for compact kitchenette proportion and layout.",
  ),
  makeWork(
    "Drawing Table",
    "Furniture",
    "2025",
    {
      src: "/images/living-spaces/kitchenette-drawing-table.webp",
      alt: "Drawing table detail from the kitchenette project.",
    },
    "Workspace detail from the compact furniture system.",
  ),
  makeWork(
    "Coffee Detail",
    "Interior detail",
    "2025",
    {
      src: "/images/living-spaces/kitchenette-coffee-detail.webp",
      alt: "Coffee detail in the kitchenette project.",
    },
    "Small appliance and surface detail in the kitchenette system.",
  ),
  ...livingSpaces.wallSystem.images.map((image, index) =>
    makeWork(
      ["Modular Wall", "Wall Room", "Wall Detail"][index] ?? "Wall System",
      "Storage system",
      "2025",
      image,
      "Modular wall system with panels, shelving and repeatable geometry.",
    ),
  ),
  ...objectLighting.images.map((image, index) =>
    makeWork(
      ["Cube Light", "Directional Light", "Lighting Sequence"][index] ??
        "Lighting Study",
      "Object design",
      "2025",
      image,
      "Object-scale study of light direction, material and form.",
    ),
  ),
  ...computational.images.map((image, index) =>
    makeWork(
      [
        "Surface Strip",
        "Lattice Vessel",
        "Smooth Parametric Form",
        "Voronoi Forms",
        "Branching Stand",
      ][index] ?? "Computational Study",
      "Computational",
      "2025",
      image,
      "Parametric modeling and procedural surface exploration.",
    ),
  ),
  makeWork(
    "Node Strip",
    "Computational",
    "2025",
    {
      src: "/images/computational/node-strip-a.webp",
      alt: "Node strip computational study.",
    },
    "Node-based strip study for repeated surface behavior.",
  ),
  ...archiveWorks.map((work) =>
    makeWork(
      work.title,
      "Archive",
      work.year,
      work,
      "Supporting design archive: product, vehicle and form exploration.",
    ),
  ),
];

const aboutFacts = [
  ["Name", profile.name],
  ["Role", profile.title],
  ["Focus", "Marine / Product / Parametric"],
  ["Education", "Industrial Design, Yeditepe University"],
  ["Experience", "Bering Yachts / Badilli Yachts / Grainz Studio"],
  ["Tools", "Rhino, Grasshopper, Blender, SolidWorks"],
];

const contactLinks = [
  {
    href: `mailto:${profile.contact.email}`,
    label: profile.contact.email,
    icon: Mail,
  },
  {
    href: `tel:${profile.contact.phone.replace(/\D/g, "")}`,
    label: profile.contact.phone,
    icon: Phone,
  },
  {
    href: profile.contact.linkedin,
    label: "LinkedIn",
    icon: ExternalLink,
    external: true,
  },
  {
    href: profile.contact.behance,
    label: "Behance",
    icon: ExternalLink,
    external: true,
  },
  {
    href: "/documents/portfolio.pdf",
    label: "Portfolio PDF",
    icon: Download,
    external: true,
  },
];

export function PortfolioExperience() {
  return <GalleryPage />;
}

export function GalleryPage() {
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const moveModal = useCallback((direction: 1 | -1) => {
    setModalIndex((current) => {
      if (current === null) return current;
      return (current + direction + galleryWorks.length) % galleryWorks.length;
    });
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalIndex]);

  useEffect(() => {
    if (modalIndex === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalIndex(null);
      if (event.key === "ArrowRight") moveModal(1);
      if (event.key === "ArrowLeft") moveModal(-1);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalIndex, moveModal]);

  return (
    <PageShell active="design">
      <main className="gallery-page">
        <GalleryGrid openModal={setModalIndex} />
      </main>
      {modalIndex !== null && (
        <WorkModal
          work={galleryWorks[modalIndex]}
          current={modalIndex + 1}
          total={galleryWorks.length}
          close={() => setModalIndex(null)}
          moveModal={moveModal}
        />
      )}
    </PageShell>
  );
}

export function AboutPage() {
  return (
    <PageShell active="about">
      <main className="page-main">
        <section className="about-page" data-reveal>
          <div className="about-page__media">
            <ImageFrame
              image={profile.portrait}
              sizes="(max-width: 860px) 76vw, 32vw"
            />
          </div>
          <div className="about-page__content">
            <p className="eyebrow">About me</p>
            <h1>Industrial designer focused on marine and product systems.</h1>
            <p className="page-lead">
              Digital modeling, visualization and production-aware design for
              physical products.
            </p>
            <div className="about-facts">
              {aboutFacts.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <p>{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}

export function ContactPage() {
  return (
    <PageShell active="contact">
      <main className="page-main page-main--contact">
        <section className="contact-page" data-reveal>
          <div>
            <p className="eyebrow">Contact</p>
            <h1>Let’s work.</h1>
            <p className="page-lead">
              Industrial design, marine concepts, product visualization and
              model-based collaboration.
            </p>
          </div>
          <div className="contact-links">
            {contactLinks.map(({ href, label, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
              >
                <Icon size={18} aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </section>
        <footer className="page-footer">
          <span>All works © {profile.name} {profile.year}</span>
          <a href="/design">
            Back to design
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </footer>
      </main>
    </PageShell>
  );
}

function PageShell({
  active,
  children,
}: {
  active: PageKey;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
        onUpdate: (self) => {
          gsap.set(".site-progress__bar", { scaleX: self.progress });
        },
      });

      if (reduceMotion) {
        gsap.set("[data-reveal]", { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="portfolio-site">
      <SiteHeader
        active={active}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      {children}
    </div>
  );
}

function SiteHeader({
  active,
  isMenuOpen,
  setIsMenuOpen,
}: {
  active: PageKey;
  isMenuOpen: boolean;
  setIsMenuOpen: (value: boolean) => void;
}) {
  return (
    <header className="site-header">
      <div className="site-progress" aria-hidden="true">
        <span className="site-progress__bar" />
      </div>
      <a className="site-header__brand" href="/design" aria-label="Design gallery">
        Burak Yüzgüç
      </a>
      <nav className="site-header__nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={active === item.key ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <button
        className="site-header__menu"
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <div className={`mobile-menu ${isMenuOpen ? "is-open" : ""}`}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={active === item.key ? "page" : undefined}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}

function GalleryGrid({
  openModal,
}: {
  openModal: (index: number) => void;
}) {
  return (
    <section className="gallery-section" aria-label="Design gallery">
      <div className="gallery-grid">
        {galleryWorks.map((work, index) => (
          <button
            key={`${work.title}-${work.year}`}
            className="gallery-tile"
            type="button"
            data-reveal
            onClick={() => openModal(index)}
          >
            <ImageFrame
              image={work.image}
              priority={index < 3}
              sizes="(max-width: 760px) 100vw, 33vw"
              unoptimized={work.image.src.includes("drawing")}
            />
            <span className="gallery-tile__overlay">
              <span>
                <strong>{work.title}</strong>
                <small>{work.category} / {work.year}</small>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function WorkModal({
  work,
  current,
  total,
  close,
  moveModal,
}: {
  work: GalleryWork;
  current: number;
  total: number;
  close: () => void;
  moveModal: (direction: 1 | -1) => void;
}) {
  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title} project preview`}
    >
      <button
        className="modal__backdrop"
        type="button"
        aria-label="Close project preview"
        onClick={close}
      />
      <article className="modal__panel">
        <button
          className="modal__close"
          type="button"
          aria-label="Close project preview"
          onClick={close}
        >
          <X size={20} />
        </button>
        <div className="modal__media">
          <ImageFrame
            image={work.image}
            sizes="(max-width: 900px) 92vw, 68vw"
            contain
            unoptimized={work.image.src.includes("drawing")}
          />
        </div>
        <div className="modal__body">
          <span>
            {current} / {total}
          </span>
          <h2>{work.title}</h2>
          <p>{work.description}</p>
          <small>{work.category} / {work.year}</small>
          <div className="modal__controls">
            <button type="button" onClick={() => moveModal(-1)}>
              Previous
            </button>
            <button type="button" onClick={() => moveModal(1)}>
              Next
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

function ImageFrame({
  image,
  sizes,
  priority = false,
  unoptimized = false,
  contain = false,
}: {
  image: ImageAsset;
  sizes: string;
  priority?: boolean;
  unoptimized?: boolean;
  contain?: boolean;
}) {
  return (
    <span className={`image-frame ${contain ? "image-frame--contain" : ""}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        unoptimized={unoptimized}
        sizes={sizes}
      />
    </span>
  );
}
