import styles from "@/app/components/work.module.css";

export function MapArt({ selected = 0 }) {
  return (
    <g>
      <defs>
        <pattern id="streets" width="86" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)">
          <rect width="86" height="52" fill="#eeede8" />
          <path d="M0 0H86V52H0Z M43 0V52 M0 26H86" stroke="white" strokeWidth="3" fill="none" />
        </pattern>
      </defs>
      <rect width="538" height="450" fill="url(#streets)"/>
      <path d="M0 0H162L101 75 72 82 28 160 0 174Z M284 134l60 -24 18 45 -60 24Z M462 450l-27 -65 52 -22 22 48 29 -12V450Z" fill="#c7e0bb"/>
      <path d="M390 -20Q494 32 417 125T347 260Q355 306 224 366T208 484" stroke="#b0d9e6" strokeWidth="44" fill="none"/>
      <path d="M-5 237L550 13M170 0L355 460M50 464L36 369Q16 293 154 259L535 107M206 460Q170 370 341 311L538 243" stroke="white" strokeWidth="8" fill="none"/>
      <text x="185" y="267" fontSize="27" fontWeight="700" letterSpacing="-1" fill="#676856">Portland</text>
      {[[182,132,548],[74,209,725],[160,329,660],[358,61,490],[449,198,820],[374,350,675],[495,302,549],[242,51,712]].map(([x,y,price],i) => (
        <g key={price} transform={`translate(${x} ${y})`}>
          <rect x="-33" y="-17" width="66" height="34" rx="17" fill={i !== selected ? "white" : "#18392f"} stroke="#0001"/>
          <text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill={i !== selected ? "#18392f" : "white"}>${price}k</text>
        </g>
      ))}
    </g>
  );
}

export const days = [
  { label: "Today", kcal: 684, steps: "8,246", rings: [84,66,48], path: "M146 453L153 442L161 450L170 427L178 447L187 432L196 435L205 417L215 437L222 426L233 432L245 408L256 416" },
  { label: "Yesterday", kcal: 530, steps: "6,418", rings: [65,51,76], path: "M146 440L153 421L161 437L170 451L178 446L187 459L196 424L205 405L215 444L222 427L233 435L245 440L256 426" },
];

export function Pulse({ day = days[0] }: { day?: typeof days[number] }) {
  return (
    <svg className={styles.pulse} viewBox="0 0 300 552" fill="white">
      <rect x="3" y="3" width="294" height="546" rx="48" fill="#101210" stroke="#555851" strokeWidth="5"/>
      <rect x="109" y="15" width="82" height="22" rx="12" fill="black"/>
      <text x="35" y="32" fontSize="12" fontWeight="700">9:41</text>
      <rect x="237" y="23" width="22" height="10" rx="3" />
      <path d="M26 75H34L40 64L45 85L51 75H59" stroke="#d6ff57" strokeWidth="3" fill="none"/>
      <text x="65" y="82" fontWeight="800" fontSize="22" letterSpacing="-1">Pulse</text>
      <text x="267" y="78" textAnchor="end" fontSize="13">{day.label}</text>
      {["#d4ff57","#9d8fff","#ff825c"].map((color,i) => (
        <g key={color} fill="none" strokeWidth="13">
          <circle cx="150" cy="222" r={105-i*19} stroke="#292b27"/>
          <circle cx="150" cy="222" r={105-i*19} stroke={color} strokeLinecap="round" transform="rotate(-90 150 222)" pathLength="100" strokeDasharray={`${day.rings[i]} 100`}/>
        </g>
      ))}
      <text x="150" y="229" fontSize="37" fontWeight="700" textAnchor="middle" letterSpacing="-2">{day.kcal}</text>
      <text x="150" y="251" fontSize="13" textAnchor="middle" fill="#c4c7c0">kcal</text>
      <text x="26" y="373" fontSize="20" fontWeight="700">Activity</text>
      <rect x="26" y="389" width="248" height="94" rx="18" fill="#242723"/>
      <text x="41" y="421" fontSize="14">Steps</text>
      <text x="41" y="460" fontSize="27" letterSpacing="-1" fontWeight="600">{day.steps}</text>
      <path d={day.path} stroke="#d4ff57" strokeWidth="3" fill="none"/>
      <rect x="102" y="527" width="96" height="4" rx="2"/>
    </svg>
  );
}
