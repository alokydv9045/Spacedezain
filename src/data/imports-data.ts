export type ImportCollectionSlug =
  | "luxury-beds"
  | "center-tables"
  | "bm-casa"
  | "massa-home-carving"
  | "massa-casa-carving"
  | "mansion-casa-carving"
  | "luxury-decor";

export interface ImportCollectionMeta {
  slug: ImportCollectionSlug;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  totalCatalogModels: number;
  coverImage: string;
  originNote: string;
}

export interface ImportShowcaseItem {
  id: string;
  src: string;
  title: string;
  collection: ImportCollectionSlug;
  collectionLabel: string;
  materialNote: string;
}

export const IMPORT_COLLECTIONS: ImportCollectionMeta[] = [
  {
    slug: "luxury-beds",
    title: "Luxury Sculptural Beds & Suites",
    shortTitle: "Luxury Beds",
    eyebrow: "13 Highlighted Models",
    description:
      "Oversized architectural headboards with brushed brass inlays, top-grain nubuck/velvet upholstery, and integrated designer bedside consoles.",
    totalCatalogModels: 13,
    coverImage: "/images/imports/luxury-beds/luxury-bed-010.jpg",
    originNote: "Direct Factory Import · Custom King / Super-King Sizing",
  },
  {
    slug: "center-tables",
    title: "Marble & Smoked-Glass Center Tables",
    shortTitle: "Center Tables",
    eyebrow: "5 Highlighted Models",
    description:
      "Nested Italian marble, onyx, and bent smoked-glass center tables paired with curved luxury sectionals for modern living lounges.",
    totalCatalogModels: 5,
    coverImage: "/images/imports/center-tables/center-table-001.jpg",
    originNote: "Reinforced Crate Transit · On-Site Slab Placement",
  },
  {
    slug: "bm-casa",
    title: "BM Casa Modern & Italian Suites",
    shortTitle: "BM Casa",
    eyebrow: "14 Highlighted Models",
    description:
      "Contemporary Italian-inspired platform beds, minimalist lounge seating, and statement bedroom ensembles tailored for sleek urban residences.",
    totalCatalogModels: 14,
    coverImage: "/images/imports/bm-casa-1/bm-casa-002.jpg",
    originNote: "Direct China Studio Sourcing · Full Assembly Included",
  },
  {
    slug: "massa-home-carving",
    title: "Massa Home — French Luxury Carving",
    shortTitle: "Massa Home",
    eyebrow: "5 Highlighted Models",
    description:
      "Palatial hand-carved European beechwood living & master suites, champagne gold leafing, velvet upholstery, and grand crystal chandelier pairings.",
    totalCatalogModels: 5,
    coverImage: "/images/imports/massa-home-carving/massa-home-carving-003.jpg",
    originNote: "Hand-Carved Timber · Villa & Double-Height Living",
  },
  {
    slug: "massa-casa-carving",
    title: "Massa Casa — French Romantic Carving",
    shortTitle: "Massa Casa",
    eyebrow: "5 Highlighted Models",
    description:
      "Regal tufted silhouettes in deep plum, antique ivory, and crimson lacquer with ornate carved trims and matched marble coffee tables.",
    totalCatalogModels: 5,
    coverImage: "/images/imports/massa-casa-carving/massa-casa-carving-008.jpg",
    originNote: "Boutique Residence & Penthouse Specification",
  },
  {
    slug: "mansion-casa-carving",
    title: "Mansion Casa — Brushed Grey & Ivory",
    shortTitle: "Mansion Casa",
    eyebrow: "6 Highlighted Models",
    description:
      "Refined French neoclassical carving in muted brushed grey and antique ivory across accent armchairs, sofas, and fluted console cabinets.",
    totalCatalogModels: 6,
    coverImage: "/images/imports/mansion-casa-carving/mansion-casa-carving-001.jpg",
    originNote: "Brushed Champagne Finish · Living & Formal Drawing Rooms",
  },
  {
    slug: "luxury-decor",
    title: "Castilian Crystal & Brass Luxury Decor",
    shortTitle: "Luxury Decor",
    eyebrow: "8 Highlighted Models",
    description:
      "Hand-cut crystal bowls, sculptural brass bird centerpieces, frosted crystal vases, and collector tableware for dining & foyer styling.",
    totalCatalogModels: 8,
    coverImage: "/images/imports/luxury-decor/luxury-decor-001.jpg",
    originNote: "Curated Tabletop & Foyer Styling Objects",
  },
];

