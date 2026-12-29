import GlassMark from "./components/glass-mark";
import Work from "./components/work";
import ContactForm from "./components/contact-form";
import RevealObserver from "./components/reveal-observer";

const services = [
  ["Web development", "We build marketing sites, online stores and web platforms. We plan how visitors find your content and how your team will keep it current."],
  ["Mobile apps", "We design and develop iOS and Android apps, from the first onboarding screen to store submission and updates."],
  ["Product design", "We map the tasks people need to finish, test interactive prototypes and turn the patterns that work into a reusable design system."],
  ["Backend systems", "We build APIs, databases and integrations that connect your product to the tools your team already uses."],
];
const steps = [
  ["Discover", "We define who the product serves and agree on what belongs in the first release."],
  ["Design", "You try a working prototype and give feedback on the most important flows."],
  ["Build", "We deliver in small increments so you can test real features as they take shape."],
  ["Launch", "We check the experience across devices, release the product and walk your team through it."],
];
const links = ["Work", "Services", "Process", "About"].map(label =>
  <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>
);

function Arrow({ down = false }: { down?: boolean }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d={down ? "M12 3v17m-7-7 7 7 7-7" : "M5 19 19 5M5 5h14v14"} />
  </svg>;
}

export default function Home() {
  return (
    <>
      <RevealObserver />
      <header className="site-header">
        <nav className="shell nav-bar" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Fangs Dev home">
            <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
              <path fill="currentColor" d="M8 2h28l-2 8H6zm-3 12h23l-2 8H12L9 34H0z"/>
            </svg>
            Fangs Dev
          </a>
          <div className="nav-links">{links}</div>
          <a className="pill" href="#contact">Start a project <Arrow /></a>
          <details className="mobile-nav">
            <summary aria-label="Navigation menu"><span/><span/></summary>
            <div>{links}<a href="#contact">Contact</a></div>
          </details>
        </nav>
      </header>
      <main id="top">
        <section className="shell hero" aria-labelledby="headline">
          <div className="intro">
            <p className="kicker studio"><i/>Independent software studio</p>
            <h1 id="headline"><span>We design</span>{" "}<span>and build</span>{" "}<span>digital products<b>.</b></span></h1>
            <p className="lead">Fangs Dev creates websites, web platforms and mobile apps for startups and established teams.</p>
            <div className="actions">
              <a className="pill" href="#contact">Start a project <Arrow /></a>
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
            </div>
            <div className="service-list reveal">
              {services.map(([name, description], i) => (
                <details key={name} open={i === 0}>
                  <summary>{name}<span aria-hidden="true"/></summary>
                  <p>{description}</p>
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
        </section>
        <section id="about" className="shell section-space split reveal">
          <h2 className="kicker">04 / About</h2>
          <div>
            <p>Fangs Dev is an independent software studio. You work directly with the people who design and build your product.</p>
            <a href="#contact" className="text-link">Talk to us <Arrow /></a>
          </div>
        </section>
      </main>
      <ContactForm />
    </>
  );
}
