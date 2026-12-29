"use client";

import { type ReactNode, useState } from "react";
import { projects } from "./projects";
import cards from "@/app/components/work.module.css";
import styles from "./portfolio.module.css";

const categories = ["All", ...new Set(projects.map(p => p.category))];

export default function Filters({ children }: { children: ReactNode[] }) {
  const [active, setActive] = useState("All");
  const matches = children.filter((_, i) => active === "All" || projects[i].category === active);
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
