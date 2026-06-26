export type ImageAsset = {
  src: string;
  alt: string;
};

export type ArchiveWork = ImageAsset & {
  title: string;
  year: string;
};

export const navSections = [
  { id: "hero", label: "00" },
  { id: "profile", label: "Profile" },
  { id: "index", label: "Index" },
  { id: "ranova", label: "Ránova" },
  { id: "living", label: "Living" },
  { id: "objects", label: "Objects" },
  { id: "computational", label: "Computational" },
  { id: "archive", label: "Archive" },
  { id: "contact", label: "Contact" },
] as const;

export const profile = {
  name: "Burak Yüzgüç",
  title: "Industrial Designer",
  year: "2026",
  portrait: {
    src: "/images/profile/burak-yuzguc-portrait.webp",
    alt: "Portrait of industrial designer Burak Yüzgüç.",
  },
  disciplines: [
    "Product Design",
    "Marine Manufacturing",
    "Parametric Modeling",
    "3D Visualization",
  ],
  bio:
    "Multidisciplinary industrial designer specializing in parametric design and advanced production processes. Experienced in yacht manufacturing, composite production, digital modeling, visualization, and technical fabrication. Focused on bridging digital design with real-world manufacturing to create functional and forward-looking solutions.",
  contact: {
    phone: "+90 (545) 590 25 06",
    email: "byuzguc@gmail.com",
    linkedin: "https://www.linkedin.com/in/burakyuzguc/",
    linkedinLabel: "/burakyuzguc",
    behance: "https://www.behance.net/100guc",
    behanceLabel: "/100guc",
  },
  education: [
    {
      school: "Yeditepe University Faculty of Architecture",
      detail: "Bachelor's Program in Industrial Design (English, Full Scholarship)",
      years: "2020 - 2025",
    },
    {
      school: "Private Envar Science High School",
      detail: "",
      years: "2017 - 2019",
    },
    {
      school: "Korkuteli Fatma Mehmet Cadil Science High School",
      detail: "",
      years: "2015 - 2017",
    },
  ],
  experience: [
    {
      role: "Industrial Design Intern",
      company: "Bering Yachts",
      dates:
        "24 June - 5 August 2024, Interior Factory (30 days); 12 August - 23 September 2024, Design Office (30 days)",
      bullets: [
        "Worked across interior production, factory, and design office operations.",
        "Assisted in 3D modeling, visualization, and technical detailing processes.",
        "Participated in manufacturing coordination and design-to-production workflows.",
      ],
    },
    {
      role: "Industrial Designer",
      company: "Badilli Yachts",
      dates: "September 2025 - February 2026",
      bullets: [
        "Contributed to hull design and composite boat production processes.",
        "Worked with fiberglass, polyester, and carbon fiber manufacturing systems.",
        "Supported mold preparation, prototyping, and production coordination workflows.",
      ],
    },
  ],
  otherExperience: [
    {
      role: "Co-Founder of Grainz",
      dates: "2021 - Present",
      detail:
        "Providing social media management, community building, and marketing strategies for crypto projects.",
    },
    {
      role: "Co-Founder of Grainz Studio",
      dates: "2024 - Present",
      detail:
        "End-to-end design consultancy; from initial sketching and prototyping to final product delivery.",
    },
  ],
  languages: ["Turkish: Native", "English: Intermediate Level"],
  skills: [
    {
      group: "3D Modeling & Visualization",
      items: ["Rhino 3D", "3Ds Max", "SolidWorks", "Blender"],
    },
    {
      group: "Parametric & Advanced Surface Modeling",
      items: ["Grasshopper", "SubD"],
    },
    {
      group: "Rendering & Visualization",
      items: ["V-Ray", "KeyShot"],
    },
    {
      group: "CAD",
      items: ["AutoCAD"],
    },
    {
      group: "Motion & Graphics",
      items: ["Adobe Illustrator", "Adobe Photoshop", "Adobe After Effects"],
    },
    {
      group: "UI / UX Design",
      items: ["Adobe XD", "Figma"],
    },
    {
      group: "Web Development",
      items: ["HTML", "CSS", "JS", "TS", "React", "Tailwind"],
    },
  ],
};

