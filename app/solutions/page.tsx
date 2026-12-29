import StructuredData from "@/app/components/structured-data";
import Link from "next/link";
import { pageMetadata } from "../site";
import Illustration from "./illustration";
import { industries } from "./industries";
import styles from "./solutions.module.css";

export const metadata = pageMetadata(
  "/solutions",
  "Software Solutions by Industry",
  "Explore product ideas and interactive concepts for real estate marketplaces, SaaS analytics and fitness apps.",
);

export default function Solutions() {
  return (
    <div className="shell">
      <StructuredData metadata={metadata} label="Solutions" type="CollectionPage" />
      <section className={`page-intro ${styles.intro}`}>
        <div>
          <p className="kicker">By industry</p>
          <h1 className="page-title">Solutions<b>.</b></h1>
        </div>
        <p className="lead">See how a property search, a monthly report or a daily workout can shape a product.</p>
      </section>
      <div className={styles.grid}>
        {industries.map(({slug, name, summary}) => (
          <Link key={slug} href={`/solutions/${slug}`} className={styles.card}>
            <Illustration slug={slug} />
            <h2>{name}<span aria-hidden="true">↗</span></h2>
            <p>{summary}</p>
          </Link>
        ))}
      </div>
      <section className={`section-space split ${styles.rule}`}>
        <p className="kicker">Other industries</p>
        <div>
          <h2 className={styles.statement}>What do your customers need to do?</h2>
          <p className="lead">Tell us about one task that takes too many steps today. We’ll help you decide where to start.</p>
          <Link className="pill" href="/contact">Start a project ↗</Link>
        </div>
      </section>
    </div>
  );
}
