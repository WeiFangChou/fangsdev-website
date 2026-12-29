import type { MetadataRoute } from "next";
import { industries } from "./solutions/industries";
import { origin } from "./site";
import { projects } from "./work/projects";
import { services } from "./services/catalog";
import { articles, editorialLinks } from "./editorial";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/work", "/services", "/solutions", "/studio", "/playground", "/contact",
    ...industries.map(({slug}) => `/solutions/${slug}`),
    ...projects.map(({slug}) => `/work/${slug}`),
    ...services.map(({slug}) => `/services/${slug}`),
    ...editorialLinks.map(({path}) => path),
    ...articles.map(({path}) => path),
  ].map(path => ({ url: new URL(path, origin).href }));
}
