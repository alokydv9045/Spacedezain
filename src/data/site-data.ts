export type ServiceGroup =
  | "Modular & Furniture"
  | "Turnkey Residential"
  | "Commercial & Civil"
  | "Surfaces & Exterior";

export interface ServiceItem {
  slug: string;
  title: string;
  group: ServiceGroup;
  shortDesc: string;
  overview: string;
  image: string;
  priceRange: string;
  timeline: string;
  subServices: string[];
  deliverables: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Residential" | "Modular Kitchen" | "Commercial" | "Turnkey & Exterior";
  style: "Modern" | "Contemporary" | "Classic" | "Minimalist";
  scopeLabel: string;
  bhkOrArea: string;
  duration: string;
  budgetRange: string;
  image: string;
  beforeImage?: string;
  summary: string;
  challenge: string;
  solution: string;
  materials: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export const HERO_BACKGROUND = {
  src: "/images/hero/Warm Modern Luxury Living Room.png",
  alt: "Warm modern luxury living room by Space Dezain featuring WPC fluted wall paneling, backlit display shelving, gold-veined marble wall, custom sofa, and recessed track lighting",
} as const;

export const HOMEPAGE_HIGHLIGHTS = [
  {
    title: "15 years",
    text: "Industry experience",
  },
  {
    title: "In-house plant",
    text: "Kitchens, wardrobes, furniture",
  },
  {
    title: "Single window",
    text: "Design to execution",
  },
] as const;

export const HOMEPAGE_WHAT_WE_DO = [
  {
    slug: "modular-kitchen-design",
    href: "/products/modular-kitchens-wardrobes",
    title: "Modular kitchens",
    description: "Built in our own plant.",
    image: "/images/kitchen-greige-led.png",
    catalogFilter: "Modular Kitchens & Wardrobes",
  },
  {
    slug: "bedroom-interior-design",
    href: "/products/modular-kitchens-wardrobes",
    title: "Wardrobes",
    description: "Made to fit your room.",
    image: "/images/master-suite-marble.png",
    catalogFilter: "Modular Kitchens & Wardrobes",
  },
  {
    slug: "full-house-interior-design",
    href: "/products/furniture",
    title: "Custom furniture",
    description: "Full custom pieces, factory direct.",
    image: "/images/hero/Warm Modern Luxury Living Room.png",
    catalogFilter: "Furniture",
  },
  {
    slug: "full-house-interior-design",
    href: "/products/wall-paneling",
    title: "Wall paneling and ceilings",
    description: "A wide choice of materials.",
    image: "/images/bedroom-tufted-chandelier.png",
    catalogFilter: "Wall Paneling & Luxury Paneling",
  },
  {
    slug: "turnkey-interior-design",
    href: "/products/flooring-and-surfaces",
    title: "Flooring",
    description: "Options for every space.",
    image: "/images/salon-brass-led.png",
    catalogFilter: "Flooring & Surfaces",
  },
  {
    slug: "turnkey-interior-design",
    href: "/services/turnkey-interior-design",
    title: "Exterior elevations",
    description: "A finished look from outside.",
    image: "/images/studio-office-fluted.png",
    catalogFilter: "Doors & Windows",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "turnkey-interior-design",
    title: "Turnkey Interior Design & Construction",
    group: "Turnkey Residential",
    shortDesc:
      "End-to-end plot-to-key execution led by in-house civil engineers, designers, and our own plant.",
    overview:
      "Complete turnkey interior design and civil construction under a single window—from structural layout, masonry, MEP, and exterior elevations to flooring, ceilings, doors/windows, and factory-built kitchens, wardrobes, and custom furniture.",
    image: "/images/hero/Warm Modern Luxury Living Room.png",
    priceRange: "Single-Window Turnkey",
    timeline: "6 – 16 Weeks",
    subServices: [
      "Civil Structure, Masonry, Plumbing & Electrical Execution",
      "Exterior Elevations, Facade Louvers & Architectural Glazing",
      "3D Interior Visualization & Complete Working Drawings",
      "Factory-Manufactured Kitchens, Wardrobes & Furniture",
    ],
    deliverables: [
      "Dedicated In-House Civil Engineer + Interior Designer Pair",
      "Zero Middleman Commissions — Direct Manufacturer Pricing",
      "Coordinated Milestone Schedule from Bare Shell to Handover",
      "Single-Point Accountability Across Civil & Interiors",
    ],
    seoTitle: "Turnkey Interior Design & Construction Firm — Single-Window Execution",
    seoDescription:
      "Complete turnkey interior design & construction backed by 15 years experience, in-house civil engineers & designers, and direct factory manufacturing.",
    keywords: [
      "turnkey interior design and construction",
      "home construction and interior company",
      "single window turnkey interiors",
      "exterior elevation and civil contractors",
    ],
  },
  {
    slug: "full-house-interior-design",
    title: "Full House Interior Design",
    group: "Turnkey Residential",
    shortDesc:
      "Complete residence interiors spanning living room, dining, bedrooms, ceilings, walls & furnishings.",
    overview:
      "Cohesive full-home design and execution across apartments, villas, and independent floors—combining bespoke sofas, beds, dining tables, wardrobes, WPC/marble wall paneling, gypsum cove ceilings, SPC/marble flooring, lighting, and custom drapes.",
    image: "/images/master-suite-marble.png",
    priceRange: "Factory Direct",
    timeline: "5 – 10 Weeks",
    subServices: [
      "Living Room, Dining & Foyer Interior Architecture",
      "Master Suite, Kids' Room & Study Furniture",
      "Wall Paneling, False Ceilings & Italian/SPC Flooring",
      "Architectural Lighting, Curtains, Blinds & Soft Furnishings",
    ],
    deliverables: [
      "Full 3D Renders & Room-by-Room Material Boards",
      "Factory-Built Custom Furniture Proportioned to Plan",
      "Clean On-Site False Ceiling, Electrical & Painting Execution",
      "Zero Vendor Markups Across 7 Product Categories",
    ],
    seoTitle: "Full House Interior Design — Factory-Built Furniture & Turnkey Finish",
    seoDescription:
      "Design and furnish your entire 2BHK, 3BHK, or independent villa with Space Dezain's in-house designers and direct manufacturing plant.",
    keywords: [
      "full house interior design",
      "complete home interior designer",
      "villa and apartment turnkey interiors",
      "factory custom home furniture",
    ],
  },
  {
    slug: "bedroom-interior-design",
    title: "Bedroom Interior Design",
    group: "Modular & Furniture",
    shortDesc:
      "Master & kids' bedrooms with hydraulic beds, custom wardrobes, acoustic paneling & cove lighting.",
    overview:
      "Peaceful, storage-rich bedrooms crafted under one roof: custom hydraulic king/queen beds, cushioned or backlit onyx headboards, floor-to-ceiling hinged or sliding wardrobes, walk-in closets, dressing consoles, wooden flooring, and warm 3000K lighting.",
    image: "/images/bedroom-tufted-chandelier.png",
    priceRange: "Factory Direct",
    timeline: "3 – 5 Weeks",
    subServices: [
      "King & Queen Hydraulic Storage Beds & Headboards",
      "Hinged, Sliding & Glass-Profile Wardrobes with Lofts",
      "Walk-In Closet Systems & Internal Drawer Organizers",
      "Upholstered Headboards, WPC Louvers & Blackout Drapes",
    ],
    deliverables: [
      "Millimeter-Accurate Site Measurement & Ergonomics",
      "Moisture-Safe BWP 710 Plywood & HDHMR Carcasses",
      "Dressing Units, Bedside Tables & Study Corners",
      "Warm Cove Ceiling & Motorized Curtain Track Prep",
    ],
    seoTitle: "Bedroom Interior Design — Hydraulic Beds, Wardrobes & Walk-In Closets",
    seoDescription:
      "Bespoke master bedroom and kids' room interiors with plant-made hydraulic beds, sliding wardrobes, acoustic headboards, and cove lighting.",
    keywords: [
      "bedroom interior design",
      "master bedroom wardrobe and bed",
      "walk in closet interior designer",
      "hydraulic storage bed manufacturer",
    ],
  },
  {
    slug: "modular-kitchen-design",
    title: "Modular Kitchen Design",
    group: "Modular & Furniture",
    shortDesc:
      "Straight, L-shaped, U-shaped, parallel & island kitchens fabricated in our own plant.",
    overview:
      "Automated factory fabrication on calibrated BWP 710 marine plywood and HDHMR cores—featuring high-gloss acrylic, multi-coat dust-free PU paint, membrane, laminate, and aluminium glass-profile shutters built directly in our manufacturing plant.",
    image: "/images/kitchen-greige-led.png",
    priceRange: "Factory Direct",
    timeline: "25 – 35 Days",
    subServices: [
      "Straight, L-Shaped, U-Shaped, Parallel & Island Layouts",
      "Acrylic, PU-Painted, Membrane, Laminate & Glass Shutters",
      "Tandem Drawers, Tall Pull-Out Pantries & Corner Carousels",
      "Quartz, Granite & Sintered Stone Countertop Fabrication",
    ],
    deliverables: [
      "Zero-Bubble CNC Edge-Banding & Precision Drilling",
      "Factory Inspection Before Dispatch",
      "Direct Manufacturer Pricing — No Dealer Commission",
      "Professional Installation by Plant Technicians",
    ],
    seoTitle: "Modular Kitchen Design & Factory Manufacturer — Zero Middlemen",
    seoDescription:
      "Plant-manufactured L-shaped, U-shaped, parallel & island modular kitchens with acrylic, PU & glass-profile shutters at factory-direct pricing.",
    keywords: [
      "modular kitchen design",
      "in-house modular kitchen factory",
      "L shaped and island modular kitchen",
      "BWP plywood HDHMR kitchen cabinets",
    ],
  },
  {
    slug: "kitchen-design-services",
    title: "Kitchen Design Services",
    group: "Surfaces & Exterior",
    shortDesc:
      "End-to-end kitchen civil, plumbing, electrical, countertops, backsplash & built-in appliance integration.",
    overview:
      "Beyond cabinets: our civil engineers and kitchen specialists handle complete kitchen renovation and civil prep—plumbing lines, concealed electrical load distribution for chimneys/hobs/ovens, utility sinks, dado tiling, flooring, and lighting.",
    image: "/images/kitchen-teal-brass.png",
    priceRange: "Custom Scope",
    timeline: "3 – 5 Weeks",
    subServices: [
      "Work-Triangle Ergonomic Layout & Civil Wall Alterations",
      "Concealed Plumbing, Chimney Ducting & Electrical Load Prep",
      "Built-In Hob, Chimney, Dishwasher & Tall Appliance Units",
      "Subway/Mosaic Backsplash, Utility Area & Task LED Lighting",
    ],
    deliverables: [
      "Verified Civil & MEP Kitchen Execution Drawings",
      "Seamless Countertop & Undermount Sink Integration",
      "Single-Window Coordination Between Civil & Kitchen Fitters",
      "Clean Snag-Free Handover Ready for Daily Indian Cooking",
    ],
    seoTitle: "Complete Kitchen Design Services — Civil, Plumbing, Countertops & Appliances",
    seoDescription:
      "Full-scope kitchen design and renovation covering civil modifications, MEP plumbing/electrical, sintered stone counters, backsplashes & built-in appliances.",
    keywords: [
      "kitchen design services",
      "kitchen renovation turnkey contractor",
      "built in hob chimney appliance kitchen",
      "quartz and sintered stone kitchen counters",
    ],
  },
  {
    slug: "salon-and-spa-interiors",
    title: "Salon & Spa Interiors",
    group: "Commercial & Civil",
    shortDesc:
      "High-craft turnkey fit-outs for hair salons, beauty studios, wellness spas & aesthetic clinics.",
    overview:
      "Specialized commercial salon and spa interiors balancing serene ambiance with heavy daily wet-zone performance—custom styling stations with brass inlay backlit mirrors, shampoo plumbing prep, terrazzo/waterproof flooring, acoustic ceilings, and crisp CRI 90+ lighting.",
    image: "/images/salon-brass-led.png",
    priceRange: "Turnkey Commercial",
    timeline: "4 – 8 Weeks",
    subServices: [
      "Reception Lounge, Display Joinery & Custom Styling Stations",
      "Shampoo Zone Plumbing, Waterproofing & Pedicure Fit-Outs",
      "Brushed Brass Mirror Frames, Fluted Wall Cladding & Terrazzo",
      "True-Color CRI 90+ Vanity Lighting & HVAC Ceiling Grids",
    ],
    deliverables: [
      "Factory Pre-Fabrication for Fast Commercial Opening",
      "Wet-Zone Waterproof Civil & MEP Engineering",
      "Exterior Storefront Glazing, Signage Wall & Lighting",
      "Predictable Budget Directly from Our Plant",
    ],
    seoTitle: "Salon & Spa Interior Design — Commercial Turnkey Fit-Outs",
    seoDescription:
      "Luxury turnkey hair salon, beauty studio, and spa interior design with custom brass styling stations, waterproof flooring, MEP plumbing, and lighting.",
    keywords: [
      "salon interior design",
      "spa and aesthetic clinic turnkey fit out",
      "commercial salon styling station furniture",
      "luxury salon interior contractor",
    ],
  },
  {
    slug: "office-and-commercial-interiors",
    title: "Office & Commercial Interiors",
    group: "Commercial & Civil",
    shortDesc:
      "Corporate offices, executive cabins, showrooms, retail stores & exterior commercial facades.",
    overview:
      "Fast-track commercial interior design and turnkey construction backed by 15 years of industry experience—featuring executive tables, workstations, acoustic glass-partition cabins, magnetic track lighting, commercial flooring, and exterior elevations.",
    image: "/images/studio-office-fluted.png",
    priceRange: "Turnkey Commercial",
    timeline: "4 – 10 Weeks",
    subServices: [
      "Executive Cabins, Ergonomic Workstations & Boardrooms",
      "Fluted Glass Partitions, Acoustic Panels & Grid Ceilings",
      "Retail Showrooms, Café Fit-Outs & Exterior Facades",
      "Structured IT/Power Cabling, Magnetic Tracks & HVAC Prep",
    ],
    deliverables: [
      "Parallel Civil Execution + Factory Workstation Production",
      "Heavy-Duty Commercial Laminates, Veneer & Aluminium Frames",
      "Single-Point Civil & Interior Engineering Supervision",
      "Minimal Lease Downtime & Clear Milestone Handover",
    ],
    seoTitle: "Office & Commercial Interior Design — Executive Workspaces & Showrooms",
    seoDescription:
      "Turnkey office, showroom, and commercial interiors with factory-built executive desks, glass partitions, acoustic panels, and civil execution.",
    keywords: [
      "office interior design",
      "commercial turnkey interior contractor",
      "corporate workstation furniture manufacturer",
      "retail showroom interior execution",
    ],
  },
];

export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  "modular-kitchens": "/services/modular-kitchen-design",
  "wardrobes-and-closets": "/services/bedroom-interior-design",
  "custom-furniture": "/products/furniture",
  "wall-paneling-and-ceilings": "/products/wall-paneling",
  "flooring-and-surfaces": "/products/flooring-and-surfaces",
  "exterior-elevations": "/services/turnkey-interior-design",
  "turnkey-home-interior-construction": "/services/turnkey-interior-design",
  "commercial-turnkey-spaces": "/services/office-and-commercial-interiors",
};

