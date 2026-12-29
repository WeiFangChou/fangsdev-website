export const finishes = [
  { name: "Poppy", light: "#ff996e", base: "#e2431a", dark: "#872409" },
  { name: "Cobalt", light: "#85bafa", base: "#2147cc", dark: "#0f236e" },
  { name: "Moss", light: "#b7c49c", base: "#6c8054", dark: "#35452c" },
];

export function Lamp({ finish = finishes[0], tall = true }) {
  return (
    <svg viewBox="0 0 500 420" aria-hidden="true">
      <defs>
        <linearGradient id="lacquer">
          <stop stopColor={finish.dark}/><stop offset=".13" stopColor={finish.base}/>
          <stop offset=".32" stopColor={finish.light}/><stop offset=".62" stopColor={finish.base}/>
          <stop offset=".94" stopColor={finish.dark}/><stop offset="1" stopColor={finish.base}/>
        </linearGradient>
        <radialGradient id="shade" cx=".32" cy=".14" r=".82">
          <stop stopColor={finish.light}/><stop offset=".56" stopColor={finish.base}/><stop offset="1" stopColor={finish.dark}/>
        </radialGradient>
        <radialGradient id="lamp-shadow"><stop stopColor="#492508" stopOpacity=".38"/><stop offset="1" stopColor="#492508" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="500" height="420" fill="#f9f4eb"/>
      <path d="M0 0H342L75 420H0Z" fill="#fffdf7"/>
      <path d="M0 307H500V420H0Z" fill="#e9d9c4"/>
      <path d="M0 307H437L273 420H0Z" fill="#f3e8da"/>
      <text x="26" y="45" fontSize="31" letterSpacing="-2" fontWeight="800" fill="#3e2919">Luma</text>
      <text x="472" y="40" textAnchor="end" fontFamily="monospace" fontSize="13">01 / TABLE</text>
      <ellipse cx="300" cy="350" rx="188" ry="33" fill="url(#lamp-shadow)"/>
      <path d="M258 346Q370 322 391 349T500 351" fill="none" stroke="#594532" strokeWidth="4"/>
      <g transform={tall ? undefined : "translate(50 70) scale(.8)"}>
        <path d="M224 178H276L319 336Q319 365 250 365T181 336Z" fill="url(#lacquer)"/>
        <ellipse cx="250" cy="190" rx="155" ry="21" fill="#ffcea5"/>
        <ellipse cx="250" cy="184" rx="76" ry="18" fill="#fff3cf"/>
        <path d="M95 190C95 9 405 9 405 190Q250 165 95 190" fill="url(#shade)"/>
        <path d="M129 132Q149 87 197 76" stroke="#fff" opacity=".3" strokeWidth="6" strokeLinecap="round" fill="none"/>
        <path d="M338 189V253" stroke="#70503f" strokeWidth="2"/><circle cx="338" cy="255" r="6" fill="#4e3124"/>
      </g>
      <text x="26" y="395" fontSize="16" fill="#513b31">Dome  /  {finish.name}</text>
      <text x="474" y="395" textAnchor="end" fontSize="16">{tall ? 40 : 32} cm</text>
    </svg>
  );
}

export function Court({ start = "9:00 AM", duration = 60 }) {
  return (
    <svg viewBox="0 0 500 420" aria-hidden="true">
      <rect width="500" height="420" fill="#183b86"/>
      <path d="M0 0H500V245L0 348Z" fill="#2254b7"/>
      <text x="27" y="52" fill="#e5ff74" fontSize="38" fontWeight="800" letterSpacing="-2" transform="skewX(-8)">Rally</text>
      <text x="472" y="43" fill="white" fontSize="16" textAnchor="end">Court 02</text>
      <g transform="translate(250 198) rotate(-12) skewX(14) scale(.97 .88)">
        <rect x="-190" y="-105" width="380" height="210" fill="#3686ed"/>
        <path d="M-190-105H190V105H-190Z M-190-78H190 M-190 78H190 M-105-78V78 M105-78V78 M-105 0H105" fill="none" stroke="white" strokeWidth="3"/>
        <path d="M0-112L38-90V132L0 112Z" fill="#102a67" opacity=".44"/>
        <path d="M0-112L-18-136V88L0 112Z" fill="#142b58"/>
        <path d="M-18-136V88" stroke="white" strokeWidth="4"/>
        {Array.from({length: 22},(_,i)=><path key={i} d={`M-18 ${-133+i*10}l18 24`} stroke="#fff5"/>)}
      </g>
      <ellipse cx="364" cy="247" rx="33" ry="10" fill="#133881" opacity=".6"/>
      <circle cx="348" cy="213" r="29" fill="#d6ff45"/>
      <path d="M322 200Q359 193 345 242 M376 209Q351 212 368 234" fill="none" stroke="white" strokeWidth="3"/>
      <path d="M28 337H472" stroke="#ffffff60"/>
      <text x="28" y="388" fill="white" fontSize="33" fontWeight="600">{start}</text>
      <text x="472" y="386" fill="#e5ff74" fontSize="23" textAnchor="end">{duration} min</text>
    </svg>
  );
}

