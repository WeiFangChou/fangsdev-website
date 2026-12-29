"use client";

import { useEffect, useEffectEvent, useId, useRef, useState, type PointerEvent } from "react";
import GlassMark from "../components/glass-mark";
import styles from "./playground.module.css";

const studies = [
  { id: "particles", title: "Particle field", action: "Push the dots apart", label: "Force", initial: 68 },
  { id: "logo", title: "Glass monogram", action: "Rotate the F", label: "Hue", initial: 0 },
  { id: "lens", title: "Liquid lens", action: "Move the lens", label: "Zoom", initial: 54 },
] as const;

type Settings = { x: number; y: number; strength: number };

// Render only in response to interaction or resize. Each row traces a
// slightly different wave so the dots converge into folds.
function ParticleField({ x, y, strength }: Settings) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useEffectEvent(() => {
    const surface = canvas.current;
    if (!surface || !surface.clientWidth || !surface.clientHeight) return;
    const context = surface.getContext("2d");
    if (!context) return;
    const { clientWidth: w, clientHeight: h } = surface;
    const scale = Math.min(devicePixelRatio, 2);
    if (surface.width !== Math.round(w * scale) || surface.height !== Math.round(h * scale)) {
      surface.width = Math.round(w * scale);
      surface.height = Math.round(h * scale);
    }
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.clearRect(0, 0, w, h);
    const radius = Math.min(w, h) * 0.38;
    const cols = Math.ceil(w / 7);
    for (let row = 0; row <= 60; row++) {
      const depth = row / 60;
      context.fillStyle = `hsl(${185 - depth * 40} 95% ${82 - depth * 35}% / ${0.3 + depth * 0.7})`;
      context.beginPath();
      for (let col = 0; col <= cols; col++) {
        const u = col / cols;
        const py = h * (0.27 + depth * 0.46 + 0.16 * Math.sin(u * 8 - depth * 4)
          + 0.076 * Math.sin(u * 14 + depth * 2));
        const dx = u * w - x * w;
        const dy = py - y * h;
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance / radius) ** 2;
        const push = (strength / 200) * radius * influence / Math.max(1, distance);
        const size = 0.75 + depth * 0.85 + influence;
        const px = u * w + dx * push;
        context.moveTo(px + size, py + dy * push);
        context.arc(px, py + dy * push, size, 0, Math.PI * 2);
      }
      context.fill();
    }
  });

  useEffect(() => {
    const resize = new ResizeObserver(() => draw());
    resize.observe(canvas.current!);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => draw());
    return () => cancelAnimationFrame(frame);
  }, [x, y, strength]);

  return <canvas aria-hidden="true" ref={canvas} />;
}

function Lens({ x, y, strength }: Settings) {
  const id = useId();
  const cx = x * 600;
  const cy = y * 480;
  const power = 1.08 + strength / 100;
  return (
    <svg aria-hidden="true" viewBox="0 0 600 480" preserveAspectRatio="none">
      <defs>
        <g id={id}>
          <rect width="600" height="480" fill="#f9ac76" />
          {Array.from({ length: 30 }, (_, n) => (
            <ellipse key={n} cx="162" cy="44" rx={n * 16} ry={n * 11} stroke="#fa602b" strokeWidth="4" fill="none" />
          ))}
          <text x="300" y="291" textAnchor="middle" fontWeight="800" fontSize="170" letterSpacing="-12">Liquid</text>
        </g>
        <clipPath id={id + "-mask"}><circle cx={cx} cy={cy} r="115" /></clipPath>
        <radialGradient id={id + "-rim"}>
          <stop offset=".73" stopColor="white" stopOpacity=".06" />
          <stop offset=".91" stopColor="#802700" stopOpacity=".28" />
          <stop offset=".975" stopColor="white" stopOpacity=".76" />
          <stop offset="1" stopColor="white" stopOpacity=".16" />
        </radialGradient>
      </defs>
      <use href={"#" + id} />
      <circle cx={cx} cy={cy} r="115" className={styles.shadow} />
      <g clipPath={`url(#${id}-mask)`}>
        <use href={"#" + id} transform={`translate(${cx} ${cy}) scale(${power}) translate(${-cx} ${-cy})`} />
      </g>
      <circle cx={cx} cy={cy} r="115" fill={`url(#${id}-rim)`} stroke="#ffefd5" strokeWidth="2" />
    </svg>
  );
}

function Experiment({ study, index }: { study: typeof studies[number]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [frosted, setFrosted] = useState(false);
  const [settings, setSettings] = useState<Settings>({ x: 0.5, y: 0.5, strength: study.initial });
  const dialog = useRef<HTMLDialogElement>(null);
  const { id, title, action, label } = study;
  const { x, y, strength } = settings;

  function move(x: number, y: number) {
    setSettings({ x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)), strength });
  }

  function point(event: PointerEvent<HTMLDivElement>) {
    if (id === "logo" && !event.buttons) return;
    const rect = event.currentTarget.getBoundingClientRect();
    move((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  }

  const content = (
    <>
      <div className={`${styles.stage} ${styles[id]}`} role="group" tabIndex={0}
        aria-label={`${action} with the arrow keys`}
        onPointerDown={point} onPointerMove={point}
        onKeyDown={event => {
          const dx = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
          const dy = Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
          if (dx || dy) {
            event.preventDefault();
            move(x + dx * 0.05, y + dy * 0.05);
          }
        }}>
        {id === "particles" && <ParticleField {...settings} />}
        {id === "logo" && (
          <div className={styles.mark} style={{
            filter: `hue-rotate(${strength * 3.6}deg) ${frosted ? "contrast(.62) brightness(1.28) blur(1.5px)" : ""}`,
          }}>
            <GlassMark rotation={{ x, y }} />
          </div>
        )}
        {id === "lens" && <Lens {...settings} />}
      </div>
      <div className={styles.panel}>
        <div>
          <h2>{title}</h2>
          <p>{action} by dragging or using the arrow keys.</p>
        </div>
        {id === "logo" && (
          <label>
            <input type="checkbox" checked={frosted} onChange={e => setFrosted(e.target.checked)} />
            Frosted
          </label>
        )}
        <label>
          {label}
          <input type="range" value={strength} onChange={e => setSettings({ x, y, strength: e.target.valueAsNumber })} />
        </label>
      </div>
    </>
  );

  return (
    <article className={styles.study}>
      <div className={styles.bar}>
        <p className="kicker">Experiment / 0{index + 1}</p>
        <button type="button" aria-label={`Expand ${title}`} aria-haspopup="dialog" onClick={() => {
          setExpanded(true);
          dialog.current?.showModal();
        }}>
          Expand
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M2 7V2h5m2 0h5v5m0 2v5H9m-2 0H2V9" />
          </svg>
        </button>
      </div>
      {expanded ? <div className={styles.stage} /> : content}
      <dialog className={styles.modal} ref={dialog} aria-label={title} onClose={() => setExpanded(false)}>
        <div className={styles.bar}>
          <p className="kicker">Experiment / 0{index + 1}</p>
          <button type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
        </div>
        {expanded && content}
      </dialog>
    </article>
  );
}

export default function Experiments() {
  return (
    <section aria-label="Experiments" className={`shell ${styles.gallery}`}>
      {studies.map((study, index) => <Experiment key={study.id} study={study} index={index} />)}
    </section>
  );
}
