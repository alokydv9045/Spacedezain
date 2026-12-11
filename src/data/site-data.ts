export type ServiceGroup = "Residential" | "Kitchens" | "Commercial" | "Specialty";

export interface ServiceItem {
  slug: string;
  title: string;
  titleHi: string;
  group: ServiceGroup;
  shortDesc: string;
  overview: string;
  image: string;
  priceRange: string;
  timeline: string;
  subServices: string[];
  deliverables: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Home" | "Kitchen" | "Salon & Spa" | "Commercial";
  style: "Modern" | "Contemporary" | "Classic" | "Minimalist";
  locality: string;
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

export interface MaterialItem {
  id: string;
  name: string;
  category: "Wallpapers" | "Curtains & Blinds" | "Laminates & Plywood" | "Hardware & Lighting";
  hsnCode: string;
  modes: ("Retail" | "B2B Wholesale")[];
  startingPrice: string;
  image: string;
  specs: string;
}

export interface LocalityItem {
  slug: string;
  name: string;
  tagline: string;
  landmarks: string;
  popularProjects: string;
  avgTimeline: string;
}

export interface BlogPostItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  highlights: string[];
}

export const HERO_SLIDES = [
  {
    src: "/images/hero/hero-moody-living.png",
    alt: "Moody luxury living room with dark marble wall, circular halo chandelier, and warm curved shelving by Gray Ladder Interior",
    label: "Gomti Nagar · Luxury Living",
  },
  {
    src: "/images/hero/hero-sunlit-living.png",
    alt: "Sunlit modern luxury living room with fluted walnut paneling, curved cove lighting, and ochre accent chair by Gray Ladder Interior",
    label: "Sushant Golf City · Villa Lounge",
  },
  {
    src: "/images/hero/hero-warm-living.png",
    alt: "Warm modern living room with sculptural boucle sofa, marble coffee table, and backlit fluted arch by Gray Ladder Interior",
    label: "Indira Nagar · Contemporary Residence",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "full-house-interior-design",
    title: "Full House Interior Design",
    titleHi: "संपूर्ण घर का इंटीरियर डिज़ाइन",
    group: "Residential",
    shortDesc: "End-to-end 2/3/4 BHK & villa interiors tailored to Lucknow lifestyles.",
    overview:
      "Complete turnkey residential design from space planning and 3D visualization to false ceiling, electrical, custom carpentry, and soft furnishings.",
    image: "/images/master-suite-marble.png",
    priceRange: "₹6.5L – ₹28L+",
    timeline: "6 – 10 Weeks",
    subServices: [
      "2 BHK / 3 BHK / 4 BHK Apartments",
      "Independent Villas & Bungalows",
      "Living & Dining Room Design",
      "False Ceiling & Cove Lighting",
    ],
    deliverables: [
      "2D Furniture & Electrical Layouts",
      "Photorealistic 3D Renders",
      "BWP Marine Ply & Branded Hardware",
      "5-Year Structural Warranty",
    ],
  },
  {
    slug: "bedroom-interior-design",
    title: "Bedroom & Wardrobe Design",
    titleHi: "बेडरूम और वार्डरोब डिज़ाइन",
    group: "Residential",
    shortDesc: "Serene master suites, backlit marble feature walls & floor-to-ceiling wardrobes.",
    overview:
      "Thoughtfully proportioned bedrooms combining acoustic calm, warm cove lighting, upholstered headboards, and space-saving sliding or hinged wardrobes.",
    image: "/images/bedroom-tufted-chandelier.png",
    priceRange: "₹1.8L – ₹5.5L",
    timeline: "3 – 5 Weeks",
    subServices: [
      "Master Suite Interiors",
      "Kids' & Guest Bedrooms",
      "Walk-in & Sliding Wardrobes",
      "Dressing Units & TV Consoles",
    ],
    deliverables: [
      "Custom Upholstered Bed & Backwall",
      "Soft-Close Hettich / Blum Channels",
      "Layered Ambient + Task Lighting",
      "Curtains, Blinds & Sheers",
    ],
  },
  {
    slug: "modular-kitchen-design",
    title: "Modular Kitchens",
    titleHi: "मॉड्यूलर किचन डिज़ाइन",
    group: "Kitchens",
    shortDesc: "L-shaped, U-shaped, parallel, straight & island kitchens built for Indian cooking.",
    overview:
      "Heavy-duty BWP 710 marine plywood carcasses paired with acrylic, PU, or matte laminate shutters, quartz countertops, and under-cabinet LED strips.",
    image: "/images/kitchen-greige-led.png",
    priceRange: "₹1.4L – ₹4.8L",
    timeline: "25 – 35 Days",
    subServices: [
      "L-Shaped & U-Shaped Kitchens",
      "Parallel & Straight Kitchens",
      "Island & Wooden Finish Kitchens",
      "Pantry Tall Units & Magic Corners",
    ],
    deliverables: [
      "Moisture & Termite Resistant Carcass",
      "Soft-Close Tandem Drawers",
      "Chimney, Hob & Appliance Integration",
      "10-Year Hardware & Hinges Warranty",
    ],
  },
  {
    slug: "kitchen-design-services",
    title: "Bespoke Kitchen Remodeling",
    titleHi: "किचन रीमॉडलिंग सेवाएं",
    group: "Kitchens",
    shortDesc: "Patterned tile floors, brass hardware, and ergonomic wet/dry zones.",
    overview:
      "Upgrade legacy kitchens in Lucknow with better ventilation, waterproof plumbing zones, fluted glass uppers, and statement floor tiling.",
    image: "/images/kitchen-teal-brass.png",
    priceRange: "₹1.2L – ₹3.5L",
    timeline: "20 – 30 Days",
    subServices: [
      "Civil & Plumbing Rework",
      "Designer Backsplash & Flooring",
      "Glass-Front Display Cabinetry",
      "Under-Cabinet Task Lighting",
    ],
    deliverables: [
      "Ergonomic Work-Triangle Plan",
      "Anti-Skid & Stain-Resistant Tiles",
      "Brushed Brass or Matte Black Pulls",
      "Complete Civil + Carpentry Execution",
    ],
  },
  {
    slug: "salon-and-spa-interiors",
    title: "Salon & Spa Interiors",
    titleHi: "सैलून और स्पा इंटीरियर",
    group: "Commercial",
    shortDesc: "High-converting luxury salons with LED brass mirrors, terrazzo & hair-wash zones.",
    overview:
      "Specialized commercial interiors for unisex salons, skin clinics, and spas in Lucknow—engineered for lighting accuracy, plumbing durability, and Instagrammable appeal.",
    image: "/images/salon-brass-led.png",
    priceRange: "₹4.5L – ₹18L",
    timeline: "4 – 7 Weeks",
    subServices: [
      "Unisex Salon Styling Stations",
      "Backwash & Pedicure Plumbing",
      "LED Oval Brass Mirrors",
      "Reception & Retail Display Counters",
    ],
    deliverables: [
      "CRI 90+ True-Tone Lighting Plan",
      "Waterproof Terrazzo / Tile Flooring",
      "Concealed Salon Electrical & Drainage",
      "Turnkey Handover on Fixed Deadline",
    ],
  },
  {
    slug: "office-and-commercial-interiors",
    title: "Office, Café & Retail Interiors",
    titleHi: "ऑफिस, कैफे और रिटेल इंटीरियर",
    group: "Commercial",
    shortDesc: "Executive cabins, fluted wood paneling, cafés, and showroom spaces.",
    overview:
      "Functional, brand-forward commercial environments for offices, cafés, boutiques, and showrooms across Gomti Nagar, Hazratganj, and Vibhuti Khand.",
    image: "/images/studio-office-fluted.png",
    priceRange: "₹3.5L – ₹25L+",
    timeline: "4 – 8 Weeks",
    subServices: [
      "Executive Cabins & Workstations",
      "Acoustic Fluted Wall Paneling",
      "Café & Restaurant Seating Zones",
      "Retail Showroom Displays",
    ],
    deliverables: [
      "Space Utilization & Traffic Flow Plan",
      "Brand Signage & Linear Pendant Lighting",
      "Fire-Retardant Laminates & Acoustics",
      "B2B GST Invoicing & Turnkey Delivery",
    ],
  },
  {
    slug: "interior-decorators-materials",
    title: "Interior Décor & Materials (Retail & B2B)",
    titleHi: "इंटीरियर डेकोर और मटेरियल",
    group: "Specialty",
    shortDesc: "HSN-compliant supply & installation of wallpapers, curtains, blinds & laminates.",
    overview:
      "Direct retail and wholesale sourcing of curated wallpapers, sheer & blackout curtains, motorized blinds, fluted panels, and architectural lighting.",
    image: "/images/master-suite-marble.png",
    priceRange: "₹25,000 – Wholesale",
    timeline: "3 – 10 Days",
    subServices: [
      "Imported & Textured Wallpapers",
      "Double-Layer Curtains & Motorized Blinds",
      "PVC / WPC Fluted Panels & Louvers",
      "3D Visualization & Turnkey Execution",
    ],
    deliverables: [
      "HSN-Compliant GST Billing",
      "On-Site Measurement & Installation",
      "Architect & Builder Bulk Pricing",
      "Curated Sample Book Consultation",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "gomti-nagar-backlit-master-suite",
    title: "Backlit Marble Master Suite",
    category: "Home",
    style: "Contemporary",
    locality: "Gomti Nagar, Lucknow",
    bhkOrArea: "4 BHK Villa · 2,600 sq.ft",
    duration: "8 Weeks",
    budgetRange: "₹16.5 Lakhs",
    image: "/images/bedroom-tufted-chandelier.png",
    beforeImage: "/images/studio-office-fluted.png",
    summary:
      "A calm sanctuary featuring a floor-to-ceiling backlit onyx-vein marble feature wall, custom tufted upholstery, and curved gypsum cove ceiling.",
    challenge:
      "The client wanted hotel-suite warmth without cluttering a compact 14x16 ft master bedroom.",
    solution:
      "We recessed warm 3000K LED profiles behind the headboard marble slab and paired sheer + blackout drapes to maximize natural daylight.",
    materials: ["Backlit Porcelain Slab", "Velvet Tufted Bed", "3000K Profile LED", "Brushed Brass Chandelier"],
    testimonial: {
      quote:
        "Gray Ladder transformed our bare shell into a calm luxury home on the exact promised date—with zero hidden costs.",
      author: "Anurag & Priya Verma",
      role: "Homeowners, Gomti Nagar",
    },
  },
  {
    slug: "indira-nagar-greige-modular-kitchen",
    title: "Gloss Greige L-Shaped Kitchen",
    category: "Kitchen",
    style: "Minimalist",
    locality: "Indira Nagar, Lucknow",
    bhkOrArea: "145 sq.ft Kitchen",
    duration: "28 Days",
    budgetRange: "₹3.4 Lakhs",
    image: "/images/kitchen-greige-led.png",
    beforeImage: "/images/kitchen-teal-brass.png",
    summary:
      "Sleek handleless greige acrylic shutters with black-framed fluted glass uppers, under-cabinet LED strips, and plinth glow lighting.",
    challenge:
      "Limited natural light in a north-facing apartment kitchen and heavy daily Indian cooking needs.",
    solution:
      "Installed BWP 710 marine ply carcasses, quartz countertops, high-suction concealed chimney, and 3-tier warm task lighting.",
    materials: ["BWP 710 Marine Ply", "High-Gloss Acrylic", "Black Anodized Glass", "Hettich Soft-Close"],
    testimonial: {
      quote:
        "The plinth lighting and tall pantry storage completely changed how our family uses the kitchen.",
      author: "Dr. Shalini Srivastava",
      role: "Indira Nagar",
    },
  },
  {
    slug: "hazratganj-luxe-brass-salon",
    title: "Aurelia Brass & Terrazzo Salon",
    category: "Salon & Spa",
    style: "Modern",
    locality: "Hazratganj, Lucknow",
    bhkOrArea: "1,150 sq.ft Commercial",
    duration: "5 Weeks",
    budgetRange: "₹9.8 Lakhs",
    image: "/images/salon-brass-led.png",
    beforeImage: "/images/master-suite-marble.png",
    summary:
      "A boutique unisex salon designed around custom brass-rimmed oval LED mirrors, terrazzo floors, and gold-accented styling stations.",
    challenge:
      "Needed 6 styling stations, concealed hair-wash plumbing, and flattering CRI 90+ lighting within a 35-day lease fit-out window.",
    solution:
      "Pre-fabricated the mirror consoles in our Lucknow workshop while civil and terrazzo work ran in parallel on-site.",
    materials: ["PVD Gold Stainless Steel", "Terrazzo Vitrified Tiles", "CRI 90+ LED Mirrors", "PU Matte Consoles"],
    testimonial: {
      quote:
        "Clients walk in and immediately take photos. Our bookings jumped within the first month of opening.",
      author: "Ritu Kapoor",
      role: "Founder, Aurelia Salon",
    },
  },
  {
    slug: "sushant-golf-city-marble-suite",
    title: "Warm Cove & Marble Residence",
    category: "Home",
    style: "Modern",
    locality: "Sushant Golf City, Lucknow",
    bhkOrArea: "3 BHK · 1,950 sq.ft",
    duration: "7 Weeks",
    budgetRange: "₹12.8 Lakhs",
    image: "/images/master-suite-marble.png",
    beforeImage: "/images/bedroom-tufted-chandelier.png",
    summary:
      "Expansive Italian-vein marble flooring, recessed perimeter cove ceiling, and floor-to-ceiling layered drapery.",
    challenge:
      "Creating cohesive flow between the lounge seating, TV console, and sleeping zone.",
    solution:
      "Used continuous marble flooring, concealed AC linear grilles, and neutral stone tones balanced with warm oak accents.",
    materials: ["Italian-Look Vitrified Marble", "Gypsum Cove Ceiling", "Dual-Track Sheers", "Matte Veneer"],
  },
  {
    slug: "aliganj-teal-brass-kitchen",
    title: "Teal & Brass Heritage Kitchen",
    category: "Kitchen",
    style: "Classic",
    locality: "Aliganj, Lucknow",
    bhkOrArea: "130 sq.ft Kitchen",
    duration: "30 Days",
    budgetRange: "₹2.9 Lakhs",
    image: "/images/kitchen-teal-brass.png",
    beforeImage: "/images/kitchen-greige-led.png",
    summary:
      "Deep peacock-teal shaker drawers with brushed brass handles, white beveled subway tiles, and patterned Moroccan floor tiles.",
    challenge:
      "The homeowner wanted timeless character rather than an all-white modular look.",
    solution:
      "Paired rich teal lower cabinets with crisp white uppers and glass mullions to keep the space bright and airy.",
    materials: ["PU Painted HDHMR", "Brushed Brass Hardware", "Beveled Subway Tile", "Nano White Quartz"],
  },
  {
    slug: "vibhuti-khand-gray-ladder-studio",
    title: "Gray Ladder Executive Studio",
    category: "Commercial",
    style: "Contemporary",
    locality: "Vibhuti Khand, Lucknow",
    bhkOrArea: "450 sq.ft Studio",
    duration: "3 Weeks",
    budgetRange: "₹3.8 Lakhs",
    image: "/images/studio-office-fluted.png",
    summary:
      "Our own consultation & design studio featuring vertical walnut fluted paneling, linear suspended task lighting, and lacquered glass.",
    challenge:
      "Maximizing client meeting comfort, material sample storage, and executive workspace in a compact office.",
    solution:
      "Integrated warm oak custom desking with concealed cable management and acoustic wall slats.",
    materials: ["WPC Fluted Louvers", "Back-Painted Black Glass", "Natural Oak Laminate", "Linear Aluminum Pendant"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation & Site Visit",
    duration: "Day 1–3",
    milestone: "Free Discovery",
    description:
      "Meet our Lucknow design team at our studio or your site. We measure dimensions, review Vastu/lighting, and align on your target budget.",
  },
  {
    step: "02",
    title: "Concept & Space Planning",
    duration: "Week 1",
    milestone: "10% Booking",
    description:
      "Receive 2D furniture layouts, moodboards, and an itemized cost estimate with zero hidden charges.",
  },
  {
    step: "03",
    title: "3D Visualization & Drawings",
    duration: "Week 2–3",
    milestone: "30% Design Sign-off",
    description:
      "Walk through photorealistic 3D renders of every room, kitchen, and ceiling before a single board is cut.",
  },
  {
    step: "04",
    title: "Material & Décor Selection",
    duration: "Week 3–4",
    milestone: "Curated Sign-off",
    description:
      "Touch and finalize BWP plywood, laminates, quartz, wallpapers, curtains, blinds, and Hettich/Blum hardware at our studio.",
  },
  {
    step: "05",
    title: "Precision Execution",
    duration: "Week 4–8",
    milestone: "50% Execution Stages",
    description:
      "Parallel factory-finish carpentry and supervised on-site civil, electrical, false ceiling, and painting with weekly WhatsApp photo updates.",
  },
  {
    step: "06",
    title: "Deep Clean & Handover",
    duration: "Final Week",
    milestone: "10% Handover + Warranty",
    description:
      "Multi-point snag inspection, deep cleaning, key handover, and your 5-year structural & 10-year hardware warranty certificate.",
  },
] as const;

export const MATERIALS_CATALOG: MaterialItem[] = [
  {
    id: "mat-wallpapers",
    name: "Imported Textured & 3D Wallpapers",
    category: "Wallpapers",
    hsnCode: "HSN 4814",
    modes: ["Retail", "B2B Wholesale"],
    startingPrice: "₹95 / sq.ft",
    image: "/images/bedroom-tufted-chandelier.png",
    specs: "Washable non-woven vinyl, linen textures & custom murals",
  },
  {
    id: "mat-curtains",
    name: "Sheer & Blackout Curtains + Blinds",
    category: "Curtains & Blinds",
    hsnCode: "HSN 6303",
    modes: ["Retail", "B2B Wholesale"],
    startingPrice: "₹650 / meter",
    image: "/images/master-suite-marble.png",
    specs: "Motorized tracks, zebra blinds, Roman shades & Belgian sheers",
  },
  {
    id: "mat-laminates",
    name: "BWP 710 Marine Ply & Acrylic Laminates",
    category: "Laminates & Plywood",
    hsnCode: "HSN 4412",
    modes: ["Retail", "B2B Wholesale"],
    startingPrice: "₹1,450 / sheet",
    image: "/images/kitchen-greige-led.png",
    specs: "IS:710 calibrated plywood, zero-bubble acrylic & fluted WPC panels",
  },
  {
    id: "mat-hardware",
    name: "Soft-Close Hardware & Architectural LEDs",
    category: "Hardware & Lighting",
    hsnCode: "HSN 8302",
    modes: ["Retail", "B2B Wholesale"],
    startingPrice: "₹450 / unit",
    image: "/images/salon-brass-led.png",
    specs: "PVD brass handles, tandem channels, CRI 90+ COB & profile lights",
  },
];

export const LUCKNOW_LOCALITIES: LocalityItem[] = [
  {
    slug: "gomti-nagar",
    name: "Gomti Nagar & Extension",
    tagline: "Luxury 3/4 BHK villas, penthouses & boutique commercial studios",
    landmarks: "Vibhuti Khand, Vineet Khand, Phoenix Palassio corridor",
    popularProjects: "Backlit Marble Master Suites & Turnkey Villas",
    avgTimeline: "6–9 Weeks",
  },
  {
    slug: "indira-nagar",
    name: "Indira Nagar",
    tagline: "Modern modular kitchens & independent home renovations",
    landmarks: "Munshi Pulia, Bhootnath Market, Sector 14–21",
    popularProjects: "L-Shaped Gloss Greige Kitchens & Wardrobe Upgrades",
    avgTimeline: "4–6 Weeks",
  },
  {
    slug: "aliganj",
    name: "Aliganj",
    tagline: "Classic & contemporary family home interiors",
    landmarks: "Kapoorthala, Sector A–Q, Engineering College Rd",
    popularProjects: "Teal & Brass Kitchens & Pooja/Living Remodels",
    avgTimeline: "5–7 Weeks",
  },
  {
    slug: "hazratganj",
    name: "Hazratganj",
    tagline: "Flagship salons, cafés, clinics & heritage retail interiors",
    landmarks: "MG Marg, Janpath, Ashok Marg",
    popularProjects: "Aurelia Brass Salon & Boutique Showrooms",
    avgTimeline: "4–6 Weeks",
  },
  {
    slug: "sushant-golf-city",
    name: "Sushant Golf City",
    tagline: "Turnkey township apartments & luxury golf-view residences",
    landmarks: "Shaheed Path, Lulu Mall, Ansal API",
    popularProjects: "Full-Home Warm Stone & Marble Interiors",
    avgTimeline: "7–9 Weeks",
  },
  {
    slug: "jankipuram",
    name: "Jankipuram & Vrindavan Yojana",
    tagline: "Value-engineered 2/3 BHK modular homes with transparent pricing",
    landmarks: "Kursi Road, Telibagh, Raebareli Road",
    popularProjects: "Smart 2 BHK Packages & Modular Kitchens",
    avgTimeline: "4–6 Weeks",
  },
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    slug: "modular-kitchen-cost-in-lucknow-2026",
    title: "Modular Kitchen Cost in Lucknow (2026 Complete Breakdown)",
    category: "Cost Guide",
    readTime: "5 min read",
    date: "Dec 2026",
    image: "/images/kitchen-greige-led.png",
    excerpt:
      "Compare BWP marine ply, HDHMR, laminate, and acrylic finishes with real Lucknow per-sq.ft rates and hardware costs.",
    highlights: [
      "Basic Laminate L-Shaped Kitchen: ₹1.35L – ₹1.90L",
      "Premium Acrylic / PU Kitchen: ₹2.20L – ₹3.60L",
      "Luxe Island + Built-in Appliances: ₹4.20L+",
    ],
  },
  {
    slug: "salon-interior-design-ideas-lucknow",
    title: "Salon & Spa Interior Design Ideas That Double Client Retention",
    category: "Commercial",
    readTime: "4 min read",
    date: "Nov 2026",
    image: "/images/salon-brass-led.png",
    excerpt:
      "Why CRI 90+ mirror lighting, waterproof terrazzo, and brass accents turn first-time salon visitors into loyal regulars.",
    highlights: [
      "Use 3500K–4000K CRI 90+ LEDs for accurate hair & makeup color",
      "Plan concealed backwash plumbing before tiling",
      "Create one signature selfie/mirror wall near reception",
    ],
  },
  {
    slug: "vastu-and-modern-bedroom-lighting-guide",
    title: "Vastu Tips & Layered Lighting for Calm Lucknow Bedrooms",
    category: "Design Tips",
    readTime: "6 min read",
    date: "Oct 2026",
    image: "/images/bedroom-tufted-chandelier.png",
    excerpt:
      "Balance South-West master bedroom orientation with warm cove lighting, sheer curtains, and clutter-free wardrobes.",
    highlights: [
      "Keep mirrors away from directly facing the bed",
      "Combine warm 3000K cove ceiling with dimmable bedside lamps",
      "Use floor-to-ceiling drapes to visually heighten standard 10ft ceilings",
    ],
  },
];

export const FAQS = [
  {
    q: "How much does a 2 BHK or 3 BHK interior design cost in Lucknow?",
    a: "A functional modular package (kitchen + wardrobes + TV unit + false ceiling) starts around ₹3.8 Lakhs for a 2 BHK and ₹5.5 Lakhs for a 3 BHK. Full turnkey luxury homes with custom upholstery, marble feature walls, and soft furnishings typically range from ₹10L to ₹25L+. Use our interactive Cost Calculator for an instant estimate.",
  },
  {
    q: "How long does Gray Ladder take to complete a project?",
    a: "Modular kitchens are delivered in 25–35 days. Full 2/3 BHK residential interiors take 6–8 weeks, and commercial salons or offices take 4–7 weeks—backed by a milestone schedule.",
  },
  {
    q: "Do you supply wallpapers, curtains, and blinds separately (retail & wholesale)?",
    a: "Yes. Alongside full design & turnkey execution, our Materials & Décor division supplies HSN-billed wallpapers, curtains, blinds, laminates, and hardware for both homeowners and B2B architects/builders.",
  },
  {
    q: "What warranty and payment modes do you offer?",
    a: "We provide up to a 5-year warranty on structural woodwork and up to 10 years on branded Hettich/Blum hardware. We accept Bank Transfer (NEFT/RTGS/UPI), Cheque, Demand Draft, Card, and Cash with GST invoicing.",
  },
  {
    q: "Can we visit your Lucknow studio before booking?",
    a: "Absolutely. Visit our studio in Gomti Nagar, Lucknow (Mon–Sat, 10 AM – 7:30 PM) to inspect plywood, laminate, wallpaper, and fabric samples in person.",
  },
] as const;

export const UI_COPY = {
  en: {
    navHome: "Home",
    navServices: "Services",
    navProjects: "Projects",
    navAbout: "About",
    navCalculator: "Cost Calculator",
    navMaterials: "Materials",
    navProcess: "How We Work",
    navContact: "Contact",
    ctaQuote: "Get Free Quote",
    ctaProjects: "View Projects",
    heroBadge: "Serving Lucknow Since 2020 · IndiaMART Trust Seal",
    heroTitle: "Interiors designed around the way you live.",
    heroSubtitle:
      "Calm architectural residences, high-performance modular kitchens, and luxury salons across Gomti Nagar, Indira Nagar & Hazratganj—crafted with transparent pricing.",
  },
  hi: {
    navHome: "होम",
    navServices: "सेवाएं",
    navProjects: "प्रोजेक्ट्स",
    navAbout: "हमारे बारे में",
    navCalculator: "लागत कैलकुलेटर",
    navMaterials: "मटेरियल",
    navProcess: "कार्य प्रक्रिया",
    navContact: "संपर्क करें",
    ctaQuote: "मुफ्त कोटेशन पाएं",
    ctaProjects: "प्रोजेक्ट्स देखें",
    heroBadge: "2020 से लखनऊ की सेवा में · इंडियामार्ट ट्रस्ट सील",
    heroTitle: "आपकी जीवनशैली के अनुसार डिज़ाइन किए गए इंटीरियर।",
    heroSubtitle:
      "गोमती नगर, इंदिरा नगर और हज़रतगंज में आधुनिक मॉड्यूलर किचन, लग्ज़री घर और सैलून इंटीरियर—स्पष्ट कीमत और समय पर डिलीवरी के साथ।",
  },
} as const;
