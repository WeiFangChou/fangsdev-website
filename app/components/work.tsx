import Link from "next/link";
import { Court, Lamp, Routing, TrailMap } from "@/app/work/concept-art";
import { MapArt, Pulse } from "@/app/work/art";
import { projects, type Project } from "@/app/work/projects";
import styles from "./work.module.css";

function Northline() {
  return (
    <svg className={styles.northline} viewBox="0 0 1000 520" fill="#182f28">
      <defs>
        <pattern id="glass" width="28" height="30" patternUnits="userSpaceOnUse">
          <rect width="28" height="30" fill="#374340" />
          <path d="M2 0V30M20 0V30" stroke="#171d19" strokeWidth="3" />
          <path d="M5 0V30" stroke="#82867c" strokeWidth="5" />
        </pattern>
        <linearGradient id="sky" x2=".3" y2="1">
          <stop stopColor="#94b1bf"/><stop offset="1" stopColor="#f8e3c9"/>
        </linearGradient>
      </defs>
      <rect width="1000" height="520" fill="white"/>
      <path d="M26 49V20H34L48 37V20H56V49H48L34 32V49Z"/>
      <text x="65" y="43" fontSize="24" letterSpacing="-1" fontWeight="800">Northline</text>
      <g fontSize="14" fontWeight="600">
        <text x="420" y="40">Explore</text>
        <text x="515" y="40" fill="#818783">Saved</text>
        <text x="598" y="40" fill="#818783">Messages</text>
        <circle cx="950" cy="35" r="20" fill="#deebe2"/>
        <text x="940" y="40">JD</text>
        <path d="M0 69H1000" stroke="#dedede"/>
        <path d="M420 68H471" stroke="#17372a" strokeWidth="3"/>
      </g>
      <rect x="24" y="92" width="310" height="43" rx="22" fill="#f5f6f4"/>
      <circle cx="47" cy="112" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
      <path d="M51 116l6 6" stroke="currentColor" strokeWidth="2"/>
      <text x="72" y="119" fontSize="15">Portland, OR</text>
      <rect x="344" y="92" width="93" height="43" rx="22"/>
      <text x="370" y="119" fontSize="15" fill="white">Filters</text>
      <text x="24" y="187" fontSize="24" fontWeight="700" letterSpacing="-1">Homes for sale</text>
      <text x="356" y="185" fontSize="14">28 results</text>
      {["Pearl District", "Nob Hill"].map((name, i) => (
        <g key={name} transform={`translate(24 ${215 + i * 145})`}>
          <svg width="175" height="122" style={{ borderRadius: 10 }}>
            <rect width="175" height="122" fill="url(#sky)" />
            <g transform={i ? "translate(185 12) scale(-1.18 1)" : undefined}>
              <path d="M-3 48L110 10L185 34V125H-3Z" fill={i ? "#984e2b" : "#dbccae"}/>
              <path d="M110 10L185 34V125H110Z" fill={i ? "#5f331d" : "#837860"}/>
              {[0,1,2,3].map((level) => (
                <g key={level} transform={`translate(0 ${level * 28})`}>
                  <path d="M0 55L103 20V41L0 71Z M119 22L181 42V60L119 43Z" fill="url(#glass)"/>
                  <path d="M0 49L110 12L180 35" stroke="#ffecd8" strokeWidth="2" fill="none"/>
                </g>
              ))}
            </g>
          </svg>
          <text x="196" y="31" fontSize="22" fontWeight="700">{i ? "$725,000" : "$548,000"}</text>
          <text x="196" y="62" fontSize="16">{name}</text>
          <text x="196" y="94" fontSize="14" fill="#69716e">{i ? "3 beds · 2 baths · 1,735 ft²" : "2 beds · 2 baths · 1,250 ft²"}</text>
        </g>
      ))}
      <svg x="462" y="70" width="538" height="450">
        <MapArt />
      </svg>
    </svg>
  );
}