export const MANUFACTURING_CAPABILITIES = [
  {
    code: "01",
    title: "CNC Panel Sizing & Edge-Banding",
    description:
      "Automated cutting and zero-gap PUR edge-banding on calibrated BWP 710 marine plywood and HDHMR cores for kitchens, wardrobes, and TV units.",
    spec: "Millimeter tolerance · Zero manual chipping",
  },
  {
    code: "02",
    title: "Dust-Free PU, Acrylic & Veneer Finish Bay",
    description:
      "Dedicated surface finishing setup for multi-coat satin/high-gloss PU paint, zero-bubble acrylic lamination, membrane pressing, and natural wood veneer.",
    spec: "Uniform mirror / matte coat depth",
  },
  {
    code: "03",
    title: "Custom Furniture & Upholstery Line",
    description:
      "Kiln-dried solid timber joinery, 40-density seating upholstery, hydraulic king/queen beds, dining tables, and bespoke commercial stations.",
    spec: "Made to your floor-plan dimensions",
  },
  {
    code: "04",
    title: "Pre-Dispatch Dry Fit & Hardware Check",
    description:
      "Tandem boxes, soft-close sliding channels, concealed hinges, and tall larder units are checked before dispatch—so site installation stays fast and clean.",
    spec: "Zero middleman markups · Factory visit open",
  },
] as const;

