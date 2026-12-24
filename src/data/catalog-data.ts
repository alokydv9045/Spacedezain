export type CatalogCategory =
  | "Furniture"
  | "Modular Kitchens & Wardrobes"
  | "Doors & Windows"
  | "Wall Paneling & Luxury Paneling"
  | "Ceiling Designs"
  | "Flooring & Surfaces"
  | "Lighting & Furnishings";

export type RoomTag =
  | "Living Room"
  | "Master Bedroom"
  | "Kids' Room"
  | "Kitchen"
  | "Dining"
  | "Bathroom"
  | "Balcony"
  | "Office";

export type MaterialTag =
  | "Solid Wood"
  | "HDHMR"
  | "BWP Plywood"
  | "WPC"
  | "uPVC"
  | "Aluminium"
  | "Quartz"
  | "Glass";

export type FinishTag =
  | "Matte"
  | "High-Gloss Acrylic"
  | "PU"
  | "Natural Veneer"
  | "Fluted"
  | "Textured";

export const CATALOG_CATEGORIES: readonly CatalogCategory[] = [
  "Furniture",
  "Modular Kitchens & Wardrobes",
  "Doors & Windows",
  "Wall Paneling & Luxury Paneling",
  "Ceiling Designs",
  "Flooring & Surfaces",
  "Lighting & Furnishings",
] as const;

export const ROOM_FILTER_TAGS: readonly RoomTag[] = [
  "Living Room",
  "Master Bedroom",
  "Kids' Room",
  "Kitchen",
  "Dining",
  "Bathroom",
  "Balcony",
  "Office",
] as const;

export const MATERIAL_FILTER_TAGS: readonly MaterialTag[] = [
  "Solid Wood",
  "HDHMR",
  "BWP Plywood",
  "WPC",
  "uPVC",
  "Aluminium",
  "Quartz",
  "Glass",
] as const;

export const FINISH_FILTER_TAGS: readonly FinishTag[] = [
  "Matte",
  "High-Gloss Acrylic",
  "PU",
  "Natural Veneer",
  "Fluted",
  "Textured",
] as const;

export interface CatalogItem {
  id: string;
  title: string;
  category: CatalogCategory;
  subGroup: string;
  items: string[];
  description: string;
  factoryHighlight: string;
  image: string;
  gallery?: string[];
  rooms: RoomTag[];
  materials: MaterialTag[];
  finishes: FinishTag[];
}

