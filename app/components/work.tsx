import styles from "./work.module.css";

function Northline() {
  return (
    <svg className={styles.northline} viewBox="0 0 1000 520" fill="#182f28">
      <defs>
        <pattern id="streets" width="86" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)">
          <rect width="86" height="52" fill="#eeede8" />
          <path d="M0 0H86V52H0Z M43 0V52 M0 26H86" stroke="white" strokeWidth="3" fill="none" />
        </pattern>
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
        <rect width="538" height="450" fill="url(#streets)"/>
        <path d="M0 0H162L101 75 72 82 28 160 0 174Z M284 134l60 -24 18 45 -60 24Z M462 450l-27 -65 52 -22 22 48 29 -12V450Z" fill="#c7e0bb"/>
        <path d="M390 -20Q494 32 417 125T347 260Q355 306 224 366T208 484" stroke="#b0d9e6" strokeWidth="44" fill="none"/>
        <path d="M-5 237L550 13M170 0L355 460M50 464L36 369Q16 293 154 259L535 107M206 460Q170 370 341 311L538 243" stroke="white" strokeWidth="8" fill="none"/>
        <text x="185" y="267" fontSize="27" fontWeight="700" letterSpacing="-1" fill="#676856">Portland</text>
        {[[182,132,548],[74,209,725],[160,329,660],[358,61,490],[449,198,820],[374,350,675],[495,302,549],[242,51,712]].map(([x,y,price],i) => (
          <g key={price} transform={`translate(${x} ${y})`}>
            <rect x="-33" y="-17" width="66" height="34" rx="17" fill={i ? "white" : "#18392f"} stroke="#0001"/>
            <text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill={i ? "#18392f" : "white"}>${price}k</text>
          </g>
        ))}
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

function Pulse() {
  return (
    <svg className={styles.pulse} viewBox="0 0 300 552" fill="white">
      <rect x="3" y="3" width="294" height="546" rx="48" fill="#101210" stroke="#555851" strokeWidth="5"/>
      <rect x="109" y="15" width="82" height="22" rx="12" fill="black"/>
      <text x="35" y="32" fontSize="12" fontWeight="700">9:41</text>
      <rect x="237" y="23" width="22" height="10" rx="3" />
      <path d="M26 75H34L40 64L45 85L51 75H59" stroke="#d6ff57" strokeWidth="3" fill="none"/>
      <text x="65" y="82" fontWeight="800" fontSize="22" letterSpacing="-1">Pulse</text>
      <text x="267" y="78" textAnchor="end" fontSize="13">Today</text>
      {["#d4ff57","#9d8fff","#ff825c"].map((color,i) => (
        <g key={color} fill="none" strokeWidth="13">
          <circle cx="150" cy="222" r={105-i*19} stroke="#292b27"/>
          <circle cx="150" cy="222" r={105-i*19} stroke={color} strokeLinecap="round" transform="rotate(-90 150 222)" pathLength="100" strokeDasharray={`${84-18*i} 100`}/>
        </g>
      ))}
      <text x="150" y="229" fontSize="37" fontWeight="700" textAnchor="middle" letterSpacing="-2">684</text>
      <text x="150" y="251" fontSize="13" textAnchor="middle" fill="#c4c7c0">kcal</text>
      <text x="26" y="373" fontSize="20" fontWeight="700">Activity</text>
      <rect x="26" y="389" width="248" height="94" rx="18" fill="#242723"/>
      <text x="41" y="421" fontSize="14">Steps</text>
      <text x="41" y="460" fontSize="27" letterSpacing="-1" fontWeight="600">8,246</text>
      <path d="M146 453L153 442L161 450L170 427L178 447L187 432L196 435L205 417L215 437L222 426L233 432L245 408L256 416" stroke="#d4ff57" strokeWidth="3" fill="none"/>
      <rect x="102" y="527" width="96" height="4" rx="2"/>
    </svg>
  );
}

const projects = [
  { name: "Northline", description: "Real estate platform", image: Northline, theme: styles.sage },
  { name: "Forma", description: "Analytics dashboard", image: Forma, theme: styles.lilac },
  { name: "Pulse", description: "Fitness app", image: Pulse, theme: styles.graphite },
];

export default function Work() {
  return (
    <section id="work" className="shell section-space" aria-labelledby="work-title">
      <p className="kicker">01 / Work</p>
      <h2 id="work-title" className="section-title">Selected work</h2>
      <div className={styles.gallery}>
        {projects.map(({ name, description, image: Mockup, theme }) => (
          <article className="reveal" key={name}>
            <div className={`${styles.stage} ${theme}`} aria-hidden="true">
              <Mockup />
            </div>
            <div className={styles.caption}>
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <span>Concept Project</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
