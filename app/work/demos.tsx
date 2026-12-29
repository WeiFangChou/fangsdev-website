"use client";

import { useState } from "react";
import { MapArt, Pulse, days } from "./art";
import styles from "./portfolio.module.css";

const homes = [
  { name: "Pearl District", price: "$548,000", rooms: 2, area: "1,250" },
  { name: "Nob Hill", price: "$725,000", rooms: 3, area: "1,735" },
  { name: "Goose Hollow", price: "$660,000", rooms: 3, area: "1,410" },
];

export function NorthlineDemo() {
  const [selected, select] = useState(0);
  return (
    <div className={styles.search}>
      <div className={styles.list} role="group" aria-label="Homes for sale">
        <p>Portland, OR</p>
        {homes.map((home, i) => (
          <button key={home.name} type="button" onClick={() => select(i)} aria-pressed={i === selected}>
            <strong>{home.price}</strong>
            {home.name}
            <small>{home.rooms} beds · 2 baths · {home.area} ft²</small>
          </button>
        ))}
      </div>
      <svg viewBox="0 0 538 450" role="img" aria-label={`Portland map highlighting ${homes[selected].name}, ${homes[selected].price}`}>
        <MapArt selected={selected} />
      </svg>
    </div>
  );
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const metrics = [
  { title: "Revenue", values: [10300, 12100, 14550, 15400, 13950, 17990] },
  { title: "New customers", values: [245, 184, 218, 380, 271, 347] },
  { title: "Orders", values: [526, 620, 912, 704, 986, 960] },
];
function format(value: number, index: number) {
  return (index === 0 ? "$" : "") + value.toLocaleString("en-US");
}

export function FormaDemo() {
  const [selected, select] = useState(0);
  const { title, values } = metrics[selected];
  return (
    <div className={styles.dashboard}>
      <div className={styles.metrics} role="group" aria-label="Dashboard metric">
        {metrics.map(({ title, values }, i) => (
          <button type="button" key={title} aria-pressed={selected === i} onClick={() => select(i)}>
            {title}
            <strong>{format(values.reduce((a, b) => a + b), i)}</strong>
          </button>
        ))}
      </div>
      <div className={styles.chart} aria-live="polite" aria-atomic="true">
        <p className="sr-only">{title} by month</p>
        {months.map((month, i) => (
          <div key={month}>
            <span>{format(values[i], selected)}</span>
            <i style={{ height: `calc(var(--chart-height) * ${values[i] / Math.max(...values)})` }}/>
            <span>{month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const goals = ["Energy", "Steps", "Exercise"];
export function PulseDemo() {
  const [selected, select] = useState(0);
  const day = days[selected];
  return (
    <div className={styles.activity}>
      <div>
        <div className={styles.choices} role="group" aria-label="Activity day">
          {days.map(({ label }, i) => (
            <button type="button" key={label} onClick={() => select(i)} aria-pressed={i === selected}>{label}</button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p className="sr-only">{day.label}, {day.kcal} kcal, {day.steps} steps</p>
          <dl>
            {day.rings.map((percent, i) => (
              <div key={goals[i]}>
                <dt>{goals[i]}</dt><dd>{percent}%</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className={styles.device} aria-hidden="true"><Pulse day={day}/></div>
    </div>
  );
}
