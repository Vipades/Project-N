"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HomeReveals() {
  const rootRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const heads = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal='head']"));
      heads.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          },
        );
      });

      // Batch product cards for smooth staggered reveals.
      ScrollTrigger.batch("[data-reveal='product-card']", {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.07,
              ease: "power2.out",
              overwrite: true,
              clearProps: "transform,opacity",
            },
          );
        },
      });

      const categoryCards = Array.from(
        root.querySelectorAll<HTMLElement>("[data-reveal='category-card']"),
      );
      if (categoryCards.length) {
        gsap.fromTo(
          categoryCards,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: categoryCards[0],
              start: "top 84%",
              once: true,
            },
            clearProps: "transform,opacity",
          },
        );
      }

      const manifesto = root.querySelector<HTMLElement>("[data-reveal='manifesto']");
      if (manifesto) {
        const items = Array.from(
          manifesto.querySelectorAll<HTMLElement>("[data-reveal-item]"),
        );
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: manifesto,
              start: "top 82%",
              once: true,
            },
            clearProps: "transform,opacity",
          },
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef} className="contents" aria-hidden="true" />;
}
