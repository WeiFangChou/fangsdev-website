import Link from "next/link";
import { notFound } from "next/navigation";
import StructuredData from "../components/structured-data";
import { articles } from "../editorial";
import { pageMetadata } from "../site";
import Byline from "./byline";

export const metadata = pageMetadata("/insights", "Design & Development Insights", "Notes on interface design, web development and mobile engineering from Fangs Dev.");

export default function Insights() {
  if (!articles.length) notFound();
  return (
    <section className="shell page-intro">
      <StructuredData metadata={metadata} label="Insights" type="CollectionPage" />
      <p className="kicker">Studio journal</p>
      <h1 className="page-title">Insights<b>.</b></h1>
      {articles.map(({ path, title, description, author, publishedAt, updatedAt }) =>
        <Link key={path} href={path} className="journal-entry">
          <h2>{title} ↗</h2>
          <Byline author={author} publishedAt={publishedAt} updatedAt={updatedAt} />
          <p className="lead">{description}</p>
        </Link>
      )}
    </section>
  );
}
