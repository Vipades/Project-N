"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  categories,
  categoryLabel,
  products,
} from "@/lib/products";
import { ProductCard } from "./ProductCard";

type Sort = "featured" | "low" | "high" | "name";

export function ShopClient() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");
  const [sort, setSort] = useState<Sort>("featured");

  const visible = useMemo(() => {
    const filtered = activeCategory
      ? products.filter((product) => product.category === activeCategory)
      : products;

    const sorted = [...filtered];
    if (sort === "low") sorted.sort((a, b) => a.price - b.price);
    if (sort === "high") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name, "fr"));
    return sorted;
  }, [activeCategory, sort]);

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-20">
      <div className="mb-10 flex flex-col gap-3 border-b border-ink pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-rust">
            Collection 01 / Toutes les pièces
          </p>
          <h1 className="mt-3 font-display text-6xl font-black uppercase leading-[0.85] tracking-tightest md:text-8xl">
            La
            <br />
            Collection
          </h1>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-ink/60 md:text-right">
          Cinquante pièces. Petites séries. Faites pour rester longtemps dans votre
          rotation.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/shop"
            className={`border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
              !activeCategory
                ? "border-ink bg-ink text-bone"
                : "border-ink/25 hover:border-ink"
            }`}
          >
            Tout
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/shop?category=${category}`}
              className={`border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
                activeCategory === category
                  ? "border-ink bg-ink text-bone"
                  : "border-ink/25 hover:border-ink"
              }`}
            >
              {categoryLabel(category)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-smoke">
            {visible.length} articles
          </span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
            className="border border-ink/25 bg-transparent px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] outline-none focus:border-ink"
            aria-label="Trier les produits"
          >
            <option value="featured">Sélection</option>
            <option value="low">Prix croissant</option>
            <option value="high">Prix décroissant</option>
            <option value="name">Nom A–Z</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {visible.length === 0 && (
        <div className="border border-ink/20 py-20 text-center">
          <p className="font-display text-3xl font-black uppercase">
            Rien ici pour le moment
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-block text-[11px] font-bold uppercase tracking-[0.16em] underline underline-offset-4"
          >
            Voir toutes les pièces
          </Link>
        </div>
      )}
    </div>
  );
}
