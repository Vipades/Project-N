"use client";

import Link from "next/link";
import { useState } from "react";
import {
  categoryLabel,
  formatPrice,
  products,
} from "@/lib/products";
import type { Product } from "@/lib/types";
import { useCart } from "./CartProvider";
import { ProductCard } from "./ProductCard";
import { ProductVisual } from "./ProductVisual";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0].name);
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>("details");

  const related = products
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => {
      if (a.category === product.category && b.category !== product.category)
        return -1;
      if (b.category === product.category && a.category !== product.category)
        return 1;
      return 0;
    })
    .slice(0, 4);

  function handleAdd() {
    for (let i = 0; i < qty; i += 1) addItem(product, size, color);
  }

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-8 md:py-16">
        <div className="mb-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
          <span>Boutique</span>
          <span>/</span>
          <span>{categoryLabel(product.category)}</span>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <ProductVisual
              visual={product.visual}
              className="aspect-[4/5] w-full border border-ink/10"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 bg-bone px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em]">
                {product.badge}
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <div className="border-b border-ink/15 pb-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-rust">
                {categoryLabel(product.category)} — Collection 01
              </p>
              <h1 className="mt-4 font-display text-5xl font-black uppercase leading-[0.9] tracking-tightest md:text-7xl">
                {product.name}
              </h1>
              <div className="mt-5 flex items-center gap-3">
                <span className="font-display text-2xl font-black">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base text-smoke line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>
            </div>

            <p className="border-b border-ink/15 py-6 text-sm leading-relaxed text-ink/75">
              {product.description}
            </p>

            <div className="border-b border-ink/15 py-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  Couleur
                </span>
                <span className="text-xs text-smoke">{color}</span>
              </div>
              <div className="flex gap-2">
                {product.colors.map((option) => (
                  <button
                    key={option.name}
                    type="button"
                    onClick={() => setColor(option.name)}
                    aria-label={option.name}
                    className={`h-9 w-9 border transition-all ${
                      color === option.name
                        ? "ring-2 ring-ink ring-offset-2 ring-offset-bone"
                        : "border-ink/20"
                    }`}
                    style={{ backgroundColor: option.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="border-b border-ink/15 py-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  Taille
                </span>
                <button
                  type="button"
                  className="text-[11px] text-smoke underline underline-offset-4"
                >
                  Guide des tailles
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSize(option)}
                    className={`min-w-11 border px-3 py-2 font-display text-xs font-bold transition-colors ${
                      size === option
                        ? "border-ink bg-ink text-bone"
                        : "border-ink/20 hover:border-ink"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-6">
              <div className="flex gap-3">
                <div className="flex items-center border border-ink">
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    className="h-14 w-11 text-lg transition-colors hover:bg-ink hover:text-bone"
                    aria-label="Diminuer la quantité"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-display font-bold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((value) => value + 1)}
                    className="h-14 w-11 text-lg transition-colors hover:bg-ink hover:text-bone"
                    aria-label="Augmenter la quantité"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleAdd}
                  className="group flex h-14 flex-1 items-center justify-between bg-ink px-6 text-[11px] font-bold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-rust"
                >
                  <span>Ajouter au panier</span>
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
              <p className="mt-4 text-center text-[11px] uppercase tracking-[0.12em] text-smoke">
                Livraison offerte dès 150 $
              </p>
            </div>

            <div className="border-t border-ink/15">
              {[
                {
                  id: "details",
                  label: "Détails et entretien",
                  content: product.details,
                },
                {
                  id: "shipping",
                  label: "Livraison et retours",
                  content: [
                    "Livraison standard offerte dès 150 $.",
                    "Expédition sous 2 à 3 jours ouvrés.",
                    "Retours sous 30 jours pour les articles non portés, avec étiquettes.",
                  ],
                },
              ].map((section) => (
                <div key={section.id} className="border-b border-ink/15">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSection(
                        openSection === section.id ? null : section.id
                      )
                    }
                    className="flex w-full items-center justify-between py-5 text-left text-[11px] font-bold uppercase tracking-[0.2em]"
                  >
                    {section.label}
                    <span className="text-lg leading-none">
                      {openSection === section.id ? "−" : "+"}
                    </span>
                  </button>
                  {openSection === section.id && (
                    <ul className="space-y-2 pb-5 text-sm text-ink/70">
                      {section.content.map((line) => (
                        <li key={line} className="flex gap-3">
                          <span className="text-rust">—</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="border-t border-ink/15 px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-rust">
                À porter avec
              </p>
              <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-tightest md:text-6xl">
                Autres pièces de la collection
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden text-[11px] font-bold uppercase tracking-[0.16em] underline underline-offset-4 transition-colors hover:text-rust md:block"
            >
              Tout voir
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
