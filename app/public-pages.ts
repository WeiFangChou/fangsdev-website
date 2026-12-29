import { articles, policies } from "./editorial";
import { servicePages } from "./services/catalog";
import { industries } from "./solutions/industries";
import { projects } from "./work/projects";
import { seoTitle as pricing } from "./pricing/data";
import { seoTitle as faq } from "./faq/data";

export type PublicPage = {
  path: string;
  title: string;
  section: string;
  updatedAt?: string;
};

// Use content revision dates, never the build timestamp. Only published documents are listed.
export const publicPages: PublicPage[] = [
  { path: "/", section: "Studio", title: "Web & mobile app development", updatedAt: "2026-12-29" },
  { path: "/services", section: "Services", title: "Design & development services", updatedAt: "2026-12-29" },
  ...servicePages.map(({ slug, name, updatedAt }) => ({
    path: `/services/${slug}`, section: "Services", title: name, updatedAt,
  })),
  { path: "/solutions", section: "Solutions", title: "Software by industry", updatedAt: "2026-12-29" },
  ...industries.map(({ slug, seoTitle, updatedAt }) => ({
    path: `/solutions/${slug}`, section: "Industry solutions", title: seoTitle, updatedAt,
  })),
  { path: "/work", section: "Concept projects", title: "Explore our work", updatedAt: "2026-12-29" },
  ...projects.map(({ slug, name, description, updatedAt }) => ({
    path: `/work/${slug}`, section: `Concept / ${description}`, title: name, updatedAt,
  })),
  { path: "/studio", section: "Studio", title: "Inside Fangs Dev", updatedAt: "2026-12-29" },
  { path: "/playground", section: "Playground", title: "Interactive experiments", updatedAt: "2026-12-29" },
  { path: "/pricing", section: "Project planning", title: pricing, updatedAt: "2026-12-29" },
  { path: "/faq", section: "Project planning", title: faq, updatedAt: "2026-12-29" },
  { path: "/contact", section: "Contact", title: "Start a project", updatedAt: "2026-12-29" },
  ...(articles.length ? [{
    path: "/insights", section: "Insights", title: "Studio journal",
    updatedAt: articles.map(doc => doc.updatedAt ?? doc.publishedAt).filter(Boolean).sort().at(-1),
  }] : []),
  ...[...articles, ...policies].map(({ path, title, updatedAt, publishedAt }) => ({
    path, title, section: path.startsWith("/insights/") ? "Insights" : "Studio",
    updatedAt: updatedAt ?? publishedAt,
  })),
];
