"use client";

import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || !("IntersectionObserver" in window)) return;

    // Keep content visible without JS, and animate only as it enters the viewport.
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!motion.matches || target.matches(":focus-within")) continue;
        const animation = target.animate(
          [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }],
          { duration: 700, easing: "cubic-bezier(.22, 1, .36, 1)" },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    });
    for (const element of document.querySelectorAll(".reveal")) {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    }
    function stop() {
      observer.disconnect();
      for (const animation of animations) animation.cancel();
      animations.clear();
    }
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return null;
}
