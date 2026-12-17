export type GalleryPhotoCategory =
  | "Modular Kitchens"
  | "Wardrobes & Closets"
  | "Bedrooms & Suites"
  | "Living & Dining"
  | "Home Theaters"
  | "Ceilings & Lighting"
  | "Foyers & Wall Panels"
  | "Exteriors & Entrances"
  | "Offices & Commercial"
  | "Manufacturing Plant";

export type GalleryVideoCategory =
  | "Full Home Walkthroughs"
  | "Modular Kitchens"
  | "Living & Furniture"
  | "Wardrobes & Closets"
  | "Commercial & Ceilings"
  | "Exteriors & Elevations";

export interface GalleryPhotoItem {
  src: string;
  title: string;
  category: GalleryPhotoCategory;
}

export interface GalleryVideoItem {
  src: string;
  title: string;
  description: string;
  category: GalleryVideoCategory;
}

export const GALLERY_PHOTO_CATEGORIES: readonly GalleryPhotoCategory[] = [
  "Modular Kitchens",
  "Wardrobes & Closets",
  "Bedrooms & Suites",
  "Living & Dining",
  "Home Theaters",
  "Ceilings & Lighting",
  "Foyers & Wall Panels",
  "Exteriors & Entrances",
  "Offices & Commercial",
  "Manufacturing Plant",
] as const;

