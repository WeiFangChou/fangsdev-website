import styles from "./services.module.css";

const forms = [
  { field: "#c8f4dd", ink: "#005f49", rx: 10, w: 252, h: 160 },
  { field: "#dcdafa", ink: "#4935be", rx: 26, w: 136, h: 236 },
  { field: "#ffddbd", ink: "#a43708", rx: 58, w: 204, h: 204 },
  { field: "#122e26", ink: "#80fcc1", rx: 12, w: 196, h: 196 },
];

// A sequence of sheets traces the silhouette of each service.
export default function Art({ index }: { index: number }) {
  const { field, ink, rx, w, h } = forms[index];
  return (
    <div className={styles.art} style={{ background: field, color: ink }} aria-hidden="true">
      <svg viewBox="0 0 500 350" fill="none" stroke="currentColor" strokeWidth="1.75">
        <g transform="translate(250 175)">
          {Array.from({ length: 20 }, (_, n) => {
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