export const IMPORT_SHOWCASE_ITEMS: ImportShowcaseItem[] = [
  // Luxury Beds
  {
    id: "bed-010",
    src: "/images/imports/luxury-beds/luxury-bed-010.jpg",
    title: "Obsidian Suede & Brass-Inlay Master Suite Bed",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Sculptural Winged Headboard · Brushed Brass Trim",
  },
  {
    id: "bed-025",
    src: "/images/imports/luxury-beds/luxury-bed-025.jpg",
    title: "Organic Ribbon Sculpted Velvet Bed & Mirror Back",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Upholstered Ribbed Panels · Tinted Mirror Inlays",
  },
  {
    id: "bed-004",
    src: "/images/imports/luxury-beds/luxury-bed-004.jpg",
    title: "Ivory Velvet Bed with Gold-Leaf Fracture Wall Headboard",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Full-Wall Headboard · Metallic Gold Resin Vein",
  },
  {
    id: "bed-005",
    src: "/images/imports/luxury-beds/luxury-bed-005.jpg",
    title: "Charcoal Nubuck Platform Bed & Integrated Side Pods",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Floating Base · Matching Brass-Trim Nightstands",
  },
  {
    id: "bed-030",
    src: "/images/imports/luxury-beds/luxury-bed-030.jpg",
    title: "Sculpted Pleated Velvet Bed & Brass Tulip Side Table",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Cast Brass Pedestal Table · Layered Velvet Wings",
  },
  {
    id: "bed-033",
    src: "/images/imports/luxury-beds/luxury-bed-033.jpg",
    title: "Noir Suede & Molten Gold-Vein Panoramic Master Suite",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Mirror-Inlaid Headboard · Brushed Gold Accent",
  },
  {
    id: "bed-034",
    src: "/images/imports/luxury-beds/luxury-bed-034.jpg",
    title: "Obsidian Low-Platform Bed with Gold-Leaf Fracture Back",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Full-Span Architectural Headboard · Satin Sheen",
  },
  // Eltop Designer Beds (Unique Selections)
  {
    id: "eltop-douro-room",
    src: "/images/imports/Eltop/Douro_Bed_Room_01.jpg",
    title: "Douro Architectural Master Suite Bed",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Eltop Collection · Wide Upholstered Frame & Side Consoles",
  },
  {
    id: "eltop-black-gold",
    src: "/images/imports/Eltop/Black_Gold_Headboard_Room_01.jpg",
    title: "Noir & Brushed Gold Statement Headboard Bed",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Eltop Collection · Metallic Accent Paneling · King Sizing",
  },
  {
    id: "eltop-kintsukuroi-cream",
    src: "/images/imports/Eltop/Kintsukuroi_Bed_Cream_Room_01.jpg",
    title: "Kintsukuroi Ivory & Gold-Vein Suite Bed",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Eltop Collection · Cream Upholstered Back · Gold Seam Detail",
  },
  {
    id: "eltop-lovy",
    src: "/images/imports/Eltop/Lovy_01.jpg",
    title: "Lovy Soft-Winged Upholstered Platform Bed",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Eltop Collection · Sculpted Wraparound Headboard",
  },
  {
    id: "eltop-jacqueline",
    src: "/images/imports/Eltop/Jacqueline_01.jpg",
    title: "Jacqueline Curved Velvet Lounge Bed",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Eltop Collection · Tailored Soft-Curve Silhouette",
  },
  {
    id: "eltop-febo",
    src: "/images/imports/Eltop/Febo_01.jpg",
    title: "Febo Contemporary Italian Tailored Bed",
    collection: "luxury-beds",
    collectionLabel: "Luxury Beds",
    materialNote: "Eltop Collection · Contrast Blanket-Stitch Piping",
  },

  // Center Tables
  {
    id: "ct-001",
    src: "/images/imports/center-tables/center-table-001.jpg",
    title: "Curved Navy Sectional & Nested Onyx-Marble Coffee Tables",
    collection: "center-tables",
    collectionLabel: "Center Tables",
    materialNote: "Tri-Tier Natural Stone Tops · Matte Metal Base",
  },
  {
    id: "ct-010",
    src: "/images/imports/center-tables/center-table-010.jpg",
    title: "Deep Tufted Chesterfield Lounge & Bent-Glass Marble Table",
    collection: "center-tables",
    collectionLabel: "Center Tables",
    materialNote: "Monolithic Stone Plinth · Smoked Glass Bridge",
  },
  {
    id: "ct-004",
    src: "/images/imports/center-tables/luxury-onyx-portoro-nested-table.webp",
    title: "3-Piece Overlapping Onyx & Portoro Marble Center Table",
    collection: "center-tables",
    collectionLabel: "Center Tables",
    materialNote: "Honed & Polished Stone Slabs · Architectural Frame",
  },
  {
    id: "ct-007",
    src: "/images/imports/center-tables/luxury-emerald-smoked-glass-table.webp",
    title: "Emerald Vein Marble & Smoked Curved Glass Coffee Table",
    collection: "center-tables",
    collectionLabel: "Center Tables",
    materialNote: "Book-Matched Green Marble · Tempered Glass Overlay",
  },
  {
    id: "ct-013",
    src: "/images/imports/center-tables/luxury-portoro-marble-living-room.webp",
    title: "Grey Portoro Marble Monolith Coffee Table with Serving Tray",
    collection: "center-tables",
    collectionLabel: "Center Tables",
    materialNote: "Inset Matte Black Tray · Thick Chamfered Stone Slab",
  },

  // BM Casa
  {
    id: "bm-002",
    src: "/images/imports/bm-casa-1/bm-casa-002.jpg",
    title: "BM Casa Low-Profile Ivory Leather Architectural Bed",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Top-Grain Ivory Leather · Brushed Steel Legs",
  },
  {
    id: "bm-008",
    src: "/images/imports/bm-casa-1/bm-casa-008.jpg",
    title: "BM Casa Dual-Tone Ruched Leather Headboard Suite",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Two-Tone Greige & Taupe Leather · Soft Ruched Stitch",
  },
  {
    id: "bm-001",
    src: "/images/imports/bm-casa-1/bm-casa-001.jpg",
    title: "BM Casa Tufted White Leather Wingback Bed Frame",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Deep Diamond Button Tufting · Soft-Padded Rails",
  },
  {
    id: "bm-004",
    src: "/images/imports/bm-casa-1/bm-casa-004.jpg",
    title: "BM Casa Burr Walnut & Antique Brass Heritage Credenza",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Hand-Painted Chinoiserie Accent · Carved Apron",
  },
  {
    id: "bm-012",
    src: "/images/imports/bm-casa-1/bm-casa-012.jpg",
    title: "BM Casa Slate Woven Wingback Bed & Fluted Acoustic Wall",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Tapered Upholstered Back · Walnut Nightstand",
  },
  {
    id: "bm-014",
    src: "/images/imports/bm-casa-1/bm-casa-014.jpg",
    title: "BM Casa Minimalist Charcoal Linen Platform Bed",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Textured Charcoal Weave · Slim Gunmetal Legs",
  },
  {
    id: "bm-016",
    src: "/images/imports/bm-casa-1/bm-casa-016.jpg",
    title: "BM Casa Taupe Tufted Leather Bed & Standing Valet Suite",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Full-Grain Taupe Leather · Matching Bedside Tables",
  },
  {
    id: "bm-018",
    src: "/images/imports/bm-casa-1/bm-casa-018.jpg",
    title: "BM Casa Terracotta Rose Leather Bed & Vanity Console",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Double Bolster Headboard · Walnut Dressing Table",
  },
  // BM Casa Expanded Bed Collection (Unique Model IDs)
  {
    id: "bm-a2262",
    src: "/images/imports/BM_Casa/BM_A2262_01.jpg",
    title: "BM Casa A2262 Architectural Platform Bed",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Model A2262 · Contemporary Low-Profile Master Suite",
  },
  {
    id: "bm-a2261",
    src: "/images/imports/BM_Casa/BM_A2261_01.jpg",
    title: "BM Casa A2261 Italian Modern Master Bed",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Model A2261 · Upholstered Wing Headboard · King Sizing",
  },
  {
    id: "bm-k3232",
    src: "/images/imports/BM_Casa/BM_K3232_01.jpg",
    title: "BM Casa K3232 Signature Upholstered Suite Bed",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Model K3232 · Wide Cushioned Backrest · Designer Rails",
  },
  {
    id: "bm-a2311",
    src: "/images/imports/BM_Casa/BM_A2311_01.jpg",
    title: "BM Casa A2311 Grand Low-Profile Suite Bed",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Model A2311 · High-Definition Panoramic Master Bed",
  },
  {
    id: "bm-a2172",
    src: "/images/imports/BM_Casa/BM_A2172_01.jpg",
    title: "BM Casa A2172 Contemporary Wingback Bed",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Model A2172 · Soft Structured Sides · Direct Import",
  },
  {
    id: "bm-a2232",
    src: "/images/imports/BM_Casa/BM_A2232_01.jpg",
    title: "BM Casa A2232 Minimalist Studio Platform Bed",
    collection: "bm-casa",
    collectionLabel: "BM Casa",
    materialNote: "Model A2232 · Clean Linear Frame · Custom Finish Options",
  },

  // Massa Home
  {
    id: "mh-003",
    src: "/images/imports/massa-home-carving/massa-home-carving-003.jpg",
    title: "Massa Home Royal Blue Velvet Carved Living Salon & Chandelier",
    collection: "massa-home-carving",
    collectionLabel: "Massa Home",
    materialNote: "Silver-Leaf Solid Wood Carving · Crystal Cascade",
  },
  {
    id: "mh-005",
    src: "/images/imports/massa-home-carving/massa-home-carving-005.jpg",
    title: "Massa Home Silver-Carved Heritage Sofa & Marble Coffee Table",
    collection: "massa-home-carving",
    collectionLabel: "Massa Home",
    materialNote: "Bespoke Jacquard Silk Cushions · Carved Console",
  },
  {
    id: "mh-011",
    src: "/images/imports/massa-home-carving/massa-home-carving-011.jpg",
    title: "Massa Home Champagne Carved Wingback Bed & Bench Suite",
    collection: "massa-home-carving",
    collectionLabel: "Massa Home",
    materialNote: "Damask Silk Upholstery · 4-Door Carved Wardrobe",
  },
  {
    id: "mh-013",
    src: "/images/imports/massa-home-carving/massa-home-carving-013.jpg",
    title: "Massa Home Burr Walnut Curved Armoire & Ivory Bed Suite",
    collection: "massa-home-carving",
    collectionLabel: "Massa Home",
    materialNote: "Book-Matched Burr Veneer · Gold-Trimmed Bench",
  },
  {
    id: "mh-016",
    src: "/images/imports/massa-home-carving/massa-home-carving-016.jpg",
    title: "Massa Home Carved Four-Poster Canopy Bed & Silk Drapery",
    collection: "massa-home-carving",
    collectionLabel: "Massa Home",
    materialNote: "Antique Ivory Carving · Hand-Draped Canopy",
  },

  // Massa Casa
  {
    id: "mc-008",
    src: "/images/imports/massa-casa-carving/massa-casa-carving-008.jpg",
    title: "Massa Casa French Carved Living Room & Crystal Chandelier",
    collection: "massa-casa-carving",
    collectionLabel: "Massa Casa",
    materialNote: "Champagne Gold Trim · Inlaid Lacquer Center Table",
  },
  {
    id: "mc-010",
    src: "/images/imports/massa-casa-carving/massa-casa-carving-010.jpg",
    title: "Massa Casa Royal Plum Tufted Sofa & Gold-Leaf Coffee Table",
    collection: "massa-casa-carving",
    collectionLabel: "Massa Casa",
    materialNote: "Deep Plum Velvet · Hand-Gilded Cabriole Legs",
  },
  {
    id: "mc-012",
    src: "/images/imports/massa-casa-carving/massa-casa-carving-012.jpg",
    title: "Massa Casa Crimson Lacquer & Ivory Carved Bedroom Suite",
    collection: "massa-casa-carving",
    collectionLabel: "Massa Casa",
    materialNote: "Curio Vitrine · Carved Dressing Chest & Armchairs",
  },
  {
    id: "mc-014",
    src: "/images/imports/massa-casa-carving/massa-casa-carving-014.jpg",
    title: "Massa Casa Antique Ivory Butterfly-Embroidered Bed & Bench",
    collection: "massa-casa-carving",
    collectionLabel: "Massa Casa",
    materialNote: "Carved Floral Crest · Matched 5-Drawer Chest",
  },
  {
    id: "mc-016",
    src: "/images/imports/massa-casa-carving/massa-casa-carving-016.jpg",
    title: "Massa Casa Ivory & Gold-Trimmed Tufted Master Suite",
    collection: "massa-casa-carving",
    collectionLabel: "Massa Casa",
    materialNote: "Inlaid Marquetry Nightstands · Carved Writing Desk",
  },

  // Mansion Casa
  {
    id: "mnc-001",
    src: "/images/imports/mansion-casa-carving/mansion-casa-carving-001.jpg",
    title: "Mansion Casa Brushed Grey Carved Sofa & Side End Table",
    collection: "mansion-casa-carving",
    collectionLabel: "Mansion Casa",
    materialNote: "Antique Brushed Grey Finish · Damask Upholstery",
  },
  {
    id: "mnc-004",
    src: "/images/imports/mansion-casa-carving/mansion-casa-carving-004.jpg",
    title: "Mansion Casa French Lounge Armchairs & Corner Vitrine",
    collection: "mansion-casa-carving",
    collectionLabel: "Mansion Casa",
    materialNote: "Carved Cabriole Frame · Illuminated Display Cabinet",
  },
  {
    id: "mnc-005",
    src: "/images/imports/mansion-casa-carving/mansion-casa-carving-005.jpg",
    title: "Mansion Casa Brushed Ivory Carved TV Console & Credenza",
    collection: "mansion-casa-carving",
    collectionLabel: "Mansion Casa",
    materialNote: "Fluted Pilasters · Crystal Hardware Pulls",
  },
  {
    id: "mnc-012",
    src: "/images/imports/mansion-casa-carving/mansion-casa-carving-012.jpg",
    title: "Mansion Casa Ivory & Champagne Carved Salon Set with Vitrine",
    collection: "mansion-casa-carving",
    collectionLabel: "Mansion Casa",
    materialNote: "Burr Walnut Coffee Table · Silk Fringe Sofa",
  },
  {
    id: "mnc-014",
    src: "/images/imports/mansion-casa-carving/mansion-casa-carving-014.jpg",
    title: "Mansion Casa Grand Neoclassical Living Suite & Display Armoire",
    collection: "mansion-casa-carving",
    collectionLabel: "Mansion Casa",
    materialNote: "Illuminated Vitrine · Carved Media Credenza",
  },
  {
    id: "mnc-016",
    src: "/images/imports/mansion-casa-carving/mansion-casa-carving-016.jpg",
    title: "Mansion Casa Antique Ivory Carved Media Console & Vase",
    collection: "mansion-casa-carving",
    collectionLabel: "Mansion Casa",
    materialNote: "Hand-Gilded Floral Motifs · Cabriole Legs",
  },

  // Castilian Decor
  {
    id: "dec-001",
    src: "/images/imports/luxury-decor/luxury-decor-001.jpg",
    title: "Castilian Cut-Crystal Centerpiece Bowl with Brass Songbirds",
    collection: "luxury-decor",
    collectionLabel: "Luxury Decor",
    materialNote: "Lead-Free Cut Crystal · Cast Brass Pedestal",
  },
  {
    id: "dec-005",
    src: "/images/imports/luxury-decor/luxury-decor-005.jpg",
    title: "Castilian Botanical Hand-Painted Crystal Floor Vase",
    collection: "luxury-decor",
    collectionLabel: "Luxury Decor",
    materialNote: "Porcelain & Brass Base · 64 cm Tall Statement Vase",
  },
  {
    id: "dec-010",
    src: "/images/imports/luxury-decor/luxury-decor-010.jpg",
    title: "Castilian Frosted Relief Crystal Jar with Enamel Brass Rim",
    collection: "luxury-decor",
    collectionLabel: "Luxury Decor",
    materialNote: "Etched Glass Dome · Cloisonné Enamel Trim",
  },
  {
    id: "dec-012",
    src: "/images/imports/luxury-decor/luxury-decor-012.jpg",
    title: "Castilian Lily-Etched Crystal Vase on Sage Porcelain Pedestal",
    collection: "luxury-decor",
    collectionLabel: "Luxury Decor",
    materialNote: "Hand-Carved Crystal · Antique Brass Filigree",
  },
  {
    id: "dec-014",
    src: "/images/imports/luxury-decor/luxury-decor-014.jpg",
    title: "Castilian Fluted Crystal Compote Bowl on Ivory Plinth",
    collection: "luxury-decor",
    collectionLabel: "Luxury Decor",
    materialNote: "Openwork Brass Ring · Dining Table Centerpiece",
  },
  {
    id: "dec-016",
    src: "/images/imports/luxury-decor/luxury-decor-016.jpg",
    title: "Castilian Turquoise Floral Enamel & Brass-Cage Crystal Vase",
    collection: "luxury-decor",
    collectionLabel: "Luxury Decor",
    materialNote: "Woven Brass Cage · Hand-Enamelled Base",
  },
  {
    id: "dec-018",
    src: "/images/imports/luxury-decor/luxury-decor-018.jpg",
    title: "Castilian Diamond-Cut Crystal Trophy Vase with Bird Sculpture",
    collection: "luxury-decor",
    collectionLabel: "Luxury Decor",
    materialNote: "Porcelain Blossom Base · Cast Brass Finials",
  },
  {
    id: "dec-020",
    src: "/images/imports/luxury-decor/luxury-decor-020.jpg",
    title: "Castilian Peacock-Handle Fluted Crystal Amphora Urn",
    collection: "luxury-decor",
    collectionLabel: "Luxury Decor",
    materialNote: "Sculpted Brass Handles · 61 cm Foyer Urn",
  },
];