export const GALLERY_VIDEO_CATEGORIES: readonly GalleryVideoCategory[] = [
  "Full Home Walkthroughs",
  "Modular Kitchens",
  "Living & Furniture",
  "Wardrobes & Closets",
  "Commercial & Ceilings",
  "Exteriors & Elevations",
] as const;

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  // Modular Kitchens (10)
  {
    src: "/images/kitchens/kitchen-greige-led.png",
    title: "Gloss Greige Modular Kitchen with Plinth LED",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/kitchen-teal-brass.png",
    title: "PU-Painted Teal & Brushed Brass Kitchen",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/modular-kitchen-island-glass-pantry-globe-pendant.jpeg",
    title: "Island Modular Kitchen with Glass Pantry & Pendants",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg",
    title: "Sage Green Modular Kitchen & Dining Pantry",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/u-shaped-modular-kitchen-taupe-sage-acrylic-cabinets.jpeg",
    title: "U-Shaped Taupe & Sage Acrylic Modular Kitchen",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/grey-high-gloss-modular-kitchen-fluted-glass-cabinets.jpeg",
    title: "High-Gloss Grey Kitchen with Fluted Glass Uppers",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/straight-kitchen-fluted-wood-elevation.jpeg",
    title: "Straight Kitchen with Fluted Wood Elevation",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/01-l-kitchen-wide-view.jpeg",
    title: "Mint L-Shaped Modular Kitchen — Wide View",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/02-l-kitchen-sink-window-view.jpeg",
    title: "Mint L-Shaped Kitchen — Sink & Window Bay",
    category: "Modular Kitchens",
  },
  {
    src: "/images/kitchens/03-l-kitchen-hob-fridge-view.jpeg",
    title: "Mint L-Shaped Kitchen — Hob & Appliance Tower",
    category: "Modular Kitchens",
  },

  // Wardrobes & Closets (7)
  {
    src: "/images/wardrobes/walk-in-wardrobe-fluted-glass-profile-shutters.jpeg",
    title: "Walk-In Wardrobe with Fluted Glass Profile Shutters",
    category: "Wardrobes & Closets",
  },
  {
    src: "/images/wardrobes/walk-in-wardrobe-glass-shutters-arched-vanity-mirror.jpeg",
    title: "Walk-In Glass Closet & Arched Vanity Mirror",
    category: "Wardrobes & Closets",
  },
  {
    src: "/images/wardrobes/tall-glass-profile-wardrobe-warm-led-strip-lighting.jpeg",
    title: "Tall Glass-Profile Wardrobe with Warm 3000K LED",
    category: "Wardrobes & Closets",
  },
  {
    src: "/images/wardrobes/tinted-glass-profile-wardrobe-bedroom-reflection.jpeg",
    title: "Tinted Glass Wardrobe & Bedroom Suite",
    category: "Wardrobes & Closets",
  },
  {
    src: "/images/wardrobes/factory-built-four-door-modular-wardrobe-open-shelving.jpeg",
    title: "Factory-Built 4-Door Modular Wardrobe in Plant",
    category: "Wardrobes & Closets",
  },
  {
    src: "/images/wardrobes/01-wardrobe-13ft4in-with-window-drawers.jpeg",
    title: "13'4\" Full-Wall Wardrobe with Window Drawers",
    category: "Wardrobes & Closets",
  },
  {
    src: "/images/wardrobes/02-wardrobe-12ft-hanging-only.jpeg",
    title: "12 ft Floor-to-Ceiling Hanging Wardrobe",
    category: "Wardrobes & Closets",
  },

  // Bedrooms & Suites (8)
  {
    src: "/images/bedrooms/bedroom-tufted-chandelier.png",
    title: "Tufted Master Bedroom with Backlit Onyx Wall",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/bedrooms/master-suite-marble.png",
    title: "Marble Feature Wall Master Bedroom Suite",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/bedrooms/master-bedroom-diamond-upholstered-headboard-mosaic-mirror.jpeg",
    title: "Diamond Upholstered Headboard & Mosaic Mirror",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/bedrooms/bedroom-upholstered-headboard-bird-pendants.jpeg",
    title: "Upholstered Headboard & Sculptural Bird Pendants",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/bedrooms/bedroom-upholstered-suede-brass-inlay-feature-wall.jpeg",
    title: "Suede Upholstered Headboard with Brass Inlay Wall",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/bedrooms/bedroom-botanical-wallpaper-linear-ceiling-light.jpeg",
    title: "Botanical Accent Wall & Linear Ceiling Bedroom",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/bedrooms/bedroom-geometric-wooden-shelf-wall-linear-lights.jpeg",
    title: "Geometric Wooden Shelf Wall & Linear Lighting",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/bedrooms/study-desk-fluted-wall-wooden-shelves.jpeg",
    title: "Custom Study Desk with Fluted Wall & Shelving",
    category: "Bedrooms & Suites",
  },

  // Living & Dining (9)
  {
    src: "/images/hero/Warm Modern Luxury Living Room.png",
    title: "Warm Modern Luxury Living Room & Fluted Lounge",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/living-tv-unit-fluted-panel-brass-inlay-door.jpeg",
    title: "Living TV Console with Fluted Panel & Brass Door",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/living-tv-unit-marble-cladding-fluted-wall-shelves.jpeg",
    title: "Marble-Clad Living TV Unit & Fluted Display",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/modern-white-marble-tv-unit-fluted-wood-display-shelves.jpeg",
    title: "White Marble TV Console & Fluted Wood Shelves",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/living-room-retractable-fandelier-sliding-glass-door.jpeg",
    title: "Living Lounge with Retractable Fandelier & Slider",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/01-dining-staircase-window-wide-view.jpeg",
    title: "Dining & Staircase Bay — Wide Architectural View",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/02-dining-under-stair-storage-view.jpeg",
    title: "Dining Area with Custom Under-Stair Storage",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/03-dining-ceiling-chandelier-top-view.jpeg",
    title: "Dining Cove Ceiling & Statement Chandelier",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/tv-unit-3d-viewport-wip.jpeg",
    title: "Custom TV Console — 3D Working Elevation",
    category: "Living & Dining",
  },

  // Home Theaters (5)
  {
    src: "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
    title: "Acoustic Teal Velvet Home Theater & Tiered Recliners",
    category: "Home Theaters",
  },
  {
    src: "/images/home-theaters/home-theater-screen-acoustic-teal-velvet-loungers.jpeg",
    title: "Private Cinema Screen & Teal Acoustic Wall",
    category: "Home Theaters",
  },
  {
    src: "/images/home-theaters/home-theater-recliners-floor-loungers-teal-acoustic-wall.jpeg",
    title: "Tiered Motorized Recliners & Floor Loungers",
    category: "Home Theaters",
  },
  {
    src: "/images/home-theaters/home-theater-projector-screen-wide-angle-loungers.jpeg",
    title: "Home Cinema Wide Angle — Projector & Seating",
    category: "Home Theaters",
  },
  {
    src: "/images/home-theaters/home-theater-recliner-seating-front-loungers.jpeg",
    title: "Luxury Recliner & Front Lounger Cinema Seating",
    category: "Home Theaters",
  },

  // Ceilings & Lighting (8)
  {
    src: "/images/ceilings-and-lighting/spiral-sculptural-false-ceiling-backlit-led-corridor.jpeg",
    title: "Sculptural Spiral False Ceiling & Backlit LED",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/ceilings-and-lighting/ceiling-retractable-crystal-fandelier-cove-light.jpeg",
    title: "Retractable Crystal Fandelier & Recessed Cove",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/ceilings-and-lighting/hall-geometric-led-ceiling-luxury-fans.jpeg",
    title: "Geometric LED False Ceiling & Designer Fans",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/ceilings-and-lighting/kitchen-false-ceiling-cove-light.jpeg",
    title: "Kitchen Cove False Ceiling with Profile Light",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/ceilings-and-lighting/double-stepped-gypsum-cove-ceiling-under-construction.jpeg",
    title: "Double-Stepped Gypsum Cove Ceiling Framing",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/ceilings-and-lighting/gypsum-layered-tray-ceiling-construction-site.jpeg",
    title: "Layered Gypsum Tray Ceiling Execution on Site",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/ceilings-and-lighting/oval-multi-tier-pop-false-ceiling-under-construction.jpeg",
    title: "Oval Multi-Tier POP False Ceiling Craftsmanship",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/ceilings-and-lighting/curved-wardrobe-plywood-partition-tray-ceiling-progress.jpeg",
    title: "Curved Wardrobe Joinery & Tray Ceiling Work",
    category: "Ceilings & Lighting",
  },

  // Foyers & Wall Panels (8)
  {
    src: "/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg",
    title: "Double-Height Crystal Chandelier & 3D Backlit Wall",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/foyer-hall-and-panels/double-height-backlit-geometric-wall-chandelier.jpeg",
    title: "Double-Height Backlit Geometric Feature Wall",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/foyer-hall-and-panels/hall-cove-ceiling-diamond-backlit-wall-panel.jpeg",
    title: "Diamond Backlit Wall Panel & Cove Hall Ceiling",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/foyer-hall-and-panels/foyer-lobby-marble-flooring-brass-inlay-doors-elevator.jpeg",
    title: "Marble Foyer Lobby with Brass Inlay Doors",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/foyer-hall-and-panels/botanical-feature-wall-wooden-slat-partitions.jpeg",
    title: "Botanical Feature Wall & Wooden Slat Partitions",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/foyer-hall-and-panels/elevator-granite-cladding-brass-inlay-wooden-door.jpeg",
    title: "Granite Lift Cladding & Brass Inlay Wooden Door",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/foyer-hall-and-panels/elevator-granite-frame-stainless-doors.jpeg",
    title: "Granite Elevator Frame & Stainless Steel Doors",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/foyer-hall-and-panels/hall-wall-molding-installation-foyer-water-feature.jpeg",
    title: "Classic Wall Molding & Foyer Water Feature",
    category: "Foyers & Wall Panels",
  },

  // Exteriors & Entrances (7)
  {
    src: "/images/exteriors-and-entrances/modern-villa-exterior-facade-glass-balcony-dusk.jpeg",
    title: "Contemporary Villa Facade & Glass Balcony at Dusk",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/exteriors-and-entrances/luxury-villa-exterior-landscaped-lawn-garden-view.jpeg",
    title: "Luxury Villa Exterior & Landscaped Garden",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/exteriors-and-entrances/main-entrance-double-wooden-door-fluted-ceiling-lanterns.jpeg",
    title: "Main Entrance Double Wooden Door & Fluted Soffit",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-front-render.jpeg",
    title: "Shyama Shyam Garden Phase-2 Gate — Front Elevation",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-perspective-render.jpeg",
    title: "Shyama Shyam Garden Phase-2 Gate — Perspective",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-wide-view.jpeg",
    title: "Shyama Shyam Garden Phase-2 Gate — Wide View",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/exteriors-and-entrances/shyama-shyam-garden-phase-2-entrance-gate-closeup-render.jpeg",
    title: "Shyama Shyam Garden Phase-2 Gate — Closeup",
    category: "Exteriors & Entrances",
  },

  // Offices & Commercial (3)
  {
    src: "/images/commercial-and-office/executive-office-cabin-glass-partition.jpg",
    title: "Executive Office Cabin with Glass Partition",
    category: "Offices & Commercial",
  },
  {
    src: "/images/commercial-and-office/home-office-fluted-walnut-floating-desk.jpg",
    title: "Home Office Studio with Fluted Walnut Floating Desk",
    category: "Offices & Commercial",
  },
  {
    src: "/images/commercial-and-office/salon-brass-led.png",
    title: "Luxury Salon Fit-Out with Brass Mirror & Terrazzo",
    category: "Offices & Commercial",
  },

  // Manufacturing Plant (2)
  {
    src: "/images/factory/factory2.jpg",
    title: "Space Dezain Manufacturing Facility & Design Mezzanine",
    category: "Manufacturing Plant",
  },
  {
    src: "/images/factory/factory.jpg",
    title: "Bareilly In-House Production Floor & Joinery Bay",
    category: "Manufacturing Plant",
  },
];