export const MATERIALS_SHOWCASE_BOARD = [
  {
    title: "WPC Fluted & Charcoal Louvers",
    categorySlug: "wall-paneling",
    tags: "Termite-Proof · Dry-Fix Cladding",
    image: "/images/studio-office-fluted.png",
  },
  {
    title: "Book-Matched Marble & Backlit Onyx",
    categorySlug: "wall-paneling",
    tags: "Natural Stone · Ambient LED Slab",
    image: "/images/bedroom-tufted-chandelier.png",
  },
  {
    title: "High-Gloss Acrylic, PU & Glass Shutters",
    categorySlug: "modular-kitchens-wardrobes",
    tags: "BWP 710 Plywood · HDHMR Core",
    image: "/images/kitchen-greige-led.png",
  },
  {
    title: "Italian Marble, SPC & Quartz Surfaces",
    categorySlug: "flooring-and-surfaces",
    tags: "Waterproof Planks · Stain-Proof Stone",
    image: "/images/salon-brass-led.png",
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "turnkey-contemporary-residence",
    title: "Turnkey Marble & Fluted Residence",
    category: "Turnkey & Exterior",
    style: "Contemporary",
    scopeLabel: "Full Turnkey Civil + Interior",
    bhkOrArea: "4 BHK Residence · 2,600 sq.ft",
    duration: "10 Weeks",
    budgetRange: "Factory-Direct Turnkey",
    image: "/images/hero/Warm Modern Luxury Living Room.png",
    beforeImage: "/images/master-suite-marble.png",
    summary:
      "End-to-end residential execution featuring book-matched marble walls, custom living room seating, recessed ceiling profiles, and factory-built wardrobes.",
    challenge:
      "Coordinating civil modifications, electrical automation, stone cladding, and bespoke furniture without contractor delays or cost escalations.",
    solution:
      "Our in-house civil engineers executed structural and gypsum ceiling works on-site while our manufacturing plant built all kitchens, wardrobes, and sofas in parallel.",
    materials: ["Book-Matched Marble", "BWP 710 Plywood", "Natural Wood Veneer", "Magnetic Track Lights"],
    testimonial: {
      quote:
        "Having civil engineers, designers, and the furniture factory under one single window saved us months of follow-up and kept our budget completely predictable.",
      author: "Homeowner",
      role: "Turnkey Residential Client",
    },
  },
  {
    slug: "factory-built-greige-modular-kitchen",
    title: "Factory-Built Gloss Greige Modular Kitchen",
    category: "Modular Kitchen",
    style: "Minimalist",
    scopeLabel: "Modular Kitchen + Utility",
    bhkOrArea: "150 sq.ft L-Shaped Kitchen",
    duration: "28 Days",
    budgetRange: "Factory Direct",
    image: "/images/kitchen-greige-led.png",
    beforeImage: "/images/kitchen-teal-brass.png",
    summary:
      "Precision L-shaped modular kitchen manufactured in our plant with high-gloss acrylic shutters, black glass-profile uppers, quartz counters, and plinth LEDs.",
    challenge:
      "Delivering heavy-duty daily Indian cooking durability alongside a clean, handleless architectural aesthetic.",
    solution:
      "Used calibrated BWP plywood carcasses, zero-bubble acrylic fronts, tandem drawers, pull-out pantry units, and integrated chimney/hob plumbing.",
    materials: ["BWP Plywood", "High-Gloss Acrylic", "Glass-Profile Shutters", "Quartz Countertop"],
    testimonial: {
      quote:
        "Seeing the shutters and hardware in the Space Dezain plant before installation gave us total confidence—the final fit is millimeter-accurate.",
      author: "Residence Owner",
      role: "Modular Kitchen Client",
    },
  },
  {
    slug: "backlit-onyx-master-suite",
    title: "Backlit Marble & Tufted Master Suite",
    category: "Residential",
    style: "Modern",
    scopeLabel: "Master Suite + Walk-in Closet",
    bhkOrArea: "Master Bedroom Suite",
    duration: "4 Weeks",
    budgetRange: "Factory Direct",
    image: "/images/bedroom-tufted-chandelier.png",
    beforeImage: "/images/master-suite-marble.png",
    summary:
      "Serene master bedroom integrating a backlit onyx/marble feature wall, custom hydraulic double bed, bedside units, and walk-in wardrobe.",
    challenge:
      "Balancing warm hotel-suite lighting and generous hydraulic storage without crowding circulation around the bed.",
    solution:
      "Fabricated a custom king hydraulic bed and sleek wall-mounted bedside tables in our plant, paired with recessed 3000K cove ceiling lighting.",
    materials: ["Backlit Onyx Panel", "Upholstered Headboard", "HDHMR", "PU Matte Finish"],
    testimonial: {
      quote:
        "Every piece—from the bed storage to the wardrobe organizers and lighting—was coordinated cleanly by one team.",
      author: "Villa Client",
      role: "Residential Interior",
    },
  },
  {
    slug: "brass-terrazzo-commercial-salon",
    title: "Commercial Salon & Studio Fit-Out",
    category: "Commercial",
    style: "Modern",
    scopeLabel: "Commercial Turnkey",
    bhkOrArea: "1,150 sq.ft Commercial",
    duration: "5 Weeks",
    budgetRange: "Turnkey Commercial",
    image: "/images/salon-brass-led.png",
    beforeImage: "/images/studio-office-fluted.png",
    summary:
      "Turnkey commercial interior featuring brushed brass inlay mirrors, seamless terrazzo flooring, custom styling consoles, and high-CRI lighting.",
    challenge:
      "Delivering concealed wet-zone plumbing, heavy electrical load balancing, and custom brass joinery on a tight commercial opening deadline.",
    solution:
      "Our civil engineers handled MEP and terrazzo flooring on-site while our factory pre-fabricated all mirror frames, counters, and storage cabinets.",
    materials: ["Brushed Brass Inlays", "Terrazzo Flooring", "CRI 90+ LED Profiles", "PU Consoles"],
    testimonial: {
      quote:
        "Zero middlemen meant our commercial fit-out came in on budget and opened right on schedule.",
      author: "Commercial Owner",
      role: "Salon & Studio Fit-Out",
    },
  },
  {
    slug: "pu-shaker-heritage-kitchen",
    title: "PU-Painted Teal & Brass Kitchen",
    category: "Modular Kitchen",
    style: "Classic",
    scopeLabel: "Modular Kitchen & Dining",
    bhkOrArea: "135 sq.ft Kitchen",
    duration: "30 Days",
    budgetRange: "Factory Direct",
    image: "/images/kitchen-teal-brass.png",
    beforeImage: "/images/kitchen-greige-led.png",
    summary:
      "Rich PU-painted teal lower cabinetry paired with glass-profile uppers, subway tile backsplash, brushed brass pulls, and patterned flooring.",
    challenge:
      "Achieving uniform satin PU depth and durable moisture protection in an actively used family kitchen.",
    solution:
      "Sprayed HDHMR shutters in our controlled factory finish bay over waterproof BWP base units and quartz countertops.",
    materials: ["PU-Painted HDHMR", "BWP Plywood", "Quartz Slab", "Subway Tiles"],
  },
  {
    slug: "fluted-walnut-executive-office",
    title: "Executive Office & Fluted Lounge",
    category: "Commercial",
    style: "Contemporary",
    scopeLabel: "Office & Study Fit-Out",
    bhkOrArea: "650 sq.ft Executive Suite",
    duration: "3 Weeks",
    budgetRange: "Factory Direct",
    image: "/images/studio-office-fluted.png",
    beforeImage: "/images/hero/Warm Modern Luxury Living Room.png",
    summary:
      "Executive workspace pairing WPC fluted louvers, custom natural-veneer executive tables, ergonomic seating, and linear architectural lighting.",
    challenge:
      "Combining acoustic privacy, concealed IT cabling, and warm client-facing hospitality in a compact footprint.",
    solution:
      "Combined WPC fluted acoustic wall panels with factory-built cable-managed desks and magnetic track/linear pendant lights.",
    materials: ["WPC Fluted Panels", "Natural Veneer", "Tinted Glass", "Linear LED Profiles"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation, Plot Size & Floor Plan Review",
    duration: "Day 1–3",
    milestone: "Free Consultation / Factory Visit",
    description:
      "Share your plot size or floor plan and meet our in-house designers and civil engineers—or visit our manufacturing plant to inspect materials firsthand.",
  },
  {
    step: "02",
    title: "Civil Assessment & Space Planning",
    duration: "Week 1",
    milestone: "Single-Window Scope Lock",
    description:
      "Our civil engineers and design team map room proportions, structural walls, plumbing/electrical points, and a transparent factory-direct budget.",
  },
  {
    step: "03",
    title: "3D Visualization & Working Drawings",
    duration: "Week 2–3",
    milestone: "Design Approval",
    description:
      "Review 3D interior and exterior elevation views alongside complete civil, false-ceiling, lighting, and furniture working drawings.",
  },
  {
    step: "04",
    title: "Material Lock Across 1,000+ Finishes",
    duration: "Week 3",
    milestone: "Direct Material Selection",
    description:
      "Select BWP plywood, HDHMR, WPC fluted panels, marble, quartz, flooring, doors, uPVC/aluminium windows, lighting, and soft furnishings.",
  },
  {
    step: "05",
    title: "In-House Factory Production & Site Civil Execution",
    duration: "Week 4–9",
    milestone: "Parallel Execution",
    description:
      "While our civil team completes site masonry, flooring, ceilings, and exterior elevations, our own plant manufactures your kitchens, wardrobes, and custom furniture.",
  },
  {
    step: "06",
    title: "Installation, Quality Inspection & Key Handover",
    duration: "Final Week",
    milestone: "Turnkey Handover",
    description:
      "Clean on-site installation by factory technicians, multi-point civil & carpentry snag checks, and coordinated single-window handover.",
  },
] as const;

export const FAQS = [
  {
    q: "What makes Space Dezain different from typical interior designers or contractors?",
    a: "We are a complete turnkey interior design and construction firm with 15 years of industry experience, our own in-house civil engineers and designers, and our own manufacturing plant for modular kitchens, wardrobes, and custom furniture. Everything runs through a single-window system directly from our factory—eliminating middlemen and vendor commissions.",
  },
  {
    q: "Can we visit your manufacturing plant before finalizing our project?",
    a: "Yes! We encourage homeowners, commercial clients, and architects to share their plot size or floor plan and book a free consultation or factory visit at Bhoorarani road, opp Shyam Shyam phase 1.",
  },
  {
    q: "Do you handle both civil construction / exterior elevations and interiors?",
    a: "Yes. Our qualified civil engineers and designers handle complete turnkey scopes—from civil layout, exterior elevations, doors and uPVC/aluminium windows, false ceilings, and flooring to custom furniture, lighting, and soft furnishings.",
  },
  {
    q: "What product categories and finishes can we select from Space Dezain?",
    a: "We offer deep expertise across 7 complete categories: Custom Furniture, Modular Kitchens & Wardrobes, Doors & Windows, Wall Paneling & Luxury Paneling (from WPC fluted panels to backlit onyx & book-matched marble), Ceiling Designs, Flooring & Surfaces (Italian marble, SPC, quartz, vitrified tiles), and Lighting & Furnishings.",
  },
  {
    q: "How do I start a consultation or get an estimate?",
    a: "Click 'Book consultation' or 'Share floor plan' anywhere on the website, upload your floor plan or plot dimensions, or message us directly on WhatsApp (+91 6397525154 / +91 9897891918).",
  },
  {
    q: "Do you supply and install custom furniture or kitchens without full house renovation?",
    a: "Yes. Homeowners, interior buyers, and commercial clients can order standalone modular kitchens, wardrobes, custom sofas/beds/dining sets, WPC wall panels, false ceilings, or uPVC/aluminium windows directly from our product catalogue at factory-direct pricing.",
  },
  {
    q: "How does your direct manufacturer pricing keep project budgets predictable?",
    a: "Because Space Dezain operates its own plant for modular kitchens, wardrobes, and custom furniture alongside direct sourcing across thousands of materials, you avoid multiple vendor commissions and middleman markups—with clear scope specifications locked before production begins.",
  },
] as const;

export const UI_COPY = {
  navHome: "Home",
  navProjects: "Projects",
  navServices: "Services",
  navProducts: "Products",
  navManufacturing: "Manufacturing",
  navAbout: "About Us",
  navContact: "Contact",
  ctaQuote: "Book consultation",
  ctaHero: "Get a free consultation",
  ctaSharePlan: "Share floor plan",
  ctaProjects: "View Projects",
  heroBadge: "15 Years Experience · In-House Plant · Single-Window Turnkey",
  heroTitle: "We shape what you imagine",
  heroSubtitle:
    "Turnkey interior design and construction for homes and commercial spaces, with 15 years of experience and our own civil engineers and designers.",
} as const;
