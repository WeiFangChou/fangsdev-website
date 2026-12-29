import Link from "next/link";
import StructuredData from "../components/structured-data";
import { budgets } from "../contact/fields";
import { pageMetadata } from "../site";
import { description, examples, seoTitle } from "./data";
import styles from "./pricing.module.css";

export const metadata = pageMetadata("/pricing", seoTitle, description);

export default function Pricing() {
  return (
    <>
      <StructuredData metadata={metadata} label="Pricing" />
      <div className={`shell page-intro ${styles.intro}`}>
        <section>
          <p className="kicker">Budget planning</p>
          <h1 className="page-title">Website &amp; app pricing<b>.</b></h1>
          <p className="lead">
            The cost of a website or app depends on what people can do with it.
            Tell us the first task you want them to complete and the budget you have in mind.
          </p>
          <Link className="pill more" href="/contact">Request an estimate <span aria-hidden="true">↗</span></Link>
        </section>
        <section className={styles.budget} aria-labelledby="budget">
          <div className={styles.heading}>
            <h2 id="budget" className="kicker">Your budget / USD</h2>
            <svg aria-hidden="true" viewBox="0 0 80 48" width="80" height="48" fill="none">
              {[0, 1, 2, 3, 4].map(i => (
                <path key={i} d="M3 13 49 2l28 9-46 11Z" stroke="currentColor"
                  fill={i === 4 ? "currentColor" : "#101010"} transform={`translate(0 ${24 - i * 6})`} />
              ))}
            </svg>
          </div>
          <ul>
            {budgets.map(budget => <li key={budget}>{budget}</li>)}
          </ul>
          <p>These options on our inquiry form describe what you plan to spend. They don’t set a price for your project.</p>
        </section>
      </div>
      <section id="scope" className={`section-space ${styles.scope}`}>
        <div className="shell">
          <p className="kicker">Scope examples</p>
          <h2 className="section-title">What changes the cost?</h2>
          <div className={styles.examples}>
            {examples.map(({ name, first, extra, href, link }, index) => (
              <article key={name}>
                <h3><span className="kicker">0{index + 1}</span>{name}</h3>
                <dl>
                  <dt>First release</dt>
                  <dd>{first}</dd>
                  <dt>Added scope</dt>
                  <dd>{extra}</dd>
                </dl>
                <Link className="text-link" href={href}>{link} <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`shell split section-space ${styles.ongoing}`} id="ongoing">
        <p className="kicker">After launch</p>
        <div>
          <h2>Which costs continue?</h2>
          <p className="lead">
            Allow for hosting, domain renewals and maintenance. Usage can change the bill too.
            For a property search site, ask what the map service costs at today’s traffic and
            what you’d pay if visits doubled.
          </p>
          <Link className="text-link" href="/faq#launch">Read the launch FAQ <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className={`shell split section-space ${styles.brief}`}>
        <p className="kicker">Your brief</p>
        <div>
          <h2>What needs to work on day one?</h2>
          <p className="lead">
            Share one example, the tools you use today and anything that can wait.
            If you’re still exploring, choose “Not sure yet” for the budget.
          </p>
          <Link className="pill" href="/contact">Discuss your project <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
