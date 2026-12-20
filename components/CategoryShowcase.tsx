"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProductVisual } from "./ProductVisual";
import type { ProductVisual as ProductVisualType } from "@/lib/types";

export type CategorySlide = {
  name: string;
  label: string;
  href: string;
  visual: ProductVisualType;
  theme: "bone" | "paper" | "rust" | "ink";
};

const themeStyles = {
  bone: {
    frame: "bg-bone text-ink",
    meta: "text-ink/60",
    button: "border-ink/40 bg-bone/80 text-ink hover:bg-ink hover:text-bone",
    dot: "bg-ink",
  },
  paper: {
    frame: "bg-paper text-ink",
    meta: "text-ink/60",
    button: "border-ink/40 bg-paper/80 text-ink hover:bg-ink hover:text-bone",
    dot: "bg-ink",
  },
  rust: {
    frame: "bg-rust text-bone",
    meta: "text-bone/70",
    button: "border-bone/50 bg-rust/70 text-bone hover:bg-bone hover:text-rust",
    dot: "bg-bone",
  },
  ink: {
    frame: "bg-ink text-bone",
    meta: "text-bone/65",
    button: "border-bone/50 bg-ink/70 text-bone hover:bg-bone hover:text-ink",
    dot: "bg-bone",
  },
} as const;

export function CategoryShowcase({ slides }: { slides: CategorySlide[] }) {
  const count = slides.length;
  const extended = [slides[count - 1], ...slides, slides[0]];

  // pos is the index inside `extended` (0 = clone of last, 1..count = real, count+1 = clone of first)
  const [pos, setPos] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const animLock = useRef(false);

  const realIndex = (pos - 1 + count) % count;
  const active = slides[realIndex];
  const t = themeStyles[active.theme];

  useEffect(() => {
    if (sectionRef.current) {
      sectionRef.current.dataset.navTheme = active.theme;
    }
  }, [active.theme]);

  // Re-enable animation after an instant snap.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimate(true));
    });
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const moveTo = (nextPos: number) => {
    if (animLock.current) return;
    animLock.current = true;
    setAnimate(true);
    setPos(nextPos);
  };

  const next = () => moveTo(pos + 1);
  const prev = () => moveTo(pos - 1);

  const goToReal = (targetReal: number) => {
    if (animLock.current) return;
    // Move to the matching real slot (1..count) for a direct, fluid feel.
    moveTo(targetReal + 1);
  };

  const handleTransitionEnd = () => {
    animLock.current = false;
    if (pos === 0) {
      setAnimate(false);
      setPos(count);
    } else if (pos === count + 1) {
      setAnimate(false);
      setPos(1);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button,a")) return;
    if (animLock.current) return;
    startX.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || startX.current === null) return;
    setDragX(e.clientX - startX.current);
  };

  const endDrag = () => {
    if (!dragging) return;
    const threshold = 60;
    if (dragX <= -threshold) moveTo(pos + 1);
    else if (dragX >= threshold) moveTo(pos - 1);
    else animLock.current = false;
    setDragging(false);
    setDragX(0);
    startX.current = null;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  return (
    <section
      ref={sectionRef}
      data-nav-theme={active.theme}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={`relative flex h-[120svh] min-h-[760px] flex-col overflow-hidden outline-none transition-colors duration-500 ${t.frame}`}
      aria-label="Catégories"
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between gap-6 px-5 pb-6 pt-10 md:px-8 md:pb-8 md:pt-14">
        <div>
          <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${t.meta}`}>
            Trouvez votre style
          </p>
          <h2 className="mt-3 font-display text-5xl font-black uppercase leading-none tracking-tightest md:text-7xl">
            Catégories
          </h2>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 border-t border-current/15">
        <div
          className="h-full overflow-hidden"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          style={{ touchAction: "pan-y" }}
        >
          <div
            className="flex h-full"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(calc(-${pos * 100}% + ${dragX}px))`,
              transition:
                dragging || !animate
                  ? "none"
                  : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {extended.map((slide, i) => (
              <div key={`${slide.name}-${i}`} className="relative h-full w-full shrink-0">
                <ProductVisual
                  visual={slide.visual}
                  className="h-full w-full"
                  showMark={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-[1400px] items-end justify-between gap-6 px-5 pb-10 md:px-8 md:pb-12">
                  <div className="max-w-[min(78vw,52rem)] text-bone">
                    <h3 className="max-w-full font-display text-[clamp(1.5rem,5.8vw,3.75rem)] font-black uppercase leading-[0.92] tracking-[-0.03em]">
                      {slide.label}
                    </h3>
                    <div className="mt-6">
                      <Link
                        href={slide.href}
                        className="group inline-flex items-center gap-5 border border-bone/80 bg-bone px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:border-rust hover:bg-rust hover:text-bone"
                      >
                        Découvrir
                        <span className="transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={prev}
          aria-label="Catégorie précédente"
          className={`absolute left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border backdrop-blur-sm transition-colors md:left-8 md:h-14 md:w-14 ${t.button}`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Catégorie suivante"
          className={`absolute right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border backdrop-blur-sm transition-colors md:right-8 md:h-14 md:w-14 ${t.button}`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>

        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 md:bottom-6">
          {slides.map((slide, i) => (
            <button
              key={slide.name}
              type="button"
              aria-label={`Aller à ${slide.label}`}
              aria-current={i === realIndex ? "true" : undefined}
              onClick={() => goToReal(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === realIndex ? `w-8 ${t.dot}` : `w-2.5 ${t.dot} opacity-35 hover:opacity-70`
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


