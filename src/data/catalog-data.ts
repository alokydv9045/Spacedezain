export type CatalogCategory =
  | "Furniture"
  | "Modular Kitchens & Wardrobes"
  | "Doors & Windows"
  | "Wall Paneling & Luxury Paneling"
  | "Exterior Louvers & Facade Cladding"
  | "Ceiling Designs"
  | "Flooring & Surfaces"
  | "Lighting & Furnishings"
  | "Office Furniture";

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
  | "High Gloss Acrylic"
  | "PU"
  | "Natural Veneer"
  | "Fluted"
  | "Textured";

export const CATALOG_CATEGORIES: readonly CatalogCategory[] = [
  "Furniture",
  "Modular Kitchens & Wardrobes",
  "Doors & Windows",
  "Wall Paneling & Luxury Paneling",
  "Exterior Louvers & Facade Cladding",
  "Ceiling Designs",
  "Flooring & Surfaces",
  "Lighting & Furnishings",
  "Office Furniture",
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
  "High Gloss Acrylic",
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
      "L shaped sofas",
      "3 seater sofas",
      "Accent lounge chairs",
      "Recliners",
      "Center tables",
      "Coffee tables",
      "Nested side tables",
      "TV console units",
      "Display shelves",
    ],
    description:
      "Factory built living room seating, solid wood and HDHMR TV consoles, marble-top center tables, and display shelving proportioned precisely to your floor plan.",
    factoryHighlight: "In house upholstery & CNC joinery — zero middleman markup",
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
      "Engineered king and queen beds with heavy duty hydraulic lifts, cushioned headboards, integrated bedside units, mirrors, and custom storage ottomans.",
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
      "4 seater, 6 seater, and 8 seater dining tables",
      "Upholstered dining chairs",
      "Dining benches",
      "Crockery units",
      "Bar counters",
      "Bar stools",
    ],
    description:
      "Bespoke 4, 6, and 8 seater dining tables paired with ergonomic upholstered chairs, glass-front crockery displays, and home bar counters.",
    factoryHighlight: "Custom dimensions & stone/wood tops direct from factory",
    image: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Dining_Tables/dining_table_02.jpg",
    rooms: ["Dining", "Kitchen", "Living Room"],
    materials: ["Solid Wood", "Quartz", "HDHMR", "Glass"],
    finishes: ["Natural Veneer", "PU", "Matte", "High Gloss Acrylic"],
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
      "Clean wire-managed executive tables, compact study desks, floor to ceiling bookshelves, and lockable filing units for homes and commercial offices.",
    factoryHighlight: "Factory finished edge banding & concealed cable channels",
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
      "L shaped kitchens",
      "U shaped kitchens",
      "Parallel (galley) kitchens",
      "Island kitchens",
    ],
    description:
      "Precision-planned kitchen layouts engineered around the cooking work triangle, straight, L shaped, U shaped, parallel galley, and statement island kitchens.",
    factoryHighlight: "Manufactured in our in house automated plant",
    image: "/images/kitchens/kitchen-greige-led.png",
    rooms: ["Kitchen", "Dining"],
    materials: ["BWP Plywood", "HDHMR", "Quartz"],
    finishes: ["High Gloss Acrylic", "Matte", "PU"],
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
      "Glass profile shutters",
    ],
    description:
      "Moisture resistant kitchen carcasses dressed in zero bubble acrylic, multi coat PU paint, seamless membrane, matte laminates, or slim aluminium glass profile shutters.",
    factoryHighlight: "Direct factory pressing & dust free PU paint booth",
    image: "/images/catalog/kitchens-wardrobes/kitchen-shutters-hardware.jpg",
    rooms: ["Kitchen"],
    materials: ["BWP Plywood", "HDHMR", "Aluminium", "Glass"],
    finishes: ["High Gloss Acrylic", "PU", "Matte", "Fluted"],
  },
  {
    id: "kit-hardware",
    title: "Kitchen Hardware & Built in Accessories",
    category: "Modular Kitchens & Wardrobes",
    subGroup: "Kitchen Hardware & Accessories",
    items: [
      "Tandem drawers",
      "Pull out pantry units",
      "Corner carousels",
      "Cutlery organizers",
      "Built in appliance tall units",
      "Chimneys",
      "Hobs",
    ],
    description:
      "Soft close tandem drawer systems, tall pull out larders, magic-corner carousels, cutlery trays, and seamlessly integrated chimneys, hobs, and built in ovens.",
    factoryHighlight: "Pre-drilled CNC accuracy for smooth, rattle-free fittings",
    image: "/images/kitchens/kitchen-greige-led.png",
    rooms: ["Kitchen"],
    materials: ["Aluminium", "BWP Plywood", "Glass"],
    finishes: ["Matte", "High Gloss Acrylic"],
  },
  {
    id: "kit-wardrobes",
    title: "Custom Wardrobes & Walk in Closets",
    category: "Modular Kitchens & Wardrobes",
    subGroup: "Wardrobes",
    items: [
      "Hinged-door wardrobes",
      "Sliding door wardrobes",
      "Glass profile shutters",
      "Walk in closet systems",
      "Loft cabinets",
      "Internal drawer organizers",
    ],
    description:
      "Floor to ceiling hinged, sliding, and tinted glass profile wardrobes with custom lofts, sensor lighting, saree/trouser pull-outs, and lockable drawer organizers.",
    factoryHighlight: "Made to exact room millimeter dimensions in our plant",
    image: "/images/wardrobes/01-wardrobe-13ft4in-with-window-drawers.jpeg",
    rooms: ["Master Bedroom", "Kids' Room"],
    materials: ["BWP Plywood", "HDHMR", "Aluminium", "Glass"],
    finishes: ["Matte", "High Gloss Acrylic", "PU", "Natural Veneer", "Fluted"],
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
      "Grand solid wood main entrances, calibrated flush/laminate/veneer bedroom doors, 100% waterproof WPC bathroom doors, and slim fluted-glass partitions.",
    factoryHighlight: "Single window supply + civil frame alignment",
    image: "/Interior_Product_Images/02_Shell_and_Wall_Paneling/01_Doors_and_Windows/Wooden_Doors/wooden_door_02.jpg",
    rooms: ["Living Room", "Master Bedroom", "Bathroom", "Office", "Balcony"],
    materials: ["Solid Wood", "WPC", "BWP Plywood", "Glass", "Aluminium"],
    finishes: ["Natural Veneer", "Matte", "PU", "Fluted"],
  },
  {
    id: "dw-windows",
    title: "uPVC & Slim Profile Aluminium Windows",
    category: "Doors & Windows",
    subGroup: "Windows",
    items: [
      "uPVC sliding and casement windows",
      "Aluminium slim profile windows",
      "Bay windows",
      "Fixed glass picture windows",
      "Integrated mosquito mesh frames",
    ],
    description:
      "Acoustic and thermal-insulated uPVC sliding/casement systems, ultra-slim architectural aluminium frames, bay windows, and built in pleated mosquito mesh.",
    factoryHighlight: "Site measured by our civil engineers for weatherproofing",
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
      "Biometric/PIN smart locks, ergonomic mortise lever handles, heavy duty concealed hinges, hydraulic closers, and precision tower bolts.",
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
      "Termite proof WPC fluted panels, high definition charcoal louvers, CNC-grooved MDF/HDHMR panelling, and 3D sculptural wall boards for TV walls and lobbies.",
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
      "Book matched marble slabs",
      "Onyx backlit panels",
      "Brushed brass and stainless steel inlay strips",
      "Natural wood veneer sheets",
      "Quilted leatherette and fabric acoustic panels",
      "Tinted mirror wall panels",
    ],
    description:
      "Statement feature walls crafted with book matched marble, translucent backlit onyx, brushed brass/SS inlays, natural wood veneers, acoustic quilting, and tinted mirrors.",
    factoryHighlight: "Precision substrate backing & lighting coordination",
    image: "/images/foyer-hall-and-panels/hall-wall-molding-installation-foyer-water-feature.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Dining", "Office"],
    materials: ["Quartz", "BWP Plywood", "Glass", "Solid Wood"],
    finishes: ["Natural Veneer", "High Gloss Acrylic", "Textured", "PU"],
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
    factoryHighlight: "Prepared by trained surface applicators under designer sign off",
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
    factoryHighlight: "Civil + MEP AC ducting & electrical coordinated in house",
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
      "Large format vitrified slabs, mirror polished Italian marble, heavy duty granite, warm engineered wood, 100% waterproof SPC planks, and AC4/AC5 wooden laminates.",
    factoryHighlight: "Civil levelling, waterproofing & joint free laying included",
    image: "/images/catalog/flooring/italian-marble-floor.jpg",
    gallery: [
      "/images/catalog/flooring/italian-marble-floor.jpg",
      "/images/foyer-hall-and-panels/foyer-lobby-marble-flooring-brass-inlay-doors-elevator.jpeg",
      "/images/catalog/flooring/marble_flooring-01.jpg",
    ],
    rooms: ["Living Room", "Master Bedroom", "Kids' Room", "Kitchen", "Bathroom", "Balcony", "Office"],
    materials: ["Solid Wood", "Quartz", "WPC"],
    finishes: ["Matte", "High Gloss Acrylic", "Textured", "Natural Veneer"],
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
      "Non porous engineered quartz, high strength granite, heat proof sintered stone worktops, and handcrafted subway or mosaic tile backsplashes.",
    factoryHighlight: "Precision edge profiling & undermount sink cutouts",
    image: "/images/catalog/flooring/quartz-countertop.jpg",
    gallery: [
      "/images/catalog/flooring/quartz-countertop.jpg",
      "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
    ],
    rooms: ["Kitchen", "Bathroom", "Dining", "Balcony"],
    materials: ["Quartz", "Glass"],
    finishes: ["Matte", "High Gloss Acrylic", "Textured"],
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
      "Layered lighting plans combining 48V magnetic tracks, glare free COB downlights, concealed profile strips, sculptural chandeliers, pendants, sconces, and floor lamps.",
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
      "Tailored window treatments, roller and zebra blinds, double-layer sheer + blackout drapes, motorized curtain tracks, hand tufted rugs, and coordinated cushions.",
    factoryHighlight: "Exact window-drop measurement & complete hardware installation",
    image: "/images/bedrooms/bedroom-upholstered-headboard-bird-pendants.jpeg",
    rooms: ["Living Room", "Master Bedroom", "Kids' Room", "Dining", "Office", "Balcony"],
    materials: ["Aluminium"],
    finishes: ["Textured", "Matte"],
  },
  // Exterior Louvers & Facade Cladding
  {
    id: "ext-louvers",
    title: "Exterior & Interior Architectural Louvers",
    category: "Exterior Louvers & Facade Cladding",
    subGroup: "Louvers & Cladding",
    items: [
      "WPC exterior louvers",
      "Weatherproof facade cladding",
      "WPC soffit ceiling panels",
      "Interior louver partition panels",
      "Wide format fluted exterior panels",
      "Installed facade, porch & pergola applications",
    ],
    description:
      "UV stable WPC exterior facade louvers, interior slatted louver panels, and wide format fluted cladding built for Indian weather and bold architectural elevations.",
    factoryHighlight: "Termite proof, waterproof & fade resistant interlocking profiles",
    image: "/images/new images/03_WPC_exterior_louvers/ALW-401.jpg",
    rooms: ["Balcony", "Living Room", "Office"],
    materials: ["WPC", "Aluminium"],
    finishes: ["Fluted", "Textured", "Matte"],
  },
  // Office Furniture
  {
    id: "office-tables",
    title: "Office, Conference & Meeting Tables",
    category: "Office Furniture",
    subGroup: "Tables & Desks",
    items: [
      "Executive office tables",
      "Corporate conference tables",
      "Compact meeting & huddle tables",
      "Commercial reception desks",
    ],
    description:
      "Engineered corporate desks, 10 seater conference tables, meeting tables, and sculpted reception counters with concealed power cable management.",
    factoryHighlight: "Built in house to exact cabin & floor plan dimensions",
    image: "/images/commercial-and-office/executive-office-cabin-glass-partition.jpg",
    rooms: ["Office"],
    materials: ["HDHMR", "BWP Plywood", "Aluminium"],
    finishes: ["Natural Veneer", "Matte", "Fluted"],
  },
  {
    id: "office-seating",
    title: "Executive, Visitor, Mesh Chairs & Lounge Seating",
    category: "Office Furniture",
    subGroup: "Seating & Lounge",
    items: [
      "Director & executive chairs",
      "Visitor & cabin chairs",
      "Workstation & mesh series chairs",
      "Official sofa sets",
      "Reception waiting benches",
      "Office & café stool series",
    ],
    description:
      "Complete commercial seating range, ergonomic director & mesh task chairs, visitor seating, official sofa sets, multi-seater reception benches, and café stools.",
    factoryHighlight: "Heavy duty commercial frames & ergonomic lumbar support",
    image: "/images/new images/02_executive_chairs/REL-011.jpg",
    rooms: ["Office"],
    materials: ["Aluminium", "Solid Wood"],
    finishes: ["Matte", "Textured"],
  },
  {
    id: "office-partitions",
    title: "Modular Office & Acoustic Glass Partitions",
    category: "Office Furniture",
    subGroup: "Partitions & Cabins",
    items: [
      "Acoustic glass cabin partitions",
      "Slim aluminium framed walls",
      "Modular workstation desk dividers",
    ],
    description:
      "Slim profile acoustic glass cabin partitions and modular workstation fabric dividers designed for quiet, light-filled corporate interiors.",
    factoryHighlight: "Precision aluminium framing & double glazed sound control",
    image: "/images/catalog/office-furniture/office-partitions.jpg",
    rooms: ["Office"],
    materials: ["Aluminium", "Glass"],
    finishes: ["Fluted", "Matte"],
  },
];

