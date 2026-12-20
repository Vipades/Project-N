import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "La Collection",
  description: "Les cinquante pièces de la collection 01 de nrastyle.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={<div className="min-h-[70vh] px-5 py-20 md:px-8">Chargement…</div>}
    >
      <ShopClient />
    </Suspense>
  );
}