export const GALLERY_VIDEOS: GalleryVideoItem[] = [
  // Full Home Walkthroughs (6)
  {
    src: "/videos/luxury-residence-pooja-living-kitchen-tour.mp4",
    title: "Complete Residence Walkthrough — Living, Pooja & Kitchen",
    description:
      "End-to-end tour covering living room seating, backlit pooja mandir joinery, modular kitchen, and finished bedrooms.",
    category: "Full Home Walkthroughs",
  },
  {
    src: "/videos/complete-home-interior-bedroom-wardrobe-reel.mp4",
    title: "Full Home Interior — Bedrooms, Wardrobes & Cove Lighting",
    description:
      "Warm 3000K cove ceilings, custom upholstered headboards, and floor-to-ceiling wardrobes crafted in our plant.",
    category: "Full Home Walkthroughs",
  },
  {
    src: "/videos/turnkey-home-kitchen-living-showcase.mp4",
    title: "Turnkey Residence — Kitchen & Living Room Showcase",
    description:
      "Single-window turnkey home execution blending modular cabinetry, stone surfaces, and tailored lighting.",
    category: "Full Home Walkthroughs",
  },
  {
    src: "/videos/modern-home-kitchen-dining-fluted-tv-unit-tour.mp4",
    title: "Modern Home Tour — Kitchen, Dining & Fluted TV Console",
    description:
      "Walkthrough of custom fluted TV wall paneling, dining zone, and coordinated modular kitchen finishes.",
    category: "Full Home Walkthroughs",
  },
  {
    src: "/videos/luxury-bedroom-modular-kitchen-living-showcase.mp4",
    title: "Space Dezain Signature Showcase — Bedroom, Kitchen & Living",
    description:
      "Botanical arched headboard bedroom, handleless modular kitchen, and double-height chandelier living hall.",
    category: "Full Home Walkthroughs",
  },
  {
    src: "/videos/dark-luxury-turnkey-interior-concepts.mp4",
    title: "Dark Luxury Turnkey Interior Concepts",
    description:
      "Moody architectural lighting, veneer paneling, and custom joinery concepts across living and bedroom suites.",
    category: "Full Home Walkthroughs",
  },
  {
    src: "/videos/white-kitchen-marble-dining-bedroom-concepts.mp4",
    title: "Bright Marble Dining, White Kitchen & Bedroom Suite",
    description:
      "Cohesive stone dining backdrop, clean white modular kitchen lines, and serene bedroom styling.",
    category: "Full Home Walkthroughs",
  },

  // Modular Kitchens (2)
  {
    src: "/videos/l-shaped-high-gloss-white-modular-kitchen.mp4",
    title: "L-Shaped High-Gloss White Modular Kitchen",
    description:
      "Factory-finished high-gloss shutters, tandem drawers, and quartz worktops built for daily Indian cooking.",
    category: "Modular Kitchens",
  },
  {
    src: "/videos/acrylic-fluted-glass-modular-kitchen-tour.mp4",
    title: "Acrylic & Fluted Glass Modular Kitchen Storage Tour",
    description:
      "Inside look at fluted glass upper cabinets, pantry pull-outs, and concealed appliance integration.",
    category: "Modular Kitchens",
  },

  // Living & Furniture (1)
  {
    src: "/videos/curved-boucle-living-room-lounge-reel.mp4",
    title: "Curved Bouclé Sectional & Swivel Lounge Showcase",
    description:
      "Plush modular bouclé seating, monolithic coffee table, sheer drapery, and recessed architectural pendants.",
    category: "Living & Furniture",
  },

  // Wardrobes & Closets (1)
  {
    src: "/videos/hinged-wardrobe-storage-walkthrough.mp4",
    title: "Hinged-Door Modular Wardrobe Storage Walkthrough",
    description:
      "Full-height hinged wardrobe shutters with soft-close hinges, loft cabinets, and internal drawer organizers.",
    category: "Wardrobes & Closets",
  },

  // Commercial & Ceilings (1)
  {
    src: "/videos/commercial-gym-wooden-slat-ceiling-transformation.mp4",
    title: "Commercial Space & Wooden Slat Ceiling Execution",
    description:
      "Linear wooden slat ceiling baffles and high-impact commercial interior fit-out execution.",
    category: "Commercial & Ceilings",
  },

  // Exteriors & Elevations (1)
  {
    src: "/videos/modern-villa-architecture-3d-elevation-preview.mp4",
    title: "Modern Villa Architecture & 3D Exterior Elevation",
    description:
      "Architectural exterior facade preview combining cantilevered slabs, warm louvers, and glass balconies.",
    category: "Exteriors & Elevations",
  },
];
