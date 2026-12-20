import Link from "next/link";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="bg-bone px-5 pb-8 pt-16 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 border-b border-ink/15 pb-12 md:grid-cols-4">
          <div>
            <Wordmark className="text-3xl leading-none text-bone" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-smoke">
              Des vêtements avec intention. Produits en petites séries, portés
              dans la rue.
            </p>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">
              Boutique
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/shop" className="transition-colors hover:text-rust">
                Toutes les pièces
              </Link>
              <Link
                href="/shop?category=Apparel"
                className="transition-colors hover:text-rust"
              >
                Vêtements
              </Link>
              <Link
                href="/shop?category=Accessories"
                className="transition-colors hover:text-rust"
              >
                Accessoires
              </Link>
              <Link
                href="/shop?category=Footwear"
                className="transition-colors hover:text-rust"
              >
                Chaussures
              </Link>
            </div>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">
              Informations
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <span>Livraison et retours</span>
              <span>Guide des tailles</span>
              <span>Entretien</span>
              <span>Contact</span>
            </div>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">
              Suivez-nous
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <span>Instagram</span>
              <span>TikTok</span>
              <span>Pinterest</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-smoke md:flex-row md:items-center md:justify-between">
          <span>© 2026 nrastyle. Tous droits réservés.</span>
          <span>Fait pour la rue — pas pour les archives.</span>
        </div>
      </div>
    </footer>
  );
}