export const projectIndex = [
  {
    id: "ranova",
    number: "01",
    title: "Transportation & Marine Design",
    subtitle: "Boat Design / Production Details / Technical Drawings / Marine Systems",
    image: {
      src: "/images/hero/ranova-index-aft.webp",
      alt: "Ránova vessel aft render on the water.",
    },
  },
  {
    id: "living",
    number: "02",
    title: "Living Spaces & Systems",
    subtitle: "Compact Furniture / Storage Systems / Interior Products / Functional Details",
    image: {
      src: "/images/living-spaces/kitchenette-workstation.webp",
      alt: "Compact kitchenette and workstation render.",
    },
  },
  {
    id: "objects",
    number: "03",
    title: "Object & Lighting Design",
    subtitle: "Lighting Design / Object Design / Form Studies / Material Expression",
    image: {
      src: "/images/object-lighting/cube-lighting-study.webp",
      alt: "Cube lighting objects with wood and dark material surfaces.",
    },
  },
  {
    id: "computational",
    number: "04",
    title: "Computational Design",
    subtitle: "Parametric Modeling / Pattern Generation / Surface Systems / Algorithmic Design",
    image: {
      src: "/images/computational/surface-strip.webp",
      alt: "Parametric surface strip with repeated openings.",
    },
  },
  {
    id: "archive",
    number: "05",
    title: "Other Works",
    subtitle: "Concept Studies / Form Exploration / Product Ideas / Visual Experiments",
    image: {
      src: "/images/other-works/gothic-architecture-2026.webp",
      alt: "Gothic architecture concept model.",
    },
  },
];

export const ranova = {
  title: "Ránova",
  topic: "The design of a 12-meter mono-hull passenger boat for VIP short-distance sea transport.",
  purpose:
    "Aim is to develop a luxurious and functional vessel for city and airport transfers.",
  scope:
    "Designed for high-income individuals, business travelers, and VIP guests seeking fast, private, and comfortable marine transport.",
  hero: {
    src: "/images/ranova/ranova-hero-render.webp",
    alt: "Ránova mono-hull passenger boat rendered on dark water.",
  },
  front: {
    src: "/images/ranova/ranova-front-render.webp",
    alt: "Front view render of the Ránova passenger boat.",
  },
  drawing: {
    src: "/images/ranova/ranova-technical-drawing.webp",
    alt: "Technical drawing of Ránova showing side, rear, and plan views with dimensions.",
  },
  dimensions: ["12 m passenger vessel", "14 m overall length", "4 m beam", "3.7 m height"],
  construction: [
    {
      title: "Hull",
      image: {
        src: "/images/ranova/ranova-hull-shell.webp",
        alt: "Ránova hull shell component render.",
      },
      lines: [
        "Material: GRP (Glass Reinforced Plastic)",
        "Structure: PVC foam core sandwich",
        "Production: Vacuum infusion",
        "Properties: Lightweight, rigid, water and impact resistant",
      ],
    },
    {
      title: "Superstructure",
      image: {
        src: "/images/ranova/ranova-superstructure-shell.webp",
        alt: "Ránova superstructure shell component render.",
      },
      lines: [
        "Material: Composite panels + aluminum frame",
        "Structure: Modular shell with internal stiffeners",
        "Production: Panel assembly + epoxy bonding",
        "Properties: Strong, light, clean form integration",
      ],
    },
    {
      title: "Deck Flooring",
      image: {
        src: "/images/ranova/ranova-deck-flooring.webp",
        alt: "Ránova deck flooring component render.",
      },
      lines: [
        "Material: Marine plywood + synthetic teak (PVC)",
        "Structure: Panel + surface layer",
        "Production: CNC cut + adhesive bonded",
        "Properties: Non-slip, UV-resistant, low maintenance",
      ],
    },
  ],
  details: [
    {
      label: "Interior Plan",
      image: {
        src: "/images/ranova/ranova-interior-plan.webp",
        alt: "Top-down Ránova interior plan render.",
      },
    },
    {
      label: "Rear Deck",
      image: {
        src: "/images/ranova/ranova-rear-deck.webp",
        alt: "Ránova rear deck seating and rail detail.",
      },
    },
    {
      label: "Cabin Access",
      image: {
        src: "/images/ranova/ranova-stair-detail.webp",
        alt: "Ránova cabin stair and passage detail.",
      },
    },
    {
      label: "Bow Detail",
      image: {
        src: "/images/ranova/ranova-bow-detail.webp",
        alt: "Ránova bow hatch and red cushion detail.",
      },
    },
  ],
};