export const CATALOG_ITEMS: CatalogItem[] = [
  // 1. Furniture
  {
    id: "furn-living",
    title: "Living Room Custom Furniture",
    category: "Furniture",
    subGroup: "Living Room",
    items: [
      "L-shaped sofas",
      "3-seater sofas",
      "Accent lounge chairs",
      "Recliners",
      "Center tables",
      "Coffee tables",
      "Nested side tables",
      "TV console units",
      "Display shelves",
    ],
    description:
      "Factory-built living room seating, solid-wood and HDHMR TV consoles, marble-top center tables, and display shelving proportioned precisely to your floor plan.",
    factoryHighlight: "In-house upholstery & CNC joinery — zero middleman markup",
    image: "/images/living-and-dining/living-tv-unit-marble-cladding-fluted-wall-shelves.jpeg",
    rooms: ["Living Room"],
    materials: ["Solid Wood", "HDHMR", "BWP Plywood", "Quartz", "Glass"],
    finishes: ["Matte", "Natural Veneer", "PU", "Fluted", "Textured"],
  },
  {
    id: "furn-bedroom",
    title: "Bedroom Furniture & Hydraulic Storage",
    category: "Furniture",
    subGroup: "Bedroom",
    items: [
      "Double beds (king and queen, hydraulic storage and platform)",
      "Upholstered headboards",
      "Bedside tables",
      "Dressing tables with mirrors",
      "Chests of drawers",
      "Ottomans",
    ],
    description:
      "Engineered king and queen beds with heavy-duty hydraulic lifts, cushioned headboards, integrated bedside units, mirrors, and custom storage ottomans.",
    factoryHighlight: "Calibrated BWP & HDHMR frames built in our own plant",
    image: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Beds/bed_02.jpg",
    rooms: ["Master Bedroom", "Kids' Room"],
    materials: ["Solid Wood", "BWP Plywood", "HDHMR", "Glass"],
    finishes: ["Matte", "PU", "Natural Veneer", "Textured"],
  },
  {
    id: "furn-dining",
    title: "Dining & Crockery Units",
    category: "Furniture",
    subGroup: "Dining & Kitchen",
    items: [
      "4-seater, 6-seater, and 8-seater dining tables",
      "Upholstered dining chairs",
      "Dining benches",
      "Crockery units",
      "Bar counters",
      "Bar stools",
    ],
    description:
      "Bespoke 4, 6, and 8-seater dining tables paired with ergonomic upholstered chairs, glass-front crockery displays, and home bar counters.",
    factoryHighlight: "Custom dimensions & stone/wood tops direct from factory",
    image: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Dining_Tables/dining_table_02.jpg",
    rooms: ["Dining", "Kitchen", "Living Room"],
    materials: ["Solid Wood", "Quartz", "HDHMR", "Glass"],
    finishes: ["Natural Veneer", "PU", "Matte", "High-Gloss Acrylic"],
  },
  {
    id: "furn-office",
    title: "Study & Home Office Workstations",
    category: "Furniture",
    subGroup: "Study & Home Office",
    items: [
      "Work desks",
      "Executive tables",
      "Ergonomic chairs",
      "Bookshelves",
      "Filing cabinets",
    ],
    description:
      "Clean wire-managed executive tables, compact study desks, floor-to-ceiling bookshelves, and lockable filing units for homes and commercial offices.",
    factoryHighlight: "Factory-finished edge-banding & concealed cable channels",
    image: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_02.jpg",
    rooms: ["Office", "Kids' Room", "Master Bedroom"],
    materials: ["HDHMR", "BWP Plywood", "Solid Wood", "Aluminium"],
    finishes: ["Matte", "Natural Veneer", "Fluted"],
  },

  // 2. Modular Kitchens & Wardrobes
  {
    id: "kit-layouts",
    title: "Modular Kitchen Layouts",
    category: "Modular Kitchens & Wardrobes",
    subGroup: "Modular Kitchen Layouts",
    items: [
      "Straight kitchens",
      "L-shaped kitchens",
      "U-shaped kitchens",
      "Parallel (galley) kitchens",
      "Island kitchens",
    ],
    description:
      "Precision-planned kitchen layouts engineered around the cooking work triangle—straight, L-shaped, U-shaped, parallel galley, and statement island kitchens.",
    factoryHighlight: "Manufactured in our in-house automated plant",
    image: "/images/kitchens/kitchen-greige-led.png",
    rooms: ["Kitchen", "Dining"],
    materials: ["BWP Plywood", "HDHMR", "Quartz"],
    finishes: ["High-Gloss Acrylic", "Matte", "PU"],
  },
  {
    id: "kit-shutters",
    title: "Kitchen Cabinets & Shutters",
    category: "Modular Kitchens & Wardrobes",
    subGroup: "Kitchen Cabinets & Shutters",
    items: [
      "Acrylic shutters",
      "PU-painted shutters",
      "Membrane shutters",
      "Laminate shutters",
      "Glass-profile shutters",
    ],
    description:
      "Moisture-resistant kitchen carcasses dressed in zero-bubble acrylic, multi-coat PU paint, seamless membrane, matte laminates, or slim aluminium glass-profile shutters.",
    factoryHighlight: "Direct factory pressing & dust-free PU paint booth",
    image: "/images/catalog/kitchens-wardrobes/kitchen-shutters-hardware.jpg",
    rooms: ["Kitchen"],
    materials: ["BWP Plywood", "HDHMR", "Aluminium", "Glass"],
    finishes: ["High-Gloss Acrylic", "PU", "Matte", "Fluted"],
  },
  {
    id: "kit-hardware",
    title: "Kitchen Hardware & Built-in Accessories",
    category: "Modular Kitchens & Wardrobes",
    subGroup: "Kitchen Hardware & Accessories",
    items: [
      "Tandem drawers",
      "Pull-out pantry units",
      "Corner carousels",
      "Cutlery organizers",
      "Built-in appliance tall units",
      "Chimneys",
      "Hobs",
    ],
    description:
      "Soft-close tandem drawer systems, tall pull-out larders, magic-corner carousels, cutlery trays, and seamlessly integrated chimneys, hobs, and built-in ovens.",
    factoryHighlight: "Pre-drilled CNC accuracy for smooth, rattle-free fittings",
    image: "/images/kitchens/02-l-kitchen-sink-window-view.jpeg",
    rooms: ["Kitchen"],
    materials: ["Aluminium", "BWP Plywood", "Glass"],
    finishes: ["Matte", "High-Gloss Acrylic"],
  },
  {
    id: "kit-wardrobes",
    title: "Custom Wardrobes & Walk-in Closets",
    category: "Modular Kitchens & Wardrobes",
    subGroup: "Wardrobes",
    items: [
      "Hinged-door wardrobes",
      "Sliding-door wardrobes",
      "Glass-profile shutters",
      "Walk-in closet systems",
      "Loft cabinets",
      "Internal drawer organizers",
    ],
    description:
      "Floor-to-ceiling hinged, sliding, and tinted glass-profile wardrobes with custom lofts, sensor lighting, saree/trouser pull-outs, and lockable drawer organizers.",
    factoryHighlight: "Made to exact room millimeter dimensions in our plant",
    image: "/images/wardrobes/01-wardrobe-13ft4in-with-window-drawers.jpeg",
    rooms: ["Master Bedroom", "Kids' Room"],
    materials: ["BWP Plywood", "HDHMR", "Aluminium", "Glass"],
    finishes: ["Matte", "High-Gloss Acrylic", "PU", "Natural Veneer", "Fluted"],
  },

  // 3. Doors & Windows
  {
    id: "dw-doors",
    title: "Architectural & Waterproof Doors",
    category: "Doors & Windows",
    subGroup: "Doors",
    items: [
      "Main entrance wooden doors",
      "Flush doors",
      "Laminated doors",
      "Veneer doors",
      "WPC waterproof bathroom doors",
      "Sliding glass doors",
      "Fluted glass partition doors",
    ],
    description:
      "Grand solid-wood main entrances, calibrated flush/laminate/veneer bedroom doors, 100% waterproof WPC bathroom doors, and slim fluted-glass partitions.",
    factoryHighlight: "Single-window supply + civil frame alignment",
    image: "/Interior_Product_Images/02_Shell_and_Wall_Paneling/01_Doors_and_Windows/Wooden_Doors/wooden_door_02.jpg",
    rooms: ["Living Room", "Master Bedroom", "Bathroom", "Office", "Balcony"],
    materials: ["Solid Wood", "WPC", "BWP Plywood", "Glass", "Aluminium"],
    finishes: ["Natural Veneer", "Matte", "PU", "Fluted"],
  },
  {
    id: "dw-windows",
    title: "uPVC & Slim-Profile Aluminium Windows",
    category: "Doors & Windows",
    subGroup: "Windows",
    items: [
      "uPVC sliding and casement windows",
      "Aluminium slim-profile windows",
      "Bay windows",
      "Fixed glass picture windows",
      "Integrated mosquito mesh frames",
    ],
    description:
      "Acoustic and thermal-insulated uPVC sliding/casement systems, ultra-slim architectural aluminium frames, bay windows, and built-in pleated mosquito mesh.",
    factoryHighlight: "Site-measured by our civil engineers for weatherproofing",
    image: "/images/exteriors-and-entrances/modern-villa-exterior-facade-glass-balcony-dusk.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Balcony", "Kitchen", "Office"],
    materials: ["uPVC", "Aluminium", "Glass"],
    finishes: ["Matte", "Textured"],
  },
  {
    id: "dw-hardware",
    title: "Smart Locks & Architectural Door Hardware",
    category: "Doors & Windows",
    subGroup: "Hardware",
    items: [
      "Digital smart locks",
      "Mortise handles",
      "Concealed hinges",
      "Door closers",
      "Tower bolts",
    ],
    description:
      "Biometric/PIN smart locks, ergonomic mortise lever handles, heavy-duty concealed hinges, hydraulic closers, and precision tower bolts.",
    factoryHighlight: "Matched finish palettes across all rooms",
    image: "/images/commercial-and-office/executive-office-cabin-glass-partition.jpg",
    rooms: ["Living Room", "Master Bedroom", "Office", "Bathroom"],
    materials: ["Aluminium", "Solid Wood"],
    finishes: ["Matte", "Textured"],
  },

  // 4. Wall Paneling & Luxury Paneling
  {
    id: "wall-everyday",
    title: "Everyday Fluted, WPC & Grooved Wall Paneling",
    category: "Wall Paneling & Luxury Paneling",
    subGroup: "Everyday Wall Paneling",
    items: [
      "WPC fluted panels",
      "PVC wall panels",
      "Charcoal louvers",
      "MDF grooved panels",
      "3D decorative wall panels",
    ],
    description:
      "Termite-proof WPC fluted panels, high-definition charcoal louvers, CNC-grooved MDF/HDHMR panelling, and 3D sculptural wall boards for TV walls and lobbies.",
    factoryHighlight: "Wide stock of profiles & rapid site installation",
    image: "/images/foyer-hall-and-panels/botanical-feature-wall-wooden-slat-partitions.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Office", "Dining"],
    materials: ["WPC", "HDHMR"],
    finishes: ["Fluted", "Matte", "Textured"],
  },
  {
    id: "wall-luxury",
    title: "Luxury Marble, Onyx & Acoustic Paneling",
    category: "Wall Paneling & Luxury Paneling",
    subGroup: "Luxury Paneling",
    items: [
      "Book-matched marble slabs",
      "Onyx backlit panels",
      "Brushed brass and stainless steel inlay strips",
      "Natural wood veneer sheets",
      "Quilted leatherette and fabric acoustic panels",
      "Tinted mirror wall panels",
    ],
    description:
      "Statement feature walls crafted with book-matched marble, translucent backlit onyx, brushed brass/SS inlays, natural wood veneers, acoustic quilting, and tinted mirrors.",
    factoryHighlight: "Precision substrate backing & lighting coordination",
    image: "/images/foyer-hall-and-panels/hall-wall-molding-installation-foyer-water-feature.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Dining", "Office"],
    materials: ["Quartz", "BWP Plywood", "Glass", "Solid Wood"],
    finishes: ["Natural Veneer", "High-Gloss Acrylic", "Textured", "PU"],
  },
  {
    id: "wall-finishes",
    title: "Designer Wall Finishes & Custom Wallpapers",
    category: "Wall Paneling & Luxury Paneling",
    subGroup: "Wall Finishes",
    items: [
      "Textured and rustic paints",
      "Limewash finishes",
      "Metallic paints",
      "Customized vinyl wallpapers",
    ],
    description:
      "Breathable limewash textures, rustic architectural troweled paints, metallic accent washes, and bespoke washable vinyl murals.",
    factoryHighlight: "Prepared by trained surface applicators under designer sign-off",
    image: "/images/bedrooms/bedroom-botanical-wallpaper-linear-ceiling-light.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Kids' Room", "Dining", "Office"],
    materials: ["HDHMR", "WPC"],
    finishes: ["Textured", "Matte"],
  },

  // 5. Ceiling Designs
  {
    id: "ceil-false",
    title: "Architectural False Ceilings",
    category: "Ceiling Designs",
    subGroup: "False Ceilings",
    items: [
      "Gypsum board ceilings",
      "POP (Plaster of Paris) moulded ceilings",
      "Wooden slat ceilings",
      "Exterior and interior louver ceilings",
      "Stretch ceilings",
      "Acoustic grid ceilings",
    ],
    description:
      "Crack-resistant gypsum and moulded POP ceilings, warm wooden slat soffits, weatherproof exterior/interior louvers, translucent stretch ceilings, and office acoustic grids.",
    factoryHighlight: "Civil + MEP AC ducting & electrical coordinated in-house",
    image: "/images/ceilings-and-lighting/double-stepped-gypsum-cove-ceiling-under-construction.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Dining", "Office", "Balcony"],
    materials: ["WPC", "Solid Wood", "Aluminium"],
    finishes: ["Matte", "Natural Veneer", "Fluted"],
  },
  {
    id: "ceil-accents",
    title: "Ceiling Accents & Cove Architecture",
    category: "Ceiling Designs",
    subGroup: "Ceiling Accents",
    items: [
      "Cove lighting channels",
      "Recessed profile grooves",
      "Floating island panels",
      "Decorative ceiling medallions",
    ],
    description:
      "Seamless perimeter cove lighting troughs, razor-clean recessed LED profile channels, floating island canopies, and classical ceiling medallions.",
    factoryHighlight: "True-level laser alignment by our site engineers",
    image: "/images/ceilings-and-lighting/oval-multi-tier-pop-false-ceiling-under-construction.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Dining", "Kitchen"],
    materials: ["HDHMR", "Aluminium"],
    finishes: ["Matte", "PU"],
  },

  // 6. Flooring & Surfaces
  {
    id: "floor-main",
    title: "Flooring Systems for Every Space",
    category: "Flooring & Surfaces",
    subGroup: "Flooring",
    items: [
      "Vitrified tiles",
      "Italian marble",
      "Granite",
      "Engineered hardwood",
      "SPC (Stone Plastic Composite) waterproof planks",
      "Laminate wooden flooring",
    ],
    description:
      "Large-format vitrified slabs, mirror-polished Italian marble, heavy-duty granite, warm engineered wood, 100% waterproof SPC planks, and AC4/AC5 wooden laminates.",
    factoryHighlight: "Civil levelling, waterproofing & joint-free laying included",
    image: "/images/catalog/flooring/italian-marble-floor.jpg",
    gallery: [
      "/images/catalog/flooring/italian-marble-floor.jpg",
      "/images/foyer-hall-and-panels/foyer-lobby-marble-flooring-brass-inlay-doors-elevator.jpeg",
    ],
    rooms: ["Living Room", "Master Bedroom", "Kids' Room", "Kitchen", "Bathroom", "Balcony", "Office"],
    materials: ["Solid Wood", "Quartz", "WPC"],
    finishes: ["Matte", "High-Gloss Acrylic", "Textured", "Natural Veneer"],
  },
  {
    id: "floor-counters",
    title: "Countertops, Vanities & Backsplashes",
    category: "Flooring & Surfaces",
    subGroup: "Countertops & Backsplashes",
    items: [
      "Quartz slabs",
      "Granite countertops",
      "Sintered stone",
      "Subway and mosaic tiles",
    ],
    description:
      "Non-porous engineered quartz, high-strength granite, heat-proof sintered stone worktops, and handcrafted subway or mosaic tile backsplashes.",
    factoryHighlight: "Precision edge-profiling & undermount sink cutouts",
    image: "/images/catalog/flooring/quartz-countertop.jpg",
    gallery: [
      "/images/catalog/flooring/quartz-countertop.jpg",
      "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
    ],
    rooms: ["Kitchen", "Bathroom", "Dining", "Balcony"],
    materials: ["Quartz", "Glass"],
    finishes: ["Matte", "High-Gloss Acrylic", "Textured"],
  },

  // 7. Lighting & Furnishings
  {
    id: "light-arch",
    title: "Architectural & Decorative Lighting",
    category: "Lighting & Furnishings",
    subGroup: "Architectural & Decorative Lighting",
    items: [
      "Magnetic track lights",
      "Recessed COB spotlights",
      "LED strip profiles",
      "Dining chandeliers",
      "Pendant lights",
      "Wall sconces",
      "Floor lamps",
    ],
    description:
      "Layered lighting plans combining 48V magnetic tracks, glare-free COB downlights, concealed profile strips, sculptural chandeliers, pendants, sconces, and floor lamps.",
    factoryHighlight: "Lux-planned electrical layouts by our design team",
    image: "/images/ceilings-and-lighting/ceiling-retractable-crystal-fandelier-cove-light.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Dining", "Kitchen", "Office"],
    materials: ["Aluminium", "Glass"],
    finishes: ["Matte", "PU"],
  },
  {
    id: "light-soft",
    title: "Custom Blinds, Curtains & Soft Furnishings",
    category: "Lighting & Furnishings",
    subGroup: "Soft Furnishings",
    items: [
      "Customized roller blinds",
      "Zebra blinds",
      "Sheer and blackout curtains",
      "Motorized curtain tracks",
      "Area rugs",
      "Cushion covers",
    ],
    description:
      "Tailored window treatments—roller and zebra blinds, double-layer sheer + blackout drapes, motorized curtain tracks, hand-tufted rugs, and coordinated cushions.",
    factoryHighlight: "Exact window-drop measurement & complete hardware installation",
    image: "/images/bedrooms/bedroom-upholstered-headboard-bird-pendants.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Kids' Room", "Dining", "Office", "Balcony"],
    materials: ["Aluminium"],
    finishes: ["Textured", "Matte"],
  },
];

export type ProductCategorySlug =
  | "furniture"
  | "modular-kitchens-wardrobes"
  | "doors-and-windows"
  | "wall-paneling"
  | "ceiling-designs"
  | "flooring-and-surfaces"
  | "lighting-and-furnishings";

