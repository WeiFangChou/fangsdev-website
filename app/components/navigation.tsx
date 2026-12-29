"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type ServiceLink = { slug: string; name: string };

export default function Navigation({ services }: { services: ServiceLink[] }) {
  const path = usePathname();
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const bar = header.current!;
    const update = () => bar.classList.toggle("compact", window.scrollY > 30);
    function dismiss(event: Event) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      bar.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(menu => {
        if (!menu.contains(target) || (event.type === "click" && target.closest("a"))) {
          menu.open = false;
        }
      });
    }
    function escape(event: KeyboardEvent) {
      const menu = bar.querySelector<HTMLDetailsElement>("details[open]");
      if (event.key === "Escape" && menu) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("click", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("click", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  function link(href: string, label: string) {
    return <Link key={href} href={href} aria-current={path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined}>{label}</Link>;
  }

  const options = services.map(({slug, name}) => link(`/services/${slug}`, name));
  return (
    <header ref={header} className="site-header">
      <nav key={path} className="shell nav-bar" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Fangs Dev home">
          <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
            <path fill="currentColor" d="M8 2h28l-2 8H6zm-3 12h23l-2 8H12L9 34H0z"/>
          </svg>
          Fangs Dev
        </Link>
        <div className="nav-links">
          {link("/work", "Work")}
          <details className="services-nav">
            <summary className={path.startsWith("/services") ? "selected" : undefined}>Services <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></summary>
            <div>{link("/services", "All services")}{options}</div>
          </details>
          {link("/solutions", "Solutions")}
          {link("/studio", "Studio")}
          {link("/playground", "Playground")}
        </div>
        <Link className="pill" href="/contact">Start a project
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 19 19 5M5 5h14v14"/></svg>
        </Link>
        <details className="mobile-nav">
          <summary aria-label="Navigation menu"><span/><span/></summary>
          <div>
            {link("/work", "Work")}
            {link("/services", "Services")}
            <section aria-label="Service pages">{options}</section>
            {link("/solutions", "Solutions")}
            {link("/studio", "Studio")}
            {link("/playground", "Playground")}
            {link("/contact", "Contact")}
          </div>
        </details>
      </nav>
    </header>
  );
}
