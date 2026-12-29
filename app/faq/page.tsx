import Link from "next/link";
import StructuredData from "../components/structured-data";
import { pageMetadata } from "../site";
import { description, seoTitle, topics } from "./data";
import styles from "./faq.module.css";

export const metadata = pageMetadata("/faq", seoTitle, description);

export default function FAQ() {
  return (
    <div className="shell">
      <StructuredData
        metadata={metadata}
        label="FAQ"
        type="FAQPage"
        questions={topics.flatMap(topic => topic.questions)}
      />
      <section className="page-intro">
        <p className="kicker">Working with Fangs Dev</p>
        <h1 className="page-title">Project FAQ<b>.</b></h1>
        <p className="lead">
          From a first estimate to store submission, here’s how to plan a website or app with us.
        </p>
      </section>
      <div className={styles.guide}>
        <nav aria-label="FAQ topics" className={styles.topics}>
          {topics.map(({ id, title }, index) => (
            <a key={id} href={`#${id}`}>
              <span className="kicker">0{index + 1}</span>
              {title}
              <span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
        <div>
          {topics.map(({ id, title, questions }, index) => (
            <section key={id} id={id} className={styles.group} aria-labelledby={`${id}-heading`}>
              <h2 id={`${id}-heading`}>{title}</h2>
              {questions.map(({ question, answer, href, link }, item) => (
                <details key={question} open={index === 0 && item === 0}>
                  <summary>{question}<i aria-hidden="true" /></summary>
                  <p>{answer}</p>
                  <Link className="text-link" href={href}>{link} <span aria-hidden="true">↗</span></Link>
                </details>
              ))}
            </section>
          ))}
        </div>
      </div>
      <section className={`split section-space ${styles.contact}`}>
        <p className="kicker">Ask the studio</p>
        <div>
          <h2>Have a different question?</h2>
          <Link className="pill more" href="/contact">Contact us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
