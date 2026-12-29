import { notFound } from "next/navigation";
import Link from "next/link";
import { pageMetadata } from "../../site";
import { services } from "../catalog";
import Art from "../art";
import styles from "../services.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({slug}) => ({ slug }));
}

function lookup(slug: string) {
  return services.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const { slug, name, description } = lookup((await params).slug);
  return pageMetadata(`/services/${slug}`, name, description);
}

export default async function Service({ params }: Props) {
  const service = lookup((await params).slug);
  const { name, slug, description, deliverables, work, example, question, start } = service;
  const index = services.indexOf(service);
  const inquiry = `/contact?service=${slug}`;
  return (
    <>
      <section className={`shell page-intro ${styles.feature}`}>
        <div>
          <Link className="kicker" href="/services">← All services</Link>
          <h1 className="page-title">{name}<b>.</b></h1>
          <p className="lead">{description}</p>
          <Link className="pill more" href={inquiry}>Start a project ↗</Link>
        </div>
        <Art index={index} />
      </section>
      <section className={`shell split section-space ${styles.border}`}>
        <div><p className="kicker">Scope</p><h2 className="section-title">What you get</h2></div>
        <ol className={styles.list}>
          {deliverables.map(([label, body], i) => (
            <li key={label} className="reveal">
              <span className="kicker">0{i+1}</span>
              <div><h3>{label}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
      </section>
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
        <h2 className="kicker">Your brief</h2>
        <div><p className={styles.statement}>{start}</p>
          <Link className="pill more" href={inquiry}>Discuss your project ↗</Link>
        </div>
      </section>
    </>
  );
}
