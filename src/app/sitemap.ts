import type { MetadataRoute } from "next";
import { legal, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/book", "/about", "/media", "/contact"];
  if (legal.operator && legal.privacyEmail) paths.push("/privacy");
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/book" ? 0.9 : 0.7,
  }));
}
