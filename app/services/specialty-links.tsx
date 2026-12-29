import Link from "next/link";
import type { specialties } from "./catalog";
import styles from "./services.module.css";

type Specialty = (typeof specialties)[number];

export default function SpecialtyLinks({ items }: { items: readonly Specialty[] }) {
  return (
    <section className={`shell section-space split ${styles.specialties}`} id="specialties">
      <div>
        <p className="kicker">Specialties</p>
        <h2 className="section-title">By project type</h2>
      </div>
      <ul>
        {items.map(({ slug, name, description }) => (
          <li key={slug}>
            <Link href={`/services/${slug}`}>
              <h3>{name}</h3>
              <p>{description}</p>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
