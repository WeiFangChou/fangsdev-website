import type { Metadata } from "next";

export const origin = "https://fangs.dev";

export function siteUrl(path: string) {
  return new URL(path, origin).href;
}

export function pageMetadata(path: string, name: string, description: string) {
  const title = path === "/" ? name : `${name} — Fangs Dev`;
  const url = siteUrl(path);
  const images = [{
    url: siteUrl(path === "/" ? "/opengraph-image.png" : `/og${path}.png`),
    width: 1200, height: 630,
    alt: title,
  }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: "Fangs Dev", images,
      locale: "en_US", type: path.startsWith("/insights/") ? "article" : "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  } satisfies Metadata;
}
