import { Suspense } from "react";
import { pageMetadata } from "@/app/site";
import Inquiry from "./inquiry";
import styles from "./inquiry.module.css";

export const metadata = pageMetadata(
  "/contact",
  "Start a project",
  "Outline your website, app or design project and prepare an email to Fangs Dev with your goals, budget and timeline.",
);

export default function ContactPage() {
  const address = "fang@fangs.dev";
  return (
    <section className={`shell page-intro ${styles.layout}`} aria-labelledby="contact-title">
      <div>
        <p className="kicker">Contact</p>
        <h1 id="contact-title" className="page-title">Let’s build<br />together<b>.</b></h1>
        <p className={styles.description}>
          Answer five questions to draft an email. You’ll review and send it in your email app.
        </p>
        <a className={styles.address} href={`mailto:${address}`}>
          {address} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <Suspense fallback={<p className="lead">If the form doesn’t load, email us with a brief description of your project.</p>}>
        <Inquiry address={address} />
      </Suspense>
    </section>
  );
}
