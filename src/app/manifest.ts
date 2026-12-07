import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | ${site.book}`,
    short_name: "Thriving",
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#17171D",
    theme_color: "#17171D",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
