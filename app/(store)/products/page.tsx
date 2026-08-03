import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductBrowser } from "@/components/product-browser";
import { getAllProducts } from "@/lib/db";

export const metadata: Metadata = {
  title: "Shop Jewelry",
  description:
    "Browse rings, necklaces, earrings, and bracelets from the Luxe & Loom fine jewelry collection."
};

export default async function ProductsPage()  {
  const products = await getAllProducts();
  return (
    <main>
      <section className="border-b border-ink-200/80 bg-white/55 py-14 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="container-shell">
          <p className="eyebrow">The Collection</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl text-ink-950 md:text-6xl dark:text-white">
            Shop fine jewelry by category, stone, and mood
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink-500 dark:text-ink-200">
            Explore {products.length} sample pieces across rings, necklaces, earrings, and bracelets.
          </p>
        </div>
      </section>
      <Suspense
        fallback={
          <div className="container-shell py-12">
            <div className="h-40 animate-pulse rounded-lg bg-ink-100 dark:bg-white/10" />
          </div>
        }
      >
        <ProductBrowser products={products} />
      </Suspense>
    </main>
  );
}
