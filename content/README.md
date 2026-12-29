# Publishing

Only files named `<slug>.published.md` are included at build time. Use lowercase words separated by hyphens. Start with a single H1, a blank line and a short plain-text introduction for the page description. Use H2 and H3 headings below it. Raw HTML is disabled.

- Keep articles under `insights/`. Publishing the first article enables the journal index and footer link.
- Keep policies under `policies/` with the slugs `privacy` and `terms`. The drafts are partial working copy. Verify hosting logs, email handling, retention, third parties, rights, effective dates and company terms before approving either document.
- After editorial approval, rename the file from `.draft.md` to `.published.md`, rebuild and verify the page, footer and sitemap. Rename it back and rebuild to unpublish.

## Optional article metadata

Use a header above the H1 to customize the article preview, byline and links. The following example uses sample dates. Replace them with the real publication and revision dates or omit those fields.

```md
---
author: Fangs Dev LLC
publishedAt: 2025-05-06
updatedAt: 2025-06-03
description: How to keep a WebGL logo responsive on phones and laptops.
relatedServices: web-development, ui-ux-design
relatedArticles: motion-on-mobile
---

# A responsive WebGL logo

Start with a still image and load the interactive version when the device can use it.
```

Each field is optional. Use one unquoted plain-text value per line. Separate lowercase slugs with commas. Links are resolved against the service catalog and other published articles. Unknown targets and drafts are omitted.

- The first paragraph supplies the default description. The author defaults to Fangs Dev LLC.
- Use calendar dates in `YYYY-MM-DD` format. Dates describe the content and do not schedule publication. Omit `updatedAt` until a substantive revision. Articles with a publication date appear newest first.
- Policies also accept the date and description fields. Keep the effective date of an approved policy in its visible text.

## Search and sharing

The sitemap and generated social cards use the same route list in `app/public-pages.ts`. Register new standalone pages there and use `pageMetadata` with the same path. The home page retains its existing cover. Other public routes generate a 1200 × 630 PNG under `/og/<path>.png` during the build.

When page content changes significantly, update its `updatedAt` date in the route list or its service, industry or project entry. Update the corresponding index date when its displayed content changes. Dates stay fixed across unrelated builds. Published documents use `updatedAt`, then `publishedAt`, and omit the sitemap date if neither is present.

Each service page links back to up to three published articles that name it in `relatedServices`. After publishing, check the article, related links, social card and `/sitemap.xml` with a production build.
