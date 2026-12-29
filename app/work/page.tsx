import StructuredData from "@/app/components/structured-data";
import Link from "next/link";
import { pageMetadata } from "@/app/site";
import { ProjectCard } from "@/app/components/work";
import { projects } from "./projects";
import Filters from "./filters";
import styles from "./portfolio.module.css";

export const metadata = pageMetadata(
  "/work",
  "Web & Mobile App Design Concepts",
  "Try interactive web and mobile design concepts for property search, analytics, fitness, product configuration, booking, fulfillment and offline maps.",
);

export default function Portfolio() {
  return (
    <section className="shell">
      <StructuredData metadata={metadata} label="Work" type="CollectionPage" />
      <div className={`page-intro ${styles.intro}`}>
        <div>
          <p className="kicker">Concept portfolio</p>
          <h1 className="page-title">Work<b>.</b></h1>
        </div>
        <p className="lead">Explore {projects.length} interactive concepts. Configure a lamp, compare court times or see what a trail map shows offline.</p>
      </div>
      <Filters labels={projects.map(project => project.category)}>
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
      </Filters>
      <div className={styles.end}>
        <Link href="/services" className="text-link">Explore services <span aria-hidden="true">↗</span></Link>
        <Link href="/contact" className="pill">Start a project <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
