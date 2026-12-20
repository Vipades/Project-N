"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { Wordmark } from "./Wordmark";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/shop", label: "Boutique" },
  { href: "/shop?category=Apparel", label: "Vêtements" },
  { href: "/shop?category=Accessories", label: "Accessoires" },
  { href: "/shop?category=Footwear", label: "Chaussures" },
];

type NavTheme = "bone" | "paper" | "rust" | "ink";

const navThemes: Record<
  NavTheme,
  {
    bar: string;
    text: string;
    border: string;
    hover: string;
    button: string;
    count: string;
    menu: string;
    menuBorder: string;
    line: string;
  }
> = {
  bone: {
    bar: "bg-bone/95 border-ink/15 text-ink",
    text: "text-ink",
    border: "border-ink",
    hover: "hover:text-rust after:bg-rust",
    button: "border-ink hover:bg-ink hover:text-bone",
    count: "bg-rust text-bone",
    menu: "bg-bone text-ink",
    menuBorder: "border-ink/10",
    line: "bg-ink",
  },
  paper: {
    bar: "bg-paper/95 border-ink/15 text-ink",
    text: "text-ink",
    border: "border-ink",
    hover: "hover:text-rust after:bg-rust",
    button: "border-ink hover:bg-ink hover:text-bone",
    count: "bg-rust text-bone",
    menu: "bg-paper text-ink",
    menuBorder: "border-ink/10",
    line: "bg-ink",
  },
  rust: {
    bar: "bg-rust/95 border-bone/20 text-bone",
    text: "text-bone",
    border: "border-bone",
    hover: "hover:text-bone/70 after:bg-bone",
    button: "border-bone/80 hover:bg-bone hover:text-rust",
    count: "bg-bone text-rust",
    menu: "bg-rust text-bone",
    menuBorder: "border-bone/20",
    line: "bg-bone",
  },
  ink: {
    bar: "bg-ink/95 border-bone/15 text-bone",
    text: "text-bone",
    border: "border-bone",
    hover: "hover:text-rust after:bg-rust",
    button: "border-bone/80 hover:bg-bone hover:text-ink",
    count: "bg-rust text-bone",
    menu: "bg-ink text-bone",
    menuBorder: "border-bone/15",
    line: "bg-bone",
  },
};

export function Navbar() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [theme, setTheme] = useState<NavTheme>("bone");

  const isHome = pathname === "/";

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setPastHero(true);
      return;
    }

    const content = document.getElementById("home-content");
    if (!content) {
      setPastHero(window.scrollY > window.innerHeight);
      return;
    }

    const update = () => {
      const rect = content.getBoundingClientRect();
      // Show navbar as soon as the main content reaches the top.
      setPastHero(rect.top <= 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    if (!isHome) {
      setTheme("bone");
      return;
    }

    const updateTheme = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-nav-theme]"),
      );
      const probeY = 60; // just below the navbar height
      let next: NavTheme = "bone";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const value = section.dataset.navTheme as NavTheme | undefined;
          if (value && value in navThemes) next = value;
          break;
        }
      }

      setTheme(next);
    };

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);
    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, [isHome, pathname]);

  const visible = !isHome || pastHero || menuOpen;
  const t = navThemes[theme];

  return (
    <header
      className={[
        "top-0 z-40 w-full transition-all duration-500",
        isHome ? "fixed" : "sticky",
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none",
      ].join(" ")}
    >
      <div className={`border-b backdrop-blur-md transition-colors duration-500 ${t.bar}`}>
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 md:px-8">
          <button
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="flex h-8 w-8 flex-col items-center justify-center gap-[4px] md:hidden"
          >
            <span className={`h-[2px] w-5 transition-colors duration-500 ${t.line}`} />
            <span className={`h-[2px] w-5 transition-colors duration-500 ${t.line}`} />
          </button>

          <Link href="/" className="group flex items-center" aria-label="nrastyle, accueil">
            <Wordmark
              className={`text-[2.5rem] leading-none transition-colors duration-500 group-hover:opacity-70 md:text-[3.3rem] ${t.text}`}
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`relative text-[11px] font-bold uppercase tracking-[0.16em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full ${t.hover}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Ouvrir le panier (${count} ${count === 1 ? "article" : "articles"})`}
            className={`relative flex h-[34px] w-[34px] items-center justify-center border transition-colors duration-300 ${t.button}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-[18px] w-[18px]"
              aria-hidden="true"
            >
              <path d="M5 8h14l1 12H4L5 8Z" strokeLinejoin="round" />
              <path d="M9 9V6a3 3 0 0 1 6 0v3" strokeLinecap="round" />
            </svg>
            {count > 0 && (
              <span
                className={`absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center px-1 font-display text-[10px] font-bold transition-colors duration-500 ${t.count}`}
              >
                {count}
              </span>
            )}
          </button>
        </div>

        {menuOpen && (
          <nav className={`border-t px-5 py-4 transition-colors duration-500 md:hidden ${t.menu} ${t.menuBorder}`}>
            <div className="flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`border-b py-3 font-display text-lg font-extrabold uppercase tracking-tight ${t.menuBorder}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}


