"use client";

import { useState, type FormEvent } from "react";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="border-y border-ink bg-ink px-5 py-16 text-bone md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-2 md:items-end">
        <div>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-rust">
            01 / Restez informé
          </p>
          <h2 className="max-w-xl font-display text-5xl font-black uppercase leading-[0.9] tracking-tightest md:text-7xl">
            Pas de spam.
            <br />
            Juste des sorties.
          </h2>
        </div>
        <div>
          <p className="mb-6 max-w-md text-sm leading-relaxed text-bone/60">
            Accès anticipé aux sorties, aux réassorts, et quelques pièces
            réservées à la liste.
          </p>
          {submitted ? (
            <p className="border border-bone/30 px-5 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-bone">
              ✓ Vous êtes inscrit.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex">
              <input
                type="email"
                required
                placeholder="Adresse e-mail"
                className="min-w-0 flex-1 border border-bone/30 border-r-0 bg-transparent px-5 py-4 text-sm text-bone outline-none transition-colors placeholder:text-bone/40 focus:border-bone"
              />
              <button
                type="submit"
                className="bg-rust px-6 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-bone hover:text-ink"
              >
                S’inscrire
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
