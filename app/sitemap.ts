import type { MetadataRoute } from "next";
import { publicPages } from "./public-pages";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(({ path, updatedAt }) => ({
    url: siteUrl(path),
    lastModified: updatedAt,
  }));
}
