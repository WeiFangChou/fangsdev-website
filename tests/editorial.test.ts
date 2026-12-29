import assert from "node:assert/strict";
import { test } from "node:test";
import { parseDocument } from "../app/editorial";

const file = "example.published.md";
const content = "# Designing for touch\n\nAn introduction.\n\n## Gestures\n\nTry the demo.";

test("H1-first articles retain their introduction and have no invented dates", () => {
  const article = parseDocument(content, file);
  assert.equal(article.title, "Designing for touch");
  assert.equal(article.description, "An introduction.");
  assert.ok(article.body.startsWith("An introduction."));
  assert.equal(article.publishedAt, undefined);
  assert.equal(article.updatedAt, undefined);
  assert.deepEqual(article.relatedServices, []);
});

test("optional article metadata stays out of rendered Markdown", () => {
  const source = [
    "---", "author: A. Example", "description: A guide: working with touch",
    "publishedAt: 2024-02-29", "updatedAt: 2024-03-01",
    "relatedServices: web-development, ui-ux-design, web-development",
    "relatedArticles: mobile-animation", "---", "", content,
  ].join("\n").replaceAll("\n", "\r\n");
  const article = parseDocument(source, file);
  assert.equal(article.description, "A guide: working with touch");
  assert.equal(article.author, "A. Example");
  assert.equal(article.publishedAt, "2024-02-29");
  assert.equal(article.updatedAt, "2024-03-01");
  assert.deepEqual(article.relatedServices, ["web-development", "ui-ux-design"]);
  assert.deepEqual(article.relatedArticles, ["mobile-animation"]);
  assert.equal(article.body, parseDocument(content, file).body);
});

test("invalid metadata gives the editor the affected filename", () => {
  for (const field of [
    "updatedAt: 2025-02-29", "publishedAt: 2025-05-06\nupdatedAt: 2025-05-05",
    "relatedArticles: ../secret", "relatedServices: https://example.org",
    "author: A\nauthor: B", "description:", "publihedAt: 2024-01-01",
  ]) {
    assert.throws(() => parseDocument(`---\n${field}\n---\n${content}`, file), /example\.published\.md/);
  }
});
