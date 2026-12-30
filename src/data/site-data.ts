export type ServiceGroup =
  | "Modular & Furniture"
  | "Turnkey Residential"
  | "Commercial & Civil"
  | "Surfaces & Exterior";

export interface ServiceGalleryItem {
  src: string;
  alt: string;
  caption: string;
  category?: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  group: ServiceGroup;
  shortDesc: string;
  overview: string;
  quickAnswer: string;
  image: string;
  galleryTitle: string;
  galleryImages: ServiceGalleryItem[];
  faqs: { q: string; a: string }[];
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
  galleryImages?: ServiceGalleryItem[];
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
  src: "/images/hero/Warm Modern Luxury Living Room.webp",
  alt: "Warm modern luxury living room by Space Dezain featuring WPC fluted wall paneling, backlit display shelving, gold-veined marble wall, custom sofa, and recessed track lighting",
} as const;

export const HOMEPAGE_HIGHLIGHTS = [
  {
    title: "15 years",
    text: "Industry experience",
  },
  {
    title: "In house plant",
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
    image: "/images/kitchens/modular-kitchen-island-glass-pantry-globe-pendant.jpeg",
    catalogFilter: "Modular Kitchens & Wardrobes",
  },
  {
    slug: "bedroom-interior-design",
    href: "/products/modular-kitchens-wardrobes",
    title: "Wardrobes",
    description: "Made to fit your room.",
    image: "/images/wardrobes/02-wardrobe-12ft-hanging-only.jpeg",
    catalogFilter: "Modular Kitchens & Wardrobes",
  },
  {
    slug: "full-house-interior-design",
    href: "/products/furniture",
    title: "Custom furniture",
    description: "Full custom pieces, factory direct.",
    image: "/images/bedrooms/study-desk-fluted-wall-wooden-shelves.jpeg",
    catalogFilter: "Furniture",
  },
  {
    slug: "full-house-interior-design",
    href: "/products/wall-paneling",
    title: "Wall paneling and ceilings",
    description: "A wide choice of materials.",
    image: "/images/bedrooms/bedroom-geometric-wooden-shelf-wall-linear-lights.jpeg",
    catalogFilter: "Wall Paneling & Luxury Paneling",
  },
  {
    slug: "turnkey-interior-design",
    href: "/products/flooring-and-surfaces",
    title: "Flooring",
    description: "Options for every space.",
    image: "/images/foyer-hall-and-panels/elevator-granite-cladding-brass-inlay-wooden-door.jpeg",
    catalogFilter: "Flooring & Surfaces",
  },
  {
    slug: "turnkey-interior-design",
    href: "/services/turnkey-interior-design",
    title: "Exterior elevations",
    description: "A finished look from outside.",
    image: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-front-render.jpeg",
    catalogFilter: "Doors & Windows",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "turnkey-interior-design",
    title: "Turnkey Interior Design & Construction",
    group: "Turnkey Residential",
    shortDesc:
      "End to end plot to key execution led by in house civil engineers, designers, and our own plant.",
    overview:
      "Complete turnkey interior design and civil construction under a single window, from structural layout, masonry, MEP, and exterior elevations to flooring, ceilings, doors/windows, and factory built kitchens, wardrobes, and all kinds of furniture.",
    quickAnswer:
      "Single window plot to key execution combining qualified civil engineers, 2D/3D designers, windows & exterior elevations, and parallel in house manufacturing (6 – 16 Weeks) across entire Uttar Pradesh & Uttarakhand.",
    image: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-perspective-render.jpeg",
    galleryTitle: "Turnkey Villa, Elevation & Execution Gallery",
    galleryImages: [
      {
        src: "/images/exteriors-and-entrances/modern-villa-exterior-facade-glass-balcony-dusk.jpeg",
        alt: "Modern villa exterior facade with glass balcony railings at dusk",
        caption: "Contemporary Villa Facade & Glass Balcony",
      },
      {
        src: "/images/exteriors-and-entrances/luxury-villa-exterior-landscaped-lawn-garden-view.jpeg",
        alt: "Luxury villa exterior with landscaped garden lawn",
        caption: "Turnkey Villa Architecture & Landscape",
      },
      {
        src: "/images/exteriors-and-entrances/main-entrance-double-wooden-door-fluted-ceiling-lanterns.jpeg",
        alt: "Double wooden main entrance door with fluted ceiling and lanterns",
        caption: "Main Entrance Wooden Door & Fluted Soffit",
      },
      {
        src: "/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg",
        alt: "Double height foyer atrium with crystal chandelier and 3D backlit wall",
        caption: "Double Height Chandelier & 3D Foyer Atrium",
      },
      {
        src: "/images/catalog/doors-windows/aluminium-slim-window.jpg",
        alt: "Ultra-slim matte black aluminium floor to ceiling sliding glass windows",
        caption: "Slim Aluminium Acoustic Sliding Windows",
      },
      {
        src: "/images/catalog/flooring/italian-marble-floor.jpg",
        alt: "Book matched Italian Statuario marble flooring with brass inlay strips",
        caption: "Book Matched Italian Marble & Brass Inlay Floor",
      },
    ],
    faqs: [
      {
        q: "What does turnkey interior design and construction include?",
        a: "Everything from bare shell to handover: civil structure, masonry, plumbing, electrical load planning, windows & exterior elevations, flooring, false ceilings, wall paneling, modular kitchens, wardrobes, and all kinds of furniture.",
      },
      {
        q: "How do you keep turnkey projects completed on time?",
        a: "Our on site civil engineering work runs in parallel with modular kitchen, wardrobe, and furniture production at our in house plant, eliminating typical contractor handoff delays.",
      },
      {
        q: "Do I need separate contractors for civil work, elevations, or furniture?",
        a: "No. One single window team handles 2D/3D drawings, civil execution, elevations, windows, lighting, and custom manufacturing under unified accountability.",
      },
    ],
    priceRange: "Single Window Turnkey",
    timeline: "6 – 16 Weeks",
    subServices: [
      "Civil Structure, Masonry, Plumbing & Electrical Execution",
      "Exterior Elevations, Facade Louvers & Architectural Glazing",
      "3D Interior Visualization & Complete Working Drawings",
      "Factory-Manufactured Kitchens, Wardrobes & Furniture",
    ],
    deliverables: [
      "Dedicated In House Civil Engineer + Interior Designer Pair",
      "Zero Middleman Commissions — Direct Manufacturer Pricing",
      "Coordinated Milestone Schedule from Bare Shell to Handover",
      "Single-Point Accountability Across Civil & Interiors",
    ],
    seoTitle: "Turnkey Interior Design & Construction",
    seoDescription:
      "Turnkey interior design & civil construction across entire Uttar Pradesh and Uttarakhand, backed by 15 years experience, in house engineers, and direct factory manufacturing.",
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
      "Cohesive full home design and execution across apartments, villas, and independent floors, combining bespoke sofas, beds, dining tables, wardrobes, WPC/marble wall paneling, gypsum cove ceilings, SPC/marble flooring, lighting, and custom drapes.",
    quickAnswer:
      "Cohesive whole-home 2D/3D interior design uniting living, dining, foyer, bedrooms, wall paneling, ceilings, and all kinds of factory built furniture (5 – 10 Weeks) across entire Uttar Pradesh & Uttarakhand.",
    image: "/images/living-and-dining/residence-living-lounge.jpg",
    galleryTitle: "Full House Interior & Exterior Gallery",
    galleryImages: [
      // Exterior & Outdoor
      {
        src: "/images/exteriors-and-entrances/modern-villa-exterior-facade-glass-balcony-dusk.jpeg",
        alt: "Modern luxury villa exterior facade with glass balconies illuminated at dusk",
        caption: "Modern Villa Exterior Elevation & Glass Balcony (Dusk)",
        category: "Exterior & Outdoor",
      },
      {
        src: "/images/exteriors-and-entrances/villa-elevation-daylight.jpg",
        alt: "Contemporary residence exterior elevation in natural daylight",
        caption: "Contemporary Home Facade & Daylight Elevation",
        category: "Exterior & Outdoor",
      },
      {
        src: "/images/exteriors-and-entrances/villa-terrace-pergola.jpg",
        alt: "Rooftop terrace pergola lounge with outdoor seating and warm lighting",
        caption: "Terrace Pergola Lounge & Outdoor Living Area",
        category: "Exterior & Outdoor",
      },
      {
        src: "/images/exteriors-and-entrances/luxury-villa-exterior-landscaped-lawn-garden-view.jpeg",
        alt: "Landscaped residential villa garden lawn with pathways and exterior lighting",
        caption: "Landscaped Home Lawn, Pathways & Garden Lighting",
        category: "Exterior & Outdoor",
      },
      {
        src: "/images/exteriors-and-entrances/main-entrance-double-wooden-door-fluted-ceiling-lanterns.jpeg",
        alt: "Grand double wooden main entrance door with fluted ceiling and warm lanterns",
        caption: "Grand Double Door Main Entrance & Fluted Ceiling Porch",
        category: "Exterior & Outdoor",
      },
      // Living & Dining
      {
        src: "/images/living-and-dining/living-room-retractable-fandelier-sliding-glass-door.jpeg",
        alt: "Finished living room lounge with retractable crystal fandelier and sliding glass door",
        caption: "Living Room Lounge with Designer Fandelier & Glass Door",
        category: "Living & Dining",
      },
      {
        src: "/images/living-and-dining/modern-white-marble-tv-unit-fluted-wood-display-shelves.jpeg",
        alt: "Modern white marble TV unit with fluted wood paneling",
        caption: "Fluted Wood & White Marble Media Lounge",
        category: "Living & Dining",
      },
      {
        src: "/images/living-and-dining/residence-living-lounge.jpg",
        alt: "Spacious contemporary residential living lounge with custom seating",
        caption: "Open Plan Contemporary Living Lounge",
        category: "Living & Dining",
      },
      {
        src: "/images/living-and-dining/residence-dining-marble.jpg",
        alt: "Modern residential dining room with marble dining table and pendant lights",
        caption: "Marble Dining Suite & Designer Lighting",
        category: "Living & Dining",
      },
      {
        src: "/images/living-and-dining/01-dining-staircase-window-wide-view.jpeg",
        alt: "Dining area with staircase view and full height windows",
        caption: "Open Dining Space & Staircase Integration",
        category: "Living & Dining",
      },
      // Foyer & Double Height Hall
      {
        src: "/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg",
        alt: "Double height home foyer with crystal chandelier and 3D sculpted feature wall",
        caption: "Double Height Foyer, Crystal Chandelier & 3D Wall",
        category: "Foyer & Hall",
      },
      {
        src: "/images/foyer-hall-and-panels/double-height-backlit-geometric-wall-chandelier.jpeg",
        alt: "Backlit geometric feature wall in double height residential hall",
        caption: "Backlit Geometric Hall Wall & Statement Chandelier",
        category: "Foyer & Hall",
      },
      {
        src: "/images/foyer-hall-and-panels/foyer-lobby-marble-flooring-brass-inlay-doors-elevator.jpeg",
        alt: "Home foyer lobby with Italian marble flooring and brass inlay detailing",
        caption: "Marble Foyer Lobby with Brass Inlay Flooring",
        category: "Foyer & Hall",
      },
      // Bedrooms & Wardrobes
      {
        src: "/images/bedrooms/master-suite-marble.png",
        alt: "Luxury master bedroom suite with marble wall cladding and warm lighting",
        caption: "Luxury Master Suite with Marble Feature Wall",
        category: "Bedrooms & Wardrobes",
      },
      {
        src: "/images/bedrooms/bedroom-upholstered-suede-brass-inlay-feature-wall.jpeg",
        alt: "Bedroom with upholstered suede headboard wall and brass inlays",
        caption: "Suede Upholstered Headboard & Brass Inlay Suite",
        category: "Bedrooms & Wardrobes",
      },
      {
        src: "/images/wardrobes/walk-in-wardrobe-fluted-glass-profile-shutters.jpeg",
        alt: "Walk in wardrobe with fluted glass aluminium profile shutters",
        caption: "Floor to Ceiling Fluted Glass Walk In Wardrobe",
        category: "Bedrooms & Wardrobes",
      },
      {
        src: "/images/wardrobes/tall-glass-profile-wardrobe-warm-led-strip-lighting.jpeg",
        alt: "Tall tinted glass profile wardrobe with integrated warm LED lighting",
        caption: "Backlit Tinted Glass Profile Bedroom Wardrobe",
        category: "Bedrooms & Wardrobes",
      },
      // Kitchen & Home Theater
      {
        src: "/images/kitchens/modular-kitchen-island-glass-pantry-globe-pendant.jpeg",
        alt: "Island modular kitchen with glass pantry cabinets and globe pendant lights",
        caption: "Island Modular Kitchen & Illuminated Glass Pantry",
        category: "Kitchen & Theater",
      },
      {
        src: "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
        alt: "Sage green modular kitchen integrated with dining area and cove ceiling",
        caption: "Sage Green Modular Kitchen & Cove Ceiling",
        category: "Kitchen & Theater",
      },
      {
        src: "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
        alt: "Private residential home theater with tiered recliners and acoustic wall paneling",
        caption: "Private Home Theater with Tiered Recliners & Acoustic Walls",
        category: "Kitchen & Theater",
      },
      // Ceilings & Wall Paneling
      {
        src: "/images/ceilings-and-lighting/spiral-sculptural-false-ceiling-backlit-led-corridor.jpeg",
        alt: "Sculptural spiral backlit false ceiling in a modern home corridor",
        caption: "Sculptural Backlit Corridor False Ceiling",
        category: "Ceilings & Walls",
      },
      {
        src: "/images/ceilings-and-lighting/hall-geometric-led-ceiling-luxury-fans.jpeg",
        alt: "Living hall geometric LED false ceiling with designer ceiling fans",
        caption: "Geometric LED False Ceiling & Hall Lighting",
        category: "Ceilings & Walls",
      },
      {
        src: "/images/catalog/wall-paneling/wpc-fluted-panel.jpg",
        alt: "Walnut WPC fluted wall paneling with brushed brass vertical inlays",
        caption: "WPC Fluted Feature Wall with Brass Inlays",
        category: "Ceilings & Walls",
      },
    ],
    faqs: [
      {
        q: "Can Space Dezain design and furnish an entire 2BHK, 3BHK, or villa together?",
        a: "Yes. We plan a unified theme across living rooms, dining halls, bedrooms, kitchens, foyers, ceilings, wall paneling, lighting, and soft furnishings.",
      },
      {
        q: "Do we receive 2D layouts and 3D views before production starts?",
        a: "Yes. Complete 2D working drawings and photorealistic 3D interior renders are finalized with material boards before factory fabrication begins.",
      },
      {
        q: "Can Direct China Import lights or statement furniture be included?",
        a: "Yes. You can pair in house manufacturing with China-imported chandeliers, pendants, and luxury center tables or beds, supplied and installed on site by our team.",
      },
    ],
    priceRange: "Factory Direct",
    timeline: "5 – 10 Weeks",
    subServices: [
      "Living Room, Dining & Foyer Interior Architecture",
      "Master Suite, Kids' Room & Study Furniture",
      "Wall Paneling, False Ceilings & Italian/SPC Flooring",
      "Architectural Lighting, Curtains, Blinds & Soft Furnishings",
    ],
    deliverables: [
      "Full 3D Renders & Room by Room Material Boards",
      "Factory Built Custom Furniture Proportioned to Plan",
      "Clean On Site False Ceiling, Electrical & Painting Execution",
      "Zero Vendor Markups Across 9 Product Categories",
    ],
    seoTitle: "Full House Interior Design & Furniture",
    seoDescription:
      "Design and furnish your 2BHK, 3BHK, or villa across entire Uttar Pradesh and Uttarakhand with Space Dezain's in house designers and custom furniture manufacturing plant.",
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
      "Peaceful, storage rich bedrooms crafted under one roof: custom hydraulic king/queen beds, cushioned or backlit onyx headboards, floor to ceiling hinged or sliding wardrobes, walk in closets, dressing consoles, wooden flooring, and warm 3000K lighting.",
    quickAnswer:
      "Ergonomic master and kids' bedroom suites featuring factory built hydraulic beds, sliding/walk-in wardrobes, backlit dressing vanities, and warm cove lighting (3 – 5 Weeks) with zero middleman markups.",
    image: "/images/imports/BM_Casa/BM_A2318_01.jpg",
    galleryTitle: "Bedroom Interior Design & Suites Gallery",
    galleryImages: [
      // Designer Bed Suites (Unused high-res BM Casa selections)
      {
        src: "/images/imports/BM_Casa/BM_A2318_01.jpg",
        alt: "Luxury architectural bedroom with arched walls, pleated taupe leather bed, and bouclé lounge chair",
        caption: "Arched Minimalist Suite & Pleated Leather Bed",
        category: "Designer Bed Suites",
      },
      {
        src: "/images/imports/BM_Casa/BM_A2320_01.jpg",
        alt: "Contemporary master bed suite with wide tailored upholstered headboard",
        caption: "Contemporary Upholstered Master Bed Suite",
        category: "Designer Bed Suites",
      },
      {
        src: "/images/imports/BM_Casa/BM_K3259_01.jpg",
        alt: "Luxury upholstered king bed with warm ambient lighting and side tables",
        caption: "King Upholstered Bed & Warm Bedside Suite",
        category: "Designer Bed Suites",
      },
      {
        src: "/images/imports/BM_Casa/BM_A2535B_01.jpg",
        alt: "Modern low profile designer bedroom suite with soft padded rails",
        caption: "Low Profile Designer Platform Bed Suite",
        category: "Designer Bed Suites",
      },
      {
        src: "/images/imports/BM_Casa/BM_A2511_01.jpg",
        alt: "Refined contemporary master bedroom with structured wingback headboard",
        caption: "Structured Wingback Headboard Master Bed",
        category: "Designer Bed Suites",
      },
      {
        src: "/images/imports/BM_Casa/BM_A2561_01.jpg",
        alt: "Plush modern luxury bed with tailored seam stitching and side console",
        caption: "Tailored Plush Leather Master Bed & Console",
        category: "Designer Bed Suites",
      },
      // Completed Bedrooms
      {
        src: "/images/bedrooms/master-bedroom-diamond-upholstered-headboard-mosaic-mirror.jpeg",
        alt: "Master bedroom with diamond upholstered headboard and mosaic mirror accents",
        caption: "Diamond Tufted Master Suite & Mirror Wall",
        category: "Completed Bedrooms",
      },
      {
        src: "/images/bedrooms/bedroom-tufted-chandelier.png",
        alt: "Luxury tufted bedroom suite with statement chandelier",
        caption: "Upholstered Bed & Ambient Chandelier Suite",
        category: "Completed Bedrooms",
      },
      {
        src: "/images/bedrooms/bedroom-upholstered-headboard-bird-pendants.jpeg",
        alt: "Contemporary bedroom with upholstered headboard and bird pendant lights",
        caption: "Soft Suede Headboard & Bedside Pendants",
        category: "Completed Bedrooms",
      },
      {
        src: "/images/bedrooms/bedroom-botanical-wallpaper-linear-ceiling-light.jpeg",
        alt: "Modern bedroom with botanical wallpaper and linear ceiling LED",
        caption: "Botanical Feature Wall & Linear Ceiling Light",
        category: "Completed Bedrooms",
      },
      {
        src: "/images/bedrooms/bedroom-geometric-wooden-shelf-wall-linear-lights.jpeg",
        alt: "Bedroom with geometric wooden shelving wall and warm linear LED lighting",
        caption: "Geometric Wooden Shelf Wall & Warm Lighting",
        category: "Completed Bedrooms",
      },
      {
        src: "/images/bedrooms/study-desk-fluted-wall-wooden-shelves.jpeg",
        alt: "Integrated bedroom study desk with fluted wall paneling and wooden shelves",
        caption: "Fluted Wall Study Corner & Floating Shelves",
        category: "Completed Bedrooms",
      },
      // Wardrobes & Vanities
      {
        src: "/images/wardrobes/walk-in-wardrobe-glass-shutters-arched-vanity-mirror.jpeg",
        alt: "Walk in wardrobe with glass profile shutters and backlit arched vanity mirror",
        caption: "Walk In Closet with Arched Vanity Mirror",
        category: "Wardrobes & Vanities",
      },
      {
        src: "/images/wardrobes/tinted-glass-profile-wardrobe-bedroom-reflection.jpeg",
        alt: "Full height tinted glass profile sliding wardrobe in modern bedroom",
        caption: "Tinted Glass Profile Bedroom Wardrobe",
        category: "Wardrobes & Vanities",
      },
      {
        src: "/images/wardrobes/factory-built-four-door-modular-wardrobe-open-shelving.jpeg",
        alt: "Factory built four-door modular wardrobe with integrated open shelving",
        caption: "Four-Door Modular Wardrobe & Open Display Unit",
        category: "Wardrobes & Vanities",
      },
      {
        src: "/images/catalog/furniture/dressing-table-vanity.jpg",
        alt: "Modern bedroom dressing vanity table with backlit arched mirror and boucle stool",
        caption: "Backlit Arched Vanity & Fluted Drawer Console",
        category: "Wardrobes & Vanities",
      },
    ],
    faqs: [
      {
        q: "What is included in a complete bedroom interior design package?",
        a: "Hydraulic king/queen beds, floor to ceiling wardrobes or walk in closets, backlit dressing vanities, bedside tables, headboard wall paneling, false ceiling, and warm 3000K lighting.",
      },
      {
        q: "Which materials are best for bedroom wardrobes and beds?",
        a: "We use calibrated BWP 710 marine plywood and HDHMR cores paired with matte PU, high gloss acrylic, or slim aluminium tinted glass shutters and soft close hardware.",
      },
      {
        q: "Can you customize compact or oddly shaped bedrooms?",
        a: "Yes. Every bed, wardrobe, loft, and study corner is factory sized to your exact room millimeters so circulation stays open and storage is maximized.",
      },
    ],
    priceRange: "Factory Direct",
    timeline: "3 – 5 Weeks",
    subServices: [
      "King & Queen Hydraulic Storage Beds & Headboards",
      "Hinged, Sliding & Glass Profile Wardrobes with Lofts",
      "Walk In Closet Systems & Internal Drawer Organizers",
      "Upholstered Headboards, WPC Louvers & Blackout Drapes",
    ],
    deliverables: [
      "Millimeter Accurate Site Measurement & Ergonomics",
      "Moisture Safe BWP 710 Plywood & HDHMR Carcasses",
      "Dressing Units, Bedside Tables & Study Corners",
      "Warm Cove Ceiling & Motorized Curtain Track Prep",
    ],
    seoTitle: "Bedroom Interior Design & Wardrobes",
    seoDescription:
      "Bespoke master & kids' bedrooms with plant made hydraulic beds, sliding wardrobes, acoustic headboards, and warm cove lighting.",
    keywords: [
      "bedroom interior design",
      "master bedroom wardrobe and bed",
      "walk in closet interior designer",
      "hydraulic storage bed manufacturer",
    ],
  },
  {
    slug: "modular-kitchen-design",
    title: "Modular Kitchen & Design Services",
    group: "Modular & Furniture",
    shortDesc:
      "Plant built L/U/island modular kitchens plus civil, plumbing, electrical, countertops & appliance integration.",
    overview:
      "Complete modular kitchen design and manufacturing under one roof: automated factory fabrication on calibrated BWP 710 marine plywood and HDHMR cores with acrylic, PU, membrane, laminate & glass profile shutters, paired with civil alterations, concealed plumbing, chimney ducting, quartz/sintered-stone countertops, and built in appliance integration.",
    quickAnswer:
      "Complete single window modular kitchen manufacturing plus civil/MEP prep, chimney ducting, quartz countertops, and soft close tandem hardware (25 – 35 Days) across entire Uttar Pradesh & Uttarakhand.",
    image: "/images/kitchens/emerald-green-cream-island-modular-kitchen.webp",
    galleryTitle: "Modular Kitchen, Countertop & Island Gallery",
    galleryImages: [
      {
        src: "/images/kitchens/navy-blue-ivory-island-modular-kitchen.webp",
        alt: "Navy blue and ivory gloss modular island kitchen with veined marble backsplash and pendant lights",
        caption: "Navy Blue & Ivory Island Kitchen with Built In Oven Column",
      },
      {
        src: "/images/kitchens/sage-glass-breakfast-bar-modular-kitchen.webp",
        alt: "Sage green glossy modular kitchen with breakfast bar, plum velvet bar stools and timber arch frame",
        caption: "Sage Green Gloss Kitchen with Breakfast Bar & Tall Fridge Unit",
      },
      {
        src: "/images/kitchens/walnut-wood-matte-taupe-u-shaped-kitchen.webp",
        alt: "U shaped modular kitchen with textured wood lower cabinets, matte taupe uppers and marble backsplash",
        caption: "Walnut Wood & Matte Taupe U Shaped Modular Kitchen",
      },
      {
        src: "/images/kitchens/grey-shaker-island-modular-kitchen.webp",
        alt: "Warm grey shaker profile island kitchen with pendant lights, built in ovens and stainless hood",
        caption: "Classic Warm Grey Shaker Island Kitchen",
      },
      {
        src: "/images/kitchens/teal-blue-shaker-modular-kitchen.webp",
        alt: "Teal blue shaker profile modular kitchen with glass display uppers and built in double oven tower",
        caption: "Teal Blue Shaker Kitchen with Glass Uppers & Oven Tower",
      },
      {
        src: "/images/kitchens/01-l-kitchen-wide-view.jpeg",
        alt: "Wide view of plant built L shaped modular kitchen",
        caption: "L Shaped Modular Kitchen — Wide Layout",
      },
      {
        src: "/images/kitchens/u-shaped-modular-kitchen-taupe-sage-acrylic-cabinets.jpeg",
        alt: "U shaped modular kitchen with taupe and sage acrylic cabinets",
        caption: "U Shaped Taupe & Sage Acrylic Cabinetry",
      },
      {
        src: "/images/kitchens/grey-high-gloss-modular-kitchen-fluted-glass-cabinets.jpeg",
        alt: "High gloss grey modular kitchen with fluted glass uppers",
        caption: "High Gloss Slate Grey & Fluted Glass Uppers",
      },
      {
        src: "/images/kitchens/modular-kitchen-island-glass-pantry-globe-pendant.jpeg",
        alt: "Island modular kitchen with glass pantry and globe pendant lighting",
        caption: "Open Plan Kitchen Island & Pendant Lighting",
      },
      {
        src: "/images/catalog/kitchens-wardrobes/kitchen-shutters-hardware.jpg",
        alt: "Fluted glass aluminium profile shutters and open soft close tandem cutlery drawer",
        caption: "Glass Profile Shutters & Soft Close Tandem Drawer",
      },
      {
        src: "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
        alt: "Sage green modular kitchen with dining island and tinted glass pantry",
        caption: "Complete Kitchen Renovation & Dining Pantry",
      },
      {
        src: "/images/catalog/flooring/quartz-countertop.jpg",
        alt: "Veined white and gold quartz waterfall kitchen island countertop",
        caption: "Stain Proof Quartz Waterfall Countertop Detail",
      },
    ],
    faqs: [
      {
        q: "Which core material is best for modular kitchens in Indian homes?",
        a: "We use waterproof BWP 710 marine plywood for wet sink and base carcasses, paired with high density HDHMR boards for crisp, warp free acrylic or PU shutters.",
      },
      {
        q: "What shutter finishes do you manufacture in house?",
        a: "High gloss zero bubble acrylic, dust free multi coat satin/gloss PU paint, membrane, matte laminate, and slim aluminium fluted/tinted glass profile uppers.",
      },
      {
        q: "Do you handle civil work, plumbing, chimney ducting, and stone countertops too?",
        a: "Yes. Beyond factory built cabinets, our civil engineers manage wall alterations, concealed plumbing, electrical load planning, chimney ducting, dado backsplashes, and quartz/sintered-stone waterfall counters.",
      },
      {
        q: "Are tandem drawers, tall pantries, and built in appliances integrated?",
        a: "Yes. Every cutlery tandem box, corner S-carousel, tall pantry, built in hob, oven, chimney, and dishwasher cutout is mapped into 2D/3D drawings before CNC cutting starts.",
      },
    ],
    priceRange: "Factory Direct",
    timeline: "25 – 35 Days",
    subServices: [
      "Straight, L Shaped, U Shaped, Parallel & Island Layouts",
      "Acrylic, PU-Painted, Membrane, Laminate & Glass Shutters",
      "Tandem Drawers, Tall Pull Out Pantries & Corner Carousels",
      "Civil Prep, Concealed Plumbing, Chimney Ducting & Appliance Load",
      "Quartz, Granite & Sintered Stone Countertops + Backsplashes",
    ],
    deliverables: [
      "Verified 2D/3D Kitchen, Civil & MEP Execution Drawings",
      "Zero Bubble CNC Edge Banding & Precision Drilling",
      "Direct Manufacturer Pricing — No Dealer Commission",
      "Professional Installation Ready for Daily Indian Cooking",
    ],
    seoTitle: "Modular Kitchen & Design Services",
    seoDescription:
      "Complete plant built modular kitchens plus civil, plumbing, electrical, quartz countertops & appliance integration at factory direct pricing.",
    keywords: [
      "modular kitchen design",
      "kitchen design services",
      "kitchen renovation turnkey contractor",
      "in house modular kitchen factory",
      "L shaped and island modular kitchen",
      "quartz and sintered stone kitchen counters",
    ],
  },
  {
    slug: "salon-and-spa-interiors",
    title: "Salon & Spa Interiors",
    group: "Commercial & Civil",
    shortDesc:
      "High-craft turnkey fit outs for hair salons, beauty studios, wellness spas & aesthetic clinics.",
    overview:
      "Specialized commercial salon and spa interiors balancing serene ambiance with heavy daily wet-zone performance, custom styling stations with brass inlay backlit mirrors, shampoo plumbing prep, terrazzo/waterproof flooring, acoustic ceilings, and crisp CRI 90+ lighting.",
    quickAnswer:
      "High-craft commercial salon, beauty studio, and spa fit outs featuring backlit brass styling stations, wet-zone shampoo plumbing, marble/terrazzo floors, and CRI 90+ true-color lighting (4 – 8 Weeks).",
    image: "/images/salon-and-spa/salon-styling-stations.jpg",
    galleryTitle: "Luxury Salon & Spa Interiors Gallery",
    galleryImages: [
      {
        src: "/images/salon-and-spa/salon-styling-stations.jpg",
        alt: "Luxury hair salon with arched backlit LED styling mirrors and walnut consoles",
        caption: "Brushed Brass Arched Mirrors & Styling Stations",
      },
      {
        src: "/images/salon-and-spa/salon-reception-lounge.jpg",
        alt: "Upscale salon and spa reception desk with curved fluted marble and waiting sofa",
        caption: "Curved Marble Reception Desk & Waiting Lounge",
      },
      {
        src: "/images/salon-and-spa/spa-treatment-room.jpg",
        alt: "Serene luxury spa and aesthetic treatment room with warm timber slats",
        caption: "Wellness Spa & Aesthetic Treatment Room",
      },
      {
        src: "/images/salon-and-spa/salon-wash-station.jpg",
        alt: "Modern salon hair wash and shampoo station zone with reclining leather chairs",
        caption: "Ergonomic Hair Wash & Shampoo Wet Zone",
      },
      {
        src: "/images/salon-and-spa/salon-pedicure-studio.jpg",
        alt: "Boutique bridal makeup and velvet manicure pedicure studio corner",
        caption: "Manicure, Pedicure & Bridal Vanity Studio",
      },
      {
        src: "/images/catalog/imports/imported-arch-lighting.jpg",
        alt: "CRI 90+ recessed spotlights, linear LED channels and brass wall sconces",
        caption: "CRI 90+ Vanity Spots & Brass Wall Sconces",
      },
    ],
    faqs: [
      {
        q: "Why is CRI 90+ lighting essential for salons and aesthetic clinics?",
        a: "High-CRI architectural lighting renders hair tones, makeup, and skin shades accurately without harsh shadows or glare, elevating client results and interior ambiance.",
      },
      {
        q: "How do you handle shampoo stations and wet-zone waterproofing?",
        a: "Our civil engineers prepare dedicated concealed plumbing slopes, waterproofing membranes, moisture safe cabinetry, and slip resistant flooring built for daily commercial use.",
      },
      {
        q: "Can custom reception counters and styling stations be built in house?",
        a: "Yes. Reception desks, product display shelving, pedicure platforms, and brass-framed styling mirrors are pre-fabricated in our plant for a fast commercial opening.",
      },
    ],
    priceRange: "Turnkey Commercial",
    timeline: "4 – 8 Weeks",
    subServices: [
      "Reception Lounge, Display Joinery & Custom Styling Stations",
      "Shampoo Zone Plumbing, Waterproofing & Pedicure Fit Outs",
      "Brushed Brass Mirror Frames, Fluted Wall Cladding & Terrazzo",
      "True-Color CRI 90+ Vanity Lighting & HVAC Ceiling Grids",
    ],
    deliverables: [
      "Factory Pre-Fabrication for Fast Commercial Opening",
      "Wet-Zone Waterproof Civil & MEP Engineering",
      "Exterior Storefront Glazing, Signage Wall & Lighting",
      "Predictable Budget Directly from Our Plant",
    ],
    seoTitle: "Salon & Spa Turnkey Interior Design",
    seoDescription:
      "Turnkey hair salon, beauty studio, and spa interiors with brass styling stations, waterproof flooring, MEP plumbing, and CRI 90+ lighting.",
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
      "Corporate offices, custom office furniture, executive cabins, showrooms, retail stores & facades.",
    overview:
      "Fast-track commercial interior design, custom office furniture manufacturing, and turnkey construction backed by 15 years of industry experience, featuring director desks, modular team workstations, conference tables, lockable pedestals, reception counters, acoustic glass-partition cabins, commercial flooring, and exterior elevations.",
    quickAnswer:
      "Fast-track turnkey corporate offices and complete in house office furniture manufacturing, executive desks, modular workstations, conference tables, storage credenzas, and acoustic cabins (4 – 10 Weeks).",
    image: "/images/commercial-and-office/executive-office-cabin-glass-partition.jpg",
    galleryTitle: "Office Interiors & Custom Office Furniture Gallery",
    galleryImages: [
      {
        src: "/images/commercial-and-office/executive-office-cabin-glass-partition.jpg",
        alt: "Executive office cabin with tinted glass partition and custom desk",
        caption: "Executive Cabin & Acoustic Glass Partition",
      },
      {
        src: "/images/commercial-and-office/home-office-fluted-walnut-floating-desk.jpg",
        alt: "Modern office study with fluted walnut wall and floating desk",
        caption: "Fluted Walnut Wall & Floating Executive Desk",
      },
      {
        src: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_01.jpg",
        alt: "Custom executive office desk and workstation setup",
        caption: "Director Desk & Storage Credenza Suite",
      },
      {
        src: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_02.jpg",
        alt: "Ergonomic modular office workstation design",
        caption: "Modular Team Workstations & Cable Raceways",
      },
      {
        src: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_03.jpg",
        alt: "Modern conference and meeting room interior furniture",
        caption: "Conference Room Table & Acoustic Backlighting",
      },
      {
        src: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_04.jpg",
        alt: "Custom commercial office reception desk and filing storage furniture",
        caption: "Custom Reception Counter & Office Storage Units",
      },
    ],
    faqs: [
      {
        q: "Do you manufacture executive desks and modular office workstations in house?",
        a: "Yes. Director desks, modular team workstations, lockable pedestals, conference tables, and reception counters are built to exact floor plan dimensions in our plant.",
      },
      {
        q: "How do you ensure acoustic privacy in cabins and boardrooms?",
        a: "We combine fluted acoustic slatted wood panels, insulated gypsum ceilings, and slim aluminium double glazed glass partitions to minimize cross room noise.",
      },
      {
        q: "Which corporate clients has Space Dezain delivered office work for?",
        a: "We have completed office furniture and interior work for Tata Motors, Bajaj Auto, Voltas, Greenply, Parle, Nestlé, Interarch, Minda Industries, and Endurance.",
      },
    ],
    priceRange: "Turnkey Commercial",
    timeline: "4 – 10 Weeks",
    subServices: [
      "Director Desks, Modular Workstations & Conference Tables",
      "Lockable File Pedestals, Credenzas & Reception Counters",
      "Fluted Glass Partitions, Acoustic Panels & Grid Ceilings",
      "Structured IT/Power Cabling, Lighting & Commercial Facades",
    ],
    deliverables: [
      "All Kinds Custom Office Furniture Manufactured In House",
      "Parallel Civil Execution + Factory Workstation Production",
      "Heavy Duty Commercial Laminates, Veneer & Aluminium Frames",
      "Minimal Lease Downtime & On Time Milestone Handover",
    ],
    seoTitle: "Office & Commercial Turnkey Interiors",
    seoDescription:
      "Turnkey office, showroom, and commercial interiors with factory built executive desks, glass partitions, acoustic panels, and civil execution.",
    keywords: [
      "office interior design",
      "commercial turnkey interior contractor",
      "corporate workstation furniture manufacturer",
      "retail showroom interior execution",
    ],
  },
  {
    slug: "2d-3d-designing",
    title: "2D & 3D Designing",
    group: "Turnkey Residential",
    shortDesc:
      "2D CAD floor plans, Vastu aligned layouts, photorealistic 3D interior renders & exterior elevations.",
    overview:
      "Complete architectural visualization before on site execution begins. Led by Principal Interior Designer Vivek Gupta, our design studio produces detailed 2D CAD floor plans, working MEP/ceiling drawings, photorealistic 3D interior renders for every room, and modern 3D exterior elevations, ensuring zero guesswork on layout, materials, lighting, or budget across Rudrapur, Bareilly, and entire Uttar Pradesh & Uttarakhand.",
    quickAnswer:
      "Space Dezain delivers 2D CAD floor plans, Vastu aligned space planning, photorealistic 3D interior renders, exterior elevations, and full working drawings (electrical, plumbing, false ceiling & furniture) in 7 – 15 days across UP & Uttarakhand.",
    image: "/images/services/designing-2d-3d/3d-living-render-studio.jpg",
    galleryTitle: "2D CAD Plans & 3D Visualization Gallery",
    galleryImages: [
      {
        src: "/images/services/designing-2d-3d/3d-luxury-apartment-open-concept-layout.webp",
        alt: "Luxury apartment 3D open concept isometric floor plan showing living, dining, kitchen, home office and master suite",
        caption: "3D Open Concept Luxury Apartment Layout",
      },
      {
        src: "/images/services/designing-2d-3d/3d-modern-villa-isometric-cutaway-plan.webp",
        alt: "Unique modern villa 3D isometric cutaway floor plan with courtyard pool, bedrooms and open kitchen",
        caption: "3D Villa Isometric Cutaway House Plan",
      },
      {
        src: "/images/services/designing-2d-3d/3d-2bhk-900sqft-floor-plan-dimensions.webp",
        alt: "900 sq ft 2BHK modern Indian apartment 3D top view floor plan with exact room dimensions",
        caption: "900 sq.ft 2BHK Dimensioned 3D Floor Plan",
      },
      {
        src: "/images/services/designing-2d-3d/2d-north-facing-26x45-ground-floor-plan.webp",
        alt: "26x45 feet north facing residential ground floor 2D CAD house plan with car porch, pooja room and dining",
        caption: "26×45 ft North Facing 2D House Plan",
      },
      {
        src: "/images/services/designing-2d-3d/2d-25x45-ground-floor-vastu-plan.webp",
        alt: "25x45 feet ground floor 2D residential layout with parking, living hall, open kitchen and two bedrooms",
        caption: "25×45 ft Ground Floor 2D CAD Layout",
      },
      {
        src: "/images/services/designing-2d-3d/2d-floor-plan-blueprint.jpg",
        alt: "2D CAD residential floor plan blueprint with architectural scale ruler and material swatches",
        caption: "2D CAD Floor Plans, Zoning & Dimensioned Layouts",
      },
      {
        src: "/images/services/designing-2d-3d/3d-living-render-studio.jpg",
        alt: "Interior design studio workstation showing 3D living room visualization render",
        caption: "Photorealistic 3D Interior Visualization Studio",
      },
      {
        src: "/images/services/designing-2d-3d/3d-kitchen-elevation-plan.jpg",
        alt: "Modern 3D modular kitchen render with sage-greige cabinets and quartz waterfall island",
        caption: "3D Modular Kitchen Elevation & Lighting Study",
      },
      {
        src: "/images/services/designing-2d-3d/3d-villa-exterior-render.jpg",
        alt: "Contemporary 3 storey luxury North Indian residence 3D dusk exterior elevation render",
        caption: "3D Exterior Facade & Dusk Lighting Elevation",
      },
      {
        src: "/images/living-and-dining/tv-unit-3d-viewport-wip.jpeg",
        alt: "Custom TV console working 3D elevation viewport model",
        caption: "Detailed Millwork & TV Console 3D Working Model",
      },
      {
        src: "/images/services/designing-2d-3d/2d-to-3d-modern-living-room.webp",
        alt: "Modern living room side by side 2D blueprint layout and 3D interior render",
        caption: "2D Layout to 3D Modern Living Room Visualization",
      },
      {
        src: "/images/services/designing-2d-3d/2d-plan-to-3d-villa-courtyard.webp",
        alt: "Villa 2D architectural floor plan with courtyard pool converted into photorealistic 3D interior visualization",
        caption: "2D Villa Courtyard Plan to 3D Interior Visualization",
      },
      {
        src: "/images/services/designing-2d-3d/3d-wireframe-to-render-living.webp",
        alt: "Split 3D CAD wireframe model transitioning into a photorealistic luxury living room render",
        caption: "3D Wireframe Model to Photorealistic Interior Render",
      },
    ],
    faqs: [
      {
        q: "What drawings are included in your 2D & 3D Designing package?",
        a: "You receive 2D CAD furniture & Vastu layouts, photorealistic 3D views for approved rooms or exterior facades, plus working drawings for civil walls, false ceilings, electrical points, plumbing, and factory joinery.",
      },
      {
        q: "Can we request changes in the 3D design before construction or manufacturing starts?",
        a: "Yes. Every material, color palette, lighting tone, and furniture dimension is refined during the 3D visualization phase so on site execution matches your approved render.",
      },
      {
        q: "Do you provide standalone 2D/3D design even if execution is handled separately?",
        a: "Yes. Homeowners, builders, and commercial clients across UP and Uttarakhand can engage Space Dezain purely for 2D/3D interior design and exterior elevation drawings, or upgrade to full turnkey execution.",
      },
    ],
    priceRange: "Concept to Working Drawings",
    timeline: "7 – 15 Days",
    subServices: [
      "2D CAD Space Planning, Furniture Layouts & Vastu Friendly Floor Plans",
      "Photorealistic 3D Interior Renders (Living, Kitchen, Bedrooms, Offices, Salons)",
      "3D Exterior Elevation & Facade Design Visualization",
      "Complete Working Drawings (Civil, Electrical, Plumbing, Ceiling & Lighting)",
      "Material Palette Pairing & Execution Scope Alignment",
    ],
    deliverables: [
      "Dimensioned 2D CAD Plans Ready for Site Civil & MEP Teams",
      "High Resolution 3D Interior & Exterior Elevation Renders",
      "Factory-Ready Joinery Drawings for Kitchens, Wardrobes & Furniture",
      "Coordinated Material Finish Selection Before Production Begins",
    ],
    seoTitle: "2D & 3D Interior Design & Elevation Services",
    seoDescription:
      "2D CAD floor plans, Vastu layouts, photorealistic 3D interior renders & exterior elevations across Rudrapur, Bareilly, Uttar Pradesh & Uttarakhand.",
    keywords: [
      "2D and 3D interior design Rudrapur",
      "3D architectural elevation design Bareilly",
      "2D CAD floor plan services Uttar Pradesh Uttarakhand",
      "photorealistic 3D interior rendering India",
      "working drawings and Vastu layout planning",
    ],
  },
  {
    slug: "false-ceiling-and-flooring",
    title: "False Ceiling & Flooring",
    group: "Surfaces & Exterior",
    shortDesc:
      "Gypsum/POP cove ceilings, wooden slats, magnetic tracks, Italian marble, SPC & terrazzo flooring.",
    overview:
      "Integrated ceiling and flooring execution coordinated by our in house civil engineers and lighting designers. We deliver crack free moisture resistant gypsum and POP cove ceilings, wooden slat baffles, translucent stretch ceilings, and plaster-in 48V magnetic tracks paired with mirror polished Italian marble, waterproof SPC herringbone planks, seamless terrazzo, and engineered oak flooring across Uttar Pradesh and Uttarakhand.",
    quickAnswer:
      "Turnkey false ceiling and flooring services, moisture resistant gypsum/POP cove ceilings, wooden slat baffles, stretch ceilings, 48V magnetic tracks, Italian marble, SPC waterproof planks, terrazzo, and engineered hardwood (10 – 25 Days).",
    image: "/images/services/ceiling-and-flooring/gypsum-cove-living-ceiling.jpg",
    galleryTitle: "False Ceiling & Flooring Execution Gallery",
    galleryImages: [
      {
        src: "/images/services/ceiling-and-flooring/gypsum-cove-living-ceiling.jpg",
        alt: "Warm contemporary Indian living room with double stepped gypsum cove false ceiling and linear LEDs",
        caption: "Double Stepped Gypsum Cove Ceiling & 3000K Linear LEDs",
      },
      {
        src: "/images/services/ceiling-and-flooring/italian-marble-hall-flooring.jpg",
        alt: "Mirror polished Italian Statuario marble hall flooring with brushed brass geometric inlays",
        caption: "Italian Statuario Marble Flooring with Brass Border Inlays",
      },
      {
        src: "/images/services/ceiling-and-flooring/ceiling-flooring-coordination.jpg",
        alt: "Modern residential corridor combining warm teak wooden slat ceiling and seamless terrazzo floor",
        caption: "Teak Wooden Slat Ceiling Paired with Seamless Terrazzo Floor",
      },
      {
        src: "/images/catalog/ceilings/stretch-magnetic-ceiling.jpg",
        alt: "Seamless backlit translucent stretch ceiling and flush 48V magnetic track lighting grid",
        caption: "Translucent Stretch Ceiling & 48V Magnetic Track Channels",
      },
      {
        src: "/images/catalog/flooring/herringbone-oak-floor.jpg",
        alt: "Herringbone engineered European oak hardwood flooring in luxury bedroom lounge",
        caption: "Herringbone Oak Engineered & SPC Waterproof Flooring",
      },
    ],
    faqs: [
      {
        q: "Which false ceiling option is best for Indian homes and commercial spaces?",
        a: "Moisture resistant gypsum boards over laser levelled GI channels are ideal for living rooms and bedrooms, while wooden slat WPC baffles, acoustic PET ceilings, and translucent stretch ceilings work great for foyers, offices, and salons.",
      },
      {
        q: "Is SPC waterproof flooring suitable for humid climates and bedrooms?",
        a: "Yes. Stone Plastic Composite (SPC) planks feature a 100% waterproof rigid core, integrated acoustic IXPE underlay, and scratch resistant woodgrain surfaces suitable for both residential bedrooms and commercial interiors.",
      },
      {
        q: "Do you handle floor levelling, electrical wiring, and LED cove profiles together?",
        a: "Yes. Our single window team coordinates sub floor screeding, waterproofing, epoxy grouting, ceiling GI framing, AC slot pelmets, and 3000K/4000K cove LED lighting seamlessly.",
      },
    ],
    priceRange: "Supply & Site Installation",
    timeline: "10 – 25 Days",
    subServices: [
      "Moisture Resistant Gypsum, POP Moulded & Multi-Stepped Cove Ceilings",
      "Wooden Slat, Exterior WPC Louver & Acoustic Baffle Ceiling Systems",
      "Translucent Stretch Ceilings & Flush 48V Magnetic Track Grooves",
      "Italian Marble, Large Format Vitrified Slabs & Diamond Mirror Polish",
      "SPC Waterproof Planks, Seamless Terrazzo & Herringbone Engineered Oak",
    ],
    deliverables: [
      "Reflected Ceiling Plans (RCP) & Floor Layout Alignment Drawings",
      "Laser Levelled GI Framing & Crack Free Joint Taping",
      "Epoxy-Grouted Marble / SPC Precision Click Lock Installation",
      "Post Handover Workmanship & Surface Finish Warranty Support",
    ],
    seoTitle: "False Ceiling & Flooring Contractor — UP & Uttarakhand",
    seoDescription:
      "Gypsum/POP cove ceilings, wooden slats, magnetic tracks, Italian marble, SPC waterproof planks & terrazzo flooring by Space Dezain.",
    keywords: [
      "false ceiling contractor Rudrapur",
      "gypsum POP cove ceiling Bareilly",
      "Italian marble and SPC flooring Uttar Pradesh Uttarakhand",
      "wooden slat ceiling design",
      "turnkey ceiling and flooring installation India",
    ],
  },
  {
    slug: "construction-and-colony-development",
    title: "Construction & Colony Development",
    group: "Commercial & Civil",
    shortDesc:
      "Complete township & colony infrastructure: drainage, STP plant, road work, solar systems, parks & temple.",
    overview:
      "Full scale residential colony, gated township, and civil infrastructure development led by Space Dezain's qualified in house civil engineers across Rudrapur, Bareilly, and entire Uttar Pradesh & Uttarakhand. We execute every layer of modern colony development under one accountable contract, from underground drainage systems, STP plants, and RCC/bituminous road work to solar street lighting, landscaped parks, community temples, entrance gates, and boundary walls.",
    quickAnswer:
      "Space Dezain provides end to end residential colony & township development across UP & Uttarakhand, covering underground drainage systems, STP plants, RCC road work, solar lighting systems, landscaped parks, temple construction, and complete civil infrastructure.",
    image: "/images/services/colony-development/colony-stp-plant-utility.jpg",
    galleryTitle: "Colony & Township Infrastructure Development Gallery",
    galleryImages: [
      {
        src: "/images/services/colony-development/colony-stp-plant-utility.jpg",
        alt: "Modern enclosed Sewage Treatment Plant (STP) civil facility built for a residential township",
        caption: "STP Plant Civil Tanks, Piping Manifold & Utility Enclosure",
        category: "STP, Roads & Landscaping",
      },
      {
        src: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-perspective-render.jpeg",
        alt: "Architectural entrance gate and road infrastructure perspective for gated residential colony",
        caption: "Gated Colony Entrance Gate, Guard Room & Road Layout",
        category: "STP, Roads & Landscaping",
      },
      {
        src: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-wide-view.jpeg",
        alt: "Wide view of residential colony entrance, RCC road approach, and boundary walls",
        caption: "Colony Approach Road, Boundary Wall & Landscaping",
        category: "STP, Roads & Landscaping",
      },
      {
        src: "/images/exteriors-and-entrances/luxury-villa-exterior-landscaped-lawn-garden-view.jpeg",
        alt: "Manicured residential colony park lawn with pathway lighting and greenery",
        caption: "Landscaped Parks, Green Lawns & Pathway Lighting",
        category: "STP, Roads & Landscaping",
      },
      {
        src: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-front-render.jpeg",
        alt: "Front elevation of gated township architectural entrance with lighting",
        caption: "Township Main Gate Elevation & Civil Finishing",
        category: "STP, Roads & Landscaping",
      },
      {
        src: "/images/exteriors-and-entrances/colony-gate-clock-tower-neoclassical.webp",
        alt: "Neoclassical triple arch sandstone colony entrance gate with clock tower and boom barriers",
        caption: "Neoclassical Clock Tower Triple Arch Colony Entrance Gate",
        category: "Colony Entrance Gates",
      },
      {
        src: "/images/exteriors-and-entrances/colony-gate-modern-cantilever-louver.webp",
        alt: "Modern cantilevered steel and vertical louver colony entrance gate with security cabin and water wall",
        caption: "Modern Cantilevered Louver & Water Wall Township Gate",
        category: "Colony Entrance Gates",
      },
      {
        src: "/images/exteriors-and-entrances/colony-gate-twin-arch-fountain.webp",
        alt: "Grand twin curved arch colony entrance gate with gold mosaic inlays and central tiered fountain",
        caption: "Twin Grand Arch & Central Fountain Boulevard Entrance",
        category: "Colony Entrance Gates",
      },
      {
        src: "/images/exteriors-and-entrances/colony-gate-heritage-dome-arch.webp",
        alt: "Royal heritage arched colony gate with wrought iron double gates and flanking domed gazebos",
        caption: "Heritage Domed Gazebo & Wrought Iron Estate Entrance Gate",
        category: "Colony Entrance Gates",
      },
      {
        src: "/images/exteriors-and-entrances/colony-gate-grand-colonnade-roundabout.webp",
        alt: "Grand curved stone colonnade portico and fountain roundabout entrance for luxury township",
        caption: "Grand Curved Colonnade Portico & Roundabout Entrance",
        category: "Colony Entrance Gates",
      },
      {
        src: "/images/exteriors-and-entrances/colony-gate-travertine-jali-greenwall.webp",
        alt: "Contemporary travertine CNC jali colony entrance gate with living green wall and glass guard booth",
        caption: "Contemporary Travertine Jali & Green Wall Colony Gate",
        category: "Colony Entrance Gates",
      },
    ],
    faqs: [
      {
        q: "What colony and township development works does Space Dezain execute?",
        a: "We execute complete colony infrastructure including underground drainage & stormwater systems, Sewage Treatment Plants (STP), RCC/bituminous internal road work, interlocking pavers, solar street lighting systems, landscaped parks, community temple construction, entrance gates, guard rooms, and boundary walls.",
      },
      {
        q: "Do you handle both civil construction and electromechanical work for STP plants and solar systems?",
        a: "Yes. Our engineering team coordinates STP civil tank construction, piping manifolds, testing, and commissioning alongside solar street lamps, park lighting, and common-area solar power infrastructure.",
      },
      {
        q: "Where do you undertake colony development and civil construction projects?",
        a: "We serve developers, builders, housing societies, and landowners across Rudrapur, Bareilly, Haldwani, Kashipur, Pantnagar, Dehradun, Moradabad, Rampur, Lucknow, and entire Uttar Pradesh & Uttarakhand.",
      },
    ],
    priceRange: "End to End Civil & Infrastructure",
    timeline: "Project Based Milestones",
    subServices: [
      "Drainage System: Underground stormwater drains, RCC box culverts, rainwater harvesting pits & slope verified sewer lines",
      "STP Plant: Civil construction, electromechanical installation & commissioning of Sewage Treatment Plants",
      "Road Work: RCC & bituminous internal colony roads, interlocking paver walkways, kerb stones & sub base compaction",
      "Solar System: Solar street lights, park solar lamps & common-area solar power infrastructure",
      "Parks & Landscaping: Landscaped colony parks, jogging tracks, gazebos, children's play areas & garden irrigation",
      "Temple Construction: Architectural design & civil construction of colony/society temples with marble & stone finishes",
      "All Types of Development Work: Entrance gates, guard rooms, boundary walls, overhead water tanks & electrical trenching",
    ],
    deliverables: [
      "Site Survey, Master Layout Coordination & Civil Engineering Supervision",
      "Quality-Tested RCC, Drainage, STP & Solar Infrastructure Execution",
      "Milestone-Based Billing, Progress Tracking & Handover Documentation",
      "Single Window Contractor Accountability Across Entire UP & Uttarakhand",
    ],
    seoTitle: "Construction & Colony Development — UP & Uttarakhand",
    seoDescription:
      "End to end colony development across Rudrapur, Bareilly, UP & Uttarakhand: drainage, STP plant, RCC road work, solar lighting, parks & temple construction.",
    keywords: [
      "colony development contractor Uttarakhand",
      "township civil construction Rudrapur Bareilly",
      "STP plant and drainage system contractor UP",
      "RCC road work and solar street light installation",
      "colony park and temple construction Uttar Pradesh",
    ],
  },
  {
    slug: "home-theater-interior",
    title: "Home Theater Interior",
    group: "Turnkey Residential",
    shortDesc:
      "Sound-isolated private home cinemas, stepped recliner decks, 4K projection & Dolby Atmos acoustics.",
    overview:
      "Turnkey private home cinema and media room interiors engineered by Space Dezain across Rudrapur, Bareilly, and entire Uttar Pradesh & Uttarakhand. From rockwool acoustic isolation and stepped wooden/steel seating platforms to concealed 4K laser projection & Dolby Atmos conduits, acoustic carpet flooring, starlight/cove ceilings, and imported motorized recliners, everything is executed under one window.",
    quickAnswer:
      "Space Dezain builds turnkey private home theater interiors across UP & Uttarakhand, featuring acoustic wall isolation, tiered recliner platforms, concealed 4K/Atmos AV wiring, ambient step lighting, and imported cinema seating (3 – 5 Weeks).",
    image:
      "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
    galleryTitle: "Private Home Theater Execution Gallery",
    galleryImages: [
      {
        src: "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
        alt: "Private home theater with tiered motorized recliners and acoustic teal velvet paneling",
        caption: "Tiered Motorized Recliners & Brass Inlay Acoustic Walls",
      },
      {
        src: "/images/home-theaters/home-theater-screen-acoustic-teal-velvet-loungers.jpeg",
        alt: "4K private cinema projection screen with acoustic velvet wall treatment",
        caption: "4K Projection Screen & Acoustic Front Stage",
      },
      {
        src: "/images/home-theaters/home-theater-recliners-floor-loungers-teal-acoustic-wall.jpeg",
        alt: "Home theater motorized recliners and plush front floor loungers",
        caption: "Motorized Cinema Recliners & Front Lounge Seating",
      },
      {
        src: "/images/home-theaters/home-theater-projector-screen-wide-angle-loungers.jpeg",
        alt: "Wide angle private home cinema layout showing projection throw and seating",
        caption: "Wide Angle Cinema Throw & Stepped Sightlines",
      },
      {
        src: "/images/home-theaters/home-theater-recliner-seating-front-loungers.jpeg",
        alt: "Stepped acoustic platform and luxury home cinema lounge seating",
        caption: "Stepped Acoustic Platform & Sound-Isolated Carpet Deck",
      },
    ],
    faqs: [
      {
        q: "What acoustic and civil work is included in a turnkey Home Theater Interior?",
        a: "We execute rockwool/acoustic-board wall isolation, stepped wooden/steel seating platforms for unobstructed sightlines, acoustic carpet flooring, concealed HDMI/speaker/power conduits for 4K projectors and Dolby Atmos setups, dimmable step & cove lighting, and imported motorized recliners.",
      },
      {
        q: "What minimum room size is needed for a private residential home theater?",
        a: "A comfortable 6-to-8 seater private home theater can be planned cleanly in rooms starting around 12×16 ft (190+ sq.ft), while larger 250–450 sq.ft villa rooms accommodate two stepped tiers plus front floor loungers.",
      },
      {
        q: "Do you handle AV wiring, screen framing, and motorized recliners together?",
        a: "Yes. Our engineers pre-wire concealed speaker, subwoofer, projector, and ambient dimmer channels before acoustic paneling goes up, and supply & install imported motorized cinema recliners on-site.",
      },
    ],
    priceRange: "Turnkey Acoustic Cinema",
    timeline: "3 – 5 Weeks",
    subServices: [
      "Acoustic Soundproofing: Rockwool, Mass-Loaded Isolation & Acoustic Wall Panels",
      "Stepped Wooden / Steel Platforms with Low-Glare LED Step Lighting",
      "Concealed 4K Projector, Screen Wall & Dolby Atmos Speaker Conduits",
      "Starlight, Recessed Cove Ceilings & Plush Acoustic Carpet Flooring",
      "Imported Motorized Cinema Recliners & Front Floor Loungers",
    ],
    deliverables: [
      "Acoustic Layout, Sightline Section & Reflected Ceiling Drawings",
      "Pre Wired Concealed AV, HDMI, Subwoofer & Dimmer Conduits",
      "Zero-Echo Velvet/Fabric Acoustic Wall Treatment & Carpet Deck",
      "Complete On Site Recliner Assembly & Lighting Handover",
    ],
    seoTitle: "Home Theater Interior Design — UP & Uttarakhand",
    seoDescription:
      "Turnkey private home theater interiors across Rudrapur, Bareilly, UP & Uttarakhand: acoustic soundproofing, stepped decks, 4K/Atmos wiring & motorized recliners.",
    keywords: [
      "home theater interior design Rudrapur Bareilly",
      "private home cinema contractor Uttarakhand UP",
      "acoustic home theater room soundproofing India",
      "motorized recliner home cinema seating",
    ],
  },
  {
    slug: "wall-paneling",
    title: "Wall Paneling",
    group: "Surfaces & Exterior",
    shortDesc:
      "Fabric, Leather, Velvet, 3D PU, Charcoal, PS, Metal Finish, Fluted WPC/PVC, Interior & Exterior Louvers, Wood Veneer, PU Molding & UV Marble.",
    overview:
      "Architectural and luxury wall paneling supply and dry fix installation by Space Dezain across Rudrapur, Bareilly, and entire Uttar Pradesh & Uttarakhand. Explore all 13 wall paneling & louver systems under one roof, Textured Fabric Panels, Leatherette Quilted Panels, Velvet Acoustic Panels, 3D Sculpted PU Panels, Charcoal Acoustic Louvers, PS (Polystyrene) Panels, Metal-Finish Panels, PVC/WPC Fluted Panels, Interior Louver Panels, Exterior Facade Louvers, Natural Wood Veneer & Timber Wall Panels, Classic PU Molding (Boiserie), and High Gloss UV Marble & Book Matched Backlit Onyx.",
    quickAnswer:
      "Space Dezain supplies and installs all 13 wall paneling & louver systems across UP & Uttarakhand, Fabric, Leather, Velvet Acoustic, 3D PU, Charcoal, PS, Metal-Finish, Fluted WPC/PVC, Interior & Exterior Louvers, Wood Veneer, PU Molding (Boiserie), and UV Marble & Backlit Onyx (5 – 15 Days).",
    image: "/images/catalog/wall-paneling/acoustic-veneer-panel.jpg",
    galleryTitle: "All 13 Wall Paneling & Louver Systems (68 Designs)",
    galleryImages: [
      // 1. Fabric Wall Panels (6)
      {
        src: "/images/new images/01_fabric_panels/Antique_Gold_Bloom.jpg",
        alt: "Textured fabric feature wall panels with botanical gold motif",
        caption: "Fabric Wall Panels — Antique Gold Bloom Motif",
        category: "Fabric Panels",
      },
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/fabric-panels/fabric-panels-${num}.jpg`,
          alt: `Acoustic woven fabric feature wall panel design ${num}`,
          caption: `Fabric Wall Panels — Acoustic Weave Design ${num}`,
          category: "Fabric Panels",
        };
      }),

      // 2. Leather Panels (6)
      {
        src: "/images/new images/10_Leather-Panels/leather-panels-01.jpg",
        alt: "Leatherette quilted geometric wall panels for bedrooms and offices",
        caption: "Leather Panels — Stitched Quilted Feature Wall 01",
        category: "Leather Panels",
      },
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/leather-panels/leather-panels-${num}.jpg`,
          alt: `Padded leatherette quilted geometric wall panel design ${num}`,
          caption: `Leather Panels — Quilted Headboard & Lounge ${num}`,
          category: "Leather Panels",
        };
      }),

      // 3. Velvet Panels (6)
      {
        src: "/images/new images/09_Velvet-Panels/velvet-panels-01.jpg",
        alt: "Quilted acoustic velvet wall panels for bedrooms and media rooms",
        caption: "Velvet Panels — Plush Acoustic Wall Design 01",
        category: "Velvet Panels",
      },
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/velvet-panels/velvet-panels-${num}.jpg`,
          alt: `Plush velvet upholstered acoustic wall panel design ${num}`,
          caption: `Velvet Panels — Acoustic Suite & Cinema Wall ${num}`,
          category: "Velvet Panels",
        };
      }),

      // 4. 3D PU Panels (6)
      {
        src: "/images/new images/08_3D-PU-Panels/3d-pu-panels-01.jpg",
        alt: "3D sculpted PU stone-relief architectural feature wall panels",
        caption: "3D PU Panels — Lightweight Stone & Wave Relief 01",
        category: "3D PU Panels",
      },
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/3d-pu-panels/3d-pu-panels-${num}.jpg`,
          alt: `3D sculpted PU architectural relief wall panel design ${num}`,
          caption: `3D PU Panels — Sculpted Relief Texture ${num}`,
          category: "3D PU Panels",
        };
      }),

      // 5. Charcoal Panels (6)
      {
        src: "/images/new images/05_charcoal_panels/UC1101.jpg",
        alt: "Matte charcoal louver acoustic wall panels",
        caption: "Charcoal Panels — Damp-Proof Matte Slatted Louvers",
        category: "Charcoal Panels",
      },
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/charcoal-panels/charcoal-interiors-${num}.jpg`,
          alt: `Matte charcoal fluted interior wall panel design ${num}`,
          caption: `Charcoal Panels — Architectural Matte Series ${num}`,
          category: "Charcoal Panels",
        };
      }),

      // 6. PS Wall Panels (6)
      {
        src: "/images/new images/02_PS_wall_panels/1226-A.jpg",
        alt: "PS polystyrene interlocking fluted designer wall panels",
        caption: "PS Wall Panels — Waterproof Interlocking Profiles",
        category: "PS Wall Panels",
      },
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/ps-wall-panels/ps-wall-panels-${num}.jpg`,
          alt: `PS polystyrene designer wall panel profile ${num}`,
          caption: `PS Wall Panels — Designer Interlock Series ${num}`,
          category: "PS Wall Panels",
        };
      }),

      // 7. Metal Finish Panels (6)
      {
        src: "/images/new images/06_metal_panels/Metalixo_page03.jpg",
        alt: "Brushed gold and bronze metal finish architectural wall panels",
        caption: "Metal Finish Panels — Brushed Gold, Bronze & Graphite",
        category: "Metal Finish Panels",
      },
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/metal-finish-panels/metal-finish-walls-${num}.jpg`,
          alt: `Metallic brushed architectural wall panel finish ${num}`,
          caption: `Metal Finish Panels — Metallic Accent Series ${num}`,
          category: "Metal Finish Panels",
        };
      }),

      // 8. Fluted Panels (6)
      {
        src: "/images/new images/04_PVC_fluted_panels/CD-3401.jpg",
        alt: "PVC and WPC fluted vertical wall louver panels",
        caption: "Fluted Panels — Zero Termite WPC & PVC TV Walls",
        category: "Fluted Panels",
      },
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/fluted-panels/fluted-panels-${num}.jpg`,
          alt: `Fluted vertical WPC and PVC wall panel design ${num}`,
          caption: `Fluted Panels — Vertical Ribbed Series ${num}`,
          category: "Fluted Panels",
        };
      }),

      // 9. Interior Louvers (5)
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/interior-louvers/louver-panels-interior-${num}.jpg`,
          alt: `Interior decorative louver wall panel design ${num}`,
          caption: `Interior Louvers — Warm Architectural Slats ${num}`,
          category: "Interior Louvers",
        };
      }),

      // 10. Exterior Louvers (5)
      ...[6, 7, 8, 9, 10].map((n) => {
        const num = String(n).padStart(2, "0");
        return {
          src: `/images/wall-paneling/exterior-louvers/exterior-louvers-${num}.jpg`,
          alt: `Weatherproof exterior WPC facade louver cladding ${num}`,
          caption: `Exterior Louvers — UV & Weather Resistant Facade ${num}`,
          category: "Exterior Louvers",
        };
      }),

      // 11. Wood & Veneer (3)
      {
        src: "/images/catalog/wall-paneling/acoustic-veneer-panel.jpg",
        alt: "Slatted walnut wood veneer and acoustic felt wall paneling with warm LED grazing",
        caption: "Wood Veneer & Acoustic Slats — Natural Crown-Cut Timber",
        category: "Wood & Veneer",
      },
      {
        src: "/images/wall-paneling/wood-wall-panels/wood_wall_panels-01.jpg",
        alt: "Architectural warm timber slatted wall paneling with indirect lighting",
        caption: "Wood Wall Panels — Warm Timber Slatted Feature Wall 01",
        category: "Wood & Veneer",
      },
      {
        src: "/images/wall-paneling/wood-wall-panels/wood_wall_panels-02.jpg",
        alt: "Contemporary wood grain wall cladding in living room suite",
        caption: "Wood Wall Panels — Contemporary Grain Cladding 02",
        category: "Wood & Veneer",
      },

      // 12. Classic PU Molding & Boiserie (4)
      {
        src: "/images/catalog/wall-paneling/pu-wall-molding.jpg",
        alt: "Classic matte warm ivory PU wall molding and boiserie feature wall",
        caption: "PU Molding (Boiserie) — Symmetric Classic Frame Profiles",
        category: "PU Molding & Boiserie",
      },
      {
        src: "/images/wall-paneling/pu-molding-boiserie/pu_molding_boiserie-01.jpg",
        alt: "Luxury neoclassical PU molding boiserie living room wall",
        caption: "PU Molding (Boiserie) — Neoclassical Living Wall 01",
        category: "PU Molding & Boiserie",
      },
      {
        src: "/images/wall-paneling/pu-molding-boiserie/pu_molding_boiserie-02.jpg",
        alt: "Bespoke painted PU wall trims and wainscoting panel design",
        caption: "PU Molding (Boiserie) — Painted Wainscoting & Trims 02",
        category: "PU Molding & Boiserie",
      },
      {
        src: "/images/wall-paneling/pu-molding-boiserie/pu_molding_boiserie-03.jpg",
        alt: "Full height architectural PU frame molding hallway detail",
        caption: "PU Molding (Boiserie) — Full Height Frame Detailing 03",
        category: "PU Molding & Boiserie",
      },

      // 13. Marble & UV Sheets (3)
      {
        src: "/images/catalog/wall-paneling/uv-marble-panel.jpg",
        alt: "High gloss UV marble wall panels with brushed brass T-profile trims",
        caption: "UV Marble Sheets — Gloss Book Matched Panels & Brass Trims",
        category: "Marble & UV Sheets",
      },
      {
        src: "/images/catalog/wall-paneling/marble-wall-panel.jpg",
        alt: "Book matched backlit honey onyx and marble feature wall",
        caption: "Book Matched Marble & Backlit Onyx — Translucent Feature Wall",
        category: "Marble & UV Sheets",
      },
      {
        src: "/images/wall-paneling/marble-feature-wall/marble_feature_wall-01.jpg",
        alt: "Seamless book matched Italian marble TV and lobby feature wall",
        caption: "Marble Feature Wall — Book Matched Statement Backdrop",
        category: "Marble & UV Sheets",
      },
    ],
    faqs: [
      {
        q: "Which wall paneling materials are waterproof and termite proof for Indian homes?",
        a: "WPC fluted panels, PVC fluted louvers, PS (polystyrene) panels, charcoal louvers, UV marble sheets, exterior WPC louvers, and high density 3D PU panels are 100% waterproof, damp resistant, and termite proof, ideal for TV walls, lobbies, balconies, and damp-prone walls.",
      },
      {
        q: "Where should Fabric, Leather, and Velvet panels be used vs Charcoal, Metal, or Exterior Louvers?",
        a: "Fabric, Leatherette, and Velvet quilted panels are ideal for master bedroom headboards, home theaters, and executive lounges for acoustic softness; Charcoal, PS, Metal-Finish, Wood Veneer, PU Boiserie, and UV Marble shine on TV backdrops, foyers, and dining walls; Exterior WPC Louvers are built for weatherproof elevation facades.",
      },
      {
        q: "How long does wall paneling installation take for a living room or bedroom?",
        a: "Dry fix Fabric, Leather, Velvet, WPC, Charcoal, PS, Metal, and UV Marble panel walls are typically completed in 3 – 7 days with minimal dust, while book matched stone and PU spray boiserie take 7 – 15 days.",
      },
    ],
    priceRange: "Supply & Dry Fix Install",
    timeline: "5 – 15 Days",
    subServices: [
      "Fabric Panels, Leatherette Quilted Panels & Velvet Acoustic Wall Panels",
      "3D Sculpted PU Panels, Classic PU Wall Molding & Boiserie Frames",
      "Charcoal Louver Panels, PS (Polystyrene) Panels & PVC / WPC Fluted Panels",
      "Interior Louver Slats & Weatherproof Exterior Facade Louvers",
      "Metal-Finish Architectural Panels (Brushed Gold, Bronze & Graphite)",
      "Natural Wood Veneer Acoustic Slats, UV Marble Sheets & Backlit Onyx Walls",
    ],
    deliverables: [
      "3D Wall Elevation & Brass/LED Trim Detailing Drawings",
      "Moisture Safe Sub Frame & Laser Aligned Dry Fix Installation",
      "Zero-Joint Seam Finishing & Concealed Electrical/TV Routing",
      "Material Authenticity & On Site Workmanship Warranty Support",
    ],
    seoTitle: "Wall Paneling & Luxury Feature Walls — UP & Uttarakhand",
    seoDescription:
      "WPC fluted panels, charcoal louvers, wood veneer, UV marble, backlit onyx, PU molding, 3D PU & velvet wall paneling by Space Dezain across UP & Uttarakhand.",
    keywords: [
      "wall paneling contractor Rudrapur Bareilly",
      "WPC fluted and charcoal louver panels UP Uttarakhand",
      "UV marble sheet and backlit onyx wall India",
      "PU wall molding boiserie and 3D PU panels",
      "velvet acoustic headboard wall paneling",
    ],
  },
];

export const WARRANTY_GUARANTEES = [
  {
    title: "Factory Carcass & Joinery Warranty",
    badge: "In House Plant",
    description:
      "Covers BWP 710 marine plywood, HDHMR cores, modular kitchens, wardrobes, and custom furniture against manufacturing defects, delamination, and abnormal warping.",
  },
  {
    title: "Branded Hardware Warranty",
    badge: "Genuine Fitments",
    description:
      "Original manufacturer warranty coverage on soft close hinges, tandem drawer channels, lift-up stays, sliding tracks, and biometric smart locks.",
  },
  {
    title: "On Site Workmanship Guarantee",
    badge: "Civil & Interior",
    description:
      "Post handover service support covering carpentry alignment, electrical and plumbing joints, false ceiling finish cracks, and flooring installation quality.",
  },
  {
    title: "Material Authenticity Guarantee",
    badge: "Zero Substitution",
    description:
      "100% genuine calibrated boards, WPC panels, quartz and marble slabs, plus tested 220–240V India-compatible lighting drivers, never hidden downgrades.",
  },
  {
    title: "Timeline & Single Window Commitment",
    badge: "Accountable Delivery",
    description:
      "Clear milestone schedules and direct factory-to-site coordination across Rudrapur, Bareilly, and entire Uttar Pradesh & Uttarakhand.",
  },
] as const;

export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  "modular-kitchens": "/services/modular-kitchen-design",
  "kitchen-design-services": "/services/modular-kitchen-design",
  "home-theater-and-wall-paneling": "/services/home-theater-interior",
  "wardrobes-and-closets": "/services/bedroom-interior-design",
  "custom-furniture": "/products/furniture",
  "wall-paneling-and-ceilings": "/services/wall-paneling",
  "flooring-and-surfaces": "/services/false-ceiling-and-flooring",
  "exterior-elevations": "/services/turnkey-interior-design",
  "turnkey-home-interior-construction": "/services/turnkey-interior-design",
  "commercial-turnkey-spaces": "/services/office-and-commercial-interiors",
};

export const MANUFACTURING_CAPABILITIES = [
  {
    code: "01",
    title: "CNC Panel Sizing & Edge Banding",
    description:
      "Automated cutting and zero gap PUR edge banding on calibrated BWP 710 marine plywood and HDHMR cores for kitchens, wardrobes, and TV units.",
    spec: "Millimeter tolerance · Zero manual chipping",
  },
  {
    code: "02",
    title: "Dust Free PU, Acrylic & Veneer Finish Bay",
    description:
      "Dedicated surface finishing setup for multi coat satin/high-gloss PU paint, zero bubble acrylic lamination, membrane pressing, and natural wood veneer.",
    spec: "Uniform mirror / matte coat depth",
  },
  {
    code: "03",
    title: "All Kinds Custom Furniture, Doors & Upholstery Line",
    description:
      "Complete custom manufacturing for sofas, hydraulic king/queen beds, dining tables, TV consoles, solid wood & WPC doors, fluted wall paneling, office workstations, and commercial salon/retail fixtures.",
    spec: "All kinds custom manufacturing · Made to your dimensions",
  },
  {
    code: "04",
    title: "Pre-Dispatch Dry Fit & Hardware Check",
    description:
      "Tandem boxes, soft close sliding channels, concealed hinges, and tall larder units are checked before dispatch, so site installation stays fast and clean.",
    spec: "Zero middleman markups · Direct plant supply",
  },
] as const;

export const MATERIALS_SHOWCASE_BOARD = [
  {
    title: "WPC Fluted & Charcoal Louvers",
    categorySlug: "wall-paneling",
    tags: "Termite Proof · Dry Fix Cladding",
    image: "/images/living-and-dining/living-tv-unit-fluted-panel-brass-inlay-door.jpeg",
  },
  {
    title: "Book Matched Marble & Backlit Panels",
    categorySlug: "wall-paneling",
    tags: "Natural Stone · Ambient LED Wall",
    image: "/images/foyer-hall-and-panels/double-height-backlit-geometric-wall-chandelier.jpeg",
  },
  {
    title: "High Gloss Acrylic, PU & Glass Shutters",
    categorySlug: "modular-kitchens-wardrobes",
    tags: "BWP 710 Plywood · HDHMR Core",
    image: "/images/wardrobes/tall-glass-profile-wardrobe-warm-led-strip-lighting.jpeg",
  },
  {
    title: "Italian Marble, SPC & Quartz Surfaces",
    categorySlug: "flooring-and-surfaces",
    tags: "Waterproof Planks · Stain Proof Stone",
    image: "/images/foyer-hall-and-panels/foyer-lobby-marble-flooring-brass-inlay-doors-elevator.jpeg",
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
    budgetRange: "Factory Direct Turnkey",
    image: "/images/living-and-dining/living-tv-unit-fluted-panel-brass-inlay-door.jpeg",
    beforeImage: "/images/home-theaters/home-theater-recliner-seating-front-loungers.jpeg",
    galleryImages: [
      {
        src: "/images/living-and-dining/living-tv-unit-fluted-panel-brass-inlay-door.jpeg",
        alt: "Living lounge TV console with WPC fluted panel and brass inlay door",
        caption: "Custom TV unit pairing fluted louvers with a brushed brass inlay main door.",
      },
      {
        src: "/images/living-and-dining/residence-dining-marble.jpg",
        alt: "Six-seater Calacatta marble dining room with bouclé chairs and brass pendant chandelier",
        caption: "Calacatta marble dining zone with warm cove lighting and fluted walnut console.",
      },
      {
        src: "/images/living-and-dining/modern-white-marble-tv-unit-fluted-wood-display-shelves.jpeg",
        alt: "White marble TV cladding with illuminated fluted wood display shelves",
        caption: "Book matched marble wall cladding with recessed LED display joinery.",
      },
      {
        src: "/images/living-and-dining/residence-living-lounge.jpg",
        alt: "Warm contemporary luxury living lounge with book matched marble wall, fluted WPC panels, and curved bouclé sofa",
        caption: "Open living lounge pairing book matched marble, walnut fluted WPC, and 3000K cove lighting.",
      },
      {
        src: "/images/foyer-hall-and-panels/residence-foyer-entry.jpg",
        alt: "Luxury residential entrance foyer with fluted walnut double door, brass inlays, and alabaster sconces",
        caption: "Grand entry foyer with fluted walnut double doors, backlit alabaster sconces, and marble console.",
      },
    ],
    summary:
      "End to end residential execution featuring book matched marble walls, custom living room seating, recessed ceiling profiles, and factory built wardrobes.",
    challenge:
      "Coordinating civil modifications, electrical automation, stone cladding, and bespoke furniture without contractor delays or cost escalations.",
    solution:
      "Our in house civil engineers executed structural and gypsum ceiling works on site while our manufacturing plant built all kitchens, wardrobes, and sofas in parallel.",
    materials: ["Book Matched Marble", "BWP 710 Plywood", "Natural Wood Veneer", "Magnetic Track Lights"],
    testimonial: {
      quote:
        "We were honestly worried about coordinating civil work, false ceiling, and furniture separately. Vivek ji's team handled everything under one roof, the marble TV wall and fluted paneling turned out cleaner than our 3D renders, and handover happened right on the promised date.",
      author: "Rajesh Agarwal",
      role: "4 BHK Turnkey Home · Rudrapur",
    },
  },
  {
    slug: "factory-built-greige-modular-kitchen",
    title: "Factory Built Gloss Greige Modular Kitchen",
    category: "Modular Kitchen",
    style: "Minimalist",
    scopeLabel: "Modular Kitchen + Utility",
    bhkOrArea: "150 sq.ft L Shaped Kitchen",
    duration: "28 Days",
    budgetRange: "Factory Direct",
    image: "/images/kitchens/kitchen-greige-led.png",
    beforeImage: "/images/kitchens/grey-high-gloss-modular-kitchen-fluted-glass-cabinets.jpeg",
    galleryImages: [
      {
        src: "/images/kitchens/kitchen-greige-led.png",
        alt: "Factory built high gloss greige L shaped modular kitchen with plinth LED lighting",
        caption: "Finished greige acrylic L shaped kitchen with warm plinth and under cabinet LEDs.",
      },
      {
        src: "/images/kitchens/01-l-kitchen-wide-view.jpeg",
        alt: "Wide view of factory built L shaped modular kitchen",
        caption: "Wide ergonomic triangle layout balancing prep, sink, and cooking zones.",
      },
      {
        src: "/images/catalog/kitchens-wardrobes/kitchen-shutters-hardware.jpg",
        alt: "Modular kitchen shutter finishes and soft close tandem hardware",
        caption: "Calibrated BWP carcasses fitted with soft close tandem drawers and pull-outs.",
      },
    ],
    summary:
      "Precision L shaped modular kitchen manufactured in our plant with high gloss acrylic shutters, black glass profile uppers, quartz counters, and plinth LEDs.",
    challenge:
      "Delivering heavy duty daily Indian cooking durability alongside a clean, handleless architectural aesthetic.",
    solution:
      "Used calibrated BWP plywood carcasses, zero bubble acrylic fronts, tandem drawers, pull out pantry units, and integrated chimney/hob plumbing.",
    materials: ["BWP Plywood", "High Gloss Acrylic", "Glass Profile Shutters", "Quartz Countertop"],
    testimonial: {
      quote:
        "Finalizing the BWP plywood, acrylic shutter shades, and tandem hardware samples before production gave us full clarity. Installation took just a few days with zero mess, and every drawer closes smoothly even after heavy daily cooking.",
      author: "Neha & Amit Verma",
      role: "Modular Kitchen · Bareilly",
    },
  },
  {
    slug: "backlit-onyx-master-suite",
    title: "Backlit Marble & Tufted Master Suite",
    category: "Residential",
    style: "Modern",
    scopeLabel: "Master Suite + Walk in Closet",
    bhkOrArea: "Master Bedroom Suite",
    duration: "4 Weeks",
    budgetRange: "Factory Direct",
    image: "/images/bedrooms/bedroom-tufted-chandelier.png",
    beforeImage: "/images/bedrooms/master-suite-marble.png",
    galleryImages: [
      {
        src: "/images/bedrooms/bedroom-tufted-chandelier.png",
        alt: "Master bedroom suite with backlit marble feature wall and tufted bed",
        caption: "Backlit onyx/marble feature wall anchoring a custom tufted hydraulic king bed.",
      },
      {
        src: "/images/bedrooms/master-suite-marble.png",
        alt: "Marble feature wall master bedroom interior",
        caption: "Warm 3000K cove ceiling paired with seamless marble wall cladding.",
      },
      {
        src: "/images/bedrooms/master-bedroom-diamond-upholstered-headboard-mosaic-mirror.jpeg",
        alt: "Diamond upholstered headboard with bronze mosaic mirror paneling",
        caption: "Custom diamond tufted headboard flanked by beveled mosaic mirror panels.",
      },
      {
        src: "/images/bedrooms/bedroom-upholstered-suede-brass-inlay-feature-wall.jpeg",
        alt: "Suede upholstered bedroom feature wall with brass inlay trims",
        caption: "Soft suede wall paneling accented with precision brushed brass inlays.",
      },
      {
        src: "/images/catalog/furniture/dressing-table-vanity.jpg",
        alt: "Custom master suite dressing vanity mirror and storage console",
        caption: "Wall mounted dressing console with warm backlit mirror and organized drawers.",
      },
    ],
    summary:
      "Serene master bedroom integrating a backlit onyx/marble feature wall, custom hydraulic double bed, bedside units, and walk in wardrobe.",
    challenge:
      "Balancing warm hotel-suite lighting and generous hydraulic storage without crowding circulation around the bed.",
    solution:
      "Fabricated a custom king hydraulic bed and sleek wall mounted bedside tables in our plant, paired with recessed 3000K cove ceiling lighting.",
    materials: ["Backlit Onyx Panel", "Upholstered Headboard", "HDHMR", "PU Matte Finish"],
    testimonial: {
      quote:
        "We wanted a calm hotel-like master bedroom with proper hydraulic storage. From the backlit marble wall to the cushioned headboard and bedside lighting, every detail was matched well without making the room feel cramped.",
      author: "Harpreet Singh Gill",
      role: "Master Suite Interior · Haldwani",
    },
  },
  {
    slug: "brass-terrazzo-commercial-salon",
    title: "Commercial Salon & Studio Fit Out",
    category: "Commercial",
    style: "Modern",
    scopeLabel: "Commercial Turnkey",
    bhkOrArea: "1,150 sq.ft Commercial",
    duration: "5 Weeks",
    budgetRange: "Turnkey Commercial",
    image: "/images/salon-and-spa/salon-styling-stations.jpg",
    beforeImage: "/images/salon-and-spa/salon-reception-lounge.jpg",
    galleryImages: [
      {
        src: "/images/salon-and-spa/salon-styling-stations.jpg",
        alt: "Luxury commercial hair salon styling stations with arched backlit mirrors",
        caption: "Main styling floor with CRI 90+ backlit arched mirrors and PU consoles.",
      },
      {
        src: "/images/salon-and-spa/salon-reception-lounge.jpg",
        alt: "Commercial salon reception desk and client waiting lounge",
        caption: "Fluted reception counter and plush client waiting lounge.",
      },
      {
        src: "/images/salon-and-spa/spa-treatment-room.jpg",
        alt: "Serene commercial spa treatment suite with warm ambient lighting",
        caption: "Acoustic private spa therapy suite with dimmable warm lighting.",
      },
      {
        src: "/images/salon-and-spa/salon-wash-station.jpg",
        alt: "Commercial salon hair wash zone with concealed plumbing",
        caption: "Dedicated wet-zone wash bay engineered with concealed MEP plumbing.",
      },
      {
        src: "/images/salon-and-spa/salon-pedicure-studio.jpg",
        alt: "Bridal manicure and pedicure studio seating with brass accents",
        caption: "Custom upholstered mani-pedi studio with terrazzo flooring and brass trims.",
      },
    ],
    summary:
      "Turnkey commercial interior featuring brushed brass inlay mirrors, seamless terrazzo flooring, custom styling consoles, and high-CRI lighting.",
    challenge:
      "Delivering concealed wet-zone plumbing, heavy electrical load balancing, and custom brass joinery on a tight commercial opening deadline.",
    solution:
      "Our civil engineers handled MEP and terrazzo flooring on site while our factory pre-fabricated all mirror frames, counters, and storage cabinets.",
    materials: ["Brushed Brass Inlays", "Terrazzo Flooring", "CRI 90+ LED Profiles", "PU Consoles"],
    testimonial: {
      quote:
        "Launching a salon means strict opening deadlines. Space Dezain handled concealed wash-station plumbing, mirror lighting, reception desk, and flooring together, our studio opened on time and clients genuinely compliment the ambience.",
      author: "Ritu Saxena",
      role: "Salon Studio Owner · Kashipur",
    },
  },
  {
    slug: "pu-shaker-heritage-kitchen",
    title: "Sage Green & Walnut Glass-Pantry Kitchen",
    category: "Modular Kitchen",
    style: "Classic",
    scopeLabel: "Modular Kitchen & Dining",
    bhkOrArea: "135 sq.ft Kitchen",
    duration: "30 Days",
    budgetRange: "Factory Direct",
    image: "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
    beforeImage: "/images/kitchens/u-shaped-modular-kitchen-taupe-sage-acrylic-cabinets.jpeg",
    galleryImages: [
      {
        src: "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
        alt: "Sage green PU modular kitchen with walnut tinted glass pantry and dining zone",
        caption: "Sage green PU cabinetry paired with a tinted walnut glass tall pantry.",
      },
      {
        src: "/images/kitchens/u-shaped-modular-kitchen-taupe-sage-acrylic-cabinets.jpeg",
        alt: "U shaped taupe and sage green modular kitchen cabinets",
        caption: "Balanced U shaped storage wrapping around the central family dining bay.",
      },
      {
        src: "/images/kitchens/modular-kitchen-island-glass-pantry-globe-pendant.jpeg",
        alt: "Modular kitchen island with glass pantry and globe pendant lighting",
        caption: "Display glass pantry cabinets illuminated beneath sculptural globe pendants.",
      },
      {
        src: "/images/kitchens/straight-kitchen-fluted-wood-elevation.jpeg",
        alt: "Straight modular kitchen counter with fluted wood accent elevation",
        caption: "Warm fluted wood elevation detailing matching the heritage dining millwork.",
      },
      {
        src: "/images/catalog/flooring/quartz-countertop.jpg",
        alt: "Stain resistant veined quartz kitchen countertop slab",
        caption: "Non porous veined quartz worktops cut cleanly for daily Indian cooking.",
      },
    ],
    summary:
      "Sage green upper and base cabinetry paired with a tinted walnut glass pantry, marble-veined backsplash, built in appliance tower, and warm cove ceiling.",
    challenge:
      "Achieving uniform satin PU depth and durable moisture protection in an actively used family kitchen.",
    solution:
      "Sprayed HDHMR shutters in our controlled factory finish bay over waterproof BWP base units and quartz countertops.",
    materials: ["PU-Painted HDHMR", "BWP Plywood", "Quartz Slab", "Subway Tiles"],
    testimonial: {
      quote:
        "The sage green PU shutters and tinted glass tall pantry completely transformed our kitchen. It looks refined yet feels super practical for an Indian family kitchen, and the team fixed even minor alignment tweaks promptly.",
      author: "Priya & Ankit Mehra",
      role: "PU Modular Kitchen · Rudrapur",
    },
  },
  {
    slug: "fluted-walnut-executive-office",
    title: "Executive Office & Fluted Lounge",
    category: "Commercial",
    style: "Contemporary",
    scopeLabel: "Office & Study Fit Out",
    bhkOrArea: "650 sq.ft Executive Suite",
    duration: "3 Weeks",
    budgetRange: "Factory Direct",
    image: "/images/commercial-and-office/executive-office-cabin-glass-partition.jpg",
    beforeImage: "/images/commercial-and-office/home-office-fluted-walnut-floating-desk.jpg",
    galleryImages: [
      {
        src: "/images/commercial-and-office/executive-office-cabin-glass-partition.jpg",
        alt: "Executive office cabin with fluted walnut wall, custom desk, and glass partition",
        caption: "Director's suite featuring acoustic glass partitions and custom veneer desk.",
      },
      {
        src: "/images/commercial-and-office/home-office-fluted-walnut-floating-desk.jpg",
        alt: "Fluted walnut floating executive desk with warm architectural lighting",
        caption: "Cable-managed floating credenza paired with vertical WPC fluted louvers.",
      },
      {
        src: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_01.jpg",
        alt: "Custom executive office workstation desk and ergonomic seating",
        caption: "Factory built executive workstation engineered with concealed IT trays.",
      },
      {
        src: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_02.jpg",
        alt: "Modern commercial office furniture storage and desk setup",
        caption: "Coordinated side storage credenza and sleek matte laminate joinery.",
      },
      {
        src: "/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_03.jpg",
        alt: "Contemporary office lounge and collaborative workstation furniture",
        caption: "Client-facing executive lounge seating and collaborative meeting layout.",
      },
    ],
    summary:
      "Executive workspace pairing WPC fluted louvers, custom natural veneer executive tables, ergonomic seating, and linear architectural lighting.",
    challenge:
      "Combining acoustic privacy, concealed IT cabling, and warm client-facing hospitality in a compact footprint.",
    solution:
      "Combined WPC fluted acoustic wall panels with factory built cable-managed desks and magnetic track/linear pendant lights.",
    materials: ["WPC Fluted Panels", "Natural Veneer", "Tinted Glass", "Linear LED Profiles"],
    testimonial: {
      quote:
        "Our director cabin needed a sharp corporate look with proper cable management and sound privacy. Their acoustic fluted wall, glass partition, and custom executive desk were completed neatly on schedule with zero disruption.",
      author: "Saurabh Joshi",
      role: "Managing Director · Pantnagar",
    },
  },
  {
    slug: "walk-in-glass-wardrobe-master-suite",
    title: "Walk In Glass Closet & Arched Vanity Suite",
    category: "Residential",
    style: "Modern",
    scopeLabel: "Wardrobe & Dressing Suite",
    bhkOrArea: "Master Dressing Room",
    duration: "3 Weeks",
    budgetRange: "Factory Direct",
    image: "/images/wardrobes/walk-in-wardrobe-glass-shutters-arched-vanity-mirror.jpeg",
    beforeImage: "/images/wardrobes/walk-in-wardrobe-fluted-glass-profile-shutters.jpeg",
    galleryImages: [
      {
        src: "/images/wardrobes/walk-in-wardrobe-glass-shutters-arched-vanity-mirror.jpeg",
        alt: "Walk in wardrobe with slim tinted glass shutters and arched vanity mirror",
        caption: "L shaped walk in dressing room anchored by a backlit arched vanity console.",
      },
      {
        src: "/images/wardrobes/walk-in-wardrobe-fluted-glass-profile-shutters.jpeg",
        alt: "Walk in closet with fluted glass aluminium profile shutters",
        caption: "Slim aluminium fluted glass doors adding depth while concealing clutter.",
      },
      {
        src: "/images/wardrobes/tall-glass-profile-wardrobe-warm-led-strip-lighting.jpeg",
        alt: "Tall glass profile wardrobe with integrated warm 3000K LED strip lighting",
        caption: "Floor to ceiling tinted glass bays lit with recessed sensor LED profiles.",
      },
      {
        src: "/images/wardrobes/tinted-glass-profile-wardrobe-bedroom-reflection.jpeg",
        alt: "Tinted glass profile wardrobe elevation inside master bedroom",
        caption: "Reflective smoked glass shutters balancing brightness across the bedroom.",
      },
      {
        src: "/images/wardrobes/factory-built-four-door-modular-wardrobe-open-shelving.jpeg",
        alt: "Factory built four-door modular wardrobe with internal shelving organizers",
        caption: "Precision plant built HDHMR carcass interiors with custom organizer trays.",
      },
    ],
    summary:
      "L shaped walk in dressing room fabricated in our plant with slim aluminium tinted glass shutters, warm 3000K internal LED profiles, and a custom arched vanity mirror console.",
    challenge:
      "Maximizing vertical storage and display clarity inside a dedicated dressing room without making the space feel enclosed.",
    solution:
      "Combined smoked glass profile shutters, high gloss overhead lofts, and warm internal strip lighting aligned with a bespoke arched dressing counter.",
    materials: ["Tinted Glass Shutters", "HDHMR", "Warm 3000K LED", "High Gloss Loft Laminate"],
    testimonial: {
      quote:
        "The L shaped walk in wardrobe with warm sensor LEDs and arched vanity mirror used every corner of our dressing room smartly. The tinted glass shutters keep everything visible yet super tidy.",
      author: "Sunita Arora",
      role: "Walk In Wardrobe Suite · Moradabad",
    },
  },
  {
    slug: "private-acoustic-home-theater",
    title: "Acoustic Teal Velvet Home Cinema",
    category: "Residential",
    style: "Contemporary",
    scopeLabel: "Home Theater Turnkey",
    bhkOrArea: "420 sq.ft Private Cinema",
    duration: "4 Weeks",
    budgetRange: "Turnkey + Direct Import",
    image: "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
    beforeImage: "/images/home-theaters/home-theater-screen-acoustic-teal-velvet-loungers.jpeg",
    galleryImages: [
      {
        src: "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
        alt: "Private home theater with tiered recliners and teal velvet acoustic wall panels",
        caption: "Geometric teal velvet acoustic walls with brushed brass inlays and tiered decks.",
      },
      {
        src: "/images/home-theaters/home-theater-screen-acoustic-teal-velvet-loungers.jpeg",
        alt: "4K private cinema projection screen with acoustic velvet wall",
        caption: "Acoustic front wall framing the 4K projection screen with concealed speakers.",
      },
      {
        src: "/images/home-theaters/home-theater-recliners-floor-loungers-teal-acoustic-wall.jpeg",
        alt: "Home theater motorized recliners and front floor loungers",
        caption: "Imported motorized cinema recliners paired with plush front-row loungers.",
      },
      {
        src: "/images/home-theaters/home-theater-recliner-seating-front-loungers.jpeg",
        alt: "Stepped seating layout inside private residential home theater",
        caption: "Stepped acoustic platform ensuring unobstructed sightlines for every seat.",
      },
      {
        src: "/images/home-theaters/home-theater-projector-screen-wide-angle-loungers.jpeg",
        alt: "Wide angle private home cinema view showing projection screen and tiered loungers",
        caption: "Wide angle cinema elevation aligning projection throw with front loungers.",
      },
    ],
    summary:
      "Sound-isolated private home theater featuring geometric teal velvet acoustic wall paneling with brass inlays, tiered motorized recliners, floor loungers, and 4K projection.",
    challenge:
      "Achieving cinema-grade acoustic dampening, stepped floor sightlines, and concealed AV wiring in a residential villa room.",
    solution:
      "Built stepped acoustic platforms with plush carpet, custom quilted wall panels, and installed imported motorized recliners and floor loungers.",
    materials: ["Acoustic Velvet Panels", "Brushed Brass Inlay", "Motorized Recliners", "Acoustic Carpet"],
    testimonial: {
      quote:
        "We always wanted a proper family cinema room at home. Space Dezain managed the stepped platform, acoustic velvet paneling, sound isolation, and imported motorized recliners smoothly, movie nights genuinely feel like a private theatre.",
      author: "Vikram Chauhan",
      role: "Private Home Theater · Dehradun",
    },
  },
  {
    slug: "double-height-chandelier-foyer-villa",
    title: "Double Height Chandelier & 3D Backlit Foyer",
    category: "Turnkey & Exterior",
    style: "Modern",
    scopeLabel: "Foyer Architecture + Direct Import",
    bhkOrArea: "Double Height Villa Atrium",
    duration: "5 Weeks",
    budgetRange: "Turnkey + Direct Import",
    image: "/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg",
    beforeImage: "/images/foyer-hall-and-panels/double-height-backlit-geometric-wall-chandelier.jpeg",
    galleryImages: [
      {
        src: "/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg",
        alt: "Double height villa foyer with crystal cascade chandelier and 3D backlit wall",
        caption: "22 ft double height villa atrium featuring a suspended crystal cascade chandelier.",
      },
      {
        src: "/images/foyer-hall-and-panels/double-height-backlit-geometric-wall-chandelier.jpeg",
        alt: "Backlit geometric 3D wall paneling in double height foyer",
        caption: "Staggered geometric 3D wall panels wired with concealed warm LED backlighting.",
      },
      {
        src: "/images/catalog/imports/imported-chandelier.jpg",
        alt: "Direct China-imported multi tier crystal chandelier detail",
        caption: "Direct-imported architectural chandelier engineered for Indian 220–240V supply.",
      },
      {
        src: "/images/catalog/wall-paneling/marble-wall-panel.jpg",
        alt: "Large format veined marble feature wall cladding",
        caption: "Seamless marble-veined wall cladding anchoring the ground foyer elevation.",
      },
      {
        src: "/images/catalog/flooring/italian-marble-floor.jpg",
        alt: "Polished Italian marble foyer flooring",
        caption: "Mirror-finish Italian marble flooring reflecting the atrium chandelier glow.",
      },
    ],
    summary:
      "Dramatic double height villa foyer pairing staggered backlit 3D wall panels, structural spider-glazed curtain wall, and a suspended China-imported crystal cascade chandelier.",
    challenge:
      "Rigging a heavy multi tier crystal chandelier at 22 ft height alongside concealed backlit wall panel wiring.",
    solution:
      "Engineered ceiling anchor plates during civil execution and installed the imported crystal chandelier and warm LED wall panels cleanly.",
    materials: ["3D Backlit Wall Panels", "Crystal Cascade Chandelier", "Toughened Curtain Glass", "Textured Plaster"],
    testimonial: {
      quote:
        "Finding a reliable double height chandelier locally was tough. Space Dezain imported it directly from China, reinforced the ceiling anchor properly during civil work, and installed everything cleanly with warm dimmable lighting.",
      author: "Deepak Malhotra",
      role: "Direct China Import & Foyer · Rampur",
    },
  },
  {
    slug: "modern-villa-exterior-and-landscape",
    title: "Contemporary Villa Facade & Landscape",
    category: "Turnkey & Exterior",
    style: "Contemporary",
    scopeLabel: "Exterior Elevation + Civil",
    bhkOrArea: "Independent Villa & Lawn",
    duration: "12 Weeks",
    budgetRange: "Turnkey Construction",
    image: "/images/exteriors-and-entrances/modern-villa-exterior-facade-glass-balcony-dusk.jpeg",
    beforeImage: "/images/exteriors-and-entrances/luxury-villa-exterior-landscaped-lawn-garden-view.jpeg",
    galleryImages: [
      {
        src: "/images/exteriors-and-entrances/modern-villa-exterior-facade-glass-balcony-dusk.jpeg",
        alt: "Modern villa exterior facade with cantilevered glass balconies at dusk",
        caption: "Dusk elevation showcasing cantilevered terraces, stone cladding, and warm LEDs.",
      },
      {
        src: "/images/exteriors-and-entrances/luxury-villa-exterior-landscaped-lawn-garden-view.jpeg",
        alt: "Luxury villa exterior with landscaped lawn and garden sit-out",
        caption: "Landscaped perimeter lawn, pathway lighting, and stone facade detailing.",
      },
      {
        src: "/images/exteriors-and-entrances/main-entrance-double-wooden-door-fluted-ceiling-lanterns.jpeg",
        alt: "Villa main entrance double wooden door with fluted ceiling and lanterns",
        caption: "Grand double door wooden entry framed by a fluted soffit and warm lanterns.",
      },
      {
        src: "/images/exteriors-and-entrances/villa-elevation-daylight.jpg",
        alt: "Contemporary North Indian luxury villa daylight elevation with cantilevered slabs and teakwood facade fins",
        caption: "Morning daylight elevation highlighting cantilevered concrete slabs, teakwood fins, and lawn pavers.",
      },
      {
        src: "/images/exteriors-and-entrances/villa-terrace-pergola.jpg",
        alt: "Luxury villa rooftop terrace with charcoal steel pergola, wood-slat soffit, and outdoor firepit lounge",
        caption: "Golden hour rooftop terrace pergola with wood-slat soffit, LED strips, and outdoor lounge.",
      },
    ],
    summary:
      "Complete exterior elevation featuring cantilevered terraces, toughened glass balcony railings, stone-clad columns, vertical facade fins, and landscaped lawn sit-outs.",
    challenge:
      "Creating a weather-durable modern architectural elevation that balances large daylight glazing with thermal comfort.",
    solution:
      "Executed structural projections, exterior stone and textured cladding, frameless glass railings, and landscaped perimeter lighting under one window.",
    materials: ["Toughened Glass Railing", "Exterior Stone Cladding", "Vertical Facade Fins", "Weatherproof Texture"],
    testimonial: {
      quote:
        "Giving both our villa exterior elevation and full interior furniture to one team was the best decision we made. The front facade, glass railings, windows, and interiors feel completely connected, and everything finished right on time.",
      author: "Manish Rawat",
      role: "Independent Villa · Nainital Road",
    },
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation, Plot Size & Floor Plan Review",
    duration: "Day 1–3",
    milestone: "Free Consultation / Site Visit",
    description:
      "Share your plot size or floor plan and meet our in house designers and civil engineers for material selection and space planning.",
  },
  {
    step: "02",
    title: "Civil Assessment & Space Planning",
    duration: "Week 1",
    milestone: "Single Window Scope Lock",
    description:
      "Our civil engineers and design team map room proportions, structural walls, plumbing/electrical points, and a transparent factory direct budget.",
  },
  {
    step: "03",
    title: "3D Visualization & Working Drawings",
    duration: "Week 2–3",
    milestone: "Design Approval",
    description:
      "Review 3D interior and exterior elevation views alongside complete civil, false ceiling, lighting, and furniture working drawings.",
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
    title: "In House Factory Production & Site Civil Execution",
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
      "Clean on site installation by factory technicians, multi point civil & carpentry snag checks, and coordinated single window handover.",
  },
] as const;

export const DIRECT_IMPORT_WORKFLOW = [
  {
    step: "01",
    title: "3D & Dimension Match",
    description:
      "Select China-imported chandeliers, pendants, sconces, or luxury furniture tailored to your room proportions and 3D lighting layout.",
  },
  {
    step: "02",
    title: "Direct China Sourcing",
    description:
      "Procured directly from vetted partner manufacturers in China, bypassing retail showroom markups and distributor commissions.",
  },
  {
    step: "03",
    title: "QC & Protected Transit",
    description:
      "Pre-dispatch inspection, reinforced export foam/wooden crating, and 220–240V India electrical driver verification.",
  },
  {
    step: "04",
    title: "Complete On Site Installation",
    description:
      "Heavy-chandelier ceiling reinforcement, electrical hookup, furniture assembly, room placement, and final testing handled by our team.",
  },
] as const;

export const IMPORT_FAQS = [
  {
    q: "What lighting and furniture products do you import directly from China?",
    a: "We directly import designer chandeliers, double height cascades, alabaster/fluted pendants, wall sconces, 48V magnetic tracks, as well as luxury sofas, accent armchairs, sintered-stone/marble dining sets, and consoles.",
  },
  {
    q: "Does Space Dezain handle shipping, customs, and complete on site installation?",
    a: "Yes. From China factory sourcing and protective export crating to safe delivery, ceiling reinforcement, electrical driver hookups, and furniture assembly on site, our team handles everything end-to-end.",
  },
  {
    q: "Are China-imported lights compatible with Indian 220–240V power?",
    a: "Yes. Every chandelier, pendant, and magnetic track system is specified and tested with 220–240V Indian-compatible LED drivers and warm 3000K/tri-color dimming before site installation.",
  },
  {
    q: "Can we order imported designer lights or furniture without a full home renovation?",
    a: "Yes. Homeowners, villas, salons, and commercial offices can book standalone imported lighting or furniture supply with complete on site installation via our Direct Imports team.",
  },
] as const;

export const FAQS = [
  {
    q: "What is Space Dezain (spacedezain.com)?",
    a: "Space Dezain (www.spacedezain.com) is a single window turnkey interior design, civil construction, and all kinds custom manufacturing firm headquartered in Rudrapur, Uttarakhand, serving entire Uttar Pradesh and Uttarakhand. Led by Interior Designer Vivek Gupta with 15 years of experience, Space Dezain operates its own manufacturing plant in Bareilly and directly imports designer lighting and luxury furniture from China with complete on site installation.",
  },
  {
    q: "What makes Space Dezain different from typical interior designers or contractors?",
    a: "We are a complete turnkey interior design and construction firm with 15 years of industry experience, our own in house civil engineers and designers, and our own manufacturing plant for modular kitchens, wardrobes, and custom furniture. Everything runs through a single window system directly from our factory, eliminating middlemen and vendor commissions.",
  },
  {
    q: "Which cities and areas does Space Dezain serve?",
    a: "We serve the entire states of Uttar Pradesh and Uttarakhand, including Rudrapur, Haldwani, Nainital, Kashipur, Pantnagar, Dehradun, Haridwar, Bareilly, Moradabad, Rampur, Lucknow, and Noida. We also supply and install curated Direct China Import packages pan-India.",
  },
  {
    q: "How can we inspect materials or finalize our project scope?",
    a: "Share your plot size or floor plan and book a free consultation or site visit with our team at Bhoorarani road, opp Shyam Shyam phase 1, Rudrapur, we bring calibrated BWP plywood, HDHMR, WPC, acrylic/PU, and hardware sample kits directly to your consultation.",
  },
  {
    q: "Do you handle both civil construction / exterior elevations and interiors?",
    a: "Yes. Our qualified civil engineers and designers handle complete turnkey scopes, from civil layout, exterior elevations, doors and uPVC/aluminium windows, false ceilings, and flooring to custom furniture, lighting, and soft furnishings.",
  },
  {
    q: "What product categories and finishes can we select from Space Dezain?",
    a: "We offer deep expertise across 7 complete categories: Custom Furniture, Modular Kitchens & Wardrobes, Doors & Windows, Wall Paneling & Luxury Paneling (from WPC fluted panels to backlit onyx & book matched marble), Ceiling Designs, Flooring & Surfaces (Italian marble, SPC, quartz, vitrified tiles), and Lighting & Furnishings.",
  },
  {
    q: "How do I start a consultation or get an estimate?",
    a: "Click 'Book consultation' or 'Share floor plan' anywhere on the website, upload your floor plan or plot dimensions, or message us directly on WhatsApp (+91 6397525154 / +91 9897891918).",
  },
  {
    q: "Do you supply and install custom furniture or kitchens without full house renovation?",
    a: "Yes. Homeowners, interior buyers, and commercial clients can order standalone modular kitchens, wardrobes, custom sofas/beds/dining sets, WPC wall panels, false ceilings, or uPVC/aluminium windows directly from our product catalogue at factory direct pricing.",
  },
  {
    q: "How does your direct manufacturer pricing keep project budgets predictable?",
    a: "Because Space Dezain operates its own plant for modular kitchens, wardrobes, and custom furniture alongside direct sourcing across thousands of materials, you avoid multiple vendor commissions and middleman markups, with clear scope specifications locked before production begins.",
  },
  {
    q: "What Guarantee and Warranty does Space Dezain provide on interiors and manufacturing?",
    a: "Space Dezain provides Factory Carcass & Joinery Warranty on plant built kitchens, wardrobes, and custom furniture, original Branded Hardware Warranty on soft close hinges/channels/smart locks, On Site Workmanship Guarantee on civil and installation work, and a 100% Material Authenticity Guarantee. Exact coverage durations are clearly documented in your signed project agreement.",
  },
  {
    q: "Do you handle colony development works like drainage, STP plant, roads, solar, parks, and temples?",
    a: "Yes. Our in house civil engineering team executes complete residential colony and township development across entire Uttar Pradesh and Uttarakhand, including underground drainage systems, STP plants, RCC/bituminous road work, solar street lighting, landscaped parks, temple construction, entrance gates, and boundary walls.",
  },
  ...IMPORT_FAQS,
] as const;

export const UI_COPY = {
  navHome: "Home",
  navProjects: "Projects",
  navServices: "Services",
  navProducts: "Products",
  navImports: "Luxurious Import from China",
  navManufacturing: "Manufacturing",
  navAbout: "About Us",
  navContact: "Contact",
  ctaQuote: "Book consultation",
  ctaHero: "Get a free consultation",
  ctaSharePlan: "Share floor plan",
  ctaProjects: "View Projects",
  heroBadge: "15 Years Experience · In House Plant · Single Window Turnkey",
  heroTitle: "We shape what you imagine",
  heroSubtitle:
    "Turnkey interior design, civil construction, and all kinds custom manufacturing across entire Uttar Pradesh & Uttarakhand, backed by 15 years of experience and in house engineers.",
} as const;

export interface CorporateClient {
  name: string;
  sector: string;
  scope: string;
  logo: string;
}

export const CORPORATE_CLIENTS: CorporateClient[] = [
  {
    name: "Tata Motors",
    sector: "Automotive & Mobility",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/tata-motors.svg",
  },
  {
    name: "Bajaj Auto",
    sector: "Automotive Manufacturing",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/bajaj-auto.svg",
  },
  {
    name: "Voltas",
    sector: "Engineering & Cooling",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/voltas.svg",
  },
  {
    name: "Greenply",
    sector: "Architectural Surfaces",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/greenply.svg",
  },
  {
    name: "Parle",
    sector: "FMCG & Foods",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/parle.svg",
  },
  {
    name: "Nestlé",
    sector: "Global FMCG & Nutrition",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/nestle.svg",
  },
  {
    name: "Interarch",
    sector: "Pre-Engineered Buildings",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/interarch.svg",
  },
  {
    name: "Minda Industries",
    sector: "Automotive Systems",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/minda-industries.svg",
  },
  {
    name: "Endurance",
    sector: "Auto Components",
    scope: "Office Furniture & Interiors",
    logo: "/images/clients/endurance.svg",
  },
];
