import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",

    name: "EMPIRE OF KINGS",

    short_name: "EMPIRE",

    description:
      "Rewrite the Course of History. A historical grand strategy simulation.",

    start_url: "/",

    scope: "/",

    display: "standalone",

    orientation: "any",

    background_color: "#091321",

    theme_color: "#101B2B",

    categories: [
      "games",
      "strategy",
      "education"
    ],

    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any"
      }
    ]
  };
}
