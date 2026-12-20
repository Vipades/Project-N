"use client";

import Link from "next/link";
import { categoryLabel, formatPrice } from "@/lib/products";
import type { Product } from "@/lib/types";
import { useCart } from "./CartProvider";
import { ProductVisual } from "./ProductVisual";

const tones = {
  bone: {
    meta: "text-smoke",
    hover: "group-hover:text-rust",
    priceAlt: "text-smoke",
    quick: "bg-ink text-bone hover:bg-rust",
    badge: "bg-bone text-ink",
    sale: "bg-rust text-bone",
  },
  rust: {
    meta: "text-bone/70",
    hover: "group-hover:text-bone/75",
    priceAlt: "text-bone/60",
    quick: "bg-bone text-rust hover:bg-ink hover:text-bone",
    badge: "bg-bone text-rust",
    sale: "bg-ink text-bone",
  },
  ink: {
    meta: "text-bone/60",
    hover: "group-hover:text-rust",
    priceAlt: "text-bone/50",
    quick: "bg-bone text-ink hover:bg-rust hover:text-bone",
    badge: "bg-bone text-ink",
    sale: "bg-rust text-bone",
  },
} as const;

export type CardTone = keyof typeof tones;

export function ProductCard({
  product,
  priority = false,
  tone = "bone",
}: {
  product: Product;
  priority?: boolean;
  tone?: CardTone;
}) {
  const { addItem } = useCart();
  const t = tones[tone];

  return (
    <article className={`group ${priority ? "animate-fade-up" : ""}`}>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <ProductVisual
            visual={product.visual}
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </Link>

        {product.badge && (
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] ${t.badge}`}
          >
            {product.badge}
          </span>
        )}
        {product.compareAtPrice && (
          <span
            className={`absolute right-3 top-3 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] ${t.sale}`}
          >
            Soldes
          </span>
        )}

        <button
          type="button"
          onClick={() =>
            addItem(product, product.sizes[0], product.colors[0].name)
          }
          className={`absolute bottom-3 left-3 right-3 translate-y-3 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 ${t.quick}`}
        >
          Ajout rapide — {formatPrice(product.price)}
        </button>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <Link href={`/product/${product.slug}`}>
            <h3
              className={`font-display text-sm font-extrabold uppercase tracking-tight transition-colors ${t.hover}`}
            >
              {product.name}
            </h3>
          </Link>
          <p className={`mt-1 text-[11px] uppercase tracking-wider ${t.meta}`}>
            {categoryLabel(product.category)}
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-sm font-extrabold">
            {formatPrice(product.price)}
          </p>
          {product.compareAtPrice && (
            <p className={`text-[11px] line-through ${t.priceAlt}`}>
              {formatPrice(product.compareAtPrice)}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
