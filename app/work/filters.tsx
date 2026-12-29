"use client";

import { type ReactNode, useState } from "react";
import cards from "@/app/components/work.module.css";
import styles from "./portfolio.module.css";

export default function Filters({ children, labels }: { children: ReactNode[]; labels: string[] }) {
  const categories = ["All", ...new Set(labels)];
  const [active, setActive] = useState("All");
  const matches = children.filter((_, i) => active === "All" || labels[i] === active);
  return (
    <>
      <div className={styles.choices} role="group" aria-label="Filter projects">
        {categories.map(category => (
          <button key={category} type="button" aria-pressed={category === active}
            onClick={() => setActive(category)}>{category}</button>
        ))}
        <p className="kicker" role="status">{matches.length} {matches.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className={cards.gallery}>{matches}</div>
    </>
  );
}
