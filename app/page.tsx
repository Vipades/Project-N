import { CountUp } from "@/components/CountUp";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { Hero } from "@/components/Hero";
import { HomeReveals } from "@/components/HomeReveals";
import { Newsletter } from "@/components/Newsletter";
import { ProductCard } from "@/components/ProductCard";
import { categoryLabel, getProduct, products } from "@/lib/products";

const sectionThemes = {
  Apparel: {
    section: "bg-bone text-ink",
    nav: "bone",
    eyebrow: "text-rust",
    meta: "text-smoke",
    border: "border-ink",
    link: "hover:text-rust",
  },
  Accessories: {
    section: "bg-rust text-bone",
    nav: "rust",
    eyebrow: "text-bone/70",
    meta: "text-bone/70",
    border: "border-bone/40",
    link: "hover:text-bone/70",
  },
  Footwear: {
    section: "bg-ink text-bone",
    nav: "ink",
    eyebrow: "text-rust",
    meta: "text-bone/60",
    border: "border-bone/30",
    link: "hover:text-rust",
  },
} as const;

export default function HomePage() {
  const categories = [
    {
      name: "Apparel" as const,
      product: getProduct("cargo-01-pant")!,
    },
    {
      name: "Accessories" as const,
      product: getProduct("utility-cap")!,
    },
    {
      name: "Footwear" as const,
      product: getProduct("runner-low")!,
    },
  ].map((category) => ({
    ...category,
    items: products.filter((product) => product.category === category.name),
  }));

  const perCategory = Math.min(...categories.map((category) => category.items.length));

  return (
    <>
      <Hero />
      <div id="home-content" className="relative z-20 bg-bone">
        <HomeReveals />

        {categories.map((category, index) => {
        const theme = sectionThemes[category.name];
        return (
          <section
            key={category.name}
            data-nav-theme={theme.nav}
            className={`px-5 py-20 md:px-8 md:py-28 ${theme.section}`}
          >
            <div className="mx-auto max-w-[1400px]">
              <div
                data-reveal="head"
                className={`mb-10 flex items-end justify-between gap-6 border-b pb-5 ${theme.border}`}
              >
                <div>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${theme.eyebrow}`}>
                    0{index + 2} / Par catégorie
                  </p>
                  <h2 className="mt-3 font-display text-5xl font-black uppercase leading-none tracking-tightest md:text-7xl">
                    {categoryLabel(category.name)}
                  </h2>
                  <p className={`mt-3 text-[11px] font-bold uppercase tracking-[0.16em] ${theme.meta}`}>
                    {perCategory} pièces affichées · {category.items.length} au
                    total
                  </p>
                </div>
                <a
                  href={`/shop?category=${category.name}`}
                  className={`group hidden items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors md:flex ${theme.link}`}
                >
                  Tout voir
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
                {category.items.slice(0, perCategory).map((product) => (
                  <div key={product.slug} data-reveal="product-card">
                    <ProductCard product={product} tone={theme.nav} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CategoryShowcase
        slides={categories.map((category) => ({
          name: category.name,
          label: categoryLabel(category.name),
          href: `/shop?category=${category.name}`,
          visual: category.product.visual,
          theme: sectionThemes[category.name].nav,
        }))}
      />

      <section data-nav-theme="bone" className="bg-bone px-5 py-20 text-ink md:px-8 md:py-32">
        <div
          data-reveal="manifesto"
          className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-[1fr_1.4fr] md:items-start"
        >
          <div data-reveal-item>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-rust">
              04 / L’idée
            </p>
            <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tightest md:text-6xl">
              Moins,
              <br />
              mais mieux.
            </h2>
          </div>
          <div data-reveal-item className="border-l-2 border-rust pl-6 md:pl-10">
            <p className="font-display text-2xl font-bold uppercase leading-tight tracking-tight md:text-4xl">
              On fabrique des vêtements qu’on a envie de porter, en quantités
              qu’on assume.
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/65 md:text-base">
              Pas de renouvellement saisonnier. Pas de remplissage. Juste des
              basiques durables avec un peu de tranchant, coupés et testés
              jusqu’à ce qu’ils soient justes. Quand une série s’épuise, elle
              s’épuise — et on passe à la suite.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/15 pt-6">
              {[
                [50, "Pièces"],
                [480, "g/m² lourd"],
                [1, "Collection"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl font-black md:text-5xl">
                    <CountUp value={value as number} />
                  </p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-smoke">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
      </div>
    </>
  );
}
