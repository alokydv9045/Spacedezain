import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Space Dezain — We shape what you imagine",
    short_name: "Space Dezain",
    description:
      "Turnkey interior design and construction with 15 years of experience, in-house civil engineers & designers, and direct factory manufacturing.",
    start_url: "/",
    display: "standalone",
    background_color: "#FCFAFB",
    theme_color: "#5E0E3F",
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
