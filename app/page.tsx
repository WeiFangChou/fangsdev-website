import StructuredData from "@/app/components/structured-data";
import GlassMark from "./components/glass-mark";
import Work from "./components/work";
import ContactForm from "./components/contact-form";
import Link from "next/link";
import { services } from "./services/catalog";
import { pageMetadata } from "./site";

export const metadata = pageMetadata(
  "/", "Fangs Dev — Web & Mobile App Development Studio",
  "Fangs Dev LLC is an independent software studio designing and building websites, web platforms and mobile apps for startups and established teams.",
);

const steps = [
  ["Discover", "We define who the product serves and agree on what belongs in the first release."],
  ["Design", "You try a working prototype and give feedback on the most important flows."],
  ["Build", "We deliver in small increments so you can test real features as they take shape."],
  ["Launch", "We check the experience across devices, release the product and walk your team through it."],
];
function Arrow({ down = false }: { down?: boolean }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d={down ? "M12 3v17m-7-7 7 7 7-7" : "M5 19 19 5M5 5h14v14"} />
  </svg>;
}

export default function Home() {
  return (
    <>
      <StructuredData metadata={metadata} label="Home" />
      <section className="shell hero" aria-labelledby="headline">
        <div className="intro">
          <p className="kicker studio"><i/>Independent software studio</p>
          <h1 id="headline"><span>We design</span>{" "}<span>and build</span>{" "}<span>digital products<b>.</b></span></h1>
          <p className="lead">Fangs Dev creates websites, web platforms and mobile apps for startups and established teams.</p>
          <div className="actions">
            <Link className="pill" href="/contact">Start a project <Arrow /></Link>
            <a className="text-link" href="#work">View work <Arrow down /></a>
          </div>
        </div>
        <div className="sculpture" aria-hidden="true"><GlassMark /></div>
      </section>
      <Work />
      <section id="services" className="section-space">
        <div className="shell split">
          <div className="reveal">
            <p className="kicker">02 / Services</p>
            <h2 className="section-title">What we do</h2>
            <Link className="text-link more" href="/services">All services <Arrow /></Link>
          </div>
          <div className="service-list reveal">
            {services.map(({name, description, slug}, i) => (
              <details key={name} open={i === 0}>
                <summary>{name}<span aria-hidden="true"/></summary>
                <p>{description}</p>
                <Link className="text-link" href={`/services/${slug}`}>Explore {name} <Arrow /></Link>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="process" className="shell section-space">
        <p className="kicker">03 / Process</p>
        <h2 className="section-title">How we work</h2>
        <ol className="steps">
          {steps.map(([name, description], i) => (
            <li className="reveal" key={name}>
              <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
                {Array.from({length: 7}, (_, j) => (
                  <rect key={j} x="19" y="19" width="42" height="42" rx={[21, 4, 1, 12][i]}
                    transform={[`translate(${j*5-15} 0)`,`rotate(${j*12} 40 40)`,`translate(0 ${j*5-15}) matrix(.85 .35 -.85 .35 40 12)`,`rotate(${j*25} 40 40) translate(12 0)`][i]} />
                ))}
              </svg>
              <h3>{name}</h3><p>{description}</p>
            </li>
          ))}
        </ol>
        <Link className="text-link more" href="/studio#process">See the full process <Arrow /></Link>
      </section>
      <section id="about" className="shell section-space split reveal">
        <h2 className="kicker">04 / About</h2>
        <div>
          <p>Fangs Dev is an independent software studio. You work directly with the people who design and build your product.</p>
          <Link href="/studio" className="text-link">Meet the studio <Arrow /></Link>
        </div>
      </section>
      <ContactForm />
    </>
  );
}