function Forma() {
  return (
    <svg className={styles.forma} viewBox="0 0 640 468" fill="#232037">
      <rect width="640" height="468" fill="white"/>
      <path d="M35 26H62L55 38H28ZM28 42H48L41 54H21Z" fill="#7655ef"/>
      <text x="68" y="50" fontWeight="800" fontSize="27" letterSpacing="-1.5">Forma</text>
      <text x="260" y="45" fontWeight="600" fontSize="16">Overview</text>
      <text x="366" y="45" fontSize="16" fill="#827e92">Reports　　 Sales</text>
      <circle cx="590" cy="40" r="18" fill="#f2b991"/>
      <path d="M0 78H640" stroke="#ecebf1"/>
      <text x="30" y="128" fontSize="28" letterSpacing="-1" fontWeight="700">Overview</text>
      <rect x="472" y="97" width="138" height="38" rx="10" fill="#f4f3f8"/>
      <text x="492" y="121" fontSize="15">Last 6 months</text>
      {["Revenue","New customers","Orders"].map((name,i) => (
        <g key={name} transform={`translate(${30 + i * 196} 157)`}>
          <rect width="186" height="100" rx="12" fill={i ? "#f7f7fb" : "#ece9ff"}/>
          <text x="17" y="32" fontSize="16">{name}</text>
          <text x="17" y="74" fontSize="29" fontWeight="700" letterSpacing="-1">{["$84,290","1,645","4,708"][i]}</text>
        </g>
      ))}
      {[0,1,2,3].map((i) => <path key={i} d={`M30 ${292 + i*41}h580`} stroke="#e6e5ec" strokeDasharray="5 4"/>)}
      {[30,46,35,65,38,68,75,45,70,105,82,45,72,85,112,96,76,93,118,90,106,134,107,144].map((h,i) => (
        <g key={i} transform={`translate(${32+i*24.4} 415)`}>
          <rect y={-h} width="17" height={h} fill="#d5cdfd" rx="5"/>
          <rect y={-h*0.72} width="17" height={h*0.72} rx="4" fill="#7556ed"/>
        </g>
      ))}
      {["Jan","Feb","Mar","Apr","May","Jun"].map((month,i) => (
        <text key={month} x={60+i*98} y="444" fontSize="15" fill="#736e86">{month}</text>
      ))}
    </svg>
  );
}

const artwork = {
  northline: { image: Northline, theme: styles.sage },
  forma: { image: Forma, theme: styles.lilac },
  pulse: { image: Pulse, theme: styles.graphite },
  luma: { image: Lamp, theme: styles.luma },
  rally: { image: Court, theme: styles.rally },
  dispatch: { image: Routing, theme: styles.dispatch },
  ridge: { image: TrailMap, theme: styles.ridge },
};

export function ProjectCard({ project, home = false }: { project: Project; home?: boolean }) {
  const { slug, name, description } = project;
  const { image: Mockup, theme } = artwork[slug];
  const Heading = home ? "h3" : "h2";
  return (
    <article className={home ? "reveal" : undefined}>
      <Link className={styles.card} href={`/work/${slug}`}>
        <div className={`${styles.stage} ${theme}`} aria-hidden="true">
          <Mockup />
          <span className={styles.arrow}>↗</span>
        </div>
        <div className={styles.caption}>
          <div>
            <Heading>{name}</Heading>
            <p>{description}</p>
          </div>
          <span>Concept Project</span>
        </div>
      </Link>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="shell section-space" aria-labelledby="work-title">
      <p className="kicker">01 / Work</p>
      <div className={styles.heading}>
        <h2 id="work-title" className="section-title">Selected work</h2>
        <Link className="text-link" href="/work">View all {projects.length} projects <span aria-hidden="true">↗</span></Link>
      </div>
      <div className={styles.gallery}>
        {projects.slice(0, 5).map(project => <ProjectCard key={project.slug} project={project} home />)}
      </div>
    </section>
  );
}
