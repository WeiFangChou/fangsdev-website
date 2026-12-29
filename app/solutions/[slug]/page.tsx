import StructuredData from "@/app/components/structured-data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "../../site";
import { servicePages } from "../../services/catalog";
import { projects } from "../../work/projects";
import { ProjectCard } from "../../components/work";
import { industries } from "../industries";
import Illustration from "../illustration";
import styles from "../solutions.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

function lookup(slug: string) {
  return industries.find(industry => industry.slug === slug) ?? notFound();
}

function industryMetadata({ slug, seoTitle, summary }: (typeof industries)[number]) {
  return pageMetadata(`/solutions/${slug}`, seoTitle, summary);
}

export async function generateMetadata({ params }: Props) {
  return industryMetadata(lookup((await params).slug));
}

export default async function IndustryPage({ params }: Props) {
  const industry = lookup((await params).slug);
  const project = projects.find(p => p.slug === industry.project)!;
  return (
    <>
      <StructuredData metadata={industryMetadata(industry)} label={industry.name} />
      <section className={`shell page-intro ${styles.hero}`}>
        <div>
          <Link className="kicker" href="/solutions">← All solutions</Link>
          <h1 className="page-title">{industry.name}<b>.</b></h1>
          <p className="lead">{industry.summary}</p>
          <a className="text-link more" href="#applications">Explore use cases ↓</a>
        </div>
        <Illustration slug={industry.slug} />
      </section>
      <section id="applications" className={`shell section-space ${styles.cases} ${styles.rule}`}>
        <div>
          <p className="kicker">{industry.audience}</p>
          <h2 className={styles.statement}>{industry.question}</h2>
        </div>
        <div>
          {industry.applications.map(({title, approach, check, service}, index) => (
            <details key={title} open={index === 0}>
              <summary>
                <span className="kicker">0{index + 1}</span>
                {title}
                <i aria-hidden="true" />
              </summary>
              <div>
                <p>{approach}</p>
                <h3 className="kicker">What to test</h3>
                <p>{check}</p>
                <Link href={`/services/${service}`} className="text-link">
                  {servicePages.find(item => item.slug === service)!.name} ↗
                </Link>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section className={styles.example}>
        <div className={`shell section-space ${styles.preview}`}>
          <div>
            <p className="kicker">Interactive concept</p>
            <h2 className={styles.statement}>{project.question}</h2>
            <p className="lead">{project.instruction}</p>
            <Link href={`/work/${project.slug}`} className="text-link">Try {project.name} ↗</Link>
          </div>
          <ProjectCard project={project} />
        </div>
      </section>
      <section className="shell section-space split">
        <h2 className="kicker">Your project</h2>
        <div>
          <p className={styles.statement}>{industry.brief}</p>
          <Link className="pill more" href="/contact">Start a project ↗</Link>
        </div>
      </section>
    </>
  );
}
