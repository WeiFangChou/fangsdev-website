"use client";

import { useState } from "react";
import { Court, finishes, Lamp, Routing, TrailMap, trails, warehouses } from "./concept-art";
import styles from "./concepts.module.css";

export function LumaDemo() {
  const [finish, setFinish] = useState(finishes[0]);
  const [tall, setTall] = useState(true);
  return (
    <div className={styles.panel}>
      <Lamp finish={finish} tall={tall} />
      <div className={styles.tools}>
        <h3>Dome lamp</h3>
        <fieldset>
          <legend>Finish</legend>
          {finishes.map(item => (
            <button key={item.name} type="button" aria-pressed={item === finish} onClick={() => setFinish(item)}>
              <span style={{ background: item.base }} />{item.name}
            </button>
          ))}
        </fieldset>
        <fieldset>
          <legend>Height</legend>
          {[32, 40].map(cm => (
            <button key={cm} type="button" aria-pressed={tall === (cm === 40)} onClick={() => setTall(cm === 40)}>{cm} cm</button>
          ))}
        </fieldset>
        <output>{finish.name} · {tall ? "40 cm · $195" : "32 cm · $155"}</output>
      </div>
    </div>
  );
}

const slots = [540, 570, 600, 690, 720, 750];
function clock(minutes: number) {
  const hour = Math.floor(minutes / 60);
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

// The court is booked from 11:00 to 11:30 AM and closes at 1:30 PM.
function fits(start: number, duration: number) {
  return start + duration <= (start < 660 ? 660 : 810);
}

export function RallyDemo() {
  const [start, setStart] = useState(600);
  const [duration, setDuration] = useState(60);
  function changeDuration(length: number) {
    setDuration(length);
    if (!fits(start, length)) {
      setStart(slots.find(time => time > start && fits(time, length)) ?? slots[0]);
    }
  }
  return (
    <div className={styles.panel}>
      <Court start={clock(start)} duration={duration} />
      <div className={styles.tools}>
        <h3>Court 02</h3>
        <fieldset>
          <legend>Saturday · $24 per hour</legend>
          {[60, 90, 120].map(length => (
            <button key={length} type="button" aria-pressed={duration === length} onClick={() => changeDuration(length)}>{length} min</button>
          ))}
        </fieldset>
        <fieldset>
          <legend>Start time</legend>
          {slots.map(time => (
            <button key={time} type="button" disabled={!fits(time, duration)} aria-pressed={time === start} onClick={() => setStart(time)}>{clock(time)}</button>
          ))}
        </fieldset>
        <output>{clock(start)} – {clock(start + duration)} · ${duration * 24 / 60}</output>
      </div>
    </div>
  );
}

export function DispatchDemo() {
  const [units, setUnits] = useState(3);
  const chosen = warehouses.find(w => w.stock >= units);
  return (
    <div className={styles.panel}>
      <Routing units={units}/>
      <div className={styles.tools}>
        <h3>Route an order</h3>
        <p>Use one warehouse per shipment. Choose the nearest location with enough stock.</p>
        <label>Order quantity · {units} {units === 1 ? "unit" : "units"}
          <input type="range" min="1" max="14" value={units} onChange={e => setUnits(e.target.valueAsNumber)}/>
        </label>
        <p>{warehouses.map(w => `${w.name} · ${w.stock} in stock`).join("  /  ")}</p>
        <output>{chosen ? `${chosen.name} hub · ${chosen.miles} miles · ${chosen.stock - units} left after shipping` : "Review needed · No hub can fill this order alone."}</output>
      </div>
    </div>
  );
}

export function RidgeDemo() {
  const [trail, setTrail] = useState(trails[0]);
  const [saved, setSaved] = useState<string[]>([]);
  const [offline, setOffline] = useState(false);
  const hasMap = saved.includes(trail.name);
  function toggleMap() {
    setSaved(hasMap ? saved.filter(name => name !== trail.name) : [...saved, trail.name]);
  }
  return (
    <div className={styles.panel}>
      <TrailMap trail={trail} available={!offline || hasMap}/>
      <div className={styles.tools}>
        <h3>Trail library</h3>
        <fieldset>
          <legend>Simulated connection</legend>
          <button type="button" aria-pressed={!offline} onClick={() => setOffline(false)}>Online</button>
          <button type="button" aria-pressed={offline} onClick={() => setOffline(true)}>Offline</button>
        </fieldset>
        <fieldset>
          <legend>Select a trail</legend>
          {trails.map(item => (
            <button key={item.name} type="button" aria-pressed={item === trail} onClick={() => setTrail(item)}>
              {item.name}{saved.includes(item.name) && " ✓"}
            </button>
          ))}
        </fieldset>
        <button type="button" disabled={offline} onClick={toggleMap}>{hasMap ? "Remove saved map" : "Save map"}</button>
        <output>{trail.name} · {trail.distance} · {hasMap ? "Saved for this demo" : offline ? "Go online to save this map" : "Online only"}</output>
      </div>
    </div>
  );
}
