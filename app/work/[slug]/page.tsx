import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/site";
import { projects } from "../projects";
import { NorthlineDemo, FormaDemo, PulseDemo } from "../demos";
import styles from "../portfolio.module.css";

type Props = { params: Promise<{ slug: string }> };
const demos = { northline: NorthlineDemo, forma: FormaDemo, pulse: PulseDemo };


export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  return projects.find(p => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  return pageMetadata(`/work/${project.slug}`, `${project.name} — ${project.description}`, project.summary);
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const Demo = demos[project.slug];

  return (
    <article className="shell">
      <div className={`page-intro ${styles.intro}`}>
        <div>
          <p className="kicker"><Link href="/work">Work</Link> / Concept Project</p>
          <h1 className="page-title">{project.name}<b>.</b></h1>
        </div>
        <p className="lead">{project.summary}</p>
      </div>
      <section className={`${styles.demo} ${styles[project.slug]}`} aria-label={project.description}>
        <div className={styles.demoHeading}>
          <h2 className="kicker">Interactive preview</h2>
          <p>{project.instruction}</p>
        </div>
        <Demo />
      </section>
      <section className={styles.story}>
        <h2>{project.question}</h2>
        <div>
          <p>{project.rationale}</p>
          <Link href={`/services/${project.serviceSlug}`} className="text-link">{project.service} <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <div className={styles.end}>
        <Link href="/contact" className="pill">Start a project <span aria-hidden="true">↗</span></Link>
        <Link href={`/work/${next.slug}`} className="text-link">Next project · {next.name} <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
