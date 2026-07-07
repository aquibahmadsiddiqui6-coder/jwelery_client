import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories, getProductsByCategory } from "@/lib/products";
import { ProductImage } from "@/components/product-image";

export function CategoryShowcase() {
  return (
    <section className="container-shell py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Shop by Category</p>
          <h2 className="mt-3 font-display text-4xl text-ink-950 md:text-5xl dark:text-white">
            Curated for the way you wear it
          </h2>
        </div>
        <Link href="/products" className="button-secondary w-fit">
          View all pieces
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const preview = getProductsByCategory(category)[0];
          return (
            <Link
              key={category}
              href={`/products?category=${category}`}
              className="focus-ring group relative overflow-hidden rounded-lg border border-ink-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.04]"
            >
              <ProductImage
                src={preview.image}
                alt={`${category} collection`}
                className="aspect-[5/6]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/82 to-transparent p-5 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-champagne">
                  {getProductsByCategory(category).length} pieces
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <h3 className="font-display text-3xl">{category}</h3>
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
