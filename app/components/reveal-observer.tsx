"use client";

import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    const menu = document.querySelector<HTMLDetailsElement>(".mobile-nav");
    const header = document.querySelector("header.site-header");
    function updateHeader() {
      header?.classList.toggle("compact", window.scrollY > 30);
    }
    function dismiss(event: Event) {
      if (menu?.open && event.target instanceof Element && !event.target.closest(".mobile-nav summary")) {
        menu.open = false;
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    document.addEventListener("click", dismiss);
    document.addEventListener("keydown", escape);

    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let disposed = false;
    let revert: (() => void) | undefined;
    if (motion.matches) {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{gsap}, {ScrollTrigger}]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();
        mm.add(motion.media, () => {
          document.querySelectorAll(".reveal").forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) return;
            gsap.from(el, {
              y: 28, opacity: 0, duration: 0.7, ease: "power2.out",
              clearProps: "opacity,transform",
              scrollTrigger: {trigger: el, start: "top 96%", once: true},
            });
          });
        });
        revert = () => mm.revert();
      });
    }
    return () => {
      disposed = true;
      revert?.();
      window.removeEventListener("scroll", updateHeader);
      document.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return null;
}
