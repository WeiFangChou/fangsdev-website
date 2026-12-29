import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../editorial";
import { pageMetadata } from "../site";

export const metadata = pageMetadata("/insights", "Insights", "Notes on interface design, web development and mobile engineering from Fangs Dev.");

export default function Insights() {
  if (!articles.length) notFound();
  return (
    <section className="shell page-intro">
      <p className="kicker">Studio journal</p>
      <h1 className="page-title">Insights<b>.</b></h1>
      {articles.map(({path,title,description}) =>
        <Link key={path} href={path} className="journal-entry">
          <h2>{title} ↗</h2>
          <p className="lead">{description}</p>
        </Link>
      )}
    </section>
  );
}
