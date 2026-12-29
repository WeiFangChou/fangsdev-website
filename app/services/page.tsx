import Link from "next/link";
import { pageMetadata } from "../site";
import { services } from "./catalog";
import Art from "./art";
import styles from "./services.module.css";

export const metadata = pageMetadata("/services", "Services", "Explore web and mobile development, UI/UX design and backend engineering. See what each service includes and how to get started.");

export default function Services() {
  return (
    <>
      <section className="shell page-intro">
        <p className="kicker">Capabilities</p>
        <h1 className="page-title">Our services<b>.</b></h1>
        <p className="lead">Bring us a single design problem or a whole product. Explore what each engagement includes.</p>
      </section>
      <div className={`shell ${styles.catalog}`}>
        {services.map(({name, slug, description}, i) => (
          <Link className="reveal" href={`/services/${slug}`} key={slug}>
            <Art index={i} />
            <h2>{name} <span aria-hidden="true">↗</span></h2>
            <p>{description}</p>
          </Link>
        ))}
      </div>
      <section className="shell split section-space">
        <div>
          <h2 className="kicker">Getting started</h2>
          <Link className="text-link more" href="/solutions">Browse solutions by industry ↗</Link>
        </div>
        <div><p className={styles.statement}>Unsure where to start? Tell us what your users need to do.</p>
          <Link className="pill more" href="/contact">Start a project ↗</Link>
        </div>
      </section>
    </>
  );
}
