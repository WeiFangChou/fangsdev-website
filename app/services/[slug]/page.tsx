import StructuredData from "@/app/components/structured-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "../../editorial";
import { pageMetadata } from "../../site";
import { servicePages, services, specialties } from "../catalog";
import Art from "../art";
import SpecialtyLinks from "../specialty-links";
import styles from "../services.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map(({slug}) => ({ slug }));
}

function lookup(slug: string) {
  return servicePages.find(item => item.slug === slug) ?? notFound();
}

function serviceMetadata({ slug, seoTitle, description }: (typeof servicePages)[number]) {
  return pageMetadata(`/services/${slug}`, seoTitle, description);
}

export async function generateMetadata({ params }: Props) {
  return serviceMetadata(lookup((await params).slug));
}

export default async function Service({ params }: Props) {
  const service = lookup((await params).slug);
  const { name, description, deliverables, work, example, question, start } = service;
  const specialty = "parentSlug" in service ? service : undefined;
  const related = articles.filter(article => article.relatedServices.includes(service.slug)).slice(0, 3);
  const parentSlug = specialty?.parentSlug ?? service.slug;
  const index = services.findIndex(item => item.slug === parentSlug);
  const inquiry = `/contact?service=${service.slug}`;
  return (
    <>
      <StructuredData metadata={serviceMetadata(service)} label={service.name} type="Service" />
      <section className={`shell page-intro ${styles.feature}`}>
        <div>
          <Link className="kicker" href="/services">← All services</Link>
          <h1 className={`page-title ${name.split(" ").some(word => word.length >= 12) ? styles.longTitle : ""}`}>{name}<b>.</b></h1>
          <p className="lead">{description}</p>
          <Link className="pill more" href={inquiry}>Start a project ↗</Link>
        </div>
        <Art index={index} specialty={specialty?.slug} />
      </section>
      <section className={`shell split section-space ${styles.border}`}>
        <div>
          <p className="kicker">Scope</p>
          <h2 className="section-title">What you get</h2>
          {specialty && (
            <Link className="text-link more" href={`/services/${parentSlug}`}>{services[index].name} overview ↗</Link>
          )}
        </div>
        <ol className={styles.list}>
          {deliverables.map(([label, body], i) => (
            <li key={label} className="reveal">
              <span className="kicker">0{i+1}</span>
              <div><h3>{label}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
      </section>
      {specialty && (
        <section className={`shell split section-space ${styles.border}`}>
          <p className="kicker">A decision to make early</p>
          <div>
            <h2 className={styles.statement}>{specialty.decision[0]}</h2>
            <p className={styles.explanation}>{specialty.decision[1]}</p>
          </div>
        </section>
      )}
      <section className={styles.example}>
        <div className="shell split section-space">
          <p className="kicker">Concept project / {work}</p>
          <div>
            <h2 className={styles.statement}>{question}</h2>
            <p className="lead">{example}</p>
            <Link className="text-link" href={`/work/${work.toLowerCase()}`}>Explore {work} ↗</Link>
          </div>
        </div>
      </section>
      <section className="shell section-space split">
        <div>
          <h2 className="kicker">Your brief</h2>
          <Link className="text-link more" href="/pricing">How we estimate costs ↗</Link>
        </div>
        <div><p className={styles.statement}>{start}</p>
          <Link className="pill more" href={inquiry}>Discuss your project ↗</Link>
        </div>
      </section>
      {related.length > 0 && (
        <section className={`shell split section-space ${styles.border}`}>
          <h2 className="kicker">Related insights</h2>
          <div className={styles.guides}>
            {related.map(article => (
              <Link key={article.path} href={article.path} className="text-link">{article.title} ↗</Link>
            ))}
          </div>
        </section>
      )}
      {!specialty && <SpecialtyLinks items={specialties.filter(item => item.parentSlug === service.slug)} />}
    </>
  );
}
