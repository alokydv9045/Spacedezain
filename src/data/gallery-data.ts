import { IMPORT_SHOWCASE_ITEMS } from "@/data/imports-data";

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
  | "Manufacturing Plant"
  | "China Imports";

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
  "China Imports",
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
  // Modular Kitchens (9)
  {
    src: "/images/kitchens/kitchen-greige-led.png",
    title: "Gloss Greige Modular Kitchen with Plinth LED",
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
    src: "/images/living-and-dining/residence-dining-marble.jpg",
    title: "Calacatta Marble 6-Seater Dining Room & Brass Pendant",
    category: "Living & Dining",
  },
  {
    src: "/images/living-and-dining/residence-living-lounge.jpg",
    title: "Contemporary Marble & Fluted Walnut Living Lounge",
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
  {
    src: "/images/services/ceiling-and-flooring/gypsum-cove-living-ceiling.jpg",
    title: "Double-Stepped Gypsum Cove Ceiling & 3000K Linear LEDs",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/services/ceiling-and-flooring/italian-marble-hall-flooring.jpg",
    title: "Italian Statuario Marble Flooring & Brass Border Inlays",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/services/ceiling-and-flooring/ceiling-flooring-coordination.jpg",
    title: "Teak Wooden Slat Ceiling & Seamless Terrazzo Corridor",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/services/designing-2d-3d/2d-floor-plan-blueprint.jpg",
    title: "2D CAD Floor Plan Blueprint & Material Swatches",
    category: "Offices & Commercial",
  },
  {
    src: "/images/services/designing-2d-3d/3d-living-render-studio.jpg",
    title: "3D Interior Living Room Visualization Studio",
    category: "Offices & Commercial",
  },
  {
    src: "/images/services/designing-2d-3d/3d-kitchen-elevation-plan.jpg",
    title: "3D Modular Kitchen Elevation & Waterfall Island Render",
    category: "Modular Kitchens",
  },
  {
    src: "/images/services/designing-2d-3d/3d-villa-exterior-render.jpg",
    title: "3D Luxury Villa Exterior Dusk Elevation Render",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/services/colony-development/colony-stp-plant-utility.jpg",
    title: "Residential Township Sewage Treatment Plant (STP) Facility",
    category: "Exteriors & Entrances",
  },

  // Foyers & Wall Panels (9)
  {
    src: "/images/foyer-hall-and-panels/residence-foyer-entry.jpg",
    title: "Fluted Walnut Double-Door Foyer & Alabaster Sconces",
    category: "Foyers & Wall Panels",
  },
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

  // Exteriors & Entrances (9)
  {
    src: "/images/exteriors-and-entrances/villa-elevation-daylight.jpg",
    title: "Contemporary Villa Daylight Elevation & Teakwood Fins",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/exteriors-and-entrances/villa-terrace-pergola.jpg",
    title: "Villa Rooftop Terrace Pergola & Firepit Lounge",
    category: "Exteriors & Entrances",
  },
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

  // Offices & Commercial (2)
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
    src: "/images/catalog/furniture/dressing-table-vanity.jpg",
    title: "Backlit Arched Vanity Dressing Table & Bouclé Stool",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/catalog/furniture/three-seater-sofa-01.jpg",
    title: "Tailored 3-Seater Oatmeal Linen Lounge Sofa",
    category: "Living & Dining",
  },
  {
    src: "/images/catalog/furniture/three-seater-sofa-02.jpg",
    title: "Bespoke Tufted Velvet 3-Seater Sofa with Brass Ferrules",
    category: "Living & Dining",
  },
  {
    src: "/images/catalog/furniture/coffee-table-02.jpg",
    title: "Nested Travertine & Smoked-Glass Center Tables",
    category: "Living & Dining",
  },
  {
    src: "/images/catalog/kitchens-wardrobes/kitchen-shutters-hardware.jpg",
    title: "Fluted Glass-Profile Shutters & Soft-Close Tandem Cutlery Drawer",
    category: "Modular Kitchens",
  },
  {
    src: "/images/catalog/wall-paneling/wpc-fluted-panel.jpg",
    title: "Walnut WPC Fluted Wall Paneling with Brushed Brass Inlays",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/catalog/wall-paneling/marble-wall-panel.jpg",
    title: "Book-Matched Backlit Honey Onyx & Marble Feature Wall",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/catalog/doors-windows/aluminium-slim-window.jpg",
    title: "Ultra-Slim Black Aluminium Floor-to-Ceiling Sliding Windows",
    category: "Exteriors & Entrances",
  },
  {
    src: "/images/catalog/wall-paneling/acoustic-veneer-panel.jpg",
    title: "Acoustic Slatted Walnut Veneer Wall Paneling with LED Grazing",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/catalog/wall-paneling/uv-marble-panel.jpg",
    title: "High-Gloss UV Marble Wall Sheet with Brass T-Profile Trims",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/catalog/wall-paneling/pu-wall-molding.jpg",
    title: "Classic Warm-Ivory PU Wall Molding & Boiserie Drawing Room",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/catalog/ceilings/wooden-slat-ceiling.jpg",
    title: "Teak Wooden Slat False Ceiling with Recessed Linear LEDs",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/catalog/ceilings/stretch-magnetic-ceiling.jpg",
    title: "Seamless Backlit Stretch Ceiling & 48V Magnetic Track System",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/catalog/ceilings/coffered-beam-ceiling.jpg",
    title: "Architectural Coffered Ceiling with Walnut Wooden Beams",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/catalog/ceilings/acoustic-baffle-ceiling.jpg",
    title: "Acoustic Matte Oak Suspended Baffle Ceiling & Linear LEDs",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/catalog/flooring/italian-marble-floor.jpg",
    title: "Book-Matched Italian Statuario Marble Flooring with Brass Inlay",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/catalog/flooring/terrazzo-seamless-floor.jpg",
    title: "Seamless Warm Terrazzo Flooring with Brass Divider Strips",
    category: "Foyers & Wall Panels",
  },
  {
    src: "/images/catalog/flooring/herringbone-oak-floor.jpg",
    title: "Herringbone Engineered European Oak Hardwood Flooring",
    category: "Bedrooms & Suites",
  },
  {
    src: "/images/catalog/flooring/quartz-countertop.jpg",
    title: "Veined Gold & White Quartz Waterfall Island Countertop",
    category: "Modular Kitchens",
  },
  {
    src: "/images/catalog/imports/imported-chandelier.jpg",
    title: "Direct China-Imported Cascading Crystal & Brass Chandelier",
    category: "China Imports",
  },
  {
    src: "/images/catalog/imports/imported-arch-lighting.jpg",
    title: "Imported Recessed Anti-Glare Spots, Linear Profiles & Brass Sconces",
    category: "China Imports",
  },
  {
    src: "/images/catalog/lighting/motorized-curtains-blinds.jpg",
    title: "Motorized Double-Layer Sheer & Blackout Drapery on Concealed Pelmet",
    category: "Ceilings & Lighting",
  },
  {
    src: "/images/factory/factory-machinery-laminate-press-floor.jpeg",
    title: "Bareilly Plant Machinery Floor — Cold Press, CNC & Panel Stacks",
    category: "Manufacturing Plant",
  },
  {
    src: "/images/factory/factory-panel-saw-cutting-bay.jpeg",
    title: "Precision Altendorf Panel Saw Cutting Bay — Bareilly Plant",
    category: "Manufacturing Plant",
  },
  {
    src: "/images/factory/factory-upholstery-sofa-workshop.jpeg",
    title: "In-House Custom Sofa & Upholstery Workshop Bay",
    category: "Manufacturing Plant",
  },
  {
    src: "/images/salon-and-spa/salon-styling-stations.jpg",
    title: "Luxury Hair Salon Arched Backlit Mirrors & Styling Consoles",
    category: "Offices & Commercial",
  },
  {
    src: "/images/salon-and-spa/salon-reception-lounge.jpg",
    title: "Curved Marble Salon & Spa Reception Desk & Waiting Lounge",
    category: "Offices & Commercial",
  },
  {
    src: "/images/salon-and-spa/spa-treatment-room.jpg",
    title: "Wellness Spa & Aesthetic Treatment Room with Timber Slats",
    category: "Offices & Commercial",
  },
  {
    src: "/images/salon-and-spa/salon-wash-station.jpg",
    title: "Modern Salon Hair Wash & Shampoo Wet Zone",
    category: "Offices & Commercial",
  },
  {
    src: "/images/salon-and-spa/salon-pedicure-studio.jpg",
    title: "Boutique Bridal Vanity & Velvet Pedicure Studio",
    category: "Offices & Commercial",
  },

  // Product Catalogue Highlights (25 Unique Studio & Interior Shots)
  ...[1, 2, 3, 4, 5].map((n) => ({
    src: `/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Sofas/sofa_0${n}.jpg`,
    title: `Tailored Living Room Sofa Collection — Design 0${n}`,
    category: "Living & Dining" as const,
  })),
  ...[1, 2, 3, 4, 5].map((n) => ({
    src: `/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Beds/bed_0${n}.jpg`,
    title: `Custom Upholstered Bedroom Suite — Design 0${n}`,
    category: "Bedrooms & Suites" as const,
  })),
  ...[1, 2, 3, 4, 5].map((n) => ({
    src: `/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Dining_Tables/dining_table_0${n}.jpg`,
    title: `Modern Marble & Wood Dining Table Set — Design 0${n}`,
    category: "Living & Dining" as const,
  })),
  ...[1, 2, 3, 4, 5].map((n) => ({
    src: `/Interior_Product_Images/01_Furniture_and_Joinery/01_Furniture/Office_Furniture/office_0${n}.jpg`,
    title: `Executive Office & Study Workstation — Design 0${n}`,
    category: "Offices & Commercial" as const,
  })),
  ...[1, 2, 3, 4, 5].map((n) => ({
    src: `/Interior_Product_Images/02_Shell_and_Wall_Paneling/01_Doors_and_Windows/Wooden_Doors/wooden_door_0${n}.jpg`,
    title: `Main Entrance Solid Wood Door — Design 0${n}`,
    category: "Exteriors & Entrances" as const,
  })),

  // China Imports (All Curated Import Models)
  ...IMPORT_SHOWCASE_ITEMS.map((item) => ({
    src: item.src,
    title: item.title,
    category: "China Imports" as const,
  })),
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
