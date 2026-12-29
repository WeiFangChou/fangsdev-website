import StructuredData from "@/app/components/structured-data";
import Link from "next/link";
import { pageMetadata } from "../site";
import { services, specialties } from "./catalog";
import Art from "./art";
import SpecialtyLinks from "./specialty-links";
import styles from "./services.module.css";

export const metadata = pageMetadata("/services", "Web, Mobile App & UI/UX Design Services", "Explore web, mobile, design and backend services. Compare native apps, SaaS, online stores, booking tools, product configurators and automation.");

export default function Services() {
  return (
    <>
      <StructuredData metadata={metadata} label="Services" type="CollectionPage" />
      <section className="shell page-intro">
        <p className="kicker">Capabilities</p>
        <h1 className="page-title">Our services<b>.</b></h1>
        <p className="lead">Bring us a single design problem or a whole product. Explore what each engagement includes.</p>
        <Link className="text-link more" href="#specialties">Browse by project type ↓</Link>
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
      <SpecialtyLinks items={specialties} />
      <section className="shell split section-space">
        <div>
          <h2 className="kicker">Getting started</h2>
          <div className={`more ${styles.guides}`}>
            <Link className="text-link" href="/solutions">Browse solutions by industry ↗</Link>
            <Link className="text-link" href="/pricing">How we estimate costs ↗</Link>
            <Link className="text-link" href="/faq">Project FAQs ↗</Link>
          </div>
        </div>
        <div><p className={styles.statement}>Unsure where to start? Tell us what your users need to do.</p>
          <Link className="pill more" href="/contact">Start a project ↗</Link>
        </div>
      </section>
    </>
  );
}
