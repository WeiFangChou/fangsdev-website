"use client";

import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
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
    };
  }, []);
  return null;
}
