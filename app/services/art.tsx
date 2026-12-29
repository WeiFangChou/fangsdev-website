import type { specialties } from "./catalog";
import styles from "./services.module.css";

const forms = [
  { field: "#c8f4dd", ink: "#005f49", rx: 10, w: 252, h: 160 },
  { field: "#dcdafa", ink: "#4935be", rx: 26, w: 136, h: 236 },
  { field: "#ffddbd", ink: "#a43708", rx: 58, w: 204, h: 204 },
  { field: "#122e26", ink: "#80fcc1", rx: 12, w: 196, h: 196 },
];

type Specialty = (typeof specialties)[number]["slug"];

// Keep each specialty in its parent service's palette.
const outlines = {
  "nextjs-development": "M-120-80H110L130-60V80H-120Z M-120-50H130 M-50-8L-78 14L-50 36 M50-8L78 14L50 36 M10-18L-10 46",
  "ios-development": "M-35-112H35Q64-112 64-83V83Q64 112 35 112H-35Q-64 112-64 83V-83Q-64-112-35-112Z M-15-96H15 M-22 98H22",
  "android-development": "M-58-100H58Q68-100 68-90V90Q68 100 58 100H-58Q-68 100-68 90V-90Q-68-100-58-100Z M-46-60H0V60H-46Z M12-60H46V-6H12Z M12 6H46V60H12Z",
  "saas-development": "M-118 84V0H-64V84Z M-30 84V-38H24V84Z M58 84V-88H112V84Z",
  "mvp-development": "M0-114L105 60Q115 80 92 80H-92Q-115 80-105 60Z",
  "ecommerce-development": "M-88-60H88L104 98H-104Z M-42-35V-68A42 42 0 0 1 42-68V-35",
  "product-configurators": "M0-101L104-48V51L0 106L-104 51V-48Z M-104-48L0 8L104-48 M0 8V106 M-52-74L52-21V15",
  "booking-systems": "M-102-83H102V92H-102Z M-102-44H102 M-56-105V-64 M56-105V-64 M-44 18L-12 49L52-12",
  "workflow-automation": "M-130-32H-66V32H-130Z M-66 0H-27V-66H48 M-27 0V66H48 M48-98H112V-34H48Z M48 34H112V98H48Z",
  "offline-first-apps": "M-103-68L-34-98L34-68L103-98V68L34 98L-34 68L-103 98Z M-34-98V68 M34-68V98",
} satisfies Record<Specialty, string>;

// A sequence of sheets traces the silhouette of each service.
export default function Art({ index, specialty }: { index: number; specialty?: Specialty }) {
  const { field, ink, rx, w, h } = forms[index];
  return (
    <div className={styles.art} style={{ background: field, color: ink }} aria-hidden="true">
      <svg viewBox="0 0 500 350" fill="none" stroke="currentColor" strokeWidth="1.75">
        <g transform="translate(250 175)">
          {specialty ? Array.from({ length: 13 }, (_, n) => {
            const t = n / 12 - .5;
            const transform = specialty === "mvp-development"
              ? `rotate(${t*85}) scale(${.8+t*.9})`
              : `translate(${t*100} ${-t*62}) skewY(${index === 1 ? 12 : -8})`;
            return <path key={n} d={outlines[specialty]} transform={transform}
              fill={field} fillOpacity={n === 12 ? .96 : .25} strokeLinejoin="round" />;
          }) : Array.from({ length: 20 }, (_, n) => {
            const t = n / 19 - .5;
            const transform = [
              `translate(${95*t} ${-80*t}) skewY(-10)`,
              `rotate(${t*52} 0 160)`,
              `rotate(${120*t}) scale(${.8+t*.7})`,
              `translate(0 ${145*t}) scale(1 .54) rotate(45)`,
            ][index];
            return (
              <g transform={transform} key={n}>
                <rect x={-w/2} y={-h/2} width={w} height={h} rx={rx} fill={field} fillOpacity={index===2 ? .035 : n===19 ? .95 : .32} />
                {index===0 && <path d="M-126 -55H126M-112 -67h5m6 0h5m6 0h5"/>}
                {index===1 && <path d="M-18 -103h36" strokeWidth="6" strokeLinecap="round"/>}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
