import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gray Ladder Interior | Lucknow",
    short_name: "Gray Ladder",
    description:
      "Luxury residential interiors, modular kitchens, salons, and architectural décor in Lucknow.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F5",
    theme_color: "#1E2024",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
