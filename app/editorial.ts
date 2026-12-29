import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "content");

// The publication suffix keeps drafts out of navigation, route lookups and the sitemap.
function readPublished(folder: "insights" | "policies") {
  const directory = join(root, folder);
  return readdirSync(directory)
    .filter(file => /^[a-z0-9]+(?:-[a-z0-9]+)*\.published\.md$/.test(file))
    .map(file => {
      const slug = file.split(".")[0];
      const source = readFileSync(join(directory, file), "utf8").trim();
      const [heading, ...lines] = source.split(/\r?\n/);
      const body = lines.join("\n").trim();
      const description = body.split(/\r?\n\s*\r?\n/)[0];
      if (!/^# \S/.test(heading) || !description) throw new Error(`Missing title or introduction in ${file}`);
      return {
        title: heading.slice(2).trim(), slug, body, description,
        path: folder === "insights" ? `/insights/${slug}` : `/${slug}`,
      };
    });
}

export const articles = readPublished("insights");
export const policies = readPublished("policies").filter(({slug}) => slug === "privacy" || slug === "terms");
export const editorialLinks = [
  ...(articles.length ? [{ path: "/insights", title: "Insights" }] : []),
  ...policies.map(({path, title}) => ({path, title})),
];
