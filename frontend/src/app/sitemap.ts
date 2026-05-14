import type { MetadataRoute } from "next";

const BASE_URL = "https://mangaloretravelscorporation.com";

const staticRoutes = [
  "",
  "/about",
  "/fleet",
  "/corporate",
  "/wedding",
  "/contact",
  "/blog",
];

const destinationSlugs = [
  "mangalore-to-udupi-cab",
  "mangalore-to-coorg-cab",
  "mangalore-to-bangalore-cab",
  "mangalore-to-kukke-subramanya-cab",
  "mangalore-to-dharmasthala-cab",
  "mangalore-to-murudeshwar-cab",
  "mangalore-to-gokarna-cab",
  "mangalore-airport-transfer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const routeEntries: MetadataRoute.Sitemap = destinationSlugs.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [...staticEntries, ...routeEntries];
}