export interface ProductCategoryPageMeta {
  slug: ProductCategorySlug;
  category: CatalogCategory;
  title: string;
  h1: string;
  eyebrow: string;
  intro: string;
  heroImage: string;
  subcategories: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const PRODUCT_CATEGORY_PAGES: ProductCategoryPageMeta[] = [
  {
    slug: "furniture",
    category: "Furniture",
    title: "Furniture",
    h1: "Custom Factory-Direct Home & Office Furniture",
    eyebrow: "In-House Upholstery & CNC Joinery",
    intro:
      "Manufactured in our own plant to exact room dimensions—L-shaped and 3-seater sofas, hydraulic double beds, 4/6/8-seater dining sets, TV consoles, crockery units, and executive office desks without showroom markups.",
    heroImage: "/images/living-and-dining/02-dining-under-stair-storage-view.jpeg",
    subcategories: [
      "Living room furniture",
      "Bedroom furniture",
      "Dining furniture",
      "Study and office furniture",
      "TV units and display shelves",
    ],
    seoTitle: "Custom Furniture — Sofas, Beds & Dining",
    seoDescription:
      "Factory-direct custom sofas, hydraulic king/queen beds, TV consoles, dining tables, and office desks built in Space Dezain's plant.",
    keywords: [
      "custom furniture manufacturer",
      "L shaped sofa manufacturer",
      "hydraulic king bed factory price",
      "TV console unit design",
      "custom dining table 6 seater",
    ],
  },
  {
    slug: "modular-kitchens-wardrobes",
    category: "Modular Kitchens & Wardrobes",
    title: "Modular Kitchens & Wardrobes",
    h1: "Plant-Manufactured Modular Kitchens & Wardrobes",
    eyebrow: "Automated CNC & Dust-Free PU Finish",
    intro:
      "Straight, L-shaped, U-shaped, parallel, and island kitchens paired with acrylic, PU, membrane, laminate, or glass-profile shutters—plus custom hinged, sliding, and walk-in wardrobes built to fit your room.",
    heroImage: "/images/kitchens/straight-kitchen-fluted-wood-elevation.jpeg",
    subcategories: [
      "L-shaped, U-shaped, island kitchens",
      "Kitchen cabinets and shutters",
      "Kitchen hardware and accessories",
      "Hinged and sliding wardrobes",
      "Walk-in closets",
    ],
    seoTitle: "Modular Kitchens & Wardrobes Factory",
    seoDescription:
      "Explore factory-built L-shaped, U-shaped & island modular kitchens plus hinged, sliding & walk-in wardrobes on BWP 710 & HDHMR.",
    keywords: [
      "modular kitchen manufacturer",
      "L shaped modular kitchen price",
      "sliding door wardrobe factory",
      "walk in closet design",
      "acrylic PU kitchen shutters",
    ],
  },
  {
    slug: "doors-and-windows",
    category: "Doors & Windows",
    title: "Doors & Windows",
    h1: "Architectural Doors, uPVC Windows & Smart Hardware",
    eyebrow: "Weatherproof Shell & Precision Fittings",
    intro:
      "Solid wooden main entrance doors, waterproof WPC bathroom doors, fluted glass partitions, acoustic uPVC sliding/casement windows, slim aluminium frames, and biometric smart locks aligned by our civil engineers.",
    heroImage: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-wide-view.jpeg",
    subcategories: [
      "Wooden and flush doors",
      "WPC waterproof doors",
      "uPVC windows",
      "Aluminium windows",
      "Smart locks and hardware",
    ],
    seoTitle: "Doors, uPVC Windows & Smart Locks",
    seoDescription:
      "Architectural main wooden doors, waterproof WPC doors, acoustic uPVC and slim aluminium windows with biometric smart locks.",
    keywords: [
      "WPC waterproof door",
      "uPVC sliding window supplier",
      "slim aluminium windows",
      "wooden main entrance door design",
      "digital smart door lock interior",
    ],
  },
  {
    slug: "wall-paneling",
    category: "Wall Paneling & Luxury Paneling",
    title: "Wall & Luxury Paneling",
    h1: "WPC Fluted Panels, Book-Matched Marble & Acoustic Walls",
    eyebrow: "Thousands of Surface & Texture Solutions",
    intro:
      "From everyday WPC fluted louvers and MDF grooved walls to book-matched marble slabs, backlit onyx, brushed brass inlays, natural wood veneers, quilted acoustic panels, and limewash finishes.",
    heroImage: "/images/bedrooms/bedroom-upholstered-suede-brass-inlay-feature-wall.jpeg",
    subcategories: [
      "WPC and PVC panels",
      "Charcoal louvers",
      "MDF grooved panels",
      "Marble and onyx panels",
      "Veneer and acoustic panels",
    ],
    seoTitle: "WPC Fluted Panels & Marble Paneling",
    seoDescription:
      "Specify WPC fluted wall paneling, charcoal louvers, book-matched marble, backlit onyx, wood veneer, and acoustic wall panels.",
    keywords: [
      "WPC fluted wall panel",
      "charcoal louvers wall design",
      "backlit onyx marble panel",
      "luxury living room wall paneling",
      "acoustic fabric wall panels",
    ],
  },
  {
    slug: "ceiling-designs",
    category: "Ceiling Designs",
    title: "Ceiling Designs",
    h1: "Gypsum, POP, Wooden Slat & Cove False Ceilings",
    eyebrow: "Laser-Levelled Civil + Lighting Execution",
    intro:
      "Crack-resistant gypsum board ceilings, moulded POP designs, warm wooden slat ceilings, exterior louver soffits, stretch ceilings, cove light channels, and recessed magnetic track profiles.",
    heroImage: "/images/ceilings-and-lighting/curved-wardrobe-plywood-partition-tray-ceiling-progress.jpeg",
    subcategories: [
      "Gypsum and POP ceilings",
      "Wooden slat ceilings",
      "Stretch ceilings",
      "Cove lighting",
      "Decorative ceiling accents",
    ],
    seoTitle: "False Ceilings — Gypsum, POP & Cove LED",
    seoDescription:
      "Modern false ceiling designs including gypsum cove ceilings, POP moulds, wooden slat ceilings, stretch ceilings & LED profiles.",
    keywords: [
      "gypsum false ceiling design",
      "POP cove ceiling interior",
      "wooden slat ceiling",
      "stretch ceiling lighting",
      "exterior louver soffit ceiling",
    ],
  },
  {
    slug: "flooring-and-surfaces",
    category: "Flooring & Surfaces",
    title: "Flooring & Surfaces",
    h1: "Italian Marble, Waterproof SPC, Hardwood & Quartz Surfaces",
    eyebrow: "Level-Calibrated Flooring & Countertops",
    intro:
      "Large-format vitrified tiles, mirror-polished Italian marble, granite, engineered hardwood, waterproof SPC planks, plus stain-proof quartz slabs, sintered stone counters, and mosaic backsplashes.",
    heroImage: "/images/foyer-hall-and-panels/elevator-granite-frame-stainless-doors.jpeg",
    subcategories: [
      "Italian marble and granite",
      "Vitrified tiles",
      "SPC and wooden flooring",
      "Quartz countertops",
      "Sintered stone and backsplashes",
    ],
    seoTitle: "Flooring — Italian Marble, SPC & Quartz",
    seoDescription:
      "Complete flooring & countertop solutions: Italian marble, vitrified tiles, waterproof SPC planks, hardwood, quartz & sintered stone.",
    keywords: [
      "Italian marble flooring",
      "SPC waterproof vinyl flooring",
      "quartz kitchen countertop",
      "engineered wooden flooring",
      "sintered stone kitchen slab",
    ],
  },
  {
    slug: "lighting-and-furnishings",
    category: "Lighting & Furnishings",
    title: "Lighting & Furnishings",
    h1: "Architectural Track Lighting, Chandeliers, Blinds & Drapes",
    eyebrow: "Layered Lux & Custom Window Treatments",
    intro:
      "Magnetic track systems, recessed COB spotlights, linear LED strip profiles, sculptural dining chandeliers, plus custom roller/zebra blinds, sheer & blackout drapes, motorized tracks, and rugs.",
    heroImage: "/images/imports/massa-home-carving/massa-home-carving-011.jpg",
    subcategories: [
      "Track and recessed lights",
      "Chandeliers and pendants",
      "LED profile lighting",
      "Curtains and blinds",
      "Rugs and soft furnishings",
    ],
    seoTitle: "Architectural Lights, Chandeliers & Blinds",
    seoDescription:
      "Magnetic track lights, COB spotlights, LED profiles, dining chandeliers, roller/zebra blinds, and motorized curtain tracks.",
    keywords: [
      "magnetic track lighting interior",
      "recessed COB ceiling light",
      "motorized curtain track home",
      "zebra roller blinds custom",
      "dining chandelier luxury interior",
    ],
  },
];

export const CATEGORY_TO_SLUG: Record<CatalogCategory, ProductCategorySlug> = {
  Furniture: "furniture",
  "Modular Kitchens & Wardrobes": "modular-kitchens-wardrobes",
  "Doors & Windows": "doors-and-windows",
  "Wall Paneling & Luxury Paneling": "wall-paneling",
  "Ceiling Designs": "ceiling-designs",
  "Flooring & Surfaces": "flooring-and-surfaces",
  "Lighting & Furnishings": "lighting-and-furnishings",
};

export type SourcingOrigin =
  | "In-House Plant"
  | "Direct China Import"
  | "In-House + Direct Import";

export type ProductAvailability = "Made to Order" | "Ready Stock" | "Direct Import";

export interface ProductDetailItem {
  slug: string;
  sku: string;
  name: string;
  categorySlug: ProductCategorySlug;
  category: CatalogCategory;
  subGroup: string;
  sourcingOrigin: SourcingOrigin;
  availability: ProductAvailability;
  variants: string[];
  description: string;
  highlights: string[];
  specs: {
    coreMaterial: string;
    finishOptions: string;
    hardwareAndFit: string;
    factoryLeadTime: string;
    customSizing: string;
    supplyAndInstall: string;
  };
  image: string;
  gallery?: string[];
  rooms: RoomTag[];
  materials: MaterialTag[];
  finishes: FinishTag[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

interface RawProductSeed {
  slug: string;
  sku: string;
  name: string;
  groupId: string;
  sourcingOrigin?: SourcingOrigin;
  availability?: ProductAvailability;
  variants: string[];
  productSummary: string;
  image?: string;
  gallery?: string[];
  highlights: string[];
  coreMaterial: string;
  finishOptions: string;
  hardwareAndFit: string;
  factoryLeadTime: string;
  customSizing: string;
  supplyAndInstall?: string;
  seoDescription?: string;
}

const FURN_IMG = "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture";
const DOOR_WOOD_IMG = "/Interior_Product_Images/02_Shell_and_Wall_Paneling/01_Doors_and_Windows/Wooden_Doors";

const RAW_PRODUCT_SEEDS: RawProductSeed[] = [
  // Furniture
  {
    slug: "l-shaped-sofa",
    sku: "SD-FRN-101",
    name: "L-Shaped Custom Sectional Sofa",
    groupId: "furn-living",
    variants: ["Left Chaise", "Right Chaise", "5-Seater", "7-Seater"],
    productSummary:
      "Sectional L-shaped sofa built on a kiln-dried solid hardwood frame with 40-density high-resilience cushions and stain-shield linen or bouclé upholstery.",
    image: `${FURN_IMG}/Sofas/sofa_01.jpg`,
    gallery: [1, 2, 3, 4, 5].map((n) => `${FURN_IMG}/Sofas/sofa_0${n}.jpg`),
    highlights: ["Kiln-dried solid wood frame", "40-density high-resilience foam", "Performance stain-shield upholstery"],
    coreMaterial: "Solid Wood + BWP Plywood Base",
    finishOptions: "Matte Linen / Textured Bouclé / Velvet",
    hardwareAndFit: "Concealed sectional connectors & CNC timber legs",
    factoryLeadTime: "15 – 21 Days",
    customSizing: "Custom length, chaise side (left/right) & depth",
  },
  {
    slug: "3-seater-sofa",
    sku: "SD-FRN-102",
    name: "3-Seater Tailored Lounge Sofa",
    groupId: "furn-living",
    variants: ["3-Seater (2100 mm)", "2-Seater Loveseat", "Single Lounge Chair"],
    productSummary:
      "Tailored 3-seater lounge sofa crafted in solid teak/sheesham framing with pocket-spring seating, ergonomic lumbar support, and removable upholstery covers.",
    image: "/images/catalog/furniture/three-seater-sofa-01.jpg",
    gallery: [
      "/images/catalog/furniture/three-seater-sofa-01.jpg",
      "/images/catalog/furniture/three-seater-sofa-02.jpg",
    ],
    highlights: ["Ergonomic lumbar backrest", "Interchangeable cushion covers", "Factory direct pricing"],
    coreMaterial: "Solid Teak / Sheesham Frame",
    finishOptions: "Matte PU Leg Polish + Textured Upholstery",
    hardwareAndFit: "Pocket-spring comfort core with webbing suspension",
    factoryLeadTime: "14 – 18 Days",
    customSizing: "1800 mm to 2400 mm span tailored to living room",
  },
  {
    slug: "tv-console",
    sku: "SD-FRN-103",
    name: "Wall-Mounted Fluted TV Console Unit",
    groupId: "furn-living",
    variants: ["6 ft (Up to 55\" TV)", "8 ft (Up to 75\" TV)", "10 ft Full Wall"],
    productSummary:
      "Floating and floor-standing TV console featuring fluted WPC or natural veneer drawer fronts, concealed wire raceways, and soft-close push drawers.",
    image: "/images/living-and-dining/modern-white-marble-tv-unit-fluted-wood-display-shelves.jpeg",
    gallery: [
      "/images/living-and-dining/modern-white-marble-tv-unit-fluted-wood-display-shelves.jpeg",
      "/images/living-and-dining/living-tv-unit-marble-cladding-fluted-wall-shelves.jpeg",
      "/images/living-and-dining/tv-unit-3d-viewport-wip.jpeg",
    ],
    highlights: ["Concealed wire & router routing", "WPC fluted / natural veneer fronts", "Soft-close push-to-open drawers"],
    coreMaterial: "HDHMR / BWP 710 Marine Plywood",
    finishOptions: "PU Matte, Natural Veneer, Fluted Profile",
    hardwareAndFit: "Soft-close Hettich/Hafele style telescopic channels",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "45\" to 85\" TV wall width customization",
  },
  {
    slug: "coffee-and-center-tables",
    sku: "SD-FRN-104",
    name: "Marble-Top Coffee & Nested Side Tables",
    groupId: "furn-living",
    variants: ["36\" Round + Nested Side", "42\" Oval", "Square Set of 2"],
    productSummary:
      "Round marble- and quartz-top coffee table paired with a nested solid-wood side table, anti-chip beveled edges, and powder-coated metal framing.",
    image: "/images/catalog/coffee-table.jpg",
    gallery: [
      "/images/catalog/coffee-table.jpg",
      "/images/catalog/furniture/coffee-table-02.jpg",
    ],
    highlights: ["Quartz or Italian marble top", "Brushed brass / matte metal base", "Anti-chip beveled edges"],
    coreMaterial: "Quartz / Solid Wood / Aluminium",
    finishOptions: "High-Gloss Stone / Matte Fluted Base",
    hardwareAndFit: "Floor-level glides & seamless resin-sealed edges",
    factoryLeadTime: "10 – 15 Days",
    customSizing: "Round, oval, or nested modular diameters",
  },
  {
    slug: "king-size-bed",
    sku: "SD-FRN-105",
    name: "King-Size Hydraulic Storage Double Bed",
    groupId: "furn-bedroom",
    variants: ["King (72×78\")", "Queen (60×78\")", "Hydraulic Lift", "Platform Base"],
    productSummary:
      "Double bed engineered on moisture-safe BWP 710 plywood with 150 kg dual gas-lift hydraulic storage, dust-sealed under-box, and cushioned headboard.",
    image: `${FURN_IMG}/Beds/bed_01.jpg`,
    gallery: [1, 2, 3, 4, 5].map((n) => `${FURN_IMG}/Beds/bed_0${n}.jpg`),
    highlights: ["Heavy-duty 150 kg gas-lift hydraulics", "Cushioned vertical fluted headboard", "Termite & moisture resistant storage box"],
    coreMaterial: "BWP 710 Plywood + HDHMR Headboard",
    finishOptions: "Textured Suede, Matte Laminate, PU Polish",
    hardwareAndFit: "Dual pneumatic gas-lift struts with dust-seal base",
    factoryLeadTime: "15 – 22 Days",
    customSizing: "King (72x78\"), Queen (60x78\"), or custom headboard width",
  },
  {
    slug: "dressing-table-with-mirror",
    sku: "SD-FRN-106",
    name: "Backlit Dressing Table & Drawer Chest",
    groupId: "furn-bedroom",
    variants: ["2.5 ft Compact", "4 ft Vanity + Stool", "Full-Height Mirror"],
    productSummary:
      "Vanity dressing console with 3000K touch-sensor backlit mirror, velvet-lined jewellery compartments, and soft-close HDHMR storage drawers.",
    image: "/images/catalog/furniture/dressing-table-vanity.jpg",
    highlights: ["Integrated 3000K touch sensor mirror LED", "Velvet jewellery organizer trays", "Matched bedside tables"],
    coreMaterial: "HDHMR / BWP Plywood + Crystal Glass",
    finishOptions: "PU Matte, High-Gloss Acrylic, Fluted",
    hardwareAndFit: "Soft-close concealed runners & demister mirror option",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Compact 2.5 ft niche up to 5 ft vanity counter",
  },
  {
    slug: "dining-table-set",
    sku: "SD-FRN-107",
    name: "6-Seater / 8-Seater Stone & Solid Wood Dining Table",
    groupId: "furn-dining",
    variants: ["4-Seater", "6-Seater", "8-Seater", "Dining + Bench"],
    productSummary:
      "Heat- and stain-resistant quartz/marble dining table supported by bolt-locked solid wood pedestals and ergonomic upholstered dining chairs.",
    image: `${FURN_IMG}/Dining_Tables/dining_table_01.jpg`,
    gallery: [1, 2, 3, 4, 5].map((n) => `${FURN_IMG}/Dining_Tables/dining_table_0${n}.jpg`),
    highlights: ["Heat & stain-resistant quartz/marble top", "Ergonomic upholstered dining chairs", "Matching bar & crockery unit"],
    coreMaterial: "Solid Wood + Quartz Slab",
    finishOptions: "Natural Veneer, PU, Honed Matte Stone",
    hardwareAndFit: "Bolt-locked architectural pedestal joinery",
    factoryLeadTime: "18 – 25 Days",
    customSizing: "4-seater, 6-seater, 8-seater & dining bench pairings",
  },
  {
    slug: "executive-work-desk",
    sku: "SD-FRN-108",
    name: "Executive Office Desk & Study Workstation",
    groupId: "furn-office",
    variants: ["4 ft Study Desk", "6 ft Executive", "8 ft Director L-Desk"],
    productSummary:
      "Wire-managed office and study desk built on calibrated HDHMR/veneer boards with flip-top power grommet box and lockable 3-drawer file pedestal.",
    image: `${FURN_IMG}/Office_Furniture/office_01.jpg`,
    gallery: [1, 2, 3, 4, 5].map((n) => `${FURN_IMG}/Office_Furniture/office_0${n}.jpg`),
    highlights: ["Concealed flip-top power grommet box", "Lockable file pedestal", "Acoustic modesty panel"],
    coreMaterial: "HDHMR / Solid Wood / Aluminium",
    finishOptions: "Matte, Natural Veneer, Fluted Apron",
    hardwareAndFit: "Cable tray raceway & heavy-duty soft-close locks",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "4 ft home study desk up to 8 ft director desk",
  },

  // Modular Kitchens & Wardrobes
  {
    slug: "l-shaped-kitchen",
    sku: "SD-KIT-201",
    name: "L-Shaped Plant-Built Modular Kitchen",
    groupId: "kit-layouts",
    variants: ["8×10 ft", "10×12 ft", "High-Gloss Acrylic", "Satin PU"],
    productSummary:
      "Factory-calibrated L-shaped modular kitchen with BWP 710 marine ply wet-zone carcasses, soft-close tandem drawers, and corner S-carousel.",
    image: "/images/kitchens/01-l-kitchen-wide-view.jpeg",
    gallery: [
      "/images/kitchens/01-l-kitchen-wide-view.jpeg",
      "/images/kitchens/02-l-kitchen-sink-window-view.jpeg",
      "/images/kitchens/03-l-kitchen-hob-fridge-view.jpeg",
      "/images/kitchens/kitchen-greige-led.png",
    ],
    highlights: ["Optimized cooking work triangle", "Zero-bubble high-gloss acrylic or PU shutters", "Corner carousel & tandem drawer integration"],
    coreMaterial: "BWP 710 Marine Plywood Carcass + HDHMR Shutters",
    finishOptions: "High-Gloss Acrylic, PU, Matte Laminate",
    hardwareAndFit: "Soft-close tandem boxes, corner S-carousel & plinth LED",
    factoryLeadTime: "25 – 32 Days",
    customSizing: "Built millimeter-accurate to site civil walls",
  },
  {
    slug: "u-shaped-kitchen",
    sku: "SD-KIT-202",
    name: "U-Shaped & Parallel Galley Modular Kitchen",
    groupId: "kit-layouts",
    variants: ["U-Shaped 3-Wall", "Parallel Galley", "With Tall Pantry"],
    productSummary:
      "High-storage U-shaped and parallel galley kitchen modules featuring tall appliance towers, bottle pull-outs, and BWP 710 sink cabinets.",
    image: "/images/kitchens/u-shaped-modular-kitchen-taupe-sage-acrylic-cabinets.jpeg",
    gallery: [
      "/images/kitchens/u-shaped-modular-kitchen-taupe-sage-acrylic-cabinets.jpeg",
      "/images/kitchens/straight-kitchen-fluted-wood-elevation.jpeg",
    ],
    highlights: ["Maximum counter & pantry storage", "Tall built-in OTG/microwave appliance column", "Wet-zone BWP sink module"],
    coreMaterial: "BWP 710 Plywood + Quartz Countertop",
    finishOptions: "Matte, PU, Membrane, Glass-Profile",
    hardwareAndFit: "Tall pull-out pantry, bottle pull-outs & corner units",
    factoryLeadTime: "28 – 35 Days",
    customSizing: "Custom 2-wall parallel or 3-wall U-layout",
  },
  {
    slug: "island-kitchen",
    sku: "SD-KIT-203",
    name: "Island Modular Kitchen & Breakfast Counter",
    groupId: "kit-layouts",
    variants: ["6 ft Island", "8 ft Breakfast Island", "Waterfall Stone Top"],
    productSummary:
      "Open-plan modular kitchen with central prep/breakfast island, fluted front cladding, pop-up power sockets, and wide pan tandem drawers.",
    image: "/images/kitchens/modular-kitchen-island-glass-pantry-globe-pendant.jpeg",
    highlights: ["Central prep/dining island counter", "Fluted island front with brass trim", "Downdraft or island chimney electrical prep"],
    coreMaterial: "BWP Plywood + HDHMR + Sintered Stone / Quartz",
    finishOptions: "PU, Fluted Veneer, High-Gloss Acrylic",
    hardwareAndFit: "Pop-up socket island module + tandem pan drawers",
    factoryLeadTime: "30 – 38 Days",
    customSizing: "Open-plan villa & luxury apartment layouts",
  },
  {
    slug: "kitchen-shutters-and-hardware",
    sku: "SD-KIT-204",
    name: "Acrylic, PU & Glass-Profile Shutters + Tandem Hardware",
    groupId: "kit-shutters",
    variants: ["18mm Acrylic", "Multi-Coat PU", "Fluted Aluminium Glass"],
    productSummary:
      "Zero-bubble laser edge-banded acrylic, dust-free PU, membrane, and slim aluminium tinted-glass shutters paired with soft-close tandem hardware.",
    image: "/images/catalog/kitchens-wardrobes/kitchen-shutters-hardware.jpg",
    highlights: ["Dust-free multi-coat PU spray bay", "Laser edge-banded acrylic fronts", "Slim aluminium tinted glass uppers"],
    coreMaterial: "HDHMR / Aluminium / Toughened Fluted Glass",
    finishOptions: "High-Gloss Acrylic, Satin PU, Matte, Membrane",
    hardwareAndFit: "Lift-up bi-fold stays, tandem cutlery & corner baskets",
    factoryLeadTime: "15 – 22 Days",
    customSizing: "Custom shutter grids matching appliance heights",
  },
  {
    slug: "sliding-wardrobe",
    sku: "SD-WRD-205",
    name: "Floor-to-Ceiling Sliding Door Wardrobe",
    groupId: "kit-wardrobes",
    variants: ["6 ft 2-Door", "8 ft 2-Door", "10 ft+ With Loft"],
    productSummary:
      "Space-saving sliding wardrobe on anti-jump soft-close tracks with HDHMR/BWP carcasses, tinted glass or fluted inlays, and internal drawers.",
    image: "/images/wardrobes/tinted-glass-profile-wardrobe-bedroom-reflection.jpeg",
    highlights: ["Space-saving soft-close sliding tracks", "Integrated loft & internal drawer organizers", "Tinted glass / fluted laminate inlays"],
    coreMaterial: "BWP Plywood / HDHMR + Aluminium Profile",
    finishOptions: "Matte, High-Gloss Acrylic, PU, Glass, Fluted",
    hardwareAndFit: "Anti-jump soft-close ceiling/floor sliding mechanism",
    factoryLeadTime: "20 – 28 Days",
    customSizing: "6 ft to 14 ft spans with optional corner dressers",
  },
  {
    slug: "hinged-wardrobe",
    sku: "SD-WRD-206",
    name: "Hinged-Door Wardrobe with Loft Storage",
    groupId: "kit-wardrobes",
    variants: ["2-Door", "3-Door", "4-Door + Loft", "G-Profile Handle"],
    productSummary:
      "Full-height hinged wardrobe on BWP 710 plywood with 110-degree soft-close hinges, integrated loft cabinets, and lockable jewellery drawer.",
    image: "/images/wardrobes/factory-built-four-door-modular-wardrobe-open-shelving.jpeg",
    gallery: [
      "/images/wardrobes/factory-built-four-door-modular-wardrobe-open-shelving.jpeg",
      "/images/wardrobes/01-wardrobe-13ft4in-with-window-drawers.jpeg",
      "/images/wardrobes/02-wardrobe-12ft-hanging-only.jpeg",
    ],
    highlights: ["110-degree wide soft-close access", "Full-height edge-pull or G-profile handles", "Lockable jewellery drawer & saree racks"],
    coreMaterial: "BWP 710 Plywood + HDHMR Shutters",
    finishOptions: "PU, Natural Veneer, Matte Laminate",
    hardwareAndFit: "Heavy-duty clip-on soft-close hinges & wardrobe LED strip",
    factoryLeadTime: "18 – 26 Days",
    customSizing: "Custom column partitions to room ceiling height",
  },
  {
    slug: "walk-in-closet",
    sku: "SD-WRD-207",
    name: "Glass-Profile Walk-In Closet System",
    groupId: "kit-wardrobes",
    variants: ["L-Shape Bay", "Parallel Dressing", "U-Shape + Island"],
    productSummary:
      "Modular walk-in closet system combining slim anodised aluminium frames, fluted tinted glass shutters, motion-sensor 3000K LEDs, and accessory island.",
    image: "/images/wardrobes/walk-in-wardrobe-fluted-glass-profile-shutters.jpeg",
    gallery: [
      "/images/wardrobes/walk-in-wardrobe-fluted-glass-profile-shutters.jpeg",
      "/images/wardrobes/tall-glass-profile-wardrobe-warm-led-strip-lighting.jpeg",
    ],
    highlights: ["Open & tinted glass wardrobe bays", "Center island glass-top watch/accessory dresser", "Motion-sensor warm 3000K shelf lighting"],
    coreMaterial: "Aluminium Slim Frame + Tinted Glass + HDHMR",
    finishOptions: "Natural Veneer, Matte PU, Fluted Glass",
    hardwareAndFit: "Concealed LED channels & pull-out trouser/shoe racks",
    factoryLeadTime: "24 – 32 Days",
    customSizing: "L-shape, parallel, or U-shape dressing room fit-outs",
  },

  // Doors & Windows
  {
    slug: "wpc-door",
    sku: "SD-DRW-301",
    name: "WPC 100% Waterproof Bathroom & Interior Door",
    groupId: "dw-doors",
    availability: "Ready Stock",
    variants: ["30×81\"", "32×81\"", "36×84\"", "30mm / 35mm Thick"],
    productSummary:
      "Solid extruded Wood-Polymer Composite (WPC) flush door engineered for 100% moisture, swelling, and termite immunity in bathrooms and bedrooms.",
    image: "/images/catalog/wpc-door.jpg",
    highlights: ["Zero swelling, zero termite guarantee", "High screw-holding solid WPC density", "Matches room laminate or CNC grooves"],
    coreMaterial: "Solid Extruded WPC (Wood Polymer Composite)",
    finishOptions: "Matte Woodgrain, PU Paint, CNC Grooved",
    hardwareAndFit: "Heavy stainless steel hinges & privacy mortise lock",
    factoryLeadTime: "10 – 15 Days",
    customSizing: "Standard 30\"/32\"/36\" & custom civil frame sizes",
  },
  {
    slug: "main-entrance-wooden-door",
    sku: "SD-DRW-302",
    name: "Main Entrance Wooden & Veneer Safety Door",
    groupId: "dw-doors",
    variants: ["Single 3.5×7 ft", "Double Grand Door", "Pivot Entrance"],
    productSummary:
      "Heavy-core solid wood and natural veneer main entrance door featuring fluted timber slats, brass inlay accents, and smart-lock mortise prep.",
    image: `${DOOR_WOOD_IMG}/wooden_door_01.jpg`,
    gallery: [1, 2, 3, 4, 5].map((n) => `${DOOR_WOOD_IMG}/wooden_door_0${n}.jpg`),
    highlights: ["Seasoned solid wood & veneer craftsmanship", "Digital smart lock mortise prep", "Brass inlay / fluted exterior slats"],
    coreMaterial: "Solid Wood + BWP Core Flush Construction",
    finishOptions: "Natural Veneer, Satin PU, Fluted Timber",
    hardwareAndFit: "Heavy concealed hinges, door closer & digital lock ready",
    factoryLeadTime: "15 – 22 Days",
    customSizing: "Single shutter, double door, or pivot entrance formats",
  },
  {
    slug: "upvc-sliding-window",
    sku: "SD-DRW-303",
    name: "Sound-Insulated uPVC Sliding & Casement Window",
    groupId: "dw-windows",
    variants: ["2-Track + Mesh", "3-Track Sliding", "Casement", "Bay Window"],
    productSummary:
      "UV-stabilized multi-chamber uPVC window system with toughened double glazing, EPDM weather seals, and integrated pleated mosquito mesh.",
    image: "/images/catalog/upvc-window.jpg",
    highlights: ["Double-glazed thermal & noise insulation", "Built-in pleated/sliding mosquito mesh track", "Multi-point hurricane-bar locking"],
    coreMaterial: "UV-Stabilized uPVC Multi-Chamber + Toughened Glass",
    finishOptions: "Matte White, Charcoal Grey, Woodgrain Laminate",
    hardwareAndFit: "Stainless steel friction stays, EPDM gaskets & mesh track",
    factoryLeadTime: "14 – 20 Days",
    customSizing: "Measured laser-accurately post plastering",
  },
  {
    slug: "aluminium-slim-window",
    sku: "SD-DRW-304",
    name: "Slim-Profile Architectural Aluminium Window & Glass Door",
    groupId: "dw-windows",
    variants: ["22mm Slim Slider", "Fluted Partition", "Balcony Floor-to-Ceiling"],
    productSummary:
      "Ultra-slim 22mm powder-coated aluminium frame window and sliding glass partition with silent heavy-duty rollers and toughened clear/fluted glass.",
    image: "/images/catalog/doors-windows/aluminium-slim-window.jpg",
    gallery: [
      "/images/catalog/doors-windows/aluminium-slim-window.jpg",
      "/images/living-and-dining/living-room-retractable-fandelier-sliding-glass-door.jpeg",
    ],
    highlights: ["Ultra-slim 22 mm sightlines for daylight views", "Bay & balcony sliding glass partitions", "Heavy roller track for tall openings"],
    coreMaterial: "Thermal-Break Powder-Coated Aluminium + Fluted/Clear Glass",
    finishOptions: "Matte Black, Champagne Gold, Textured Anodized",
    hardwareAndFit: "Multi-track silent rollers & flushed drainage sill",
    factoryLeadTime: "16 – 24 Days",
    customSizing: "Floor-to-ceiling balcony sliders & acoustic partitions",
  },
  {
    slug: "digital-smart-lock",
    sku: "SD-DRW-305",
    name: "Biometric Digital Smart Lock & Architectural Hardware",
    groupId: "dw-hardware",
    availability: "Ready Stock",
    variants: ["Fingerprint + PIN + RFID", "Video Smart Lock", "Bedroom Mortise"],
    productSummary:
      "Zinc-alloy biometric digital door lock with fingerprint, PIN, RFID card, and mechanical key override—compatible with 35–65mm wood and WPC doors.",
    image: "/images/catalog/smart-lock.jpg",
    highlights: ["Fingerprint, PIN, RFID card & mechanical key", "Auto-lock deadbolt + visitor temporary PIN", "Paired mortise handles & concealed hinges"],
    coreMaterial: "Zinc/Aluminium Alloy + Stainless Mortise",
    finishOptions: "Matte Black, PVD Brushed Gold, Satin Nickel",
    hardwareAndFit: "Compatible with 35–65 mm wooden & WPC doors",
    factoryLeadTime: "3 – 7 Days (Installed)",
    customSizing: "Main door, bedroom & office glass-door models",
  },

  // Wall Paneling
  {
    slug: "wpc-fluted-panel",
    sku: "SD-WAL-401",
    name: "WPC Fluted Wall Panels & Charcoal Louvers",
    groupId: "wall-everyday",
    availability: "Ready Stock",
    variants: ["8 ft Height", "9.5 ft Full Height", "Teak / Walnut / Charcoal"],
    productSummary:
      "Interlocking termite-proof WPC fluted slats and charcoal polystyrene louvers for dry-fix TV walls, bed backdrops, and reception foyers.",
    image: "/images/catalog/wall-paneling/wpc-fluted-panel.jpg",
    gallery: [
      "/images/catalog/wall-paneling/wpc-fluted-panel.jpg",
      "/images/foyer-hall-and-panels/botanical-feature-wall-wooden-slat-partitions.jpeg",
    ],
    highlights: ["Termite-proof & damp-resistant cladding", "Clean interlocking dry-fix installation", "Ideal behind TV units, beds & lobbies"],
    coreMaterial: "WPC / Charcoal Polystyrene + HDHMR Grooves",
    finishOptions: "Fluted Teak, Walnut, Matte Charcoal, Metallic",
    hardwareAndFit: "Invisible clip + high-grab adhesive system",
    factoryLeadTime: "5 – 10 Days",
    customSizing: "8 ft / 9.5 ft / 10 ft seamless full-height slats",
  },
  {
    slug: "marble-wall-panel",
    sku: "SD-WAL-402",
    name: "Book-Matched Marble & Backlit Onyx Feature Wall",
    groupId: "wall-luxury",
    variants: ["Book-Matched Slab", "Backlit Onyx Panel", "Brass Inlay Grid"],
    productSummary:
      "Mirror-vein book-matched natural marble and translucent backlit onyx wall panels mounted on reinforced sub-frames with brushed brass inlays.",
    image: "/images/catalog/wall-paneling/marble-wall-panel.jpg",
    gallery: [
      "/images/catalog/wall-paneling/marble-wall-panel.jpg",
      "/images/foyer-hall-and-panels/double-height-backlit-geometric-wall-chandelier.jpeg",
      "/images/foyer-hall-and-panels/hall-cove-ceiling-diamond-backlit-wall-panel.jpeg",
    ],
    highlights: ["Mirror-symmetry vein book-matching", "Diffused 3000K/4000K backlit onyx panel system", "Brushed brass & stainless inlay borders"],
    coreMaterial: "Natural/Quartz Slab + Aluminum Honeycomb / Glass Backing",
    finishOptions: "High-Gloss Polished, Honed Matte, Translucent Onyx",
    hardwareAndFit: "Reinforced MS sub-frame with serviceable LED matrix",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Custom slab book-matching for double-height walls",
  },
  {
    slug: "acoustic-veneer-panel",
    sku: "SD-WAL-403",
    name: "Natural Wood Veneer & Quilted Acoustic Wall Panels",
    groupId: "wall-luxury",
    variants: ["Crown Veneer", "Quilted Leatherette", "Acoustic Fabric Grid"],
    productSummary:
      "Sound-dampening modular wall panels combining BWP plywood backing, high-density acoustic foam, natural wood veneers, and quilted leatherette.",
    image: "/images/catalog/wall-paneling/acoustic-veneer-panel.jpg",
    gallery: [
      "/images/catalog/wall-paneling/acoustic-veneer-panel.jpg",
      "/images/home-theaters/home-theater-recliners-floor-loungers-teal-acoustic-wall.jpeg",
      "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
    ],
    highlights: ["Acoustic sound dampening for bedrooms & boardrooms", "Genuine crown-cut wood veneer & leatherette quilting", "Tinted mirror & brass trim combinations"],
    coreMaterial: "BWP Plywood + Acoustic Foam + Solid Wood Veneer",
    finishOptions: "Natural Veneer, Textured Leatherette, Matte PU",
    hardwareAndFit: "Modular French-cleat demountable wall framing",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Full wall headboard & conference paneling grids",
  },
  {
    slug: "uv-marble-pvc-wall-panel",
    sku: "SD-WAL-404",
    name: "UV Marble Sheet & Gloss Acrylic Wall Panels",
    groupId: "wall-everyday",
    availability: "Ready Stock",
    variants: ["4×8 ft High-Gloss", "9.5 ft Seamless", "Brass T-Profile Grid"],
    productSummary:
      "Waterproof high-gloss UV marble sheets finished with slim brushed-brass T-profile trims for seamless book-matched TV feature walls and lobbies.",
    image: "/images/catalog/wall-paneling/uv-marble-panel.jpg",
    highlights: ["Waterproof & termite-proof rigid PVC/SPC sheet", "Book-matched high-gloss marble veins", "Slim brushed-brass T-profile joinery"],
    coreMaterial: "High-Density PVC / SPC UV-Coated Sheet",
    finishOptions: "High-Gloss Marble, Warm Gold Vein, Matte Stone",
    hardwareAndFit: "High-grab neutral adhesive + anodized brass T-trims",
    factoryLeadTime: "4 – 7 Days (Installed)",
    customSizing: "4×8 ft standard & custom cut TV/foyer panels",
  },
  {
    slug: "classic-wall-molding-boiserie",
    sku: "SD-WAL-405",
    name: "Classic PU Wall Molding & Boiserie Panelling",
    groupId: "wall-finishes",
    variants: ["Symmetric Frame Grid", "With Brass Sconces", "Full-Height Wainscot"],
    productSummary:
      "Precision architectural PU wall moulding and boiserie frame panels sprayed in smooth matte acrylic or PU emulsion for refined drawing rooms and bedrooms.",
    image: "/images/catalog/wall-paneling/pu-wall-molding.jpg",
    highlights: ["Moisture-safe high-density PU moulding profiles", "Laser-aligned symmetric geometric wall frames", "Seamless spray-painted matte wall integration"],
    coreMaterial: "High-Density Polyurethane (PU) Moulding + HDHMR",
    finishOptions: "Matte Ivory, Warm Greige, Satin PU Paint",
    hardwareAndFit: "Mitre-jointed adhesive & micro-pin fixing with seamless putty finish",
    factoryLeadTime: "7 – 12 Days",
    customSizing: "Custom grid proportions for drawing rooms & foyers",
  },

  // Ceiling Designs
  {
    slug: "gypsum-cove-ceiling",
    sku: "SD-CEL-501",
    name: "Gypsum & POP Moulded Cove False Ceiling",
    groupId: "ceil-false",
    variants: ["Single Cove", "Double-Stepped Tray", "Moisture-Resistant Board"],
    productSummary:
      "Moisture-resistant gypsum board and moulded POP false ceiling system with vibration-isolated GI channels and 3000K/4000K perimeter LED troughs.",
    image: "/images/ceilings-and-lighting/spiral-sculptural-false-ceiling-backlit-led-corridor.jpeg",
    gallery: [
      "/images/ceilings-and-lighting/spiral-sculptural-false-ceiling-backlit-led-corridor.jpeg",
      "/images/ceilings-and-lighting/double-stepped-gypsum-cove-ceiling-under-construction.jpeg",
      "/images/ceilings-and-lighting/gypsum-layered-tray-ceiling-construction-site.jpeg",
    ],
    highlights: ["Laser-levelled GI framing & crack-free taping", "Concealed AC grill slots & curtain pelmets", "Perimeter 3000K/4000K LED cove troughs"],
    coreMaterial: "Moisture-Resistant Gypsum Board / POP + GI Channel",
    finishOptions: "Matte Acrylic Emulsion, Limewash, Metallic Accents",
    hardwareAndFit: "Vibration-isolated GI ceiling hangers & corner beads",
    factoryLeadTime: "10 – 18 Days",
    customSizing: "Room-by-room reflected ceiling & electrical drawings",
  },
  {
    slug: "wooden-slat-ceiling",
    sku: "SD-CEL-502",
    name: "Wooden Slat & Exterior Louver Ceiling System",
    groupId: "ceil-false",
    variants: ["Interior Timber Baffle", "Exterior WPC Louver", "With Linear LED"],
    productSummary:
      "Snap-on linear timber and weather-resistant WPC louver ceiling baffles with concealed galvanized carrier grids and integrated linear LED slots.",
    image: "/images/catalog/ceilings/wooden-slat-ceiling.jpg",
    gallery: [
      "/images/catalog/ceilings/wooden-slat-ceiling.jpg",
      "/images/ceilings-and-lighting/kitchen-false-ceiling-cove-light.jpeg",
    ],
    highlights: ["Warm timber linear baffles indoors & outdoors", "Weather-resistant exterior balcony/porch soffits", "Integrated linear profile lights between slats"],
    coreMaterial: "WPC / Solid Wood / Coated Aluminium",
    finishOptions: "Fluted, Natural Veneer, Matte Teak",
    hardwareAndFit: "Galvanized snap-on carrier grid with termite immunity",
    factoryLeadTime: "12 – 20 Days",
    customSizing: "Interior hallways, dining bays & exterior overhangs",
  },
  {
    slug: "stretch-and-magnetic-ceiling",
    sku: "SD-CEL-503",
    name: "Translucent Stretch Ceiling & Magnetic Track Grooves",
    groupId: "ceil-accents",
    variants: ["Translucent Diffuser", "Printed Sky Stretch", "Flush 48V Groove"],
    productSummary:
      "Uniformly backlit translucent stretch membrane ceiling and plaster-in aluminium 48V magnetic track channels for glare-free architectural light.",
    image: "/images/catalog/ceilings/stretch-magnetic-ceiling.jpg",
    gallery: [
      "/images/catalog/ceilings/stretch-magnetic-ceiling.jpg",
      "/images/ceilings-and-lighting/hall-geometric-led-ceiling-luxury-fans.jpeg",
    ],
    highlights: ["Seamless glowing Barrisol-style light diffuser", "Flush-in-gypsum 48V magnetic track channels", "Zero visible glare hotspots"],
    coreMaterial: "Aluminium Extruded Profile + Stretch Membrane",
    finishOptions: "Matte Satin Diffuser, Anodized Matte Black Track",
    hardwareAndFit: "Serviceable harpoon track & remote driver hatch",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Custom geometric grids for lobbies, salons & kitchens",
  },
  {
    slug: "coffered-wooden-beam-ceiling",
    sku: "SD-CEL-504",
    name: "Architectural Coffered & Wooden Beam Ceiling",
    groupId: "ceil-false",
    variants: ["Symmetrical Coffers", "Walnut Beam Grid", "Integrated Cove LED"],
    productSummary:
      "Symmetrical recessed coffered false ceiling combining matte gypsum trays, warm walnut wooden beams, concealed linear LED coves, and matte downlights.",
    image: "/images/catalog/ceilings/coffered-beam-ceiling.jpg",
    highlights: ["Deep architectural coffer shadow geometry", "Warm walnut veneer or WPC beam accents", "Concealed perimeter LED coves & downlight cutouts"],
    coreMaterial: "Moisture-Resistant Gypsum + Solid/WPC Walnut Beams",
    finishOptions: "Matte Off-White, Natural Walnut Veneer, Satin PU",
    hardwareAndFit: "Heavy-duty GI ceiling suspension with acoustic isolation",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Living halls, formal dining bays & double-height lounges",
  },
  {
    slug: "acoustic-baffle-ceiling",
    sku: "SD-CEL-505",
    name: "Acoustic Suspended Baffle & Grid Ceiling",
    groupId: "ceil-accents",
    variants: ["Matte Oak Baffles", "Dark Plenum Grid", "Linear LED Infill"],
    productSummary:
      "Parallel vertical acoustic PET/timber baffles suspended cleanly from a dark plenum with slender linear LED pendants for echo-free offices and studios.",
    image: "/images/catalog/ceilings/acoustic-baffle-ceiling.jpg",
    highlights: ["High NRC sound absorption for commercial clarity", "Sleek parallel vertical matte oak baffles", "Integrated slender linear pendant lighting slots"],
    coreMaterial: "Acoustic PET Felt / Timber Baffle + Powder-Coated Rail",
    finishOptions: "Matte Oak, Warm Walnut, Charcoal Acoustic Felt",
    hardwareAndFit: "Height-adjustable stainless steel wire suspension system",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Executive offices, boardrooms, salons & studio receptions",
  },

  // Flooring & Surfaces
  {
    slug: "italian-marble-flooring",
    sku: "SD-FLR-601",
    name: "Italian Marble & Large-Format Vitrified Slab Flooring",
    groupId: "floor-main",
    availability: "Ready Stock",
    variants: ["Italian Marble Slabs", "4×8 ft Vitrified", "Mirror / Satin Honed"],
    productSummary:
      "Diamond-honed Italian marble and full-body large-format vitrified floor slabs finished with epoxy grouting and mirror resin polish.",
    image: "/images/catalog/flooring/italian-marble-floor.jpg",
    gallery: [
      "/images/catalog/flooring/italian-marble-floor.jpg",
      "/images/foyer-hall-and-panels/foyer-lobby-marble-flooring-brass-inlay-doors-elevator.jpeg",
    ],
    highlights: ["Diamond-honed epoxy resin mirror polish", "Civil sub-floor screed levelling & damp proofing", "Seamless monolithic slab look"],
    coreMaterial: "Italian Marble / Full-Body Vitrified Slabs",
    finishOptions: "High-Gloss Mirror Polish, Satin Matte",
    hardwareAndFit: "Epoxy grouting & precision tile spacer installation",
    factoryLeadTime: "12 – 20 Days",
    customSizing: "Full residences, double-height foyers & salons",
  },
  {
    slug: "spc-waterproof-flooring",
    sku: "SD-FLR-602",
    name: "SPC Waterproof Wooden Planks & Engineered Hardwood",
    groupId: "floor-main",
    availability: "Ready Stock",
    variants: ["5mm + IXPE Pad", "Herringbone Oak", "Linear Walnut"],
    productSummary:
      "100% waterproof Stone-Plastic Composite (SPC) click-lock wooden planks with integrated acoustic IXPE underlay and scratch-resistant oak/walnut wear layer.",
    image: "/images/catalog/spc-flooring.jpg",
    highlights: ["100% waterproof stone-plastic core", "Built-in acoustic IXPE underlayment", "Scratch-resistant warm oak/walnut grains"],
    coreMaterial: "SPC (Stone Plastic Composite) / Engineered Timber",
    finishOptions: "Textured Woodgrain, Matte Natural Veneer",
    hardwareAndFit: "Click-lock Unilin profile over laser-levelled floor",
    factoryLeadTime: "4 – 8 Days (Installation)",
    customSizing: "Herringbone, chevron & linear plank patterns",
  },
  {
    slug: "quartz-countertop",
    sku: "SD-FLR-603",
    name: "Engineered Quartz & Sintered Stone Countertops",
    groupId: "floor-counters",
    variants: ["20mm Quartz", "Sintered Stone Slab", "45° Waterfall Edge"],
    productSummary:
      "Zero-porosity engineered quartz and sintered stone countertop slabs resistant to turmeric, oil stains, and heat—CNC cut for sinks and hobs.",
    image: "/images/catalog/flooring/quartz-countertop.jpg",
    gallery: [
      "/images/catalog/flooring/quartz-countertop.jpg",
      "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
    ],
    highlights: ["Zero-porosity turmeric & oil stain resistance", "45-degree mitered waterfall edges", "Precision CNC sink & hob cutouts"],
    coreMaterial: "Quartz Slab / Sintered Stone / Granite",
    finishOptions: "High-Gloss Polished, Matte Concrete, Textured",
    hardwareAndFit: "Undermount sink support brackets & silicone sealing",
    factoryLeadTime: "7 – 12 Days",
    customSizing: "Kitchen worktops, vanity counters & island waterfalls",
  },
  {
    slug: "terrazzo-seamless-flooring",
    sku: "SD-FLR-604",
    name: "Seamless Terrazzo & Micro-Topping Epoxy Flooring",
    groupId: "floor-main",
    variants: ["Warm Beige Terrazzo", "Terracotta Chip Mix", "Brass Divider Inlay"],
    productSummary:
      "Joint-free poured terrazzo flooring blended with warm beige, terracotta, and cream marble aggregate chips, finished with fine brushed brass divider strips.",
    image: "/images/catalog/flooring/terrazzo-seamless-floor.jpg",
    highlights: ["Monolithic seamless finish with zero grout lines", "Custom marble chip & warm earth-tone aggregate mix", "Fine brushed brass expansion divider inlays"],
    coreMaterial: "Resin-Bound Terrazzo / Cementitious Marble Aggregate",
    finishOptions: "Satin Matte Honed, Low-Sheen Sealed, High-Gloss",
    hardwareAndFit: "Screed levelling, brass strip layout & diamond grinding",
    factoryLeadTime: "12 – 20 Days",
    customSizing: "Luxury foyers, boutique salons, cafés & open residences",
  },
  {
    slug: "herringbone-engineered-wood-flooring",
    sku: "SD-FLR-605",
    name: "Herringbone Engineered Oak Hardwood Flooring",
    groupId: "floor-main",
    variants: ["Classic Herringbone", "Chevron European Oak", "Natural Oil Matte"],
    productSummary:
      "Genuine European oak top-layer engineered hardwood milled in crisp herringbone planks with multi-ply birch stability core and natural matte oil finish.",
    image: "/images/catalog/flooring/herringbone-oak-floor.jpg",
    highlights: ["Real European oak veneer wear layer", "Multi-ply stable engineered core for Indian climates", "Timeless herringbone & chevron architectural pattern"],
    coreMaterial: "Engineered Multi-Ply Birch + European Oak Top Layer",
    finishOptions: "Natural Oiled Matte, Smoked Oak, Brushed Warm Honey",
    hardwareAndFit: "Precision tongue-and-groove glue-down over levelled sub-floor",
    factoryLeadTime: "7 – 14 Days",
    customSizing: "Master suites, dressing lounges & executive cabins",
  },

  // Lighting & Furnishings
  {
    slug: "magnetic-track-lights",
    sku: "SD-LGT-701",
    name: "48V Magnetic Track Lights & Recessed COB Profiles",
    groupId: "light-arch",
    availability: "Ready Stock",
    variants: ["Recessed Flush 48V", "Surface Track", "Suspended Linear"],
    productSummary:
      "Powder-coated 48V magnetic ceiling track system with snap-in CRI 90+ COB spotlights, diffused linear bars, and warm-to-neutral dimming drivers.",
    image: "/images/catalog/magnetic-track.jpg",
    highlights: ["Repositionable snap-in spots, linear bars & pendants", "CRI 90+ true color rendering for interiors", "Tunable warm-to-neutral dimming"],
    coreMaterial: "Powder-Coated Aluminium Track + Optical Glass",
    finishOptions: "Matte Black, Brass-Tinted Reflector",
    hardwareAndFit: "Plaster-in flush, surface-mounted, or suspended drivers",
    factoryLeadTime: "5 – 10 Days",
    customSizing: "Continuous L/U/rectangle ceiling track layouts",
  },
  {
    slug: "dining-chandeliers-pendants",
    sku: "SD-LGT-702",
    name: "Architectural Dining Chandeliers, Pendants & Wall Sconces",
    groupId: "light-arch",
    availability: "Ready Stock",
    variants: ["Linear Dining Pendant", "Cluster Drop", "Bedside Sconce"],
    productSummary:
      "Statement dining chandeliers, fluted glass pendants, and brushed brass wall sconces with warm 3000K dimmable illumination and adjustable drops.",
    image: "/images/living-and-dining/03-dining-ceiling-chandelier-top-view.jpeg",
    highlights: ["Statement dining & staircase drop fixtures", "Alabaster, fluted glass & brushed brass accents", "Warm 3000K dimmable ambiance"],
    coreMaterial: "Glass + Brushed Brass Aluminium",
    finishOptions: "Matte Brass, Fluted Glass, Satin Black",
    hardwareAndFit: "Height-adjustable suspension cables & ceiling canopies",
    factoryLeadTime: "7 – 14 Days",
    customSizing: "Single kitchen pendants to double-height cascades",
  },
  {
    slug: "motorized-curtains-blinds",
    sku: "SD-LGT-703",
    name: "Motorized Curtain Tracks, Zebra Blinds & Blackout Drapes",
    groupId: "light-soft",
    variants: ["Motorized Double Track", "Zebra Blinds", "Roller Blackout"],
    productSummary:
      "Whisper-quiet motorized aluminium curtain tracks paired with double-layer sheer & blackout linen drapes, plus custom zebra and roller blinds.",
    image: "/images/catalog/lighting/motorized-curtains-blinds.jpg",
    gallery: [
      "/images/catalog/lighting/motorized-curtains-blinds.jpg",
      "/images/living-and-dining/01-dining-staircase-window-wide-view.jpeg",
    ],
    highlights: ["Whisper-quiet smart app/remote curtain motorization", "Double-channel sheer + blackout drapery pleats", "Custom zebra, roller & Roman blinds"],
    coreMaterial: "Silent Aluminium Track + Blackout/Sheer Textiles",
    finishOptions: "Textured Linen, Matte Blackout, Woodgrain Blinds",
    hardwareAndFit: "Concealed ceiling pelmet track & heavy ripple gliders",
    factoryLeadTime: "7 – 12 Days",
    customSizing: "Custom measured width & floor-grazing ceiling drops",
  },
  // Direct China Imports — Premium Furniture & Designer Lighting
  {
    slug: "imported-designer-furniture",
    sku: "SD-IMP-801",
    name: "Direct China-Imported Luxury Furniture Collection",
    groupId: "furn-living",
    sourcingOrigin: "Direct China Import",
    availability: "Direct Import",
    variants: ["Curved Sectional", "Sculptural Lounge Chair", "Center Table"],
    productSummary:
      "Curated curved bouclé sofas, sculpted accent lounge chairs, and designer center tables imported directly from China partner factories.",
    image: "/images/imports/center-tables/center-table-007.jpg",
    highlights: [
      "Directly imported from vetted China partner factories without middlemen",
      "Curated curved sectionals, sculptural lounge chairs & console units",
      "Complete crate-to-room delivery, assembly & on-site placement",
    ],
    coreMaterial: "Kiln-Dried Frame + Bouclé / Top-Grain Leather + Stone",
    finishOptions: "Curated Matte, Natural Veneer, Brushed Brass & Stone",
    hardwareAndFit: "Pre-dispatch QC, protective export crating & on-site assembly",
    factoryLeadTime: "3 – 5 Weeks (Import & Install)",
    customSizing: "Curated villa & apartment proportions matched to 3D layout",
    supplyAndInstall:
      "Direct China sourcing, transit protection & complete on-site installation by Space Dezain",
    seoDescription:
      "Direct China-imported luxury sofas, accent chairs, and statement furniture supplied and installed on-site by Space Dezain without middleman commissions.",
  },
  {
    slug: "imported-marble-dining-sets",
    sku: "SD-IMP-802",
    name: "Imported Designer Marble & Sintered Stone Dining Sets",
    groupId: "furn-dining",
    sourcingOrigin: "Direct China Import",
    availability: "Direct Import",
    variants: ["6-Seater Set", "8-Seater Set", "10-Seater Villa Set"],
    productSummary:
      "Imported sintered-stone and natural marble dining tables with sculptural brushed-gold bases and tailored luxury dining chairs.",
    image: "/images/imports/massa-home-carving/massa-home-carving-005.jpg",
    highlights: [
      "Imported sintered-stone & natural marble tops with sculptural metal bases",
      "Paired with ergonomic luxury dining chairs in leatherette or bouclé",
      "Full transit safety crating & room-level on-site setup",
    ],
    coreMaterial: "Sintered Stone / Marble Slab + Powder-Coated Metal",
    finishOptions: "Honed Matte Stone, High-Gloss Marble & Brushed Gold",
    hardwareAndFit: "Precision-bolted pedestal assembly & floor-level adjustment",
    factoryLeadTime: "3 – 5 Weeks (Import & Install)",
    customSizing: "6-seater, 8-seater & 10-seater luxury dining formats",
    supplyAndInstall:
      "Direct China sourcing, heavy-slab handling & complete on-site installation",
    seoDescription:
      "Shop direct China-imported sintered stone and marble dining table sets with luxury chairs, handled from supply to complete on-site installation.",
  },
  {
    slug: "imported-designer-chandeliers",
    sku: "SD-IMP-803",
    name: "Direct China-Imported Designer Chandeliers & Cascades",
    groupId: "light-arch",
    sourcingOrigin: "Direct China Import",
    availability: "Direct Import",
    variants: ["Dining Cascade", "Double-Height Foyer", "Alabaster Ring"],
    productSummary:
      "Double-height optical crystal, alabaster, and fluted glass chandeliers imported directly from China with 220–240V India-compatible drivers.",
    image: "/images/catalog/imports/imported-chandelier.jpg",
    gallery: [
      "/images/catalog/imports/imported-chandelier.jpg",
      "/images/imports/massa-home-carving/massa-home-carving-013.jpg",
      "/images/imports/massa-home-carving/massa-home-carving-016.jpg",
    ],
    highlights: [
      "Double-height crystal, alabaster & fluted glass chandeliers imported from China",
      "220–240V India electrical compatibility & warm 3000K dimmable drivers",
      "Structural ceiling reinforcement, rigging & complete on-site installation",
    ],
    coreMaterial: "Optical Crystal / Alabaster / Brushed Brass Aluminium",
    finishOptions: "PVD Brushed Gold, Champagne Brass, Smoked & Clear Glass",
    hardwareAndFit: "Heavy-duty ceiling anchor plate, steel suspension & dimming driver",
    factoryLeadTime: "2 – 4 Weeks (Supply & Rigging)",
    customSizing: "Dining spans, living lounges & double-height foyer cascades",
    supplyAndInstall:
      "Direct China import, driver testing & complete on-site ceiling installation",
    seoDescription:
      "Direct China-imported designer chandeliers, double-height foyer cascades, and luxury lighting supplied and installed on-site by Space Dezain.",
  },
  {
    slug: "imported-architectural-lighting",
    sku: "SD-IMP-804",
    name: "Imported Designer Pendant Lights, Sconces & Track Systems",
    groupId: "light-arch",
    sourcingOrigin: "Direct China Import",
    availability: "Direct Import",
    variants: ["Island Pendants", "Alabaster Sconces", "48V Track Kit"],
    productSummary:
      "Imported island pendant luminaires, alabaster bedside wall sconces, and CRI 90+ architectural track systems tested for Indian voltage.",
    image: "/images/catalog/imports/imported-arch-lighting.jpg",
    gallery: [
      "/images/catalog/imports/imported-arch-lighting.jpg",
      "/images/imports/bm-casa/bm-casa-012.jpg",
      "/images/imports/bm-casa/bm-casa-014.jpg",
    ],
    highlights: [
      "Curated designer island pendants, bedside wall sconces & 48V magnetic tracks",
      "CRI 90+ warm architectural illumination matched to interior finishes",
      "End-to-end electrical coordination & complete on-site installation",
    ],
    coreMaterial: "Anodized Aluminium + Fluted Glass / Alabaster Diffusers",
    finishOptions: "Matte Black, Satin Brass, Warm Bronze",
    hardwareAndFit: "220–240V isolated LED drivers & flush ceiling canopies",
    factoryLeadTime: "2 – 4 Weeks (Supply & Install)",
    customSizing: "Modular kitchen islands, bedroom sconces & salon stations",
    supplyAndInstall:
      "Direct China import, lux coordination & complete on-site electrician fitment",
    seoDescription:
      "Import architectural pendants, designer wall sconces, and magnetic track lights directly from China with full on-site installation by Space Dezain.",
  },
];

const GROUP_LOOKUP = new Map(CATALOG_ITEMS.map((g) => [g.id, g]));

export const PRODUCT_ITEMS: ProductDetailItem[] = RAW_PRODUCT_SEEDS.map((seed) => {
  const group = GROUP_LOOKUP.get(seed.groupId)!;
  const categorySlug = CATEGORY_TO_SLUG[group.category];
  const origin: SourcingOrigin = seed.sourcingOrigin ?? "In-House Plant";
  const availability: ProductAvailability =
    seed.availability ??
    (origin === "Direct China Import" ? "Direct Import" : "Made to Order");
  return {
    slug: seed.slug,
    sku: seed.sku,
    name: seed.name,
    categorySlug,
    category: group.category,
    subGroup: group.subGroup,
    sourcingOrigin: origin,
    availability,
    variants: seed.variants,
    description: seed.productSummary,
    highlights: seed.highlights,
    specs: {
      coreMaterial: seed.coreMaterial,
      finishOptions: seed.finishOptions,
      hardwareAndFit: seed.hardwareAndFit,
      factoryLeadTime: seed.factoryLeadTime,
      customSizing: seed.customSizing,
      supplyAndInstall:
        seed.supplyAndInstall ??
        "In-house plant production & complete on-site installation",
    },
    image: seed.image ?? group.image,
    gallery: seed.gallery,
    rooms: group.rooms,
    materials: group.materials,
    finishes: group.finishes,
    seoTitle:
      origin === "Direct China Import"
        ? `${seed.name} — Direct China Import & Installation`
        : `${seed.name} — Factory Direct ${group.category}`,
    seoDescription:
      seed.seoDescription ??
      `${seed.name} manufactured & supplied by Space Dezain (${seed.coreMaterial}, ${seed.finishOptions}). Direct factory pricing with single-window installation.`,
    keywords: [
      seed.name,
      group.category,
      group.subGroup,
      seed.coreMaterial,
      ...(origin === "Direct China Import"
        ? ["direct China import", "imported designer lighting furniture", "on-site installation"]
        : []),
      ...group.materials,
      ...group.finishes,
    ],
  };
});

export function getImportedProducts(): ProductDetailItem[] {
  return PRODUCT_ITEMS.filter((p) => p.sourcingOrigin === "Direct China Import");
}

export function getProductCategoryBySlug(slug: string): ProductCategoryPageMeta | undefined {
  return PRODUCT_CATEGORY_PAGES.find((c) => c.slug === slug);
}

export function getCategorySlug(category: CatalogCategory): ProductCategorySlug {
  return CATEGORY_TO_SLUG[category];
}

export function getProductsByCategorySlug(slug: string): ProductDetailItem[] {
  return PRODUCT_ITEMS.filter((p) => p.categorySlug === slug);
}

export function getProductBySlugs(
  categorySlug: string,
  productSlug: string
): ProductDetailItem | undefined {
  return PRODUCT_ITEMS.find(
    (p) => p.categorySlug === categorySlug && p.slug === productSlug
  );
}

export function getSimilarProducts(
  product: ProductDetailItem,
  limit = 4
): ProductDetailItem[] {
  return PRODUCT_ITEMS.filter(
    (p) => p.slug !== product.slug && p.categorySlug === product.categorySlug
  )
    .concat(
      PRODUCT_ITEMS.filter(
        (p) =>
          p.slug !== product.slug &&
          p.categorySlug !== product.categorySlug &&
          p.rooms.some((r) => product.rooms.includes(r))
      )
    )
    .slice(0, limit);
}

export function getProductBySlug(slug: string): ProductDetailItem | undefined {
  return PRODUCT_ITEMS.find((p) => p.slug === slug);
}
