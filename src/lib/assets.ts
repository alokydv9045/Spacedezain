export type AssetKey =
  | "heroMoody"
  | "heroSunlit"
  | "heroWarm"
  | "bedroom"
  | "kitchenGreige"
  | "salon"
  | "masterSuite"
  | "kitchenTeal"
  | "studio";

export interface ThemeMappedAsset {
  key: AssetKey;
  src: string;
  alt: string;
  accentColor: string;
  surfaceToken: string;
  category: "Hero" | "Residential" | "Kitchens" | "Commercial" | "Studio";
}

export const GRAY_LADDER_ASSETS: Record<AssetKey, ThemeMappedAsset> = {
  heroMoody: {
    key: "heroMoody",
    src: "/images/hero/hero-moody-living.png",
    alt: "Moody luxury living room with dark marble wall, circular halo chandelier, and warm curved shelving",
    accentColor: "var(--accent-brass)",
    surfaceToken: "var(--bg-charcoal)",
    category: "Hero",
  },
  heroSunlit: {
    key: "heroSunlit",
    src: "/images/hero/hero-sunlit-living.png",
    alt: "Sunlit modern luxury living room with fluted walnut paneling and curved cove lighting",
    accentColor: "var(--palette-gold)",
    surfaceToken: "var(--bg-stone)",
    category: "Hero",
  },
  heroWarm: {
    key: "heroWarm",
    src: "/images/hero/hero-warm-living.png",
    alt: "Warm modern living room with sculptural boucle sofa, marble coffee table, and backlit fluted arch",
    accentColor: "var(--accent-brass)",
    surfaceToken: "var(--bg-offwhite)",
    category: "Hero",
  },
  bedroom: {
    key: "bedroom",
    src: "/images/bedroom-tufted-chandelier.png",
    alt: "Bespoke luxury master bedroom with backlit marble wall, tufted bed, and crystal chandelier",
    accentColor: "var(--accent-brass)",
    surfaceToken: "var(--bg-stone)",
    category: "Residential",
  },
  kitchenGreige: {
    key: "kitchenGreige",
    src: "/images/kitchen-greige-led.png",
    alt: "Modern gloss greige L-shaped modular kitchen with plinth LED lighting",
    accentColor: "var(--palette-cerulean)",
    surfaceToken: "var(--palette-surface)",
    category: "Kitchens",
  },
  salon: {
    key: "salon",
    src: "/images/salon-brass-led.png",
    alt: "Luxury unisex salon interior with brass oval LED mirrors and terrazzo flooring",
    accentColor: "var(--palette-gold)",
    surfaceToken: "var(--bg-offwhite)",
    category: "Commercial",
  },
  masterSuite: {
    key: "masterSuite",
    src: "/images/master-suite-marble.png",
    alt: "Master suite with marble flooring, recessed warm cove ceiling, and sheer curtains",
    accentColor: "var(--accent-sage)",
    surfaceToken: "var(--bg-stone)",
    category: "Residential",
  },
  kitchenTeal: {
    key: "kitchenTeal",
    src: "/images/kitchen-teal-brass.png",
    alt: "Teal and brushed brass heritage modular kitchen with patterned floor tiles",
    accentColor: "var(--accent-sage)",
    surfaceToken: "var(--bg-offwhite)",
    category: "Kitchens",
  },
  studio: {
    key: "studio",
    src: "/images/studio-office-fluted.png",
    alt: "Gray Ladder consultation studio in Lucknow with fluted walnut paneling",
    accentColor: "var(--palette-ink)",
    surfaceToken: "var(--bg-stone)",
    category: "Studio",
  },
};

export function getThemeAsset(key: AssetKey): ThemeMappedAsset {
  return GRAY_LADDER_ASSETS[key];
}
