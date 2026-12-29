import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "content");
const fields = ["author", "description", "publishedAt", "updatedAt", "relatedServices", "relatedArticles"];

// A small optional header keeps existing H1-first Markdown files valid.
export function parseDocument(source: string, file: string) {
  const lines = source.trim().split(/\r?\n/);
  const header = new Map<string, string>();
  if (lines[0] === "---") {
    const end = lines.indexOf("---", 1);
    if (end < 0) throw new Error(`Unclosed metadata header in ${file}`);
    for (const line of lines.slice(1, end)) {
      if (!line.trim()) continue;
      const match = /^([a-zA-Z]+):\s*(\S.*)$/.exec(line);
      if (!match || !fields.includes(match[1]) || header.has(match[1])) {
        throw new Error(`Invalid or duplicate metadata field in ${file}: ${line}`);
      }
      header.set(match[1], match[2].trim());
    }
    lines.splice(0, end + 1);
  }

  const [heading, ...paragraphs] = lines.join("\n").trim().split("\n");
  const body = paragraphs.join("\n").trim();
  if (!/^# \S/.test(heading) || !body) throw new Error(`Missing title or introduction in ${file}`);

  const publishedAt = header.get("publishedAt");
  const updatedAt = header.get("updatedAt");
  for (const date of [publishedAt, updatedAt]) {
    if (!date) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date) {
      throw new Error(`Invalid date in ${file}: ${date}`);
    }
  }
  if (publishedAt && updatedAt && updatedAt < publishedAt) {
    throw new Error(`Update precedes publication in ${file}`);
  }

  function slugs(field: string) {
    const values = header.get(field)?.split(",").map(value => value.trim()) ?? [];
    if (values.some(value => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))) {
      throw new Error(`Invalid slug for ${field} in ${file}`);
    }
    return [...new Set(values)];
  }

  return {
    title: heading.slice(2).trim(), body,
    description: header.get("description") ?? body.split(/\n\s*\n/)[0].replace(/\n/g, " "),
    publishedAt, updatedAt, author: header.get("author"),
    relatedServices: slugs("relatedServices"),
    relatedArticles: slugs("relatedArticles"),
  };
}

// The publication suffix keeps drafts out of navigation, route lookups and the sitemap.
function readPublished(folder: "insights" | "policies") {
  const directory = join(root, folder);
  return readdirSync(directory)
    .filter(file => /^[a-z0-9]+(?:-[a-z0-9]+)*\.published\.md$/.test(file))
    .map(file => {
      const slug = file.split(".")[0];
      return {
        ...parseDocument(readFileSync(join(directory, file), "utf8"), file),
        slug,
        path: folder === "insights" ? `/insights/${slug}` : `/${slug}`,
      };
    });
}

export const articles = readPublished("insights")
  .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
export const policies = readPublished("policies").filter(({slug}) => slug === "privacy" || slug === "terms");
export const editorialLinks = [
  ...(articles.length ? [{ path: "/insights", title: "Insights" }] : []),
  ...policies.map(({path, title}) => ({path, title})),
];
