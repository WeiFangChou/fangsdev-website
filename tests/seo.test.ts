import assert from "node:assert/strict";
import { test } from "node:test";
import { readdirSync } from "node:fs";
import { articles, policies } from "../app/editorial";
import { generateStaticParams } from "../app/og/[...slug]/route";
import robots from "../app/robots";
import { services, specialties } from "../app/services/catalog";
import { pageMetadata } from "../app/site";
import sitemap from "../app/sitemap";
import { industries } from "../app/solutions/industries";
import { projects } from "../app/work/projects";

const domain = "https://fangs.dev";

test("sitemap covers each public route once and excludes drafts and API endpoints", () => {
  const expected = [
    "/", "/services", "/solutions", "/work", "/contact", "/studio", "/playground", "/pricing", "/faq",
    ...[...services, ...specialties].map(service => `/services/${service.slug}`),
    ...industries.map(industry => `/solutions/${industry.slug}`),
    ...projects.map(project => `/work/${project.slug}`),
    ...(articles.length ? ["/insights"] : []),
    ...articles.map(article => article.path),
    ...policies.map(policy => policy.path),
  ];
  const urls = sitemap().map(entry => entry.url);
  assert.equal(urls.length, new Set(urls).size);
  assert.deepEqual(urls.sort(), expected.map(path => domain + path).sort());
  for (const folder of ["insights", "policies"]) {
    const files = readdirSync(`content/${folder}`);
    for (const file of files) {
      if (!file.endsWith(".draft.md")) continue;
      const slug = file.slice(0, -".draft.md".length);
      const path = folder === "insights" ? `/insights/${slug}` : `/${slug}`;
      if (!files.includes(`${slug}.published.md`)) {
        assert.ok(!urls.includes(domain + path));
      }
    }
  }
  assert.equal(robots().sitemap, domain + "/sitemap.xml");
});

test("canonical, Open Graph and social previews use production URLs", () => {
  for (const { url } of sitemap()) {
    const { pathname } = new URL(url);
    const metadata = pageMetadata(pathname, "Test title", "Test summary");
    assert.equal(metadata.alternates.canonical, url);
    assert.equal(metadata.openGraph.url, url);
    assert.equal(metadata.twitter.card, "summary_large_image");
    assert.equal(metadata.twitter.images[0].url, domain + (pathname === "/" ? "/opengraph-image.png" : `/og${pathname}.png`));
    assert.deepEqual(metadata.twitter.images, metadata.openGraph.images);
  }
  assert.equal(pageMetadata("/insights/example", "Title", "Intro").openGraph.type, "article");
  assert.equal(pageMetadata("/work/example", "Title", "Intro").openGraph.type, "website");
});

test("every non-home page has a static social card and drafts have none", () => {
  const paths = sitemap().map(entry => new URL(entry.url).pathname).filter(path => path !== "/");
  const pngPaths = generateStaticParams().map(({ slug }) => "/" + slug.join("/"));
  assert.deepEqual(pngPaths.sort(), paths.map(path => path + ".png").sort());
});

test("sitemap revision dates come from content and respect undated documents", () => {
  const dates = new Map(sitemap().map(entry => [entry.url, entry.lastModified]));
  for (const doc of [...articles, ...policies]) {
    assert.equal(dates.get(domain + doc.path), doc.updatedAt ?? doc.publishedAt);
  }
  for (const { slug, updatedAt } of [...services, ...specialties]) {
    assert.equal(dates.get(domain + "/services/" + slug), updatedAt);
  }
  for (const date of dates.values()) {
    if (date !== undefined) assert.equal(new Date(date).toISOString().slice(0, 10), date);
  }
});