export const warehouses = [
  { name: "West", miles: 8, stock: 4 },
  { name: "East", miles: 21, stock: 10 },
];

export function Routing({ units = 3 }) {
  const chosen = warehouses.find(w => w.stock >= units);
  return (
    <svg viewBox="0 0 500 420" aria-hidden="true">
      <defs><pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#c7d3da"/></pattern></defs>
      <rect width="500" height="420" fill="#f6fafa"/>
      <rect y="78" width="500" height="250" fill="url(#dots)"/>
      <text x="25" y="48" fill="#122531" fontSize="29" fontWeight="800" letterSpacing="-1">Dispatch</text>
      <text x="472" y="44" fontFamily="monospace" textAnchor="end" fontSize="15">ORDER / 0816</text>
      {warehouses.map((w,i) => {
        const y = 145 + i*116;
        const active = w === chosen;
        return <g key={w.name}>
          <path d={`M160 204H200C252 204 222 ${y} 286 ${y}H310`} stroke={active ? "#00805c" : "#97a8ae"} strokeWidth="4" strokeDasharray={active ? undefined : "7 6"} fill="none"/>
          <rect x="300" y={y-45} width="174" height="90" rx="14" stroke={active ? "#00805c" : "#bfcbcf"} strokeWidth="2" fill={active ? "#ccf9e7" : "white"}/>
          <text x="318" y={y-8} fill="#10242d" fontSize="21" fontWeight="700">{w.name} hub</text>
          <text x="318" y={y+21} fill="#385364" fontSize="16">{w.stock} left · {w.miles} mi</text>
          <circle cx="449" cy={y-15} r="7" fill={active ? "#00805c" : "#c1cdd0"}/>
        </g>;
      })}
      <rect x="26" y="143" width="143" height="122" rx="14" fill="#193949"/>
      <path d="M79 178l19-10 19 10v22l-19 10-19-10z M79 178l19 10 19-10 M98 188v22" stroke="#81f2cb" strokeWidth="2" fill="none"/>
      <text x="98" y="240" textAnchor="middle" fontSize="20" fill="white">{units} {units === 1 ? "unit" : "units"}</text>
      <rect x="26" y="344" width="448" height="54" rx="9" fill={chosen ? "#cefae8" : "#ffdfb8"}/>
      <text x="44" y="378" fontSize="19" fontWeight="650" fill="#122c33">{chosen ? `Route to ${chosen.name} hub` : "Hold for review"}</text>
      <text x="454" y="378" textAnchor="end" fontSize="15" fontFamily="monospace">{chosen ? "READY" : "LOW STOCK"}</text>
    </svg>
  );
}

export const trails = [
  { name: "Fern Loop", distance: "3.4 mi", path: "M240 296Q165 314 122 236T160 134Q264 97 303 178T240 296" },
  { name: "High Pass", distance: "5.8 mi", path: "M240 296Q267 236 330 245T368 175Q314 122 401 98" },
  { name: "Lake Spur", distance: "2.1 mi", path: "M240 296Q171 238 201 215T264 137Q241 78 168 81" },
];

export function TrailMap({ trail = trails[0], available = true }) {
  return (
    <svg viewBox="0 0 500 420" aria-hidden="true">
      <rect width="500" height="420" fill="#253e35"/>
      {[[110,105],[435,299],[6,415]].map(([x,y],k)=>
        <g key={k} transform={`translate(${x} ${y}) rotate(${k*80-32})`}>
          {Array.from({length:18},(_,i)=><ellipse key={i} rx={18+i*16} ry={9+i*11} cx={i*2} cy={i} stroke="#6b9067" opacity=".62" fill="none"/>)}
        </g>)}
      <path d="M244-5Q278 48 323 63T393 28L412-6Z" fill="#83c1b5"/>
      <text x="27" y="48" fontSize="32" fontWeight="700" fill="#fff" letterSpacing="-1">Ridge</text>
      <text x="469" y="48" fontSize="19" fill="#fff" textAnchor="end">↑ N</text>
      {available ? <>
        <path d={trail.path} stroke="#193123" strokeWidth="15" fill="none"/>
        <path d={trail.path} stroke="#f2ff8f" strokeLinecap="round" strokeWidth="7" fill="none"/>
        <circle cx="240" cy="296" r="12" fill="#fff" stroke="#193123" strokeWidth="4"/>
      </> : <text x="250" y="210" textAnchor="middle" fontSize="24" fill="white">Map unavailable offline</text>}
      <rect x="22" y="334" width="456" height="64" rx="14" fill="#f9f8ef"/>
      <text x="44" y="374" fontSize="23" fontWeight="700" fill="#253e35">{trail.name}</text>
      <text x="452" y="374" textAnchor="end" fontSize="19" fill="#253e35">{trail.distance}</text>
    </svg>
  );
}