export type ProductCategorySlug =
  | "furniture"
  | "modular-kitchens-wardrobes"
  | "doors-and-windows"
  | "wall-paneling"
  | "exterior-louvers"
  | "ceiling-designs"
  | "flooring-and-surfaces"
  | "lighting-and-furnishings"
  | "office-furniture";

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
    h1: "Custom Factory Direct Home & Office Furniture",
    eyebrow: "In House Upholstery & CNC Joinery",
    intro:
      "Manufactured in our own plant to exact room dimensions, L shaped and 3 seater sofas, hydraulic double beds, 4/6/8-seater dining sets, TV consoles, crockery units, and executive office desks without showroom markups.",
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
      "Factory direct custom sofas, hydraulic king/queen beds, TV consoles, dining tables, and office desks built in Space Dezain's plant.",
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
    eyebrow: "Automated CNC & Dust Free PU Finish",
    intro:
      "Straight, L shaped, U shaped, parallel, and island kitchens paired with acrylic, PU, membrane, laminate, or glass profile shutters, plus custom hinged, sliding, and walk in wardrobes built to fit your room.",
    heroImage: "/images/kitchens/straight-kitchen-fluted-wood-elevation.jpeg",
    subcategories: [
      "L shaped, U shaped, island kitchens",
      "Kitchen cabinets and shutters",
      "Kitchen hardware and accessories",
      "Hinged and sliding wardrobes",
      "Walk in closets",
    ],
    seoTitle: "Modular Kitchens & Wardrobes Factory",
    seoDescription:
      "Explore factory built L shaped, U shaped & island modular kitchens plus hinged, sliding & walk in wardrobes on BWP 710 & HDHMR.",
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
      "Solid wooden main entrance doors, heavy duty metal & steel security doors, waterproof WPC bathroom doors, steel-framed fluted glass partitions, acoustic uPVC sliding/casement windows, slim aluminium frames, and biometric smart locks aligned by our civil engineers.",
    heroImage: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-wide-view.jpeg",
    subcategories: [
      "Wooden and flush doors",
      "Metal & steel security doors",
      "WPC waterproof doors",
      "uPVC windows",
      "Aluminium windows",
      "Smart locks and hardware",
    ],
    seoTitle: "Doors, Metal Doors, uPVC Windows & Smart Locks",
    seoDescription:
      "Architectural main wooden doors, powder coated steel metal security doors, steel fluted-glass doors, waterproof WPC doors, acoustic uPVC and slim aluminium windows with biometric smart locks.",
    keywords: [
      "metal door design India",
      "steel security main entrance door",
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
    h1: "WPC Fluted Panels, Book Matched Marble & Acoustic Walls",
    eyebrow: "Thousands of Surface & Texture Solutions",
    intro:
      "From everyday WPC fluted louvers and MDF grooved walls to book matched marble slabs, backlit onyx, brushed brass inlays, natural wood veneers, quilted acoustic panels, and limewash finishes.",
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
      "Specify WPC fluted wall paneling, charcoal louvers, book matched marble, backlit onyx, wood veneer, and acoustic wall panels.",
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
    eyebrow: "Laser Levelled Civil + Lighting Execution",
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
      "Large format vitrified tiles, mirror polished Italian marble, granite, engineered hardwood, waterproof SPC planks, plus stain proof quartz slabs, sintered stone counters, and mosaic backsplashes.",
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
  {
    slug: "exterior-louvers",
    category: "Exterior Louvers & Facade Cladding",
    title: "Exterior Louvers & Facade Cladding",
    h1: "Weatherproof WPC Exterior Louvers & Fluted Cladding",
    eyebrow: "UV Stable Facades & Interior Slats",
    intro:
      "Architectural WPC exterior louvers, weatherproof soffit ceiling panels, facade cladding, interior slatted partitions, and real installed elevation applications engineered for zero termite durability across UP & Uttarakhand.",
    heroImage: "/images/new images/12_Exterior-Louvers/exterior-louvers-01.jpg",
    subcategories: [
      "WPC exterior louver profiles",
      "Exterior facade cladding",
      "WPC soffit ceiling panels",
      "Interior louver panels",
      "Wide format fluted panels",
      "Installed facade & gate applications",
    ],
    seoTitle: "Exterior Louvers, Soffit Panels & WPC Facade Cladding",
    seoDescription:
      "UV stable WPC exterior louvers, balcony & porch soffit ceiling panels, architectural facade cladding, interior louver panels, and installed villa elevations by Space Dezain.",
    keywords: [
      "WPC exterior louvers India",
      "WPC soffit ceiling panels Uttarakhand UP",
      "facade louver cladding Uttarakhand UP",
      "exterior fluted wall panels",
      "interior louver partition panels",
    ],
  },
  {
    slug: "office-furniture",
    category: "Office Furniture",
    title: "Office Furniture",
    h1: "Commercial Office Tables, Chairs, Partitions & Seating",
    eyebrow: "Factory Direct Corporate Fit Outs",
    intro:
      "Complete commercial office furniture supplied and installed for corporate offices, showrooms, clinics, and institutions, covering office tables, conference & meeting tables, acoustic partitions, director/visitor/workstation/mesh chairs, official sofa sets, reception tables, benches, and stool series.",
    heroImage: "/images/catalog/office-furniture/conference-table.jpg",
    subcategories: [
      "Office & conference tables",
      "Office glass & modular partitions",
      "Director, visitor & workstation chairs",
      "Official sofa sets & reception desks",
      "Reception benches, mesh chairs & stools",
    ],
    seoTitle: "Office Furniture — Tables, Chairs & Partitions",
    seoDescription:
      "Commercial office tables, conference tables, partitions, director/visitor/workstation/mesh chairs, official sofa sets, reception desks, benches & stools.",
    keywords: [
      "office furniture manufacturer Rudrapur Bareilly",
      "conference table and office partitions",
      "director executive mesh office chairs",
      "reception desk and waiting bench India",
      "official office sofa sets",
    ],
  },
];

export const CATEGORY_TO_SLUG: Record<CatalogCategory, ProductCategorySlug> = {
  Furniture: "furniture",
  "Modular Kitchens & Wardrobes": "modular-kitchens-wardrobes",
  "Doors & Windows": "doors-and-windows",
  "Wall Paneling & Luxury Paneling": "wall-paneling",
  "Exterior Louvers & Facade Cladding": "exterior-louvers",
  "Ceiling Designs": "ceiling-designs",
  "Flooring & Surfaces": "flooring-and-surfaces",
  "Lighting & Furnishings": "lighting-and-furnishings",
  "Office Furniture": "office-furniture",
};

export type SourcingOrigin =
  | "In House Plant"
  | "Direct China Import"
  | "In House + Direct Import";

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

