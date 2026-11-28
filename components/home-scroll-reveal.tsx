"use client";

import { useEffect } from "react";

export default function HomeScrollReveal() {
  useEffect(() => {
    const main = document.querySelector<HTMLElement>("#main-content");
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("#main-content .home-reveal"),
    );

    if (
      !main ||
      elements.length === 0 ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -72px 0px", threshold: 0.08 },
    );

    main.classList.add("home-motion-enabled");
    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      main.classList.remove("home-motion-enabled");
      elements.forEach((element) => element.classList.remove("is-visible"));
    };
  }, []);

  return null;
}
