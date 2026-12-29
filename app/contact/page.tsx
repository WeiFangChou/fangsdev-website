import { Suspense } from "react";
import { pageMetadata } from "@/app/site";
import { inbox } from "./fields";
import Inquiry from "./inquiry";
import styles from "./inquiry.module.css";

export const metadata = pageMetadata(
  "/contact",
  "Start a project",
  "Outline your website, app or design project and send Fangs Dev your goals, budget and timeline.",
);

export default function ContactPage() {
  return (
    <section className={`shell page-intro ${styles.layout}`} aria-labelledby="contact-title">
      <div>
        <p className="kicker">Contact</p>
        <h1 id="contact-title" className="page-title">Let’s build<br />together<b>.</b></h1>
        <p className={styles.description}>
          Tell us about your project in five steps. We’ll reply to the email address you provide.
        </p>
        <a className={styles.address} href={`mailto:${inbox}`}>
          {inbox} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <Suspense fallback={<p className="lead">If the form doesn’t load, email us with a brief description of your project.</p>}>
        <Inquiry />
      </Suspense>
    </section>
  );
}
