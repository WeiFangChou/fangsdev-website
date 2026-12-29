import Link from "next/link";
import { pageMetadata } from "@/app/site";
import { ProjectCard } from "@/app/components/work";
import { projects } from "./projects";
import Filters from "./filters";
import styles from "./portfolio.module.css";

export const metadata = pageMetadata(
  "/work",
  "Work",
  "Explore Fangs Dev’s interactive concepts for real estate search, business analytics and mobile fitness.",
);

export default function Portfolio() {
  return (
    <section className="shell">
      <div className={`page-intro ${styles.intro}`}>
        <div>
          <p className="kicker">Concept portfolio</p>
          <h1 className="page-title">Work<b>.</b></h1>
        </div>
        <p className="lead">Three product ideas to try, from finding a home to tracking a workout.</p>
      </div>
      <Filters>
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
      </Filters>
      <div className={styles.end}>
        <Link href="/services" className="text-link">Explore services <span aria-hidden="true">↗</span></Link>
        <Link href="/contact" className="pill">Start a project <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
