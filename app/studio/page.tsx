import StructuredData from "@/app/components/structured-data";
import Link from "next/link";
import { pageMetadata } from "../site";
import styles from "./studio.module.css";

export const metadata = pageMetadata("/studio", "About Our Software Studio", "Meet Fangs Dev, an independent software studio. See how we scope a first release, prototype ideas, build together and launch.");

const stages = [
  ["Discover", "We start with the person using the product. What are they trying to finish, and where does the current process get in the way? Together we choose one outcome that will make the first release useful.", "A brief, a list of open questions and a first release scope."],
  ["Design", "We sketch the shortest route to that outcome and make a prototype you can try. We look for friction in the details, from the first tap to what happens when someone makes a mistake.", "A clickable prototype and a set of key screens."],
  ["Build", "We connect a complete flow to real data early. You can try each working increment, review the decisions behind it and adjust the next priorities with us.", "Test builds, source code and a record of key decisions."],
  ["Launch", "We check the release on its target devices and walk through deployment and recovery. After launch, we review feedback together and decide what to improve first.", "A release checklist, operating notes and a handover session."],
];

export default function Studio() {
  return (
    <>
      <StructuredData metadata={metadata} label="Studio" type="AboutPage" />
      <section className="page-intro shell">
        <p className="kicker">The studio</p>
        <h1 className="page-title">Inside Fangs Dev<b>.</b></h1>
        <p className="lead">We’re an independent software studio. The people you talk to are the people designing your screens and writing your code.</p>
      </section>
      <div className={`shell ${styles.print}`} aria-hidden="true">
        <svg viewBox="0 0 1000 340" fill="none" preserveAspectRatio="xMidYMid slice">
          {Array.from({length: 28}, (_, i) =>
            <path key={i} d="M8 2h28l-2 8H6zm-3 12h23l-2 8H12L9 34H0z"
              transform={`translate(${-190+31*i} ${-82+1.6*i}) scale(12)`} fill={i===27 ? "#00d084" : "#112a22"} fillOpacity={i===27 ? 1 : .13} stroke="#00d084" strokeWidth=".09" />
          )}
        </svg>
      </div>
      <section className="shell split section-space">
        <h2 className="kicker">Our approach</h2>
        <div>
          <p className={styles.statement}>It’s easier to spot a problem when you can try the product yourself.</p>
          <p className="lead">That’s why we put an early version in your hands. Try finding a home on a map or switching metrics in a report. When a task feels awkward, we can change the design before it becomes expensive to change the code.</p>
          <Link href="/work" className="text-link">Try the concepts ↗</Link>
        </div>
      </section>
      <section id="process" className={styles.process}>
        <div className="shell split section-space">
          <div className={styles.sticky}>
            <p className="kicker">The process</p>
            <h2 className="section-title">How we work</h2>
            <Link href="/contact" className="pill more">Start a project ↗</Link>
          </div>
          <ol>
            {stages.map(([title, copy, output], index) => (
              <li key={title} className="reveal">
                <div className="kicker">Step 0{index+1}</div>
                <h3 className={styles.statement}>{title}</h3>
                <p>{copy}</p>
                <p><strong>What you get</strong> {output}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
