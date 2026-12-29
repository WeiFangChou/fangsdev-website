import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { articles, policies } from "../editorial";
import Byline from "../insights/byline";
import { servicePages } from "../services/catalog";
import { pageMetadata } from "../site";
import StructuredData from "./structured-data";

function findDocument(path: string) {
  return [...articles, ...policies].find(doc => doc.path === path) ?? notFound();
}

export function documentMetadata(path: string): Metadata {
  const { title, description, publishedAt, updatedAt, author } = findDocument(path);
  const metadata = pageMetadata(path, title, description);
  if (!path.startsWith("/insights/")) return metadata;

  const name = author ?? "Fangs Dev LLC";
  return {
    ...metadata,
    authors: [{ name }],
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      authors: [name],
      publishedTime: publishedAt,
      modifiedTime: updatedAt,
    },
  };
}

function Related({ article }: { article: (typeof articles)[number] }) {
  const links = [
    ...servicePages
      .filter(service => article.relatedServices.includes(service.slug))
      .map(service => ({ path: `/services/${service.slug}`, title: service.name })),
    ...articles.filter(other => other.slug !== article.slug && article.relatedArticles.includes(other.slug)),
  ];
  if (!links.length) return null;
  return (
    <nav aria-labelledby="related-heading">
      <h2 id="related-heading">Explore further</h2>
      <ul>
        {links.map(({ path, title }) => (
          <li key={path}><Link href={path}>{title}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export default function Document({ path }: { path: string }) {
  const doc = findDocument(path);
  const { title, body, description, publishedAt, updatedAt, author } = doc;
  const isArticle = path.startsWith("/insights/");
  return (
    <article className="shell page-intro document">
      <StructuredData
        metadata={pageMetadata(path, title, description)}
        label={title}
        type={isArticle ? "Article" : "WebPage"}
        article={isArticle ? { publishedAt, updatedAt, author } : undefined}
      />
      {isArticle ? <Link href="/insights" className="kicker">← Insights</Link> : <p className="kicker">Fangs Dev LLC</p>}
      <h1 className="page-title">{title}</h1>
      {isArticle && <Byline author={author} publishedAt={publishedAt} updatedAt={updatedAt} />}
      <Markdown skipHtml>{body}</Markdown>
      {isArticle && <Related article={doc} />}
    </article>
  );
}
