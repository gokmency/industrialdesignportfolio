/*
 * Every line of copy on the site lives here. Text comes from Burak's CV and
 * portfolio PDF (public/documents/portfolio.pdf) and, for the 100KRAFT pieces,
 * from 100kraft.com. Do not add claims that are not in those sources.
 */

export type Media = {
  src: string;
  alt: string;
  caption?: string;
};

export type CategoryId =
  | "marine"
  | "studio"
  | "living"
  | "objects"
  | "computational"
  | "archive";

export type Category = {
  id: CategoryId;
  label: string;
  title: string;
  intro: string;
};

export type Project = {
  slug: string;
  title: string;
  category: CategoryId;
  year?: string;
  /** Short type line, e.g. "Passenger vessel". */
  type: string;
  summary: string;
  body?: string;
  cover: Media;
  coverFit?: "cover" | "contain";
  /** object-position for the cover in cropped card plates */
  coverPos?: string;
  feature?: boolean;
  brief?: { label: string; text: string }[];
  specs?: { label: string; value: string }[];
  /** Proportional scale bars, drawn against the largest value. */
  scale?: { label: string; value: number; unit: string }[];
  drawing?: Media;
  exploded?: Media;
  layers?: { title: string; media: Media; rows: [string, string][] }[];
  swatches?: { name: string; hex: string; grout: string }[];
  variants?: {
    patterns: { id: string; label: string }[];
    colours: { id: string; label: string; hex: string }[];
    images: Record<string, Media>;
  };
  gallery?: Media[];
  process?: Media;
  credit?: string;
  link?: { label: string; href: string };
};

