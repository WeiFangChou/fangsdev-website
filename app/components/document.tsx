import Markdown from "react-markdown";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, policies } from "../editorial";
import { pageMetadata } from "../site";

function findDocument(path: string) {
  return [...articles, ...policies].find(doc => doc.path === path) ?? notFound();
}

export function documentMetadata(path: string) {
  const {title, description} = findDocument(path);
  return pageMetadata(path, title, description);
}

export default function Document({path}: {path: string}) {
  const {title, body} = findDocument(path);
  return (
    <article className="shell page-intro document">
      {path.startsWith("/insights/") ? <Link href="/insights" className="kicker">← Insights</Link> : <p className="kicker">Fangs Dev LLC</p>}
      <h1 className="page-title">{title}</h1>
      <Markdown skipHtml>{body}</Markdown>
    </article>
  );
}
