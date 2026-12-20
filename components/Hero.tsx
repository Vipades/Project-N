"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wordmark } from "./Wordmark";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Hero() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const pinRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = pinRef.current;
    const imageWrap = imageWrapRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const mark = markRef.current;
    const copy = copyRef.current;
    const cta = ctaRef.current;
    if (!section || !imageWrap || !image || !content || !mark || !copy || !cta) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // Intro reveal on load (premium, restrained).
      if (!reduceMotion) {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro.fromTo(
          mark,
          { yPercent: 28, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.1, clearProps: "transform" },
          0.15,
        );
        intro.fromTo(
          copy,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.55,
        );
        intro.fromTo(
          cta,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          0.72,
        );
      }

      // Scroll-driven hero transition.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=120%",
          scrub: 0.8,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        image,
        {
          scale: 1.06,
          yPercent: 4,
          ease: "none",
        },
        0,
      );

      tl.to(
        imageWrap,
        {
          opacity: 0.72,
          ease: "none",
        },
        0,
      );

      tl.to(
        content,
        {
          yPercent: -18,
          opacity: 0,
          ease: "power1.in",
        },
        0.05,
      );
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section id="home-hero" aria-label="Introduction" className="bg-ink">
      <div
        ref={pinRef}
        className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink text-bone"
      >
        <div ref={imageWrapRef} className="absolute inset-0">
          <div ref={imageRef} className="absolute inset-0 h-full w-full will-change-transform">
            <Image
              src={`${basePath}/images/model-creation-hero.webp`}
              alt="Mannequin portant une pièce nrastyle"
              fill
              priority
              fetchPriority="high"
              quality={92}
              sizes="100vw"
              className="object-cover object-[center_20%] md:object-[center_30%]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
          <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-end px-5 pb-12 pt-10 md:px-8 md:pb-16">
          <div ref={contentRef} className="max-w-2xl will-change-transform">
            <h1 ref={markRef}>
              <Wordmark className="text-[18vw] leading-[0.82] text-bone drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)] md:text-[9.5vw]" />
            </h1>

            <p ref={copyRef} className="mt-6 max-w-md text-base leading-relaxed text-bone/85 md:text-lg">
              Des pièces essentielles, pensées pour durer et se porter chaque jour,
              sans effort.
            </p>

            <div ref={ctaRef} className="mt-8">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-6 border border-bone/80 bg-bone px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:border-rust hover:bg-rust hover:text-bone"
              >
                Voir la collection
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