export const profile = {
  name: "Burak Yüzgüç",
  first: "Burak",
  last: "Yüzgüç",
  title: "Industrial Designer",
  disciplines: [
    "Product Design",
    "Marine Manufacturing",
    "Parametric Modeling",
    "3D Visualization",
  ],
  bio: "Multidisciplinary industrial designer specializing in parametric design and advanced production processes. Experienced in yacht manufacturing, composite production, digital modeling, visualization, and technical fabrication.",
  bioClose:
    "Focused on bridging digital design with real-world manufacturing to create functional and forward-looking solutions.",
  portrait: {
    src: "/images/profile/burak-yuzguc-portrait.webp",
    alt: "Portrait of industrial designer Burak Yüzgüç.",
  },
  pdf: { href: "/documents/portfolio.pdf", label: "Portfolio & CV", size: "PDF, 13 MB" },
  contact: {
    email: "byuzguc@gmail.com",
    phone: "+90 (545) 590 25 06",
    phoneHref: "tel:+905455902506",
    links: [
      { label: "LinkedIn", handle: "/burakyuzguc", href: "https://www.linkedin.com/in/burakyuzguc/" },
      { label: "Behance", handle: "/100guc", href: "https://www.behance.net/100guc" },
      { label: "100KRAFT", handle: "100kraft.com", href: "https://www.100kraft.com" },
    ],
  },
  toolkit: [
    { group: "3D Modeling & Visualization", items: ["Rhino 3D", "3ds Max", "SolidWorks", "Blender"] },
    { group: "Parametric & Surface Modeling", items: ["Grasshopper", "SubD"] },
    { group: "Rendering", items: ["V-Ray", "KeyShot"] },
    { group: "CAD", items: ["AutoCAD"] },
    { group: "Motion & Graphics", items: ["Illustrator", "Photoshop", "After Effects"] },
    { group: "UI / UX", items: ["Adobe XD", "Figma"] },
    { group: "Web", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind"] },
  ],
  experience: [
    {
      role: "Industrial Designer",
      company: "Badilli Yachts",
      dates: "Sep 2025 — Feb 2026",
      notes: [],
      bullets: [
        "Contributed to hull design and composite boat production processes.",
        "Worked with fiberglass, polyester and carbon fiber manufacturing systems.",
        "Supported mold preparation, prototyping and production coordination workflows.",
      ],
    },
    {
      role: "Industrial Design Intern",
      company: "Bering Yachts",
      dates: "Jun — Sep 2024",
      notes: [
        "Interior factory · 24 Jun — 5 Aug 2024 · 30 days",
        "Design office · 12 Aug — 23 Sep 2024 · 30 days",
      ],
      bullets: [
        "Worked across interior production, factory and design office operations.",
        "Assisted in 3D modeling, visualization and technical detailing processes.",
        "Participated in manufacturing coordination and design-to-production workflows.",
      ],
    },
  ],
  ventures: [
    {
      role: "Founder",
      company: "100KRAFT",
      dates: "",
      detail: "Product design, 3D printing, prototyping and mould-making studio in Antalya.",
    },
    {
      role: "Co-Founder",
      company: "Grainz Studio",
      dates: "2024 — Present",
      detail: "End-to-end design consultancy, from initial sketching and prototyping to final product delivery.",
    },
    {
      role: "Co-Founder",
      company: "Grainz",
      dates: "2021 — Present",
      detail: "Social media management, community building and marketing strategy for crypto projects.",
    },
  ],
  education: [
    {
      school: "Yeditepe University, Faculty of Architecture",
      detail: "B.A. Industrial Design · English · Full scholarship",
      dates: "2020 — 2025",
    },
    { school: "Private Envar Science High School", detail: "", dates: "2017 — 2019" },
    { school: "Korkuteli Fatma Mehmet Cadil Science High School", detail: "", dates: "2015 — 2017" },
  ],
  languages: [
    { name: "Turkish", level: "Native" },
    { name: "English", level: "Intermediate" },
  ],
};

export const categories: Category[] = [
  {
    id: "marine",
    label: "Marine",
    title: "Transportation & Marine Design",
    intro: "Boat design, production details, technical drawings and marine systems.",
  },
  {
    id: "studio",
    label: "100KRAFT",
    title: "100KRAFT Studio Products",
    intro: "Tile furniture and cast concrete wall pieces, designed and made by hand in the 100KRAFT workshop in Antalya.",
  },
  {
    id: "living",
    label: "Living",
    title: "Living Spaces & Systems",
    intro: "Compact furniture, storage systems, interior products and functional details.",
  },
  {
    id: "objects",
    label: "Objects",
    title: "Object & Lighting Design",
    intro: "Lighting design, object design, form studies and material expression.",
  },
  {
    id: "computational",
    label: "Computational",
    title: "Computational Design",
    intro: "Parametric modeling, pattern generation, surface systems and algorithmic design, built in Grasshopper.",
  },
  {
    id: "archive",
    label: "Other Works",
    title: "Other Works",
    intro: "Concept studies, form exploration, product ideas and visual experiments.",
  },
];

const img = (src: string, alt: string, caption?: string): Media => ({ src, alt, caption });

const archive = (
  slug: string,
  title: string,
  year: string,
  file: string,
): Project => ({
  slug,
  title,
  category: "archive",
  year,
  type: "Concept study",
  summary: `${title}, a concept study from ${year}: form exploration modeled and rendered as a single product idea.`,
  cover: img(`/images/other-works/${file}`, `${title} concept render, ${year}.`, `${title}, ${year}`),
  coverFit: "contain",
});

const computational = (
  slug: string,
  title: string,
  file: string,
  alt: string,
  process: string,
): Project => ({
  slug,
  title,
  category: "computational",
  year: "2025",
  type: "Parametric study",
  summary: "A procedural form study: geometry generated from a Grasshopper definition rather than modeled by hand.",
  cover: img(`/images/computational/${file}`, alt, title),
  coverFit: "contain",
  process: img(
    `/images/process/${process}`,
    `Grasshopper definition that generates the ${title.toLowerCase()}.`,
    "Grasshopper definition",
  ),
});

const allProjects: Project[] = [
  {
    slug: "ranova",
    title: "Ránova",
    category: "marine",
    year: "2026",
    type: "12 m passenger vessel",
    feature: true,
    coverPos: "68% 60%",
    summary: "The design of a 12-meter mono-hull passenger boat for VIP short-distance sea transport.",
    cover: img(
      "/images/ranova/ranova-hero-render.webp",
      "Ránova mono-hull passenger boat rendered on dark water.",
      "Ránova on open water",
    ),
    brief: [
      { label: "Purpose", text: "To develop a luxurious and functional vessel for city and airport transfers." },
      {
        label: "Scope",
        text: "Designed for high-income individuals, business travelers and VIP guests seeking fast, private and comfortable marine transport.",
      },
    ],
    scale: [
      { label: "Length overall", value: 14, unit: "m" },
      { label: "Hull length", value: 12, unit: "m" },
      { label: "Beam", value: 4, unit: "m" },
      { label: "Height", value: 3.7, unit: "m" },
      { label: "Human for scale", value: 1.7, unit: "m" },
    ],
    drawing: img(
      "/images/ranova/ranova-technical-drawing.webp",
      "Technical drawing of Ránova showing side, rear and plan views with dimensions.",
      "General arrangement: side, rear and plan views",
    ),
    exploded: img(
      "/images/process/ranova-exploded-view.webp",
      "Exploded view of Ránova: superstructure, deck flooring and hull separated.",
      "Exploded view: superstructure, deck, hull",
    ),
    layers: [
      {
        title: "Superstructure",
        media: img("/images/ranova/ranova-hull-shell.webp", "Ránova superstructure shell component render."),
        rows: [
          ["Material", "Composite panels + aluminum frame"],
          ["Structure", "Modular shell with internal stiffeners"],
          ["Production", "Panel assembly + epoxy bonding"],
          ["Properties", "Strong, light, clean form integration"],
        ],
      },
      {
        title: "Deck flooring",
        media: img("/images/ranova/ranova-deck-flooring.webp", "Ránova deck flooring component render."),
        rows: [
          ["Material", "Marine plywood + synthetic teak (PVC)"],
          ["Structure", "Panel + surface layer"],
          ["Production", "CNC cut + adhesive bonded"],
          ["Properties", "Non-slip, UV-resistant, low maintenance"],
        ],
      },
      {
        title: "Hull",
        media: img("/images/ranova/ranova-superstructure-shell.webp", "Ránova hull shell component render."),
        rows: [
          ["Material", "GRP (glass reinforced plastic)"],
          ["Structure", "PVC foam core sandwich"],
          ["Production", "Vacuum infusion"],
          ["Properties", "Lightweight, rigid, water and impact resistant"],
        ],
      },
    ],
    gallery: [
      img("/images/hero/ranova-index-front.webp", "Ránova seen from the bow on calm water.", "Bow view"),
      img("/images/hero/ranova-index-aft.webp", "Ránova aft render on the water.", "Aft deck"),
      img("/images/ranova/ranova-front-render.webp", "Front view render of the Ránova passenger boat.", "Front elevation at dusk"),
      img("/images/ranova/ranova-top-view.webp", "Top view render of Ránova passenger boat.", "Top view"),
      img("/images/ranova/ranova-interior-plan.webp", "Top-down Ránova interior plan render.", "Interior plan"),
      img("/images/ranova/ranova-rear-deck.webp", "Ránova rear deck seating and rail detail.", "Rear deck"),
      img("/images/ranova/ranova-stair-detail.webp", "Ránova cabin stair and passage detail.", "Cabin access"),
      img("/images/ranova/ranova-bow-detail.webp", "Ránova bow hatch and red cushion detail.", "Bow hatch"),
    ],
  },
  {
    slug: "y-collection",
    title: "Y Collection",
    category: "studio",
    type: "Tile side table",
    summary: "A side table clad in 10 × 10 cm ceramic tiles, with a book pocket in front.",
    body: "The body is reinforced MDF; the surface is glazed ceramic tile, set by hand one at a time. Books fit in the upright pocket and magazines in the gap below. Tile colour, grout and size are chosen when the table is ordered.",
    cover: img(
      "/images/100kraft/y-collection-0.webp",
      "Y Collection tiled side table in cobalt blue glaze with white grout.",
      "Cobalt glaze, white grout",
    ),
    specs: [
      { label: "Dimensions", value: "40 × 40 × 50 cm" },
      { label: "Tile module", value: "10 × 10 cm glazed ceramic tile" },
      { label: "Structure", value: "MDF core, tinted epoxy grout" },
      { label: "Finishes", value: "Cobalt, warm taupe, terracotta, concrete + custom" },
    ],
    swatches: [
      { name: "Cobalt", hex: "#183563", grout: "#F4EFE6" },
      { name: "Taupe", hex: "#9B846C", grout: "#F2ECE2" },
      { name: "Terracotta", hex: "#B55A49", grout: "#F1EAE0" },
      { name: "Concrete", hex: "#94908A", grout: "#33312E" },
    ],
    gallery: [
      img("/images/100kraft/y-collection-1.webp", "Close-up of the Y Collection side table book pocket and grout lines.", "Book pocket and grout lines"),
      img("/images/100kraft/y-collection-2.webp", "Y Collection ceramic tile side table styled indoors.", "In use"),
      img("/images/100kraft/y-collection-3.webp", "Y Collection side table in the studio.", "In the studio"),
      img("/images/100kraft/y-collection-4.webp", "Glazed ceramic surface texture on the Y Collection side table.", "Glaze surface"),
    ],
    credit: "Designed and made at 100KRAFT, Antalya",
    link: { label: "Y Collection on 100kraft.com", href: "https://www.100kraft.com/en/work/y-koleksiyon" },
  },
  {
    slug: "h-collection",
    title: "H Collection",
    category: "studio",
    type: "Tile coffee table",
    summary: "A coffee table eight tiles by eight, with a shelf open on all four sides.",
    body: "The space between the top and the base is open, so books and magazines are within reach from any side. Each table is tiled and grouted by hand in the Antalya workshop, in the colours the client chooses.",
    cover: img(
      "/images/100kraft/h-collection-0.webp",
      "H Collection tiled coffee table in warm taupe glaze.",
      "Warm taupe glaze",
    ),
    specs: [
      { label: "Dimensions", value: "80 × 80 × 40 cm" },
      { label: "Tile grid", value: "10 × 10 cm ceramic tile, 8 × 8" },
      { label: "Profile", value: "H-profile base, shelf on all four sides" },
      { label: "Production", value: "Handcrafted to order in Antalya" },
    ],
    swatches: [
      { name: "Taupe", hex: "#9B846C", grout: "#F2ECE2" },
      { name: "Cobalt", hex: "#183563", grout: "#F4EFE6" },
      { name: "Terracotta", hex: "#B55A49", grout: "#F1EAE0" },
      { name: "Concrete", hex: "#94908A", grout: "#33312E" },
    ],
    gallery: [
      img("/images/100kraft/h-collection-1.webp", "Corner and recessed shelf detail of the H Collection coffee table.", "Corner and shelf"),
      img("/images/100kraft/h-collection-2.webp", "H Collection coffee table seen from above with objects on the tile grid.", "Eight by eight"),
      img("/images/100kraft/h-collection-3.webp", "H Collection coffee table in a living space.", "In a living room"),
      img("/images/100kraft/h-collection-4.webp", "Ceramic tile grid and crisp grout joints.", "Tile grid and grout"),
      img("/images/100kraft/h-collection-5.webp", "Studio light across the H Collection ceramic glaze.", "Glaze in low light"),
    ],
    credit: "Designed and made at 100KRAFT, Antalya",
    link: { label: "H Collection on 100kraft.com", href: "https://www.100kraft.com/en/work/h-koleksiyon" },
  },
  {
    slug: "cube-light",
    title: "Cube Light",
    category: "objects",
    year: "2025",
    type: "Lighting object",
    feature: true,
    summary: "A cube lighting study with wood inserts and colored inner light.",
    cover: img(
      "/images/object-lighting/cube-lighting-study.webp",
      "Cube lighting study with wood inserts and colored inner light.",
      "Cube lights on a concrete floor",
    ),
  },
  {
    slug: "wall-decor",
    title: "Wall Decor",
    category: "studio",
    type: "Cast concrete wall panels",
    summary: "Modular concrete wall panels with a geometric relief.",
    body: "Two patterns, four colours, three frames. Panels work alone or side by side; in the triptych each section takes its own colour. Design, concrete casting and assembly happen in the workshop.",
    cover: img(
      "/images/100kraft/wall-decor-1-0.webp",
      "Red Wall Decor #1 concrete panel in a black frame.",
      "Wall Decor #1, red",
    ),
    specs: [
      { label: "Process", value: "Cast concrete" },
      { label: "Size", value: "10 × 10 cm single, 10 × 28 cm triptych" },
      { label: "Colour", value: "Red, grey, green, blue" },
      { label: "Frame", value: "Black, wood, white" },
    ],
    variants: {
      patterns: [
        { id: "1", label: "#1" },
        { id: "2", label: "#2" },
        { id: "u", label: "#2 unframed" },
      ],
      colours: [
        { id: "red", label: "Red", hex: "#B5493F" },
        { id: "grey", label: "Grey", hex: "#9A9893" },
        { id: "green", label: "Green", hex: "#8EA17C" },
        { id: "blue", label: "Blue", hex: "#3F6FB5" },
      ],
      images: {
        "1-red": img("/images/100kraft/wall-decor-1-0.webp", "Wall Decor #1 in red concrete, black frame."),
        "1-grey": img("/images/100kraft/wall-decor-1-1.webp", "Wall Decor #1 in grey concrete, black frame."),
        "1-green": img("/images/100kraft/wall-decor-1-2.webp", "Wall Decor #1 in green concrete, black frame."),
        "1-blue": img("/images/100kraft/wall-decor-1-3.webp", "Wall Decor #1 in blue concrete, black frame."),
        "2-red": img("/images/100kraft/wall-decor-2-0.webp", "Wall Decor #2 in red concrete, black frame."),
        "2-grey": img("/images/100kraft/wall-decor-2-1.webp", "Wall Decor #2 in grey concrete, black frame."),
        "2-green": img("/images/100kraft/wall-decor-2-2.webp", "Wall Decor #2 in green concrete, black frame."),
        "2-blue": img("/images/100kraft/wall-decor-2-3.webp", "Wall Decor #2 in blue concrete, black frame."),
        "u-red": img("/images/100kraft/wall-decor-triptych-0.webp", "Wall Decor #2 in red concrete, unframed."),
        "u-grey": img("/images/100kraft/wall-decor-triptych-1.webp", "Wall Decor #2 in grey concrete, unframed."),
        "u-green": img("/images/100kraft/wall-decor-triptych-2.webp", "Wall Decor #2 in green concrete, unframed."),
        "u-blue": img("/images/100kraft/wall-decor-triptych-3.webp", "Wall Decor #2 in blue concrete, unframed."),
      },
    },
    credit: "Designed and made at 100KRAFT, Antalya",
    link: { label: "Wall Decor on 100kraft.com", href: "https://www.100kraft.com/en/work/wall-decor-series" },
  },
  {
    slug: "directional-light",
    title: "Directional Light",
    category: "objects",
    year: "2025",
    type: "Lighting object",
    summary: "A small directional light whose head angles through a sequence of positions.",
    cover: img(
      "/images/object-lighting/directional-light-render.webp",
      "Small directional light render with a green illuminated face.",
      "Directional light",
    ),
    specs: [
      { label: "Overall height", value: "40 cm" },
      { label: "Upper section", value: "12.55 cm" },
      { label: "Lower section", value: "22.45 cm" },
      { label: "Width", value: "10 cm" },
    ],
    drawing: img(
      "/images/process/directional-light-drawing.webp",
      "Dimensioned drawing of the directional light.",
      "Dimensioned elevation",
    ),
    gallery: [
      img(
        "/images/object-lighting/directional-light-sequence.webp",
        "Directional light study shown as a sequence of angled positions.",
        "Angle sequence",
      ),
    ],
  },
  {
    slug: "startup-kitchenette",
    title: "Startup Kitchenette",
    category: "living",
    year: "2025",
    type: "Compact kitchenette",
    feature: true,
    coverPos: "80% 50%",
    summary: "A compact and functional kitchenette design for startup offices.",
    cover: img(
      "/images/living-spaces/kitchenette-hero.webp",
      "Compact kitchenette render in a dark interior.",
      "Kitchenette, closed",
    ),
    brief: [
      { label: "Subject", text: "Compact and functional kitchenette design for startup offices." },
      { label: "Purpose", text: "To design a kitchenette that meets the basic kitchen needs of startup teams." },
      {
        label: "Scope",
        text: "A compact kitchenette with basic appliances for startup teams, excluding professional equipment and dining areas.",
      },
    ],
    specs: [
      { label: "Overall width", value: "240 cm" },
      { label: "Overall height", value: "210 cm" },
      { label: "Depth", value: "60 cm" },
      { label: "End units", value: "R 60 cm rounded" },
    ],
    drawing: img(
      "/images/process/kitchenette-elevation-drawing.webp",
      "Dimensioned front, side and plan drawing of the kitchenette.",
      "Elevation, section and plan",
    ),
    gallery: [
      img("/images/living-spaces/kitchenette-workstation.webp", "Kitchenette shown with a fold-out seated work surface.", "Fold-out work surface"),
      img("/images/living-spaces/kitchenette-storage-detail.webp", "Kitchenette storage tower detail.", "Storage tower"),
      img("/images/living-spaces/kitchenette-coffee-detail.webp", "Coffee station detail in the kitchenette.", "Coffee station"),
      img("/images/living-spaces/kitchenette-dimension-render.webp", "Rounded end unit of the kitchenette with coffee machine and drawers.", "Rounded end unit"),
      img("/images/living-spaces/kitchenette-transform-views.webp", "Line drawing of the fold-out table mechanism.", "Fold-out table, line view"),
      img("/images/living-spaces/kitchenette-line-views.webp", "Line views of the kitchenette design.", "Line views"),
    ],
  },
  {
    slug: "modular-wall-system",
    title: "Modular Wall System",
    category: "living",
    year: "2025",
    type: "Storage system",
    summary: "A modular storage and wall-system study with patterned panels, shelves and dimensioned component geometry.",
    cover: img(
      "/images/living-spaces/modular-wall-system.webp",
      "Modular wall system with patterned panels, shelving and colored doors.",
      "Panels, shelves and doors",
    ),
    specs: [{ label: "Panel field", value: "100 × 80 cm" }],
    drawing: img(
      "/images/process/modular-wall-drawing.webp",
      "Dimensioned drawing of the modular wall panel field and joint details.",
      "Panel field and joint details",
    ),
    gallery: [
      img("/images/living-spaces/modular-wall-room.webp", "Room render showing colorful modular wall panels.", "In a room"),
      img("/images/living-spaces/modular-wall-detail.webp", "Close detail of a modular wall panel and wooden rail.", "Panel and wooden rail"),
    ],
  },
  {
    slug: "sar-vessel",
    title: "SAR Vessel",
    category: "marine",
    type: "Search & rescue boat",
    coverPos: "60% 60%",
    summary: "A search and rescue vessel rendered on open water, with an aft working deck and crane.",
    cover: img(
      "/images/hero/ranova-index-side.webp",
      "Search and rescue vessel render on open water.",
      "SAR vessel, side view",
    ),
  },
  computational(
    "lattice-vessel",
    "Lattice Vessel",
    "lattice-vessel.webp",
    "Layered lattice vessel generated through parametric modeling.",
    "lattice-vessel-definition.webp",
  ),
  computational(
    "surface-strip",
    "Surface Strip",
    "surface-strip.webp",
    "Long parametric strip with repeated propeller-like cutouts.",
    "surface-strip-definition.webp",
  ),
  computational(
    "voronoi-forms",
    "Voronoi Forms",
    "voronoi-forms.webp",
    "Voronoi-like parametric sphere and panel forms.",
    "voronoi-forms-definition.webp",
  ),
  computational(
    "smooth-parametric-form",
    "Smooth Parametric Form",
    "smooth-parametric-form.webp",
    "Smooth parametric form with repeated organic openings.",
    "smooth-parametric-definition.webp",
  ),
  computational(
    "branching-stand",
    "Branching Stand",
    "branching-stand.webp",
    "Branching parametric stand object render.",
    "branching-stand-definition.webp",
  ),
  archive("gothic-architecture", "Gothic Architecture", "2026", "gothic-architecture-2026.webp"),
  archive("boat-vent-cover", "Boat Vent Cover", "2026", "boat-vent-cover-2026.webp"),
  archive("candle-design", "Candle Design", "2026", "candle-design-2026.webp"),
  archive("chess-pieces", "Chess Pieces", "2025", "chess-pieces-2025.webp"),
  archive("race-car", "Race Car", "2024", "race-car-2024.webp"),
  archive("vacuum-cleaner", "Vacuum Cleaner", "2024", "vacuum-cleaner-2024.webp"),
  archive("hair-dryer", "Hair Dryer", "2024", "hair-dryer-2024.webp"),
  archive("starwars-helmet", "StarWars Helmet", "2024", "starwars-helmet-2024.webp"),
  archive("medieval-tools", "Medieval Tools", "2024", "medieval-tools-2024.webp"),
  archive("chocolate-design", "Chocolate Design", "2024", "chocolate-design-2024.webp"),
  archive("drone-concept", "Drone Concept", "2023", "drone-concept-2023.webp"),
  archive("gramophone", "Gramophone", "2023", "gramophone-2023.webp"),
];

/** Every project, grouped in category order, so the work list reads category by category. */
export const projects: Project[] = categories.flatMap((c) => allProjects.filter((p) => p.category === c.id));

export const categoryById = (id: CategoryId) =>
  categories.find((c) => c.id === id) as Category;

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const projectIndex = (slug: string) => projects.findIndex((p) => p.slug === slug);

export const pad = (n: number) => String(n).padStart(2, "0");
