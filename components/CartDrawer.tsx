"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/products";
import { useCart } from "./CartProvider";
import { ProductVisual } from "./ProductVisual";

export function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    isOpen,
    closeCart,
    updateQty,
    removeItem,
  } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Fermer le panier"
        onClick={closeCart}
        className={`absolute inset-0 bg-ink/60 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-label="Panier"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-ink bg-bone shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink px-5 py-5">
          <div>
            <p className="font-display text-xl font-black uppercase tracking-tight">
              Votre panier
            </p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
              {count} {count === 1 ? "article" : "articles"}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center border border-ink text-lg leading-none transition-colors hover:bg-ink hover:text-bone"
            aria-label="Fermer"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center border border-ink/20 font-display text-3xl font-black text-ink/20">
              N
            </div>
            <div>
              <p className="font-display text-2xl font-black uppercase tracking-tight">
                Panier vide
              </p>
              <p className="mt-2 text-sm text-smoke">
                Les bonnes choses prennent leur temps. Commencez par la
                collection.
              </p>
            </div>
            <Link
              href="/shop"
              onClick={closeCart}
              className="bg-ink px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust"
            >
              Voir la collection
            </Link>
          </div>
        ) : (
          <>
            <div className="no-scrollbar flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
              {items.map((item) => (
                <div key={item.key} className="flex gap-4 py-5">
                  <ProductVisual
                    visual={item.visual}
                    showMark={false}
                    className="h-24 w-20 shrink-0"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-sm font-extrabold uppercase tracking-tight">
                          {item.name}
                        </p>
                        <p className="mt-1 text-[11px] text-smoke">
                          {item.color} / {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-[11px] uppercase tracking-wider text-smoke underline underline-offset-4 transition-colors hover:text-rust"
                      >
                        Retirer
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-ink/30">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, item.qty - 1)}
                          className="h-7 w-7 text-sm transition-colors hover:bg-ink hover:text-bone"
                          aria-label={`Diminuer la quantité de ${item.name}`}
                        >
                          −
                        </button>
                        <span className="w-7 text-center font-display text-xs font-bold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, item.qty + 1)}
                          className="h-7 w-7 text-sm transition-colors hover:bg-ink hover:text-bone"
                          aria-label={`Augmenter la quantité de ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <span className="font-display text-sm font-extrabold">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-ink px-5 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-smoke">
                  Sous-total
                </span>
                <span className="font-display text-2xl font-black">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-smoke">
                Livraison et taxes calculées à la caisse.
              </p>
              <button
                type="button"
                disabled
                className="mt-4 w-full cursor-not-allowed bg-ink px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-bone opacity-80"
              >
                Paiement — Bientôt disponible
              </button>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 w-full py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-smoke transition-colors hover:text-ink"
              >
                Continuer mes achats
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
