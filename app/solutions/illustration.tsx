import type { IndustrySlug } from "./industries";
import styles from "./solutions.module.css";

function Towers() {
  return (
    <>
      <defs>
        <linearGradient id="skyline" x2="0" y2="1">
          <stop stopColor="#93ccba"/><stop offset="1" stopColor="#eeffdb"/>
        </linearGradient>
        <linearGradient id="facade" x2="1" y2="0.25">
          <stop stopColor="#e5ffee"/><stop offset="1" stopColor="#58b296"/>
        </linearGradient>
        <pattern id="windows" width="22" height="52" patternUnits="userSpaceOnUse">
          <path d="M0 0H22V52H0Z" stroke="#176154" fill="none" strokeWidth="2"/>
          <path d="M3 0V52" stroke="white" strokeOpacity=".55"/>
          <path d="M0 47H22" stroke="#12534b" strokeOpacity=".4" strokeWidth="5"/>
        </pattern>
      </defs>
      <rect width="600" height="600" fill="url(#skyline)"/>
      <circle cx="440" cy="143" r="70" fill="#f4ffd7"/>
      {[[528,303,132],[108,239,154],[315,85,198],[489,396,220],[50,431,198]].map(([x,y,w]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g transform="skewY(-24)">
            <rect x={-w} width={w} height="600" fill="url(#facade)"/>
            <rect x={-w} width={w} height="600" fill="url(#windows)"/>
          </g>
          <g transform="skewY(24)">
            <rect width={w*.78} height="600" fill="#104d42"/>
            <rect width={w*.78} height="600" fill="url(#windows)" opacity=".43"/>
          </g>
          <path d={`M${-w} ${w*.445} 0 0l${w*.78} ${w*.347}`} stroke="#ecfff4" strokeWidth="5" fill="none"/>
        </g>
      ))}
    </>
  );
}

function Data() {
  return (
    <>
      <defs>
        <linearGradient id="violet" x1="0" y1="0" x2=".6" y2="1">
          <stop stopColor="#e4e1ff"/><stop offset="1" stopColor="#a895f9"/>
        </linearGradient>
        <linearGradient id="column" x1="0" y1="0" x2=".2" y2="1">
          <stop stopColor="#7159fa"/><stop offset="1" stopColor="#33219c"/>
        </linearGradient>
        <pattern id="mesh" width="88" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 22 44 0 88 22 44 44Z" fill="none" stroke="white" strokeOpacity=".55"/>
        </pattern>
      </defs>
      <rect width="600" height="600" fill="url(#violet)"/>
      <rect width="600" height="600" fill="url(#mesh)"/>
      {[112,185,136,215,268].map((height, i) => (
        <g key={i} transform={`translate(${108+i*95} ${470-i*26})`}>
          <path d="M0 0 42 21 -118 101 -202 59 -42 -21Z" fill="#3b2494" opacity=".14"/>
          <path d={`M-42 0V-${height}l42 21V21Z`} fill="url(#column)"/>
          <path d={`M42 0V-${height}L0 ${21-height}V21Z`} fill="#4030be"/>
          <path d={`M-42 -${height}l42 -21 42 21 -42 21Z`} fill="#f5f3ff" />
          {Array.from({ length: 6 }, (_, j) =>
            <path key={j} d={`M${-36+j*6} ${3+j*3}v-${height}`} stroke="#c1bcff" strokeOpacity=".55"/>
          )}
        </g>
      ))}
    </>
  );
}

function Track() {
  return (
    <g transform="rotate(-32 300 300)">
      <rect x="-200" y="-200" width="1000" height="1000" fill="#ff643b"/>
      <path d="M-200 436H270a90 90 0 0 0 0-180H-200Z" fill="#552016"/>
      {Array.from({length: 9}, (_, i) => {
        const r = 90+i*31;
        return <path key={i} d={`M-200 ${346+r}H270a${r} ${r} 0 0 0 0 -${2*r}H-200`} fill="none" stroke="#ffdfb4" strokeWidth="3"/>;
      })}
      {[[150,151],[219,120],[93,89],[228,182]].map(([x,y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-220 0H0" stroke="#8b2c15" strokeWidth="15" opacity=".34"/>
          <circle r="11" fill={i===1 ? "#dbff6c" : "#fff4dc"}/>
        </g>
      ))}
    </g>
  );
}

const artwork = { "real-estate": Towers, saas: Data, fitness: Track };

export default function Illustration({slug}: {slug: IndustrySlug}) {
  const Drawing = artwork[slug];
  return (
    <div className={styles.visual} aria-hidden="true">
      <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice"><Drawing /></svg>
    </div>
  );
}
