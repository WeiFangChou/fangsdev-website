import type { Metadata } from "next";

export const origin = "https://fangs.dev";

export function pageMetadata(path: string, name: string, description: string): Metadata {
  const title = path === "/" ? name : `${name} — Fangs Dev`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, siteName: "Fangs Dev",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Fangs Dev — Web and mobile app development" }],
      locale: "en_US", type: path.startsWith("/insights/") ? "article" : "website",
    },
  };
}
