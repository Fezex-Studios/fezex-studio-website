
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fezex Studio",
    short_name: "Fezex",
    description:
      "Game kits, developer tools, and reusable software systems that help developers build better games.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    icons: [
      {
        src: "/fezex-icon-dark-160.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/fezex-icon-dark-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
