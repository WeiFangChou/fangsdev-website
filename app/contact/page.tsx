import StructuredData from "@/app/components/structured-data";
import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "@/app/site";
import { inbox } from "./fields";
import Inquiry from "./inquiry";
import styles from "./inquiry.module.css";

export const metadata = pageMetadata(
  "/contact",
  "Contact Us About Your Web or App Project",
  "Outline your website, app or design project and send Fangs Dev your goals, budget and timeline.",
);

export default function ContactPage() {
  return (
    <section className={`shell page-intro ${styles.layout}`} aria-labelledby="contact-title">
      <StructuredData metadata={metadata} label="Contact" type="ContactPage" />
      <div>
        <p className="kicker">Contact</p>
        <h1 id="contact-title" className="page-title">Let’s build<br />together<b>.</b></h1>
        <p className={styles.description}>
          Tell us about your project in five steps. We’ll reply to the email address you provide.
        </p>
        <a className={styles.address} href={`mailto:${inbox}`}>
          {inbox} <span aria-hidden="true">↗</span>
        </a>
        <div className={styles.planning}>
          <Link href="/pricing">Plan your budget ↗</Link>
          <Link href="/faq">Project FAQ ↗</Link>
        </div>
      </div>
      <Suspense fallback={<p className="lead">If the form doesn’t load, email us with a brief description of your project.</p>}>
        <Inquiry />
      </Suspense>
    </section>
  );
}
