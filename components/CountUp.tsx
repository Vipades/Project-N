"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Props = {
  value: number;
  className?: string;
};

export function CountUp({ value, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const format = (n: number) =>
      Math.round(n).toString().padStart(String(value).length, "0");

    if (reduceMotion) {
      el.textContent = format(value);
      return;
    }

    const state = { v: 0 };
    el.textContent = format(0);

    const ctx = gsap.context(() => {
      gsap.to(state, {
        v: value,
        duration: 1.6,
        ease: "power2.out",
        snap: { v: 1 },
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = format(state.v);
        },
      });
    });

    return () => ctx.revert();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {String(value).padStart(String(value).length, "0")}
    </span>
  );
}
