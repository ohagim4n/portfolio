"use client";

import { useEffect } from "react";

export default function ScrollRevealHandler() {
  useEffect(() => {
    const scrollTargets = document.querySelectorAll(".animate-on-scroll");
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const belowFoldTargets: Element[] = [];
    scrollTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add("is-pending-reveal");
        belowFoldTargets.push(el);
      }
    });

    if (belowFoldTargets.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-pending-reveal");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    belowFoldTargets.forEach((el) => observer.observe(el));

    // Guaranteed 400ms safety timeout so nothing can ever stay dimmed or hidden
    const fallbackTimer = setTimeout(() => {
      belowFoldTargets.forEach((el) => el.classList.remove("is-pending-reveal"));
    }, 400);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  return null;
}