const RAW_PRODUCT_SEEDS: RawProductSeed[] = [
  // Furniture
  {
    slug: "l-shaped-sofa",
    sku: "SD-FRN-101",
    name: "L Shaped Custom Sectional Sofa",
    groupId: "furn-living",
    variants: ["Left Chaise", "Right Chaise", "5-Seater", "7-Seater"],
    productSummary:
      "Sectional L shaped sofa built on a kiln-dried solid hardwood frame with 40-density high-resilience cushions and stain-shield linen or bouclé upholstery.",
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
    name: "3 Seater Tailored Lounge Sofa",
    groupId: "furn-living",
    variants: ["3 Seater (2100 mm)", "2 Seater Loveseat", "Single Lounge Chair"],
    productSummary:
      "Tailored 3 seater lounge sofa crafted in solid teak/sheesham framing with pocket-spring seating, ergonomic lumbar support, and removable upholstery covers.",
    image: "/images/catalog/furniture/three-seater-sofa-01.jpg",
    gallery: [
      "/images/catalog/furniture/three-seater-sofa-01.jpg",
      "/images/catalog/furniture/three-seater-sofa-02.jpg",
      "/images/catalog/furniture/3-seater_sofa-01.jpg",
      "/images/catalog/furniture/3-seater_sofa-02.jpg",
      "/images/catalog/furniture/3-seater_sofa-03.jpg",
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
    name: "Wall Mounted Fluted TV Console Unit",
    groupId: "furn-living",
    variants: ["6 ft (Up to 55\" TV)", "8 ft (Up to 75\" TV)", "10 ft Full Wall"],
    productSummary:
      "Floating and floor-standing TV console featuring fluted WPC or natural veneer drawer fronts, concealed wire raceways, and soft close push drawers.",
    image: "/images/living-and-dining/modern-white-marble-tv-unit-fluted-wood-display-shelves.jpeg",
    gallery: [
      "/images/living-and-dining/modern-white-marble-tv-unit-fluted-wood-display-shelves.jpeg",
      "/images/living-and-dining/living-tv-unit-marble-cladding-fluted-wall-shelves.jpeg",
      "/images/living-and-dining/tv-unit-3d-viewport-wip.jpeg",
      "/images/catalog/furniture/tv_console-01.jpg",
      "/images/catalog/furniture/tv_console-02.jpg",
    ],
    highlights: ["Concealed wire & router routing", "WPC fluted / natural veneer fronts", "Soft close push-to-open drawers"],
    coreMaterial: "HDHMR / BWP 710 Marine Plywood",
    finishOptions: "PU Matte, Natural Veneer, Fluted Profile",
    hardwareAndFit: "Soft close Hettich/Hafele style telescopic channels",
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
      "Round marble- and quartz-top coffee table paired with a nested solid wood side table, anti-chip beveled edges, and powder coated metal framing.",
    image: "/images/catalog/coffee-table.jpg",
    gallery: [
      "/images/catalog/coffee-table.jpg",
      "/images/catalog/furniture/coffee-table-02.jpg",
      "/images/catalog/furniture/coffee_and_side_tables-01.jpg",
      "/images/catalog/furniture/coffee_and_side_tables-02.jpg",
      "/images/catalog/furniture/coffee_and_side_tables-03.jpg",
    ],
    highlights: ["Quartz or Italian marble top", "Brushed brass / matte metal base", "Anti-chip beveled edges"],
    coreMaterial: "Quartz / Solid Wood / Aluminium",
    finishOptions: "High Gloss Stone / Matte Fluted Base",
    hardwareAndFit: "Floor level glides & seamless resin-sealed edges",
    factoryLeadTime: "10 – 15 Days",
    customSizing: "Round, oval, or nested modular diameters",
  },
  {
    slug: "king-size-bed",
    sku: "SD-FRN-105",
    name: "King Size Hydraulic Storage Double Bed",
    groupId: "furn-bedroom",
    variants: ["King (72×78\")", "Queen (60×78\")", "Hydraulic Lift", "Platform Base"],
    productSummary:
      "Double bed engineered on moisture safe BWP 710 plywood with 150 kg dual gas-lift hydraulic storage, dust-sealed under-box, and cushioned headboard.",
    image: `${FURN_IMG}/Beds/bed_01.jpg`,
    gallery: [1, 2, 3, 4, 5].map((n) => `${FURN_IMG}/Beds/bed_0${n}.jpg`),
    highlights: ["Heavy duty 150 kg gas-lift hydraulics", "Cushioned vertical fluted headboard", "Termite & moisture resistant storage box"],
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
    variants: ["2.5 ft Compact", "4 ft Vanity + Stool", "Full Height Mirror"],
    productSummary:
      "Vanity dressing console with 3000K touch-sensor backlit mirror, velvet-lined jewellery compartments, and soft close HDHMR storage drawers.",
    image: "/images/catalog/furniture/dressing-table-vanity.jpg",
    gallery: [
      "/images/catalog/furniture/dressing-table-vanity.jpg",
      "/images/catalog/furniture/drawer_chest_and_sideboard-01.jpg",
      "/images/catalog/furniture/drawer_chest_and_sideboard-02.jpg",
      "/images/catalog/furniture/drawer_chest_and_sideboard-03.jpg",
    ],
    highlights: ["Integrated 3000K touch sensor mirror LED", "Velvet jewellery organizer trays", "Matched bedside tables"],
    coreMaterial: "HDHMR / BWP Plywood + Crystal Glass",
    finishOptions: "PU Matte, High Gloss Acrylic, Fluted",
    hardwareAndFit: "Soft close concealed runners & demister mirror option",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Compact 2.5 ft niche up to 5 ft vanity counter",
  },
  {
    slug: "dining-table-set",
    sku: "SD-FRN-107",
    name: "6 Seater / 8 Seater Stone & Solid Wood Dining Table",
    groupId: "furn-dining",
    variants: ["4 Seater", "6 Seater", "8 Seater", "Dining + Bench"],
    productSummary:
      "Heat- and stain resistant quartz/marble dining table supported by bolt-locked solid wood pedestals and ergonomic upholstered dining chairs.",
    image: `${FURN_IMG}/Dining_Tables/dining_table_01.jpg`,
    gallery: [1, 2, 3, 4, 5].map((n) => `${FURN_IMG}/Dining_Tables/dining_table_0${n}.jpg`),
    highlights: ["Heat & stain resistant quartz/marble top", "Ergonomic upholstered dining chairs", "Matching bar & crockery unit"],
    coreMaterial: "Solid Wood + Quartz Slab",
    finishOptions: "Natural Veneer, PU, Honed Matte Stone",
    hardwareAndFit: "Bolt-locked architectural pedestal joinery",
    factoryLeadTime: "18 – 25 Days",
    customSizing: "4 seater, 6 seater, 8 seater & dining bench pairings",
  },
  {
    slug: "executive-work-desk",
    sku: "SD-FRN-108",
    name: "Executive Office Desk & Study Workstation",
    groupId: "furn-office",
    variants: ["4 ft Study Desk", "6 ft Executive", "8 ft Director L-Desk"],
    productSummary:
      "Wire-managed office and study desk built on calibrated HDHMR/veneer boards with flip top power grommet box and lockable 3-drawer file pedestal.",
    image: `${FURN_IMG}/Office_Furniture/office_01.jpg`,
    gallery: [1, 2, 3, 4, 5].map((n) => `${FURN_IMG}/Office_Furniture/office_0${n}.jpg`),
    highlights: ["Concealed flip top power grommet box", "Lockable file pedestal", "Acoustic modesty panel"],
    coreMaterial: "HDHMR / Solid Wood / Aluminium",
    finishOptions: "Matte, Natural Veneer, Fluted Apron",
    hardwareAndFit: "Cable tray raceway & heavy duty soft close locks",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "4 ft home study desk up to 8 ft director desk",
  },

  // Modular Kitchens & Wardrobes
  {
    slug: "l-shaped-kitchen",
    sku: "SD-KIT-201",
    name: "L Shaped Plant Built Modular Kitchen",
    groupId: "kit-layouts",
    variants: ["8×10 ft", "10×12 ft", "High Gloss Acrylic", "Satin PU"],
    productSummary:
      "Factory-calibrated L shaped modular kitchen with BWP 710 marine ply wet-zone carcasses, soft close tandem drawers, and corner S-carousel.",
    image: "/images/kitchens/01-l-kitchen-wide-view.jpeg",
    gallery: [
      "/images/kitchens/teal-blue-shaker-modular-kitchen.webp",
      "/images/kitchens/01-l-kitchen-wide-view.jpeg",
      "/images/kitchens/kitchen-greige-led.png",
    ],
    highlights: ["Optimized cooking work triangle", "Zero bubble high gloss acrylic or PU shutters", "Corner carousel & tandem drawer integration"],
    coreMaterial: "BWP 710 Marine Plywood Carcass + HDHMR Shutters",
    finishOptions: "High Gloss Acrylic, PU, Matte Laminate",
    hardwareAndFit: "Soft close tandem boxes, corner S-carousel & plinth LED",
    factoryLeadTime: "25 – 32 Days",
    customSizing: "Built millimeter accurate to site civil walls",
  },
  {
    slug: "u-shaped-kitchen",
    sku: "SD-KIT-202",
    name: "U Shaped & Parallel Galley Modular Kitchen",
    groupId: "kit-layouts",
    variants: ["U Shaped 3-Wall", "Parallel Galley", "With Tall Pantry"],
    productSummary:
      "High-storage U shaped and parallel galley kitchen modules featuring tall appliance towers, bottle pull-outs, and BWP 710 sink cabinets.",
    image: "/images/kitchens/u-shaped-modular-kitchen-taupe-sage-acrylic-cabinets.jpeg",
    gallery: [
      "/images/kitchens/walnut-wood-matte-taupe-u-shaped-kitchen.webp",
      "/images/kitchens/u-shaped-modular-kitchen-taupe-sage-acrylic-cabinets.jpeg",
      "/images/kitchens/straight-kitchen-fluted-wood-elevation.jpeg",
    ],
    highlights: ["Maximum counter & pantry storage", "Tall built in OTG/microwave appliance column", "Wet-zone BWP sink module"],
    coreMaterial: "BWP 710 Plywood + Quartz Countertop",
    finishOptions: "Matte, PU, Membrane, Glass Profile",
    hardwareAndFit: "Tall pull out pantry, bottle pull-outs & corner units",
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
      "Open plan modular kitchen with central prep/breakfast island, fluted front cladding, pop up power sockets, and wide pan tandem drawers.",
    image: "/images/kitchens/emerald-green-cream-island-modular-kitchen.webp",
    gallery: [
      "/images/kitchens/emerald-green-cream-island-modular-kitchen.webp",
      "/images/kitchens/navy-blue-ivory-island-modular-kitchen.webp",
      "/images/kitchens/sage-glass-breakfast-bar-modular-kitchen.webp",
      "/images/kitchens/grey-shaker-island-modular-kitchen.webp",
      "/images/kitchens/modular-kitchen-island-glass-pantry-globe-pendant.jpeg",
      "/images/catalog/kitchens-wardrobes/island_and_breakfast_counter-01.jpg",
    ],
    highlights: ["Central prep/dining island counter", "Fluted island front with brass trim", "Downdraft or island chimney electrical prep"],
    coreMaterial: "BWP Plywood + HDHMR + Sintered Stone / Quartz",
    finishOptions: "PU, Fluted Veneer, High Gloss Acrylic",
    hardwareAndFit: "Pop up socket island module + tandem pan drawers",
    factoryLeadTime: "30 – 38 Days",
    customSizing: "Open plan villa & luxury apartment layouts",
  },
  {
    slug: "kitchen-shutters-and-hardware",
    sku: "SD-KIT-204",
    name: "Acrylic, PU & Glass Profile Shutters + Tandem Hardware",
    groupId: "kit-shutters",
    variants: ["18mm Acrylic", "Multi Coat PU", "Fluted Aluminium Glass"],
    productSummary:
      "Zero bubble laser edge-banded acrylic, dust free PU, membrane, and slim aluminium tinted glass shutters paired with soft close tandem hardware.",
    image: "/images/catalog/kitchens-wardrobes/kitchen-shutters-hardware.jpg",
    highlights: ["Dust free multi coat PU spray bay", "Laser edge-banded acrylic fronts", "Slim aluminium tinted glass uppers"],
    coreMaterial: "HDHMR / Aluminium / Toughened Fluted Glass",
    finishOptions: "High Gloss Acrylic, Satin PU, Matte, Membrane",
    hardwareAndFit: "Lift-up bi-fold stays, tandem cutlery & corner baskets",
    factoryLeadTime: "15 – 22 Days",
    customSizing: "Custom shutter grids matching appliance heights",
  },
  {
    slug: "sliding-wardrobe",
    sku: "SD-WRD-205",
    name: "Floor to Ceiling Sliding Door Wardrobe",
    groupId: "kit-wardrobes",
    variants: ["6 ft 2-Door", "8 ft 2-Door", "10 ft+ With Loft"],
    productSummary:
      "Space saving sliding wardrobe on anti-jump soft close tracks with HDHMR/BWP carcasses, tinted glass or fluted inlays, and internal drawers.",
    image: "/images/wardrobes/tinted-glass-profile-wardrobe-bedroom-reflection.jpeg",
    highlights: ["Space saving soft close sliding tracks", "Integrated loft & internal drawer organizers", "Tinted glass / fluted laminate inlays"],
    coreMaterial: "BWP Plywood / HDHMR + Aluminium Profile",
    finishOptions: "Matte, High Gloss Acrylic, PU, Glass, Fluted",
    hardwareAndFit: "Anti-jump soft close ceiling/floor sliding mechanism",
    factoryLeadTime: "20 – 28 Days",
    customSizing: "6 ft to 14 ft spans with optional corner dressers",
  },
  {
    slug: "hinged-wardrobe",
    sku: "SD-WRD-206",
    name: "Hinged-Door Wardrobe with Loft Storage",
    groupId: "kit-wardrobes",
    variants: ["2-Door", "3-Door", "4 Door + Loft", "G-Profile Handle"],
    productSummary:
      "Full height hinged wardrobe on BWP 710 plywood with 110-degree soft close hinges, integrated loft cabinets, and lockable jewellery drawer.",
    image: "/images/wardrobes/factory-built-four-door-modular-wardrobe-open-shelving.jpeg",
    gallery: [
      "/images/wardrobes/factory-built-four-door-modular-wardrobe-open-shelving.jpeg",
      "/images/wardrobes/01-wardrobe-13ft4in-with-window-drawers.jpeg",
      "/images/wardrobes/02-wardrobe-12ft-hanging-only.jpeg",
    ],
    highlights: ["110-degree wide soft close access", "Full height edge-pull or G-profile handles", "Lockable jewellery drawer & saree racks"],
    coreMaterial: "BWP 710 Plywood + HDHMR Shutters",
    finishOptions: "PU, Natural Veneer, Matte Laminate",
    hardwareAndFit: "Heavy duty clip-on soft close hinges & wardrobe LED strip",
    factoryLeadTime: "18 – 26 Days",
    customSizing: "Custom column partitions to room ceiling height",
  },
  {
    slug: "walk-in-closet",
    sku: "SD-WRD-207",
    name: "Glass Profile Walk In Closet System",
    groupId: "kit-wardrobes",
    variants: ["L-Shape Bay", "Parallel Dressing", "U-Shape + Island"],
    productSummary:
      "Modular walk in closet system combining slim anodised aluminium frames, fluted tinted glass shutters, motion-sensor 3000K LEDs, and accessory island.",
    image: "/images/wardrobes/walk-in-wardrobe-fluted-glass-profile-shutters.jpeg",
    gallery: [
      "/images/wardrobes/walk-in-wardrobe-fluted-glass-profile-shutters.jpeg",
      "/images/wardrobes/tall-glass-profile-wardrobe-warm-led-strip-lighting.jpeg",
    ],
    highlights: ["Open & tinted glass wardrobe bays", "Center island glass-top watch/accessory dresser", "Motion-sensor warm 3000K shelf lighting"],
    coreMaterial: "Aluminium Slim Frame + Tinted Glass + HDHMR",
    finishOptions: "Natural Veneer, Matte PU, Fluted Glass",
    hardwareAndFit: "Concealed LED channels & pull out trouser/shoe racks",
    factoryLeadTime: "24 – 32 Days",
    customSizing: "L-shape, parallel, or U-shape dressing room fit outs",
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
      "Solid extruded Wood Polymer Composite (WPC) flush door engineered for 100% moisture, swelling, and termite immunity in bathrooms and bedrooms.",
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
    name: "Main Entrance Solid Wood & Brass Inlay Door",
    groupId: "dw-doors",
    variants: ["Single 3.5×7 ft", "Double Grand Door", "Pivot Entrance"],
    productSummary:
      "Heavy-core solid wood and natural veneer main entrance door featuring brushed brass inlay accents and smart lock mortise preparation.",
    image: "/images/new images/02_Main-Doors/main-doors-01.jpg",
    highlights: ["Seasoned solid wood & veneer craftsmanship", "Digital smart lock mortise prep", "Brushed brass inlay accents"],
    coreMaterial: "Solid Wood + BWP Core Flush Construction",
    finishOptions: "Natural Veneer, Satin PU, Brass Inlay",
    hardwareAndFit: "Heavy concealed hinges, door closer & digital lock ready",
    factoryLeadTime: "15 – 22 Days",
    customSizing: "Single shutter, double door, or pivot entrance formats",
  },
  {
    slug: "main-entrance-fluted-teak-door",
    sku: "SD-DRW-308",
    name: "Fluted Teak & Vertical Louver Main Door",
    groupId: "dw-doors",
    variants: ["Single 3.5×7 ft", "4×8 ft Tall Shutter", "With Side Lite"],
    productSummary:
      "Architectural vertical fluted teak wood main door engineered for luxury villa and apartment foyers with weather sealed PU coating.",
    image: "/images/new images/02_Main-Doors/main-doors-02.jpg",
    highlights: ["Vertical CNC fluted teak battens", "Weather sealed exterior PU coat", "Smart lock & heavy pull handle ready"],
    coreMaterial: "Seasoned Teak + BWP Core Flush",
    finishOptions: "Natural Teak PU, Warm Walnut, Matte Seal",
    hardwareAndFit: "Concealed 3D hinges & 900mm architectural pull handle",
    factoryLeadTime: "15 – 22 Days",
    customSizing: "Custom foyer height up to 8.5 ft",
  },
  {
    slug: "main-entrance-double-grand-door",
    sku: "SD-DRW-309",
    name: "Grand Double Leaf Veneer Entrance Door",
    groupId: "dw-doors",
    variants: ["6×8 ft Double Leaf", "7×8 ft Villa Entry", "Symmetric Pair"],
    productSummary:
      "Matched double leaf main entrance doors crafted with book matched natural veneer, flush rebates, and heavy brass tower bolts.",
    image: "/images/new images/02_Main-Doors/main-doors-03.jpg",
    highlights: ["Book matched symmetric double leaf", "Acoustic perimeter EPDM rebate seal", "Heavy mortise & flush bolt fittings"],
    coreMaterial: "Solid Hardwood Stile + BWP Plywood Core",
    finishOptions: "Book Matched Veneer, Satin PU, Smoked Oak",
    hardwareAndFit: "Heavy duty SS hinges, flush bolts & main mortise lock",
    factoryLeadTime: "18 – 24 Days",
    customSizing: "Villa & duplex double-opening widths",
  },
  {
    slug: "main-entrance-pivot-safety-door",
    sku: "SD-DRW-310",
    name: "Architectural Pivot Safety Entrance Door",
    groupId: "dw-doors",
    variants: ["4×8 ft Pivot", "4.5×9 ft Oversized", "With Steel Core"],
    productSummary:
      "Statement oversized pivot main entrance door with concealed floor-spring pivot hardware, steel-reinforced core, and matte charcoal/wood cladding.",
    image: "/images/new images/02_Main-Doors/main-doors-04.jpg",
    highlights: ["Concealed hydraulic floor-spring pivot", "Multi point deadbolt security", "Zero-sag oversized shutter engineering"],
    coreMaterial: "Steel-Reinforced Hardwood + Exterior Veneer/HPL",
    finishOptions: "Charcoal Matte, Teak Veneer, Anodized Trim",
    hardwareAndFit: "Heavy hydraulic pivot mechanism & biometric lock ready",
    factoryLeadTime: "18 – 25 Days",
    customSizing: "Oversized villa entrance openings",
  },
  {
    slug: "main-entrance-dark-walnut-door",
    sku: "SD-DRW-311",
    name: "Dark Walnut & Smart Lock Ready Main Door",
    groupId: "dw-doors",
    variants: ["Single 3.5×7 ft", "3.5×8 ft Full Height", "With Architrave"],
    productSummary:
      "Contemporary dark walnut main entrance door with matching full height wall architraves and integrated biometric smart lock housing.",
    image: "/images/new images/02_Main-Doors/main-doors-05.jpg",
    highlights: ["Matching wall-flush architrave frame", "Pre-routed biometric smart lock pocket", "Scratch resistant satin PU finish"],
    coreMaterial: "Solid Core + Crown-Cut Walnut Veneer",
    finishOptions: "Dark Walnut, Espresso Oak, Matte Black Trim",
    hardwareAndFit: "Smart lock mortise, concealed hinges & door closer",
    factoryLeadTime: "15 – 22 Days",
    customSizing: "Custom apartment & bungalow main frames",
  },
  {
    slug: "upvc-sliding-window",
    sku: "SD-DRW-303",
    name: "Sound Insulated uPVC Sliding & Casement Window",
    groupId: "dw-windows",
    variants: ["2-Track + Mesh", "3-Track Sliding", "Casement", "Bay Window"],
    productSummary:
      "UV stabilized multi-chamber uPVC window system with toughened double glazing, EPDM weather seals, and integrated pleated mosquito mesh.",
    image: "/images/catalog/upvc-window.jpg",
    gallery: [
      "/images/catalog/upvc-window.jpg",
      "/images/catalog/doors-windows/windows-01.jpg",
      "/images/catalog/doors-windows/windows-02.jpg",
    ],
    highlights: ["Double glazed thermal & noise insulation", "Built in pleated/sliding mosquito mesh track", "Multi point hurricane-bar locking"],
    coreMaterial: "UV Stabilized uPVC Multi-Chamber + Toughened Glass",
    finishOptions: "Matte White, Charcoal Grey, Woodgrain Laminate",
    hardwareAndFit: "Stainless steel friction stays, EPDM gaskets & mesh track",
    factoryLeadTime: "14 – 20 Days",
    customSizing: "Measured laser-accurately post plastering",
  },
  {
    slug: "aluminium-slim-window",
    sku: "SD-DRW-304",
    name: "Slim Profile Architectural Aluminium Window & Glass Door",
    groupId: "dw-windows",
    variants: ["22mm Slim Slider", "Fluted Partition", "Balcony Floor to Ceiling"],
    productSummary:
      "Ultra-slim 22mm powder coated aluminium frame window and sliding glass partition with silent heavy duty rollers and toughened clear/fluted glass.",
    image: "/images/catalog/doors-windows/aluminium-slim-window.jpg",
    gallery: [
      "/images/catalog/doors-windows/aluminium-slim-window.jpg",
      "/images/living-and-dining/living-room-retractable-fandelier-sliding-glass-door.jpeg",
    ],
    highlights: ["Ultra-slim 22 mm sightlines for daylight views", "Bay & balcony sliding glass partitions", "Heavy roller track for tall openings"],
    coreMaterial: "Thermal-Break Powder Coated Aluminium + Fluted/Clear Glass",
    finishOptions: "Matte Black, Champagne Gold, Textured Anodized",
    hardwareAndFit: "Multi-track silent rollers & flushed drainage sill",
    factoryLeadTime: "16 – 24 Days",
    customSizing: "Floor to ceiling balcony sliders & acoustic partitions",
  },
  {
    slug: "digital-smart-lock",
    sku: "SD-DRW-305",
    name: "Biometric Digital Smart Lock & Architectural Hardware",
    groupId: "dw-hardware",
    availability: "Ready Stock",
    variants: ["Fingerprint + PIN + RFID", "Video Smart Lock", "Bedroom Mortise"],
    productSummary:
      "Zinc-alloy biometric digital door lock with fingerprint, PIN, RFID card, and mechanical key override, compatible with 35–65mm wood and WPC doors.",
    image: "/images/catalog/smart-lock.jpg",
    gallery: [
      "/images/catalog/smart-lock.jpg",
      "/images/catalog/doors-windows/smart_lock_doors-01.jpg",
      "/images/catalog/doors-windows/smart_lock_doors-02.jpg",
    ],
    highlights: ["Fingerprint, PIN, RFID card & mechanical key", "Auto-lock deadbolt + visitor temporary PIN", "Paired mortise handles & concealed hinges"],
    coreMaterial: "Zinc/Aluminium Alloy + Stainless Mortise",
    finishOptions: "Matte Black, PVD Brushed Gold, Satin Nickel",
    hardwareAndFit: "Compatible with 35–65 mm wooden & WPC doors",
    factoryLeadTime: "3 – 7 Days (Installed)",
    customSizing: "Main door, bedroom & office glass door models",
  },
  {
    slug: "bedroom-flush-doors",
    sku: "SD-DRW-306",
    name: "Warm Oak Matte Laminate Bedroom Door",
    groupId: "dw-doors",
    variants: ["30×81\"", "32×81\"", "36×84\"", "Matte Woodgrain"],
    productSummary:
      "Seasoned flush-core bedroom door finished in scratch resistant warm oak matte laminate with clean edge banding matched to room interiors.",
    image: "/images/new images/01_Bedroom-Doors/bedroom-doors-01.jpg",
    highlights: ["Acoustic solid core interior construction", "Matched warm oak laminate & frame", "Termite-resistant seasoned hardwood rails"],
    coreMaterial: "Solid Core Flush / BWP Frame",
    finishOptions: "Warm Oak Laminate, Natural Matte",
    hardwareAndFit: "Mortise handle & SS concealed hinges ready",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "Standard & custom site civil opening sizes",
  },
  {
    slug: "bedroom-grooved-flush-door",
    sku: "SD-DRW-312",
    name: "Minimalist Grooved Flush Bedroom Door",
    groupId: "dw-doors",
    variants: ["30×81\"", "32×81\"", "36×84\"", "Horizontal / Vertical Groove"],
    productSummary:
      "Clean architectural bedroom flush door featuring precision CNC micro-grooves and satin laminate cladding for modern residences.",
    image: "/images/new images/01_Bedroom-Doors/bedroom-doors-02.jpg",
    highlights: ["Precision CNC micro-groove lines", "Zero-warp seasoned timber stile", "2mm matching PVC edge sealing"],
    coreMaterial: "High Density Flush Core + Laminate",
    finishOptions: "Satin Greige, Warm Ash, Matte Laminate",
    hardwareAndFit: "SS mortise lever & magnetic door stopper",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "Bedroom, study & dressing room openings",
  },
  {
    slug: "bedroom-ivory-pu-door",
    sku: "SD-DRW-313",
    name: "Satin Ivory PU Painted Bedroom Door",
    groupId: "dw-doors",
    variants: ["32×81\"", "36×84\"", "Full Height 8 ft"],
    productSummary:
      "Spray-finished Italian satin ivory PU bedroom door with subtle recessed border detailing for bright contemporary bedrooms.",
    image: "/images/new images/01_Bedroom-Doors/bedroom-doors-03.jpg",
    highlights: ["Multi coat spray satin PU finish", "Washable & non-yellowing surface", "Seamless mitered architrave frame"],
    coreMaterial: "HDHMR / Solid Core Flush",
    finishOptions: "Warm Ivory PU, Chalk White, Champagne Matte",
    hardwareAndFit: "Concealed hinges & brushed brass mortise handle",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Standard & ceiling-height bedroom frames",
  },
  {
    slug: "bedroom-walnut-veneer-door",
    sku: "SD-DRW-314",
    name: "Natural Walnut Veneer Suite Door",
    groupId: "dw-doors",
    variants: ["32×81\"", "36×84\"", "With Matching Frame"],
    productSummary:
      "Master suite interior door clad in crown-cut natural walnut veneer with vertical metallic inlay and acoustic perimeter seal.",
    image: "/images/new images/01_Bedroom-Doors/bedroom-doors-04.jpg",
    highlights: ["Genuine crown-cut walnut veneer", "Slim metallic accent strip", "Sound-dampening solid core"],
    coreMaterial: "BWP Flush Core + Natural Veneer",
    finishOptions: "Natural Walnut, Smoked Teak, Satin PU",
    hardwareAndFit: "Heavy SS ball-bearing hinges & privacy lock",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Master bedroom & suite partitions",
  },
  {
    slug: "bedroom-charcoal-laminate-door",
    sku: "SD-DRW-315",
    name: "Charcoal Textured Laminate Bedroom Door",
    groupId: "dw-doors",
    variants: ["30×81\"", "32×81\"", "36×84\"", "Anti-Fingerprint Matte"],
    productSummary:
      "Contemporary charcoal-grey textured bedroom door with anti-fingerprint matte laminate and matte black hardware pairing.",
    image: "/images/new images/01_Bedroom-Doors/bedroom-doors-05.jpg",
    highlights: ["Anti-fingerprint matte charcoal texture", "Scratch & moisture resistant cladding", "Paired matte black mortise hardware"],
    coreMaterial: "Solid Core Flush + High-Pressure Laminate",
    finishOptions: "Charcoal Matte, Graphite Linen, Dark Slate",
    hardwareAndFit: "Matte black lever handle & concealed hinges",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "Standard & custom site civil opening sizes",
  },
  {
    slug: "designer-veneer-cnc-doors",
    sku: "SD-DRW-307",
    name: "Radial Mandala CNC Carved Designer Door",
    groupId: "dw-doors",
    variants: ["36×84\"", "42×84\" Foyer", "Custom CNC Depth"],
    productSummary:
      "Statement interior and foyer door crafted with deep CNC routed radial mandala geometry and satin PU moisture-sealed finishing.",
    image: "/images/new images/03_Designer-Doors/designer-doors-01.jpg",
    highlights: ["Deep CNC routed radial mandala motif", "High density HDHMR & BWP core", "Satin PU moisture-sealed finishing"],
    coreMaterial: "HDHMR / BWP Plywood Core + PU Finish",
    finishOptions: "Warm Taupe PU, Natural Veneer, Matte Gold",
    hardwareAndFit: "Heavy concealed hinges & magnetic latch ready",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Single shutter & double foyer pairs",
  },
  {
    slug: "designer-geometric-brass-door",
    sku: "SD-DRW-316",
    name: "Geometric Brass Inlay Designer Door",
    groupId: "dw-doors",
    variants: ["36×84\"", "42×84\"", "PVD Gold / Rose Gold Inlay"],
    productSummary:
      "Luxury designer door inlaid with flush-fitted PVD brushed brass geometric lines over dark natural veneer.",
    image: "/images/new images/03_Designer-Doors/designer-doors-02.jpg",
    highlights: ["Flush-fitted PVD brushed brass strips", "Zero sharp edges, smooth PU topcoat", "Matches luxury foyer wall paneling"],
    coreMaterial: "BWP Plywood Core + Natural Veneer",
    finishOptions: "Walnut + PVD Brass, Charcoal + Gold Inlay",
    hardwareAndFit: "Concealed 3D hinges & designer pull handle",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Bedroom, pooja & foyer statement doors",
  },
  {
    slug: "designer-fluted-arch-door",
    sku: "SD-DRW-317",
    name: "Fluted Timber & Arch Profile Designer Door",
    groupId: "dw-doors",
    variants: ["32×84\"", "36×84\"", "Arch Relief"],
    productSummary:
      "Architectural designer door combining soft arched CNC relief with vertical fluted timber textures for modern luxury homes.",
    image: "/images/new images/03_Designer-Doors/designer-doors-03.jpg",
    highlights: ["Arched relief + vertical fluted battens", "Hand sanded satin PU clear coat", "Termite & borer-resistant solid core"],
    coreMaterial: "HDHMR + Seasoned Hardwood Frame",
    finishOptions: "Natural Oak, Smoked Teak, Warm Beige PU",
    hardwareAndFit: "Mortise handle & heavy concealed hinges",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Single & double interior openings",
  },
  {
    slug: "designer-3d-waves-cnc-door",
    sku: "SD-DRW-318",
    name: "3D Sculpted Wave CNC Foyer Door",
    groupId: "dw-doors",
    variants: ["36×84\"", "42×90\"", "3D Parametric Wave"],
    productSummary:
      "3D parametric wave-carved designer door milled on multi axis CNC and finished in rich satin PU for living and media room entrances.",
    image: "/images/new images/03_Designer-Doors/designer-doors-04.jpg",
    highlights: ["Multi axis 3D parametric wave carving", "Acoustic solid core density", "Custom paint or metallic PU sheen"],
    coreMaterial: "High Density HDHMR + BWP Core",
    finishOptions: "Matte Champagne, Bronze PU, Warm Ivory",
    hardwareAndFit: "Heavy concealed hinges & smart lock compatible",
    factoryLeadTime: "16 – 24 Days",
    customSizing: "Foyer, home theater & master suite doors",
  },
  {
    slug: "designer-duotone-veneer-door",
    sku: "SD-DRW-319",
    name: "Two Tone Veneer & Metal Trim Designer Door",
    groupId: "dw-doors",
    variants: ["32×84\"", "36×84\"", "Matte + Veneer Split"],
    productSummary:
      "Two tone designer interior door pairing warm wood veneer with matte lacquered panels separated by a sleek metallic divider strip.",
    image: "/images/new images/03_Designer-Doors/designer-doors-05.jpg",
    highlights: ["Two tone veneer & matte lacquer split", "Flush metallic divider profile", "Factory edge sealed & PU finished"],
    coreMaterial: "BWP Flush Core + Veneer & PU",
    finishOptions: "Teak + Greige PU, Walnut + Charcoal Matte",
    hardwareAndFit: "Designer mortise lever & concealed hinges",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Standard & custom architectural openings",
  },
  {
    slug: "metal-pivot-security-door",
    sku: "SD-DRW-320",
    name: "Matte Black Steel & Brass Inlay Metal Security Door",
    groupId: "dw-doors",
    variants: ["39×84\"", "42×96\" Pivot", "Double Leaf Entry", "Smart Lock Ready"],
    productSummary:
      "Heavy duty powder coated steel main entrance metal door featuring vertical brushed brass architectural pull handles, recessed bronze geometric inlays, multi point security deadbolts, and optional concealed warm frame LED.",
    image: "/images/catalog/doors-windows/metal-pivot-security-door.webp",
    gallery: ["/images/catalog/doors-windows/metal-pivot-security-door.webp"],
    highlights: ["Heavy gauge galvanized steel security core", "Termite proof, rust resistant powder coating", "Multi point locking & biometric smart lock compatible"],
    coreMaterial: "Galvanized Steel Sheet + Insulated Honeycomb Core",
    finishOptions: "Matte Black, Graphite Bronze, Antique Brass Inlay",
    hardwareAndFit: "Concealed pivot/heavy hinges & multi point deadbolt",
    factoryLeadTime: "14 – 24 Days",
    customSizing: "Single & double leaf villa main entrances",
  },
  {
    slug: "steel-fluted-glass-metal-door",
    sku: "SD-DRW-321",
    name: "Slim Steel & Fluted-Glass Metal Interior Door",
    groupId: "dw-doors",
    variants: ["Single Swing", "Double Leaf", "Sliding Track", "With Sidelights"],
    productSummary:
      "Architectural slim profile matte black welded steel metal doors paired with translucent fluted tempered glass, bringing natural daylight and crisp modern separation between living, dining, kitchen, and study spaces.",
    image: "/images/catalog/doors-windows/steel-fluted-glass-metal-door.webp",
    gallery: ["/images/catalog/doors-windows/steel-fluted-glass-metal-door.webp"],
    highlights: ["Ultra-slim powder coated steel muntin grid", "8 mm–10 mm tempered fluted privacy glass", "Soft close hinges or top hung sliding tracks"],
    coreMaterial: "Powder Coated MS/Aluminium Frame + Toughened Fluted Glass",
    finishOptions: "Matte Black, Charcoal Grey & Brushed Champagne",
    hardwareAndFit: "Minimalist lever handles & magnetic acoustic seals",
    factoryLeadTime: "12 – 20 Days",
    customSizing: "Living dividers, kitchens, offices & balconies",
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
      "Interlocking termite proof WPC fluted slats and charcoal polystyrene louvers for dry fix TV walls, bed backdrops, and reception foyers.",
    image: "/images/new images/04_PVC_fluted_panels/CD-3401.jpg",
    gallery: [
      "/images/new images/04_PVC_fluted_panels/CD-3401.jpg",
      "/images/new images/04_PVC_fluted_panels/CD-3404.jpg",
      "/images/new images/04_PVC_fluted_panels/CD-4801.jpg",
      "/images/new images/04_PVC_fluted_panels/CD-4802.jpg",
      "/images/new images/04_PVC_fluted_panels/CD-5008.jpg",
    ],
    highlights: ["Termite proof & damp resistant cladding", "Clean interlocking dry fix installation", "Ideal behind TV units, beds & lobbies"],
    coreMaterial: "WPC / Charcoal Polystyrene + HDHMR Grooves",
    finishOptions: "Fluted Teak, Walnut, Matte Charcoal, Metallic",
    hardwareAndFit: "Invisible clip + high grab adhesive system",
    factoryLeadTime: "5 – 10 Days",
    customSizing: "8 ft / 9.5 ft / 10 ft seamless full height slats",
  },
  {
    slug: "marble-wall-panel",
    sku: "SD-WAL-402",
    name: "Book Matched Marble & Backlit Onyx Feature Wall",
    groupId: "wall-luxury",
    variants: ["Book Matched Slab", "Backlit Onyx Panel", "Brass Inlay Grid"],
    productSummary:
      "Mirror-vein book matched natural marble and translucent backlit onyx wall panels mounted on reinforced sub-frames with brushed brass inlays.",
    image: "/images/catalog/wall-paneling/marble-wall-panel.jpg",
    gallery: [
      "/images/catalog/wall-paneling/marble-wall-panel.jpg",
      "/images/foyer-hall-and-panels/double-height-backlit-geometric-wall-chandelier.jpeg",
      "/images/foyer-hall-and-panels/hall-cove-ceiling-diamond-backlit-wall-panel.jpeg",
      "/images/catalog/wall-paneling/marble_feature_wall-01.jpg",
    ],
    highlights: ["Mirror-symmetry vein book-matching", "Diffused 3000K/4000K backlit onyx panel system", "Brushed brass & stainless inlay borders"],
    coreMaterial: "Natural/Quartz Slab + Aluminum Honeycomb / Glass Backing",
    finishOptions: "High Gloss Polished, Honed Matte, Translucent Onyx",
    hardwareAndFit: "Reinforced MS sub frame with serviceable LED matrix",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Custom slab book-matching for double height walls",
  },
  {
    slug: "acoustic-veneer-panel",
    sku: "SD-WAL-403",
    name: "Natural Wood Veneer & Quilted Acoustic Wall Panels",
    groupId: "wall-luxury",
    variants: ["Crown Veneer", "Quilted Leatherette", "Acoustic Fabric Grid"],
    productSummary:
      "Sound-dampening modular wall panels combining BWP plywood backing, high density acoustic foam, natural wood veneers, and quilted leatherette.",
    image: "/images/catalog/wall-paneling/acoustic-veneer-panel.jpg",
    gallery: [
      "/images/catalog/wall-paneling/acoustic-veneer-panel.jpg",
      "/images/home-theaters/home-theater-recliners-floor-loungers-teal-acoustic-wall.jpeg",
      "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
      "/images/catalog/wall-paneling/wood_wall_panels-02.jpg",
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
    variants: ["4×8 ft High Gloss", "9.5 ft Seamless", "Brass T-Profile Grid"],
    productSummary:
      "Waterproof high gloss UV marble sheets finished with slim brushed brass T-profile trims for seamless book matched TV feature walls and lobbies.",
    image: "/images/catalog/wall-paneling/uv-marble-panel.jpg",
    highlights: ["Waterproof & termite proof rigid PVC/SPC sheet", "Book matched high gloss marble veins", "Slim brushed brass T-profile joinery"],
    coreMaterial: "High Density PVC / SPC UV-Coated Sheet",
    finishOptions: "High Gloss Marble, Warm Gold Vein, Matte Stone",
    hardwareAndFit: "High grab neutral adhesive + anodized brass T-trims",
    factoryLeadTime: "4 – 7 Days (Installed)",
    customSizing: "4×8 ft standard & custom cut TV/foyer panels",
  },
  {
    slug: "classic-wall-molding-boiserie",
    sku: "SD-WAL-405",
    name: "Classic PU Wall Molding & Boiserie Panelling",
    groupId: "wall-finishes",
    variants: ["Symmetric Frame Grid", "With Brass Sconces", "Full Height Wainscot"],
    productSummary:
      "Precision architectural PU wall moulding and boiserie frame panels sprayed in smooth matte acrylic or PU emulsion for refined drawing rooms and bedrooms.",
    image: "/images/catalog/wall-paneling/pu-wall-molding.jpg",
    gallery: [
      "/images/catalog/wall-paneling/pu-wall-molding.jpg",
      "/images/catalog/wall-paneling/pu_molding_boiserie-01.jpg",
      "/images/catalog/wall-paneling/pu_molding_boiserie-02.jpg",
      "/images/catalog/wall-paneling/pu_molding_boiserie-03.jpg",
    ],
    highlights: ["Moisture safe high density PU moulding profiles", "Laser aligned symmetric geometric wall frames", "Seamless spray-painted matte wall integration"],
    coreMaterial: "High Density Polyurethane (PU) Moulding + HDHMR",
    finishOptions: "Matte Ivory, Warm Greige, Satin PU Paint",
    hardwareAndFit: "Mitre-jointed adhesive & micro-pin fixing with seamless putty finish",
    factoryLeadTime: "7 – 12 Days",
    customSizing: "Custom grid proportions for drawing rooms & foyers",
  },
  {
    slug: "fabric-textured-wall-panels",
    sku: "SD-WAL-406",
    name: "Textured Fabric Feature Wall Panels",
    groupId: "wall-luxury",
    variants: ["8×4 ft Pattern", "Bedroom Backdrop", "Lobby Accent Wall"],
    productSummary:
      "Refined woven and patterned fabric-finish wall panels delivering tactile warmth and subtle acoustic softening for master suites, lounges, and boutique lobbies.",
    image: "/images/new images/01_fabric_panels/Antique_Gold_Bloom.jpg",
    gallery: [
      "/images/new images/01_fabric_panels/Antique_Gold_Bloom.jpg",
      "/images/new images/01_fabric_panels/Black_Terrain.jpg",
      "/images/new images/01_fabric_panels/Green_Flora.jpg",
      "/images/new images/01_fabric_panels/Maroon_Motif.jpg",
      "/images/new images/06_Fabric-Panels/fabric-panels-01.jpg",
      "/images/new images/06_Fabric-Panels/fabric-panels-02.jpg",
      "/images/new images/06_Fabric-Panels/fabric-panels-03.jpg",
      "/images/new images/06_Fabric-Panels/fabric-panels-04.jpg",
      "/images/new images/06_Fabric-Panels/fabric-panels-05.jpg",
      "/images/new images/01_fabric_panels/LUX215.jpg",
    ],
    highlights: ["Rich tactile woven & botanical motifs", "Softens echo in bedrooms & dining halls", "Seamless dry fix modular panel installation"],
    coreMaterial: "Architectural Fabric Composite + Backing Board",
    finishOptions: "Textured Gold, Charcoal, Botanical & Maroon Motifs",
    hardwareAndFit: "Concealed adhesive & edge-trim mounting",
    factoryLeadTime: "7 – 12 Days",
    customSizing: "Headboard feature walls & full lobby bays",
  },
  {
    slug: "ps-designer-wall-panels",
    sku: "SD-WAL-407",
    name: "PS (Polystyrene) Designer Wall Panels",
    groupId: "wall-everyday",
    availability: "Ready Stock",
    variants: ["9.5 ft Seamless", "Fluted Rib", "Matte / Metallic"],
    productSummary:
      "Lightweight waterproof polystyrene (PS) interlocking wall panels offering crisp fluted geometry, moisture immunity, and fast dust free installation.",
    image: "/images/new images/02_PS_wall_panels/1226-A.jpg",
    gallery: [
      "/images/new images/02_PS_wall_panels/1226-A.jpg",
      "/images/new images/02_PS_wall_panels/1226-B.jpg",
      "/images/new images/02_PS_wall_panels/1226-C.jpg",
      "/images/new images/02_PS_wall_panels/4071.jpg",
      "/images/new images/02_PS_wall_panels/4072.jpg",
      "/images/new images/05_PS-Wall-Panels/ps-wall-panels-01.jpg",
      "/images/new images/05_PS-Wall-Panels/ps-wall-panels-02.jpg",
      "/images/new images/05_PS-Wall-Panels/ps-wall-panels-03.jpg",
      "/images/new images/05_PS-Wall-Panels/ps-wall-panels-04.jpg",
      "/images/new images/05_PS-Wall-Panels/ps-wall-panels-05.jpg",
    ],
    highlights: ["100% termite proof & washable surface", "Crisp zero-joint interlocking profile", "Ideal for TV walls, corridors & offices"],
    coreMaterial: "High Density Polystyrene (PS)",
    finishOptions: "Matte, Woodgrain & Subtle Metallic Rib",
    hardwareAndFit: "High grab neutral adhesive dry fix system",
    factoryLeadTime: "4 – 8 Days",
    customSizing: "8 ft / 9.5 ft full height wall runs",
  },
  {
    slug: "charcoal-louver-panels",
    sku: "SD-WAL-408",
    name: "Charcoal Acoustic Louver Wall Panels",
    groupId: "wall-everyday",
    availability: "Ready Stock",
    variants: ["8×2 ft Sheet", "9.5 ft Full Height", "Matte / Wood-Slate"],
    productSummary:
      "Premium deep-tone charcoal louver panels engineered for damp resistant TV backdrops, director cabins, reception foyers, and modern staircase shafts.",
    image: "/images/new images/05_charcoal_panels/UC1101.jpg",
    gallery: [
      "/images/new images/05_charcoal_panels/UC1101.jpg",
      "/images/new images/05_charcoal_panels/UC1102.jpg",
      "/images/new images/05_charcoal_panels/UC1103.jpg",
      "/images/new images/05_charcoal_panels/UC1104.jpg",
      "/images/new images/05_charcoal_panels/UC1105.jpg",
      "/images/new images/04_Charcoal-Interiors/charcoal-interiors-01.jpg",
      "/images/new images/04_Charcoal-Interiors/charcoal-interiors-02.jpg",
      "/images/new images/04_Charcoal-Interiors/charcoal-interiors-03.jpg",
      "/images/new images/04_Charcoal-Interiors/charcoal-interiors-04.jpg",
      "/images/new images/04_Charcoal-Interiors/charcoal-interiors-05.jpg",
    ],
    highlights: ["Waterproof & borer-proof dense core", "Dramatic matte charcoal architectural contrast", "Fast tongue and groove site install"],
    coreMaterial: "Charcoal Polystyrene Composite",
    finishOptions: "Matte Charcoal, Dark Walnut & Graphite",
    hardwareAndFit: "Concealed clip + polymer adhesive mounting",
    factoryLeadTime: "4 – 8 Days",
    customSizing: "Custom cut for TV units & office feature walls",
  },
  {
    slug: "metal-finish-wall-panels",
    sku: "SD-WAL-409",
    name: "Metal Finish Architectural Wall Panels",
    groupId: "wall-luxury",
    variants: ["Brushed Gold", "Champagne Bronze", "Graphite Metal"],
    productSummary:
      "High impact metallic finish feature wall panels lending mirror-sharp modern luxury to hotel lobbies, salons, dining rooms, and executive receptions.",
    image: "/images/new images/06_metal_panels/Metalixo_page03.jpg",
    gallery: [
      "/images/new images/06_metal_panels/Metalixo_page03.jpg",
      "/images/new images/06_metal_panels/Metalixo_page09.jpg",
      "/images/new images/06_metal_panels/Metalixo_page11.jpg",
      "/images/new images/06_metal_panels/Metalixo_page19.jpg",
      "/images/new images/06_metal_panels/Metalixo_page37.jpg",
      "/images/new images/07_Metal-Finish-Walls/metal-finish-walls-01.jpg",
      "/images/new images/07_Metal-Finish-Walls/metal-finish-walls-02.jpg",
      "/images/new images/07_Metal-Finish-Walls/metal-finish-walls-03.jpg",
      "/images/new images/07_Metal-Finish-Walls/metal-finish-walls-04.jpg",
      "/images/new images/07_Metal-Finish-Walls/metal-finish-walls-05.jpg",
    ],
    highlights: ["Scratch-shielded metallic foil lamination", "Dramatic ambient LED grazing reflection", "Seamless slim-trim joinery"],
    coreMaterial: "Metallic Composite Surface + Backing Board",
    finishOptions: "Brushed Gold, Bronze, Copper & Graphite",
    hardwareAndFit: "Precision aluminium divider & adhesive fixing",
    factoryLeadTime: "7 – 14 Days",
    customSizing: "Double height lobbies, salons & statement bars",
  },
  {
    slug: "3d-pu-wall-panels",
    sku: "SD-WAL-410",
    name: "3D Sculpted PU Wall Panels",
    groupId: "wall-finishes",
    variants: ["Stone Relief", "Wave Geometry", "Paintable Matte"],
    productSummary:
      "Lightweight 3D sculpted polyurethane (PU) stone- and wave-texture wall panels designed for dramatic light-and-shadow depth without heavy stone dead load.",
    image: "/images/new images/08_3D-PU-Panels/3d-pu-panels-01.jpg",
    gallery: [
      "/images/new images/08_3D-PU-Panels/3d-pu-panels-01.jpg",
      "/images/new images/08_3D-PU-Panels/3d-pu-panels-02.jpg",
      "/images/new images/08_3D-PU-Panels/3d-pu-panels-03.jpg",
      "/images/new images/08_3D-PU-Panels/3d-pu-panels-04.jpg",
      "/images/new images/08_3D-PU-Panels/3d-pu-panels-05.jpg",
    ],
    highlights: ["Ultra-lightweight architectural relief texture", "Moisture proof & paintable matte finish", "Fast dry fix with minimal wall load"],
    coreMaterial: "High Density Polyurethane (PU)",
    finishOptions: "Stone Grey, Travertine Cream & Custom PU Paint",
    hardwareAndFit: "Construction adhesive + invisible seam filler",
    factoryLeadTime: "7 – 12 Days",
    customSizing: "Living lounges, foyers & exterior feature bays",
  },
  {
    slug: "velvet-acoustic-wall-panels",
    sku: "SD-WAL-411",
    name: "Velvet Quilted Acoustic Wall Panels",
    groupId: "wall-luxury",
    variants: ["Vertical Channel", "Geometric Quilt", "Custom Palette"],
    productSummary:
      "Plush upholstered velvet wall paneling crafted over acoustic foam backing, bringing cinema-grade sound dampening and warm suite comfort to bedrooms and media rooms.",
    image: "/images/new images/09_Velvet-Panels/velvet-panels-01.jpg",
    gallery: [
      "/images/new images/09_Velvet-Panels/velvet-panels-01.jpg",
      "/images/new images/09_Velvet-Panels/velvet-panels-02.jpg",
      "/images/new images/09_Velvet-Panels/velvet-panels-03.jpg",
      "/images/new images/09_Velvet-Panels/velvet-panels-04.jpg",
      "/images/new images/09_Velvet-Panels/velvet-panels-05.jpg",
    ],
    highlights: ["High density acoustic comfort foam core", "Stain resistant luxury velvet upholstery", "Ideal behind beds & private home theaters"],
    coreMaterial: "BWP Backing + Acoustic Foam + Velvet Fabric",
    finishOptions: "Emerald, Taupe, Blush, Charcoal & Navy Velvet",
    hardwareAndFit: "Modular French-cleat demountable grid",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "Custom headboard heights & theater wall spans",
  },
  {
    slug: "leatherette-feature-wall-panels",
    sku: "SD-WAL-412",
    name: "Leatherette Quilted Feature Wall Panels",
    groupId: "wall-luxury",
    variants: ["Diamond Tufted", "Linear Ribbed", "Brass Trim Grid"],
    productSummary:
      "Easy clean faux-leather quilted wall panels tailored for luxury bedrooms, director offices, lounge bars, and high traffic commercial lobbies.",
    image: "/images/new images/10_Leather-Panels/leather-panels-01.jpg",
    gallery: [
      "/images/new images/10_Leather-Panels/leather-panels-01.jpg",
      "/images/new images/10_Leather-Panels/leather-panels-02.jpg",
      "/images/new images/10_Leather-Panels/leather-panels-03.jpg",
      "/images/new images/10_Leather-Panels/leather-panels-04.jpg",
      "/images/new images/10_Leather-Panels/leather-panels-05.jpg",
    ],
    highlights: ["Wipe clean premium leatherette skin", "Precision stitched geometric quilting", "Pairs seamlessly with brass inlay trims"],
    coreMaterial: "HDHMR Backing + Cushioned Foam + Leatherette",
    finishOptions: "Tan, Espresso, Ivory, Slate Grey & Black",
    hardwareAndFit: "Modular clip-lock & concealed rail fixing",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "Bespoke panel grids for walls & headboards",
  },

  // Ceiling Designs
  {
    slug: "gypsum-cove-ceiling",
    sku: "SD-CEL-501",
    name: "Gypsum & POP Moulded Cove False Ceiling",
    groupId: "ceil-false",
    variants: ["Single Cove", "Double Stepped Tray", "Moisture Resistant Board"],
    productSummary:
      "Moisture resistant gypsum board and moulded POP false ceiling system with vibration-isolated GI channels and 3000K/4000K perimeter LED troughs.",
    image: "/images/ceilings-and-lighting/spiral-sculptural-false-ceiling-backlit-led-corridor.jpeg",
    gallery: [
      "/images/ceilings-and-lighting/spiral-sculptural-false-ceiling-backlit-led-corridor.jpeg",
      "/images/ceilings-and-lighting/double-stepped-gypsum-cove-ceiling-under-construction.jpeg",
      "/images/ceilings-and-lighting/gypsum-layered-tray-ceiling-construction-site.jpeg",
      "/images/catalog/ceilings/cove_ceiling-01.jpg",
      "/images/catalog/ceilings/cove_ceiling-02.jpg",
    ],
    highlights: ["Laser levelled GI framing & crack free taping", "Concealed AC grill slots & curtain pelmets", "Perimeter 3000K/4000K LED cove troughs"],
    coreMaterial: "Moisture Resistant Gypsum Board / POP + GI Channel",
    finishOptions: "Matte Acrylic Emulsion, Limewash, Metallic Accents",
    hardwareAndFit: "Vibration-isolated GI ceiling hangers & corner beads",
    factoryLeadTime: "10 – 18 Days",
    customSizing: "Room by room reflected ceiling & electrical drawings",
  },
  {
    slug: "wooden-slat-ceiling",
    sku: "SD-CEL-502",
    name: "Wooden Slat & Exterior Louver Ceiling System",
    groupId: "ceil-false",
    variants: ["Interior Timber Baffle", "Exterior WPC Louver", "With Linear LED"],
    productSummary:
      "Snap-on linear timber and weather resistant WPC louver ceiling baffles with concealed galvanized carrier grids and integrated linear LED slots.",
    image: "/images/catalog/ceilings/wooden-slat-ceiling.jpg",
    gallery: [
      "/images/catalog/ceilings/wooden-slat-ceiling.jpg",
      "/images/ceilings-and-lighting/kitchen-false-ceiling-cove-light.jpeg",
      "/images/catalog/ceilings/wooden_slat_ceiling-01.jpg",
    ],
    highlights: ["Warm timber linear baffles indoors & outdoors", "Weather resistant exterior balcony/porch soffits", "Integrated linear profile lights between slats"],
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
      "Uniformly backlit translucent stretch membrane ceiling and plaster-in aluminium 48V magnetic track channels for glare free architectural light.",
    image: "/images/catalog/ceilings/stretch-magnetic-ceiling.jpg",
    gallery: [
      "/images/catalog/ceilings/stretch-magnetic-ceiling.jpg",
      "/images/ceilings-and-lighting/hall-geometric-led-ceiling-luxury-fans.jpeg",
      "/images/catalog/ceilings/track_lights-01.jpg",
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
    coreMaterial: "Moisture Resistant Gypsum + Solid/WPC Walnut Beams",
    finishOptions: "Matte Off-White, Natural Walnut Veneer, Satin PU",
    hardwareAndFit: "Heavy duty GI ceiling suspension with acoustic isolation",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Living halls, formal dining bays & double height lounges",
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
    coreMaterial: "Acoustic PET Felt / Timber Baffle + Powder Coated Rail",
    finishOptions: "Matte Oak, Warm Walnut, Charcoal Acoustic Felt",
    hardwareAndFit: "Height-adjustable stainless steel wire suspension system",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Executive offices, boardrooms, salons & studio receptions",
  },

  // Flooring & Surfaces
  {
    slug: "italian-marble-flooring",
    sku: "SD-FLR-601",
    name: "Italian Marble & Large Format Vitrified Slab Flooring",
    groupId: "floor-main",
    availability: "Ready Stock",
    variants: ["Italian Marble Slabs", "4×8 ft Vitrified", "Mirror / Satin Honed"],
    productSummary:
      "Diamond honed Italian marble and full body large format vitrified floor slabs finished with epoxy grouting and mirror resin polish.",
    image: "/images/catalog/flooring/italian-marble-floor.jpg",
    gallery: [
      "/images/catalog/flooring/italian-marble-floor.jpg",
      "/images/foyer-hall-and-panels/foyer-lobby-marble-flooring-brass-inlay-doors-elevator.jpeg",
      "/images/catalog/flooring/marble_flooring-01.jpg",
    ],
    highlights: ["Diamond honed epoxy resin mirror polish", "Civil sub floor screed levelling & damp proofing", "Seamless monolithic slab look"],
    coreMaterial: "Italian Marble / Full Body Vitrified Slabs",
    finishOptions: "High Gloss Mirror Polish, Satin Matte",
    hardwareAndFit: "Epoxy grouting & precision tile spacer installation",
    factoryLeadTime: "12 – 20 Days",
    customSizing: "Full residences, double height foyers & salons",
  },
  {
    slug: "spc-waterproof-flooring",
    sku: "SD-FLR-602",
    name: "SPC Waterproof Wooden Planks & Engineered Hardwood",
    groupId: "floor-main",
    availability: "Ready Stock",
    variants: ["5mm + IXPE Pad", "Herringbone Oak", "Linear Walnut"],
    productSummary:
      "100% waterproof Stone Plastic Composite (SPC) click lock wooden planks with integrated acoustic IXPE underlay and scratch resistant oak/walnut wear layer.",
    image: "/images/catalog/spc-flooring.jpg",
    highlights: ["100% waterproof stone plastic core", "Built in acoustic IXPE underlayment", "Scratch resistant warm oak/walnut grains"],
    coreMaterial: "SPC (Stone Plastic Composite) / Engineered Timber",
    finishOptions: "Textured Woodgrain, Matte Natural Veneer",
    hardwareAndFit: "Click lock Unilin profile over laser levelled floor",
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
      "Zero porosity engineered quartz and sintered stone countertop slabs resistant to turmeric, oil stains, and heat, CNC cut for sinks and hobs.",
    image: "/images/catalog/flooring/quartz-countertop.jpg",
    gallery: [
      "/images/catalog/flooring/quartz-countertop.jpg",
      "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
    ],
    highlights: ["Zero porosity turmeric & oil stain resistance", "45-degree mitered waterfall edges", "Precision CNC sink & hob cutouts"],
    coreMaterial: "Quartz Slab / Sintered Stone / Granite",
    finishOptions: "High Gloss Polished, Matte Concrete, Textured",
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
      "Joint free poured terrazzo flooring blended with warm beige, terracotta, and cream marble aggregate chips, finished with fine brushed brass divider strips.",
    image: "/images/catalog/flooring/terrazzo-seamless-floor.jpg",
    highlights: ["Monolithic seamless finish with zero grout lines", "Custom marble chip & warm earth tone aggregate mix", "Fine brushed brass expansion divider inlays"],
    coreMaterial: "Resin Bound Terrazzo / Cementitious Marble Aggregate",
    finishOptions: "Satin Matte Honed, Low Sheen Sealed, High Gloss",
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
      "Genuine European oak top-layer engineered hardwood milled in crisp herringbone planks with multi ply birch stability core and natural matte oil finish.",
    image: "/images/catalog/flooring/herringbone-oak-floor.jpg",
    gallery: [
      "/images/catalog/flooring/herringbone-oak-floor.jpg",
      "/images/catalog/flooring/herringbone_wood-01.jpg",
      "/images/catalog/flooring/herringbone_wood-02.jpg",
    ],
    highlights: ["Real European oak veneer wear layer", "Multi ply stable engineered core for Indian climates", "Timeless herringbone & chevron architectural pattern"],
    coreMaterial: "Engineered Multi Ply Birch + European Oak Top Layer",
    finishOptions: "Natural Oiled Matte, Smoked Oak, Brushed Warm Honey",
    hardwareAndFit: "Precision tongue and groove glue down over levelled sub floor",
    factoryLeadTime: "7 – 14 Days",
    customSizing: "Master suites, dressing lounges & executive cabins",
  },
  {
    slug: "flamed-granite-outdoor-flooring",
    sku: "SD-FLR-606",
    name: "Flamed Granite & Anti Skid Outdoor Stone Pavers",
    groupId: "floor-main",
    availability: "Ready Stock",
    variants: ["Flamed Charcoal Granite", "Travertine Anti Skid", "Linear Drainage Border"],
    productSummary:
      "Weatherproof flamed granite and textured travertine anti skid pavers engineered for covered villa porches, balconies, rooftop terraces, and exterior walkways.",
    image: "/images/catalog/flooring/flamed-granite-outdoor-floor.webp",
    highlights: ["Anti skid matte finish safe in wet monsoons", "UV-, rain- & heavy foot-traffic resistant", "Crisp spacer joints with concealed drainage channels"],
    coreMaterial: "Natural Flamed Granite / Anti Skid Travertine",
    finishOptions: "Flamed Matte, Leather Finish, Shot-Blasted Stone",
    hardwareAndFit: "Slope verified mortar bed & exterior epoxy grouting",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "Porches, balconies, pool decks & villa walkways",
  },
  {
    slug: "zellige-mosaic-backsplash-tiles",
    sku: "SD-FLR-607",
    name: "Zellige, Subway & Glazed Mosaic Surface Tiles",
    groupId: "floor-counters",
    availability: "Ready Stock",
    variants: ["Handmade Zellige", "Vertical Stacked Subway", "Brass-Edge Mosaic"],
    productSummary:
      "Handcrafted glazed Zellige squares and vertical subway ceramic tiles bringing subtle sheen, tactile texture, and timeless depth to kitchen backsplashes and vanity walls.",
    image: "/images/catalog/flooring/zellige-mosaic-backsplash-tiles.webp",
    highlights: ["Rich organic glaze variation catches natural light", "Stain proof & easy wipe clean kitchen backsplash", "Pairs effortlessly with quartz & brass hardware"],
    coreMaterial: "High-Fired Glazed Ceramic / Porcelain Mosaic",
    finishOptions: "Sage Gloss, Warm Ivory, Cream Craquelure & Terracotta",
    hardwareAndFit: "Laser aligned adhesive laying & colour matched epoxy grout",
    factoryLeadTime: "6 – 12 Days",
    customSizing: "Kitchen backsplashes, powder rooms, bar fronts & cafés",
  },
  {
    slug: "microcement-seamless-flooring",
    sku: "SD-FLR-608",
    name: "Seamless Microcement Mineral Flooring",
    groupId: "floor-main",
    variants: ["Warm Greige Matte", "Sandstone Cloud", "Charcoal Architectural"],
    productSummary:
      "Joint free architectural microcement flooring delivering a velvety matte mineral finish with subtle tonal clouding across open plan residences, studios, and boutique showrooms.",
    image: "/images/catalog/flooring/microcement-seamless-floor.webp",
    highlights: ["Zero grout lines for expansive visual continuity", "Water resistant sealed mineral surface (2–3 mm build)", "Ideal over existing tiles during clean renovations"],
    coreMaterial: "Polymer Modified Microcement + Matte PU Sealer",
    finishOptions: "Warm Greige, Limestone Beige, Soft Taupe & Slate",
    hardwareAndFit: "Multi coat trowel application with anti-stain sealer",
    factoryLeadTime: "10 – 18 Days",
    customSizing: "Living lounges, gallery corridors, offices & showrooms",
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
      "Powder coated 48V magnetic ceiling track system with snap-in CRI 90+ COB spotlights, diffused linear bars, and warm-to-neutral dimming drivers.",
    image: "/images/catalog/magnetic-track.jpg",
    highlights: ["Repositionable snap-in spots, linear bars & pendants", "CRI 90+ true color rendering for interiors", "Tunable warm-to-neutral dimming"],
    coreMaterial: "Powder Coated Aluminium Track + Optical Glass",
    finishOptions: "Matte Black, Brass-Tinted Reflector",
    hardwareAndFit: "Plaster-in flush, surface mounted, or suspended drivers",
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
    gallery: [
      "/images/living-and-dining/03-dining-ceiling-chandelier-top-view.jpeg",
      "/images/catalog/lighting/pendants_sconces_chandelier-01.jpg",
      "/images/catalog/lighting/pendants_sconces_chandelier-02.jpg",
      "/images/catalog/lighting/pendants_sconces_chandelier-03.jpg",
    ],
    highlights: ["Statement dining & staircase drop fixtures", "Alabaster, fluted glass & brushed brass accents", "Warm 3000K dimmable ambiance"],
    coreMaterial: "Glass + Brushed Brass Aluminium",
    finishOptions: "Matte Brass, Fluted Glass, Satin Black",
    hardwareAndFit: "Height-adjustable suspension cables & ceiling canopies",
    factoryLeadTime: "7 – 14 Days",
    customSizing: "Single kitchen pendants to double height cascades",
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
      "/images/catalog/lighting/blinds-02.jpg",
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
    image: "/images/imports/center-tables/luxury-emerald-smoked-glass-table.webp",
    highlights: [
      "Directly imported from vetted China partner factories without middlemen",
      "Curated curved sectionals, sculptural lounge chairs & console units",
      "Complete crate-to-room delivery, assembly & on site placement",
    ],
    coreMaterial: "Kiln-Dried Frame + Bouclé / Top Grain Leather + Stone",
    finishOptions: "Curated Matte, Natural Veneer, Brushed Brass & Stone",
    hardwareAndFit: "Pre-dispatch QC, protective export crating & on site assembly",
    factoryLeadTime: "3 – 5 Weeks (Import & Install)",
    customSizing: "Curated villa & apartment proportions matched to 3D layout",
    supplyAndInstall:
      "Direct China sourcing, transit protection & complete on site installation by Space Dezain",
    seoDescription:
      "Direct China-imported luxury sofas, accent chairs, and statement furniture supplied and installed on site by Space Dezain without middleman commissions.",
  },
  {
    slug: "imported-marble-dining-sets",
    sku: "SD-IMP-802",
    name: "Imported Designer Marble & Sintered Stone Dining Sets",
    groupId: "furn-dining",
    sourcingOrigin: "Direct China Import",
    availability: "Direct Import",
    variants: ["6 Seater Set", "8 Seater Set", "10 Seater Villa Set"],
    productSummary:
      "Imported sintered stone and natural marble dining tables with sculptural brushed gold bases and tailored luxury dining chairs.",
    image: "/images/imports/massa-home-carving/massa-home-carving-005.jpg",
    highlights: [
      "Imported sintered stone & natural marble tops with sculptural metal bases",
      "Paired with ergonomic luxury dining chairs in leatherette or bouclé",
      "Full transit safety crating & room-level on site setup",
    ],
    coreMaterial: "Sintered Stone / Marble Slab + Powder Coated Metal",
    finishOptions: "Honed Matte Stone, High Gloss Marble & Brushed Gold",
    hardwareAndFit: "Precision-bolted pedestal assembly & floor level adjustment",
    factoryLeadTime: "3 – 5 Weeks (Import & Install)",
    customSizing: "6 seater, 8 seater & 10 seater luxury dining formats",
    supplyAndInstall:
      "Direct China sourcing, heavy-slab handling & complete on site installation",
    seoDescription:
      "Shop direct China-imported sintered stone and marble dining table sets with luxury chairs, handled from supply to complete on site installation.",
  },
  {
    slug: "imported-designer-chandeliers",
    sku: "SD-IMP-803",
    name: "Direct China-Imported Designer Chandeliers & Cascades",
    groupId: "light-arch",
    sourcingOrigin: "Direct China Import",
    availability: "Direct Import",
    variants: ["Dining Cascade", "Double Height Foyer", "Alabaster Ring"],
    productSummary:
      "Double height optical crystal, alabaster, and fluted glass chandeliers imported directly from China with 220–240V India-compatible drivers.",
    image: "/images/catalog/imports/imported-chandelier.jpg",
    gallery: [
      "/images/catalog/imports/imported-chandelier.jpg",
      "/images/imports/massa-home-carving/massa-home-carving-013.jpg",
      "/images/imports/massa-home-carving/massa-home-carving-016.jpg",
    ],
    highlights: [
      "Double height crystal, alabaster & fluted glass chandeliers imported from China",
      "220–240V India electrical compatibility & warm 3000K dimmable drivers",
      "Structural ceiling reinforcement, rigging & complete on site installation",
    ],
    coreMaterial: "Optical Crystal / Alabaster / Brushed Brass Aluminium",
    finishOptions: "PVD Brushed Gold, Champagne Brass, Smoked & Clear Glass",
    hardwareAndFit: "Heavy duty ceiling anchor plate, steel suspension & dimming driver",
    factoryLeadTime: "2 – 4 Weeks (Supply & Rigging)",
    customSizing: "Dining spans, living lounges & double height foyer cascades",
    supplyAndInstall:
      "Direct China import, driver testing & complete on site ceiling installation",
    seoDescription:
      "Direct China-imported designer chandeliers, double height foyer cascades, and luxury lighting supplied and installed on site by Space Dezain.",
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
      "/images/imports/bm-casa-1/bm-casa-012.jpg",
      "/images/imports/bm-casa-1/bm-casa-014.jpg",
    ],
    highlights: [
      "Curated designer island pendants, bedside wall sconces & 48V magnetic tracks",
      "CRI 90+ warm architectural illumination matched to interior finishes",
      "End to end electrical coordination & complete on site installation",
    ],
    coreMaterial: "Anodized Aluminium + Fluted Glass / Alabaster Diffusers",
    finishOptions: "Matte Black, Satin Brass, Warm Bronze",
    hardwareAndFit: "220–240V isolated LED drivers & flush ceiling canopies",
    factoryLeadTime: "2 – 4 Weeks (Supply & Install)",
    customSizing: "Modular kitchen islands, bedroom sconces & salon stations",
    supplyAndInstall:
      "Direct China import, lux coordination & complete on site electrician fitment",
    seoDescription:
      "Import architectural pendants, designer wall sconces, and magnetic track lights directly from China with full on site installation by Space Dezain.",
  },
  // Exterior Louvers & Facade Cladding
  {
    slug: "wpc-exterior-louver-profiles",
    sku: "SD-LVR-1001",
    name: "Weatherproof WPC Exterior Louver Profiles",
    groupId: "ext-louvers",
    availability: "Ready Stock",
    variants: ["Teak Tone", "Walnut Tone", "Charcoal Slate", "9.5 ft Length"],
    productSummary:
      "Co extruded UV stabilized Wood Polymer Composite (WPC) exterior louver profiles engineered to resist rain, sun fading, termites, and warping on villa facades.",
    image: "/images/new images/03_WPC_exterior_louvers/ALW-401.jpg",
    gallery: [
      "/images/new images/03_WPC_exterior_louvers/ALW-401.jpg",
      "/images/new images/03_WPC_exterior_louvers/ALW-402.jpg",
      "/images/new images/03_WPC_exterior_louvers/ALW-403.jpg",
      "/images/new images/03_WPC_exterior_louvers/ALW-405.jpg",
      "/images/new images/03_WPC_exterior_louvers/ALW-408.jpg",
    ],
    highlights: ["UV shielded co extruded outdoor surface", "100% waterproof & zero termite decay", "Zero annual repainting or polishing"],
    coreMaterial: "Co Extruded WPC (Wood Polymer Composite)",
    finishOptions: "Teak, Walnut, Cedar & Charcoal Woodgrain",
    hardwareAndFit: "Concealed SS clip & aluminium sub frame system",
    factoryLeadTime: "5 – 10 Days",
    customSizing: "Balcony soffits, facades, gates & pergolas",
  },
  {
    slug: "exterior-facade-louver-cladding",
    sku: "SD-LVR-1002",
    name: "Architectural Exterior Facade Louver Cladding",
    groupId: "ext-louvers",
    variants: ["Vertical Fins", "Horizontal Cladding", "With Facade LED"],
    productSummary:
      "Full elevation exterior louver cladding installations bringing warm timber depth, shading comfort, and weatherproof durability to modern homes and commercial buildings.",
    image: "/images/new images/12_Exterior-Louvers/exterior-louvers-01.jpg",
    gallery: [
      "/images/new images/12_Exterior-Louvers/exterior-louvers-01.jpg",
      "/images/new images/12_Exterior-Louvers/exterior-louvers-02.jpg",
      "/images/new images/12_Exterior-Louvers/exterior-louvers-03.jpg",
      "/images/new images/12_Exterior-Louvers/exterior-louvers-04.jpg",
      "/images/new images/12_Exterior-Louvers/exterior-louvers-05.jpg",
    ],
    highlights: ["Architectural sun shading & heat reduction", "Seamless corners & edge capping profiles", "Built for North Indian monsoon & summer"],
    coreMaterial: "Exterior Grade WPC & Coated Aluminium Sub Frame",
    finishOptions: "Natural Teak, Smoked Walnut, Matte Espresso",
    hardwareAndFit: "Galvanized MS/aluminium framing & SS fasteners",
    factoryLeadTime: "10 – 18 Days",
    customSizing: "Double height facades, boundary gates & commercial fronts",
  },
  {
    slug: "interior-slatted-louver-panels",
    sku: "SD-LVR-1003",
    name: "Interior Slatted Louver Partition & Wall Panels",
    groupId: "ext-louvers",
    variants: ["Floor to Ceiling Slat", "Room Divider Screen", "Backlit Feature"],
    productSummary:
      "Precision architectural interior louver slats and vertical screen dividers that zone dining/living areas while keeping light and ventilation open.",
    image: "/images/new images/11_Louver-Panels-Interior/louver-panels-interior-01.jpg",
    gallery: [
      "/images/new images/11_Louver-Panels-Interior/louver-panels-interior-01.jpg",
      "/images/new images/11_Louver-Panels-Interior/louver-panels-interior-02.jpg",
      "/images/new images/11_Louver-Panels-Interior/louver-panels-interior-03.jpg",
      "/images/new images/11_Louver-Panels-Interior/louver-panels-interior-04.jpg",
      "/images/new images/11_Louver-Panels-Interior/louver-panels-interior-05.jpg",
    ],
    highlights: ["Defines open spaces without blocking light", "Clean floor to ceiling anchored slats", "Matches TV units, doors & foyer ceilings"],
    coreMaterial: "HDHMR / WPC Timber Look Louver Profiles",
    finishOptions: "Warm Oak, Walnut, Matte Black & Fluted Teak",
    hardwareAndFit: "Top/bottom concealed aluminium anchor channels",
    factoryLeadTime: "7 – 12 Days",
    customSizing: "Foyers, dining dividers, offices & staircase walls",
  },
  {
    slug: "wide-fluted-architectural-cladding",
    sku: "SD-LVR-1004",
    name: "Wide Format Fluted Architectural Cladding Panels",
    groupId: "ext-louvers",
    variants: ["Bold Rib Profile", "Half Round Flute", "Indoor/Outdoor Rated"],
    productSummary:
      "Architectural wide format fluted cladding panels ideal for statement reception walls, villa entrance porches, double height foyers, and modern facades.",
    image: "/images/new images/13_Fluted-Panels/fluted-panels-01.jpg",
    gallery: [
      "/images/new images/13_Fluted-Panels/fluted-panels-01.jpg",
      "/images/new images/13_Fluted-Panels/fluted-panels-02.jpg",
      "/images/new images/13_Fluted-Panels/fluted-panels-03.jpg",
      "/images/new images/13_Fluted-Panels/fluted-panels-04.jpg",
      "/images/new images/13_Fluted-Panels/fluted-panels-05.jpg",
    ],
    highlights: ["Deep architectural shadow line geometry", "Zero warping & easy dry wipe upkeep", "Suitable for indoor lobbies & sheltered exteriors"],
    coreMaterial: "High Density WPC / Composite Cladding",
    finishOptions: "Natural Teak, Walnut, Charcoal & Sand Beige",
    hardwareAndFit: "Interlocking tongue and groove dry fix system",
    factoryLeadTime: "6 – 12 Days",
    customSizing: "Full height wall elevations & soffit panels",
  },
  {
    slug: "wpc-soffit-ceiling-panels",
    sku: "SD-LVR-1005",
    name: "WPC Soffit Ceiling Panels (Balcony, Porch & Overhangs)",
    groupId: "ext-louvers",
    availability: "Ready Stock",
    variants: ["Warm Teak Soffit", "Walnut Groove", "Charcoal Slate", "With Linear LED"],
    productSummary:
      "Interlocking weatherproof WPC soffit ceiling panels engineered for balcony ceilings, entrance porch overhangs, terrace eaves, and covered corridors, delivering a seamless warm wood ceiling with zero termite or dampness issues.",
    image: "/images/wall-paneling/exterior-louvers/exterior-louvers-06.jpg",
    gallery: [
      "/images/wall-paneling/exterior-louvers/exterior-louvers-06.jpg",
      "/images/wall-paneling/exterior-louvers/exterior-louvers-07.jpg",
      "/images/wall-paneling/exterior-louvers/exterior-louvers-08.jpg",
      "/images/wall-paneling/exterior-louvers/exterior-louvers-09.jpg",
      "/images/wall-paneling/exterior-louvers/exterior-louvers-10.jpg",
    ],
    highlights: ["Moisture- & humidity-proof outdoor ceiling finish", "Flush tongue and groove joints hide fasteners", "Ready for recessed COB spots & linear LED strips"],
    coreMaterial: "UV Stabilized Cellular WPC Soffit Board",
    finishOptions: "Teak, Golden Oak, Smoked Walnut & Matte Charcoal",
    hardwareAndFit: "Aluminium grid framing & concealed SS starter clips",
    factoryLeadTime: "6 – 12 Days",
    customSizing: "Balcony soffits, porch ceilings, eaves & entrance canopies",
  },
  // Office Furniture (12 Complete Commercial SKUs)
  {
    slug: "office-table-series",
    sku: "SD-OFF-901",
    name: "Executive & Modular Office Table",
    groupId: "office-tables",
    variants: ["5 ft Manager Desk", "6 ft Executive", "8 ft Director L-Table"],
    productSummary:
      "Heavy duty executive and modular office tables engineered with scratch resistant laminate/veneer tops, side credenza returns, and concealed IT cable grommets.",
    image: "/images/catalog/office-furniture/ceo-executive-table-walnut-marble.webp",
    gallery: [
      "/images/catalog/office-furniture/ceo-executive-table-walnut-marble.webp",
      "/images/catalog/office-furniture/md-executive-desk-ivory-marble.webp",
      "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_05.jpg",
      "/images/catalog/office-furniture/office-table-04.jpg",
    ],
    highlights: ["Integrated flip top power & LAN raceway", "Side return storage & lockable drawer", "Durable commercial matte laminate/veneer"],
    coreMaterial: "Calibrated HDHMR / Pre Lam Board + Steel Frame",
    finishOptions: "Walnut, Teak, Matte Charcoal & Warm Grey",
    hardwareAndFit: "Soft close channels & heavy duty cable trays",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "Cabin desks, L shaped suites & linear work bays",
  },
  {
    slug: "corporate-conference-table",
    sku: "SD-OFF-902",
    name: "Corporate Conference Table",
    groupId: "office-tables",
    variants: ["6 Seater", "8 Seater", "10 Seater", "12 Seater Boardroom"],
    productSummary:
      "Boardroom conference tables featuring sleek walnut veneer and stone inlay tops, recessed brushed brass power/HDMI pop up boxes, and sturdy pedestal bases.",
    image: "/images/catalog/office-furniture/conference-table.jpg",
    gallery: [
      "/images/catalog/office-furniture/conference-table.jpg",
      "/images/catalog/office-furniture/conference-table-04.jpg",
      "/images/catalog/office-furniture/conference-table-05.jpg",
    ],
    highlights: ["Recessed power, USB & HDMI pop up boxes", "Seamless cable routing through pedestal legs", "Matches acoustic boardroom wall paneling"],
    coreMaterial: "BWP/HDHMR Core + Natural Veneer / Quartz Inlay",
    finishOptions: "Natural Walnut, Smoked Oak & Matte Stone",
    hardwareAndFit: "Concealed steel under-frame & pop up data modules",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "6 seater to 16 seater corporate boardrooms",
  },
  {
    slug: "office-partitions",
    sku: "SD-OFF-903",
    name: "Acoustic Glass & Modular Office Partitions",
    groupId: "office-partitions",
    variants: ["Full Height Glass Cabin", "Fluted Privacy Glass", "Workstation Divider"],
    productSummary:
      "Slim matte black aluminium double glazed acoustic cabin partitions and fabric desk dividers delivering visual openness with sound privacy.",
    image: "/images/catalog/office-furniture/office-partitions.jpg",
    gallery: [
      "/images/catalog/office-furniture/office-partitions.jpg",
      "/images/commercial-and-office/executive-office-cabin-glass-partition.jpg",
    ],
    highlights: ["Ultra-slim powder coated aluminium frame", "Clear, frosted & fluted toughened glazing", "Acoustic perimeter gasket sealing"],
    coreMaterial: "Aluminium Profile + Toughened Acoustic Glass",
    finishOptions: "Matte Black, Anodized Grey & Champagne",
    hardwareAndFit: "Floor-spring / patch-fit door hardware & acoustic seals",
    factoryLeadTime: "12 – 20 Days",
    customSizing: "Executive cabins, meeting pods & open workstations",
  },
  {
    slug: "director-executive-chairs",
    sku: "SD-OFF-904",
    name: "Director & Executive Office Chairs",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["High Back Director", "Mid-Back Executive", "Leatherette / Tan"],
    productSummary:
      "Plush high back director and executive revolving chairs crafted with ergonomic lumbar cushioning, multi-lock tilt synchro mechanism, and heavy duty chrome/alloy bases.",
    image: "/images/new images/02_executive_chairs/REL-011.jpg",
    gallery: [
      "/images/new images/02_executive_chairs/REL-011.jpg",
      "/images/new images/02_executive_chairs/REL-012.jpg",
      "/images/new images/02_executive_chairs/REL-014.jpg",
      "/images/new images/02_executive_chairs/REL-015.jpg",
      "/images/new images/02_executive_chairs/REL-019.jpg",
    ],
    highlights: ["Contoured high back lumbar support", "Class-4 hydraulic gas lift & tilt lock", "Premium stitched leatherette upholstery"],
    coreMaterial: "Steel Frame + Moulded HR Foam + Leatherette",
    finishOptions: "Black, Tan, Espresso & Cognac",
    hardwareAndFit: "Heavy chrome/aluminium 5-star caster base",
    factoryLeadTime: "3 – 7 Days",
    customSizing: "Bulk corporate & single director cabin orders",
  },
  {
    slug: "visitor-office-chairs",
    sku: "SD-OFF-905",
    name: "Visitor & Client Cabin Chairs",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["Cantilever Chrome", "4-Leg Sled", "Padded Armrest"],
    productSummary:
      "Comfortable client-facing visitor chairs on sturdy cantilever chrome or sled steel frames designed for executive cabins, clinics, and consultation desks.",
    image: "/images/new images/03_visitor_chairs/REL-1315.jpg",
    gallery: [
      "/images/new images/03_visitor_chairs/REL-1315.jpg",
      "/images/new images/03_visitor_chairs/REL-1317.jpg",
      "/images/new images/03_visitor_chairs/REL-1329.jpg",
      "/images/catalog/office-furniture/visitor-chair-04.jpg",
      "/images/catalog/office-furniture/visitor-chair-05.jpg",
    ],
    highlights: ["Balanced bounce cantilever frame comfort", "Easy clean leatherette & breathable upholstery", "Scratch-safe floor glide protectors"],
    coreMaterial: "Chrome-Plated Tubular Steel + Moulded Cushion",
    finishOptions: "Matte Black, Charcoal & Warm Brown",
    hardwareAndFit: "Reinforced weld frame with non slip glides",
    factoryLeadTime: "3 – 7 Days",
    customSizing: "Pairs cleanly with director desks & meeting rooms",
  },
  {
    slug: "workstation-chairs",
    sku: "SD-OFF-906",
    name: "Ergonomic Workstation Chairs",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["Mid-Back Task", "3D Armrest", "Bulk Team Pack"],
    productSummary:
      "Long-hour ergonomic workstation task chairs engineered for IT teams, corporate staff bays, and home offices with synchronized tilt and height-adjustable lumbar.",
    image: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_02.jpg",
    gallery: [
      "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_02.jpg",
      "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_03.jpg",
      "/images/catalog/office-furniture/workstation-chair-03.jpg",
      "/images/catalog/office-furniture/workstation-chair-04.jpg",
      "/images/catalog/office-furniture/workstation-chair-05.jpg",
    ],
    highlights: ["Designed for 8+ hour desk posture support", "Smooth height, tilt & armrest adjustability", "Silent PU casters safe for wooden/tile floors"],
    coreMaterial: "Reinforced Nylon Frame + Breathable Fabric/Foam",
    finishOptions: "Charcoal Black, Slate Grey & Accent Options",
    hardwareAndFit: "BIFMA-grade pneumatic lift & nylon base",
    factoryLeadTime: "4 – 10 Days",
    customSizing: "Available for single desks or 50+ seat offices",
  },
  {
    slug: "official-sofa-sets",
    sku: "SD-OFF-907",
    name: "Official Lounge & Executive Sofa Sets",
    groupId: "office-seating",
    variants: ["3 Seater Lounge", "3+1+1 Cabin Set", "Modular Reception"],
    productSummary:
      "Structured corporate sofa sets crafted for reception lobbies, director waiting lounges, and executive cabins with firm commercial cushions and durable upholstery.",
    image: "/images/new images/01_sofas/REL-2504.jpg",
    gallery: [
      "/images/new images/01_sofas/REL-2504.jpg",
      "/images/new images/01_sofas/REL-2505.jpg",
      "/images/new images/01_sofas/REL-2506.jpg",
    ],
    highlights: ["High density firm cushions for corporate posture", "Stain resistant commercial leatherette/fabric", "Clean architectural metal/wooden leg bases"],
    coreMaterial: "Hardwood / Steel Frame + HR Foam + Leatherette",
    finishOptions: "Charcoal, Tan, Navy, Ivory & Espresso",
    hardwareAndFit: "Heavy duty webbing & commercial floor glides",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "2 seater, 3 seater & full 3+1+1 lounge sets",
  },
  {
    slug: "reception-tables",
    sku: "SD-OFF-908",
    name: "Commercial Reception Tables & Desks",
    groupId: "office-tables",
    variants: ["6 ft Compact Desk", "8 ft Curved Fluted", "10 ft Corporate Lobby"],
    productSummary:
      "Statement reception desks uniting fluted walnut wood, veined marble/quartz fronts, brushed brass trims, and recessed 3000K LED plinth lighting.",
    image: "/images/catalog/office-furniture/reception-table.jpg",
    gallery: [
      "/images/catalog/office-furniture/reception-table.jpg",
      "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_04.jpg",
      "/images/catalog/office-furniture/reception-table-03.jpg",
      "/images/catalog/office-furniture/reception-table-04.jpg",
      "/images/catalog/office-furniture/reception-table-05.jpg",
    ],
    highlights: ["Sculpted fluted front with warm plinth LED", "Concealed monitor, CPU & wire raceways", "Lockable cash/document storage drawers"],
    coreMaterial: "BWP/HDHMR + Fluted WPC + Quartz/Marble Top",
    finishOptions: "Walnut Fluted, White Marble, Matte Black & Brass",
    hardwareAndFit: "Soft close drawers & hidden cable management",
    factoryLeadTime: "14 – 22 Days",
    customSizing: "Clinics, salons, corporate offices & hotel lobbies",
  },
  {
    slug: "reception-bench-series",
    sku: "SD-OFF-909",
    name: "Reception Waiting Bench Series",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["2 Seater Bench", "3 Seater Beam", "4 Seater Waiting"],
    productSummary:
      "Heavy duty multi-seater waiting benches designed for corporate receptions, hospitals, clinics, banks, and institutional waiting halls.",
    image: "/images/new images/06_waiting_benches/REL-2531.jpg",
    gallery: [
      "/images/new images/06_waiting_benches/REL-2531.jpg",
      "/images/new images/06_waiting_benches/REL-2532.jpg",
      "/images/new images/06_waiting_benches/REL-2533.jpg",
    ],
    highlights: ["Heavy gauge steel beam & chrome legs", "Cushioned or perforated easy-sanitize options", "Built for high traffic daily waiting areas"],
    coreMaterial: "Powder Coated Steel Beam + Chrome / PU Pads",
    finishOptions: "Black, Silver Chrome & Upholstered Pads",
    hardwareAndFit: "Anti skid adjustable leveller feet",
    factoryLeadTime: "4 – 10 Days",
    customSizing: "2 seater, 3 seater & 4 seater lobby configurations",
  },
  {
    slug: "mesh-series-chairs",
    sku: "SD-OFF-910",
    name: "Ergonomic Mesh Series Chairs",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["High Back + Headrest", "Mid-Back Mesh", "Adjustable Lumbar"],
    productSummary:
      "Breathable high back and mid-back mesh series chairs engineered for cool airflow, contoured lumbar support, 3D armrests, and all-day desk comfort.",
    image: "/images/catalog/office-furniture/mesh-series-chair.jpg",
    gallery: [
      "/images/catalog/office-furniture/mesh-series-chair.jpg",
      "/images/new images/03_visitor_chairs/REL-1331.jpg",
      "/images/new images/03_visitor_chairs/REL-1334.jpg",
      "/images/catalog/office-furniture/mesh-series-chair-04.jpg",
      "/images/catalog/office-furniture/mesh-series-chair-05.jpg",
    ],
    highlights: ["Breathable tension-mesh cool backrest", "Adjustable headrest & lumbar pad support", "Synchronized multi-angle tilt lock"],
    coreMaterial: "Reinforced Nylon Spine + Breathable Mesh + Chrome Base",
    finishOptions: "All Black, Grey Mesh & White/Black Frame",
    hardwareAndFit: "Smooth 360° dual-wheel PU casters",
    factoryLeadTime: "3 – 7 Days",
    customSizing: "Individual cabins to full corporate floor rollouts",
  },
  {
    slug: "office-cafe-stool-series",
    sku: "SD-OFF-911",
    name: "Office & Café Stool Series",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["Breakout Chair", "High Bar Stool", "Pantry Seating"],
    productSummary:
      "Contemporary café chairs and breakout stools designed for office pantries, cafeteria zones, studio counters, and casual collaborative corners.",
    image: "/images/catalog/office-furniture/bar_and_counter_stool-01.jpg",
    gallery: [
      "/images/catalog/office-furniture/bar_and_counter_stool-01.jpg",
      "/images/catalog/office-furniture/bar_and_counter_stool-02.jpg",
    ],
    highlights: ["Lightweight stackable & easy clean shells", "Sturdy metal & wooden leg finishes", "Ideal for breakout zones, cafés & showrooms"],
    coreMaterial: "Moulded Shell / Upholstered Seat + Steel/Wood Legs",
    finishOptions: "Matte Black, Mustard, Olive, Grey & Oak",
    hardwareAndFit: "Reinforced cross-brace & silent floor caps",
    factoryLeadTime: "4 – 10 Days",
    customSizing: "Standard dining height & high counter bar stools",
  },
  {
    slug: "meeting-huddle-table",
    sku: "SD-OFF-912",
    name: "Compact Meeting & Huddle Table",
    groupId: "office-tables",
    variants: ["4 Seater Round", "4 Seater Rectangular", "6 Seater Discussion"],
    productSummary:
      "Versatile 4- to 6 seater meeting and discussion tables built for quick team huddles, client consultation pods, and breakout collaboration rooms.",
    image: "/images/catalog/office-furniture/meeting-table-03.jpg",
    gallery: [
      "/images/catalog/office-furniture/meeting-table-03.jpg",
      "/images/catalog/office-furniture/meeting-table-04.jpg",
      "/images/catalog/office-furniture/meeting-table-05.jpg",
    ],
    highlights: ["Space smart circular & rectangular footprints", "Scratch- and coffee-stain-resistant tabletop", "Matches workstation & lounge finishes"],
    coreMaterial: "Pre Lam HDHMR / Veneer Top + Powder Coated Base",
    finishOptions: "Oak, Walnut, Matte White & Charcoal",
    hardwareAndFit: "Stable weighted base with floor levellers",
    factoryLeadTime: "8 – 14 Days",
    customSizing: "3 ft round pods up to 6 seater discussion rooms",
  },
  {
    slug: "modular-corner-sofa",
    sku: "SD-OFF-913",
    name: "Executive Cabin Lounge Sofa",
    groupId: "office-seating",
    variants: ["2 Seater Cabin", "3 Seater Lounge", "Corner L-Module"],
    productSummary:
      "Tailored executive cabin and waiting-lounge sofa built on solid hardwood framing with high density posture cushions and commercial upholstery.",
    image: "/images/new images/01_sofas/REL-2507.jpg",
    gallery: [
      "/images/new images/01_sofas/REL-2507.jpg",
    ],
    highlights: ["Compact footprint for director cabins", "High-resilience firm corporate foam", "Easy-wipe leatherette & linen options"],
    coreMaterial: "Kiln-Dried Hardwood + HR Foam",
    finishOptions: "Tan, Charcoal, Slate & Espresso",
    hardwareAndFit: "Powder coated metal legs with floor glides",
    factoryLeadTime: "10 – 16 Days",
    customSizing: "2 seater, 3 seater & modular corner bays",
  },
  {
    slug: "lobby-waiting-seating",
    sku: "SD-OFF-914",
    name: "Corporate Lobby Waiting Bench",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["3 Seater Cushioned", "4 Seater Beam", "With Side Table"],
    productSummary:
      "Commercial grade lobby waiting beam seating engineered for corporate receptions, clinics, banks, and high traffic visitor lounges.",
    image: "/images/new images/06_waiting_benches/REL-2534.jpg",
    gallery: [
      "/images/new images/06_waiting_benches/REL-2534.jpg",
      "/images/new images/06_waiting_benches/REL-2535.jpg",
    ],
    highlights: ["Heavy duty tubular steel beam frame", "Sanitizable padded seat & back cushions", "Zero-wobble adjustable floor levellers"],
    coreMaterial: "Powder Coated Steel + PU Cushion Pads",
    finishOptions: "Charcoal, Black, Chrome & Tan",
    hardwareAndFit: "Reinforced steel cross-beam assembly",
    factoryLeadTime: "4 – 10 Days",
    customSizing: "3 seater, 4 seater & back-to-back lobby rows",
  },
  {
    slug: "fluted-glass-cabin-partitions",
    sku: "SD-OFF-915",
    name: "Fluted Glass Executive Cabin Partition",
    groupId: "office-partitions",
    variants: ["Full Height Fluted", "Brushed Bronze Frame", "With Acoustic Door"],
    productSummary:
      "Floor to ceiling fluted clear-glass cabin partition framed in ultra-slim brushed bronze aluminium with matching full height acoustic glass door.",
    image: "/images/catalog/office-furniture/office-partition-03.jpg",
    gallery: ["/images/catalog/office-furniture/office-partition-03.jpg"],
    highlights: ["Daylight transmission with visual privacy", "Ultra-slim 25mm anodized aluminium profile", "Integrated acoustic sweep door seal"],
    coreMaterial: "Aluminium Slim Profile + 12mm Fluted Glass",
    finishOptions: "Brushed Bronze, Matte Black & Champagne",
    hardwareAndFit: "Concealed hydraulic patch-fit door hinges",
    factoryLeadTime: "12 – 18 Days",
    customSizing: "Custom measured to floor to ceiling slab height",
  },
  {
    slug: "acoustic-desk-dividers",
    sku: "SD-OFF-916",
    name: "Acoustic Fabric Workstation Dividers",
    groupId: "office-partitions",
    variants: ["Linear Desk Screen", "Clamp-On Panel", "Pin-Board Felt"],
    productSummary:
      "Sound absorbing woven fabric desk divider screens mounted cleanly between dual workstations to reduce ambient office chatter.",
    image: "/images/catalog/office-furniture/office-partition-04.jpg",
    gallery: ["/images/catalog/office-furniture/office-partition-04.jpg"],
    highlights: ["NRC acoustic PET/fabric noise dampening", "Zero-drill clamp brackets for desks", "Doubles as pin-up workstation board"],
    coreMaterial: "Acoustic PET Core + Woven Fabric + Aluminium Trim",
    finishOptions: "Charcoal, Muted Sage, Slate & Warm Grey",
    hardwareAndFit: "Matte black clamp-on desk brackets",
    factoryLeadTime: "7 – 12 Days",
    customSizing: "1200mm to 1800mm workstation bays",
  },
  {
    slug: "slatted-walnut-room-dividers",
    sku: "SD-OFF-917",
    name: "Slatted Walnut Office Divider Screen",
    groupId: "office-partitions",
    variants: ["Floor to Ceiling Slat", "Half-Height Louver", "Reception Screen"],
    productSummary:
      "Architectural slatted walnut louver partition anchored by slim black rails, zoning reception lobbies and meeting pods while keeping airflow open.",
    image: "/images/catalog/office-furniture/office-partition-05.jpg",
    gallery: ["/images/catalog/office-furniture/office-partition-05.jpg"],
    highlights: ["Warm walnut vertical louver rhythm", "Slim ceiling-to-floor steel anchor rails", "Ideal for reception & meeting zones"],
    coreMaterial: "HDHMR / WPC Walnut Louvers + MS Rail",
    finishOptions: "Natural Walnut, Smoked Oak & Teak",
    hardwareAndFit: "Concealed top & bottom floor anchor channels",
    factoryLeadTime: "10 – 15 Days",
    customSizing: "Custom width & ceiling height modules",
  },
  {
    slug: "breakout-cafe-chairs",
    sku: "SD-OFF-918",
    name: "Breakout & Pantry Café Chair",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["Single Molded Shell", "Stackable 4-Pack", "Black / Oak Legs"],
    productSummary:
      "Ergonomic breakout and cafeteria chairs crafted for office pantries, collaboration corners, and casual client meeting zones.",
    image: "/images/catalog/office-furniture/cafe_chair-01.jpg",
    gallery: [
      "/images/catalog/office-furniture/cafe_chair-01.jpg",
      "/images/catalog/office-furniture/cafe_chair-02.jpg",
      "/images/catalog/office-furniture/cafe_chair-03.jpg",
      "/images/catalog/office-furniture/cafe_chair-05.jpg",
      "/images/new images/04_cafe_chairs/REL-1809.jpg",
    ],
    highlights: ["Lightweight stackable commercial shell", "Easy-wipe spill-resistant finish", "Sturdy powder coated steel legs"],
    coreMaterial: "Moulded Shell + Tubular Steel Frame",
    finishOptions: "Matte Black, Olive, Mustard & Slate",
    hardwareAndFit: "Non marking floor glider caps",
    factoryLeadTime: "4 – 8 Days",
    customSizing: "Standard pantry & café dining height",
  },
  {
    slug: "pantry-bar-stools",
    sku: "SD-OFF-919",
    name: "High Counter & Pantry Bar Stool",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["Fixed High Stool", "Height Adjustable", "With Backrest"],
    productSummary:
      "Sleek high counter bar stools with integrated footrests tailored for office coffee bars, island counters, and studio collaboration tables.",
    image: "/images/catalog/office-furniture/bar_and_counter_stool-03.jpg",
    gallery: ["/images/catalog/office-furniture/bar_and_counter_stool-03.jpg"],
    highlights: ["Integrated welded footrest ring", "Contoured posture seat pan", "Scratch resistant matte leg finish"],
    coreMaterial: "Steel Frame + Moulded / Upholstered Seat",
    finishOptions: "Charcoal, Tan, Matte Black & Chrome",
    hardwareAndFit: "Anti skid base ring & floor protectors",
    factoryLeadTime: "4 – 8 Days",
    customSizing: "26\" counter & 30\" bar counter heights",
  },
  {
    slug: "collaborative-lounge-stools",
    sku: "SD-OFF-920",
    name: "Collaborative Studio Lounge Chair",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["Low Lounge", "Cafeteria Armchair", "Breakout Set"],
    productSummary:
      "Contemporary cushioned breakout lounge chairs designed for informal brainstorming pods, studio corners, and modern office cafeterias.",
    image: "/images/catalog/office-furniture/lounge_chair-01.jpg",
    gallery: [
      "/images/catalog/office-furniture/lounge_chair-01.jpg",
      "/images/catalog/office-furniture/lounge_chair-04.jpg",
      "/images/new images/04_cafe_chairs/REL-1812.jpg",
    ],
    highlights: ["Wide cushioned shell comfort", "Compact footprint for breakout pods", "Commercial grade stain-shield fabric"],
    coreMaterial: "Moulded Cushion Shell + Powder Coated Legs",
    finishOptions: "Warm Grey, Mustard, Olive & Charcoal",
    hardwareAndFit: "Reinforced cross-frame with floor glides",
    factoryLeadTime: "4 – 10 Days",
    customSizing: "Pair with huddle & café tables",
  },
  {
    slug: "designer-puff-chairs",
    sku: "SD-OFF-921",
    name: "Designer Puff Chair & Pouf Ottoman",
    groupId: "office-seating",
    availability: "Ready Stock",
    variants: ["Bouclé Pleated Puff", "Velvet Brass-Base Pouf", "Leatherette Low Ottoman"],
    productSummary:
      "Plush upholstered puff chairs and round pouf ottomans tailored for office lounges, reception waiting zones, studio cafés, and modern breakout corners.",
    image: "/images/catalog/office-furniture/puff-chairs-trio.webp",
    gallery: [
      "/images/catalog/office-furniture/puff-chairs-trio.webp",
      "/images/catalog/office-furniture/puff-chairs-ribbed-collection.webp",
    ],
    highlights: ["High density resilient HR foam core", "Stain resistant bouclé, velvet & leatherette options", "Lightweight & easy to rearrange for breakout zones"],
    coreMaterial: "Hardwood/Plywood Core + HR Foam Upholstery",
    finishOptions: "Cream Bouclé, Deep Plum Velvet, Taupe & Mustard",
    hardwareAndFit: "Concealed brushed brass plinth ring & floor glides",
    factoryLeadTime: "5 – 10 Days",
    customSizing: "Single poufs or coordinated 3 piece lounge sets",
  },
];

const GROUP_LOOKUP = new Map(CATALOG_ITEMS.map((g) => [g.id, g]));

export const PRODUCT_ITEMS: ProductDetailItem[] = RAW_PRODUCT_SEEDS.map((seed) => {
  const group = GROUP_LOOKUP.get(seed.groupId)!;
  const categorySlug = CATEGORY_TO_SLUG[group.category];
  const origin: SourcingOrigin = seed.sourcingOrigin ?? "In House Plant";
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
        "In house plant production & complete on site installation",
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
      `${seed.name} manufactured & supplied by Space Dezain (${seed.coreMaterial}, ${seed.finishOptions}). Direct factory pricing with single window installation.`,
    keywords: [
      seed.name,
      group.category,
      group.subGroup,
      seed.coreMaterial,
      ...(origin === "Direct China Import"
        ? ["direct China import", "imported designer lighting furniture", "on site installation"]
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