export const livingSpaces = {
  title: "Living Spaces & Systems",
  intro:
    "Compact furniture, storage systems, interior products, and functional details developed through rendering, line views, and dimensioned layouts.",
  kitchenette: {
    subject: "Compact and Functional Kitchenette Design for Startup Offices",
    purpose: "To design a kitchenette that meets the basic kitchen needs of startup teams.",
    scope:
      "The project covers a compact kitchenette with basic appliances for startup teams, excluding professional equipment and dining areas.",
    hero: {
      src: "/images/living-spaces/kitchenette-hero.webp",
      alt: "Compact kitchenette render in a dark interior.",
    },
    images: [
      {
        src: "/images/living-spaces/kitchenette-workstation.webp",
        alt: "Kitchenette shown with seated work surface.",
      },
      {
        src: "/images/living-spaces/kitchenette-storage-detail.webp",
        alt: "Kitchenette storage tower detail.",
      },
      {
        src: "/images/living-spaces/kitchenette-dimension-render.webp",
        alt: "Kitchenette dimension drawing and render.",
      },
    ],
  },
  wallSystem: {
    title: "Modular Wall System",
    description:
      "A modular storage and wall-system study with patterned panels, shelves, and dimensioned component geometry.",
    images: [
      {
        src: "/images/living-spaces/modular-wall-system.webp",
        alt: "Modular wall system with patterned panels, shelving, and technical layout.",
      },
      {
        src: "/images/living-spaces/modular-wall-room.webp",
        alt: "Room render showing colorful modular wall panels.",
      },
      {
        src: "/images/living-spaces/modular-wall-detail.webp",
        alt: "Close detail of modular wall panel and wooden rail.",
      },
    ],
  },
};

export const objectLighting = {
  title: "Object & Lighting Design",
  intro:
    "Lighting design, object design, form studies, and material expression explored through compact products and controlled illumination.",
  images: [
    {
      src: "/images/object-lighting/cube-lighting-study.webp",
      alt: "Cube lighting study with wood inserts and colored inner light.",
    },
    {
      src: "/images/object-lighting/directional-light-render.webp",
      alt: "Small directional light render with green illuminated face.",
    },
    {
      src: "/images/object-lighting/directional-light-sequence.webp",
      alt: "Directional light study shown as a sequence of angled positions.",
    },
  ],
  dimensions: ["40 cm overall height", "12.55 cm upper section", "22.45 cm lower section", "10 cm width"],
};

export const computational = {
  title: "Computational Design",
  intro:
    "Parametric modeling, pattern generation, surface systems, and algorithmic design studies using procedural form logic.",
  images: [
    {
      src: "/images/computational/surface-strip.webp",
      alt: "Long parametric strip with repeated propeller-like cutouts.",
    },
    {
      src: "/images/computational/lattice-vessel.webp",
      alt: "Layered lattice vessel generated through parametric modeling.",
    },
    {
      src: "/images/computational/smooth-parametric-form.webp",
      alt: "Smooth parametric form with repeated organic openings.",
    },
    {
      src: "/images/computational/voronoi-forms.webp",
      alt: "Voronoi-like parametric sphere and panel forms.",
    },
    {
      src: "/images/computational/branching-stand.webp",
      alt: "Branching parametric stand object render.",
    },
  ],
};

export const archiveWorks: ArchiveWork[] = [
  {
    title: "Gothic Architecture",
    year: "2026",
    src: "/images/other-works/gothic-architecture-2026.webp",
    alt: "Gothic architecture concept model, 2026.",
  },
  {
    title: "Drone Concept",
    year: "2023",
    src: "/images/other-works/drone-concept-2023.webp",
    alt: "Drone concept render, 2023.",
  },
  {
    title: "Boat Vent Cover",
    year: "2026",
    src: "/images/other-works/boat-vent-cover-2026.webp",
    alt: "Boat vent cover concept render, 2026.",
  },
  {
    title: "StarWars Helmet",
    year: "2024",
    src: "/images/other-works/starwars-helmet-2024.webp",
    alt: "StarWars helmet concept render, 2024.",
  },
  {
    title: "Vacuum Cleaner",
    year: "2024",
    src: "/images/other-works/vacuum-cleaner-2024.webp",
    alt: "Vacuum cleaner concept render, 2024.",
  },
  {
    title: "Race Car",
    year: "2024",
    src: "/images/other-works/race-car-2024.webp",
    alt: "Race car concept render, 2024.",
  },
  {
    title: "Hair Dryer",
    year: "2024",
    src: "/images/other-works/hair-dryer-2024.webp",
    alt: "Hair dryer concept render, 2024.",
  },
  {
    title: "Chess Pieces",
    year: "2025",
    src: "/images/other-works/chess-pieces-2025.webp",
    alt: "Chess pieces concept render, 2025.",
  },
  {
    title: "Gramophone",
    year: "2023",
    src: "/images/other-works/gramophone-2023.webp",
    alt: "Gramophone concept render, 2023.",
  },
  {
    title: "Medieval Tools",
    year: "2024",
    src: "/images/other-works/medieval-tools-2024.webp",
    alt: "Medieval tools concept render, 2024.",
  },
  {
    title: "Candle Design",
    year: "2026",
    src: "/images/other-works/candle-design-2026.webp",
    alt: "Candle design concept render, 2026.",
  },
  {
    title: "Chocolate Design",
    year: "2024",
    src: "/images/other-works/chocolate-design-2024.webp",
    alt: "Chocolate design concept render, 2024.",
  },
];
