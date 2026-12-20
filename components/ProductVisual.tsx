import type { ProductVisual as ProductVisualType } from "@/lib/types";
import { SilhouetteShape } from "./Silhouette";
import { Wordmark } from "./Wordmark";

type Props = {
  visual: ProductVisualType;
  className?: string;
  showMark?: boolean;
};

export function ProductVisual({
  visual,
  className = "",
  showMark = true,
}: Props) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(145deg, ${visual.from} 0%, ${visual.to} 100%)`,
      }}
    >
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay" />
      <div className="halftone pointer-events-none absolute inset-0 opacity-[0.12] text-white" />

      <svg
        viewBox="0 0 200 200"
        className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]"
        style={{ color: visual.ink }}
        fill="currentColor"
        aria-hidden="true"
      >
        <SilhouetteShape type={visual.silhouette} />
      </svg>

      {showMark && (
        <>
          <span className="absolute left-3 top-4 text-[11px] leading-none opacity-80 mix-blend-difference">
            <Wordmark />
          </span>
          <span className="absolute bottom-3 right-4 font-display text-[10px] font-bold tracking-[0.2em] opacity-60 mix-blend-difference">
            {visual.mark}
          </span>
        </>
      )}
    </div>
  );
}
