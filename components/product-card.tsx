import Link from "next/link";
import { Star } from "lucide-react";
import { ProductCardActions } from "@/components/product-actions";
import { ProductImage } from "@/components/product-image";
import type { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group rounded-lg border border-ink-200/80 bg-white/86 p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-jewel-gold/50 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.04]">
      <Link
        href={`/products/${product.slug}`}
        className="focus-ring block overflow-hidden rounded-md"
        aria-label={`View ${product.name}`}
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          className="aspect-[4/5]"
        />
      </Link>
      <div className="px-1 pb-1 pt-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-jewel-gold">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-500 dark:text-ink-200">
            <Star className="h-3.5 w-3.5 fill-jewel-gold text-jewel-gold" />
            {product.rating.toFixed(1)}
          </span>
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="focus-ring rounded-sm font-display text-xl text-ink-950 transition hover:text-jewel-emerald dark:text-white dark:hover:text-champagne"
        >
          {product.name}
        </Link>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-ink-500 dark:text-ink-200">
          {product.description}
        </p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-ink-950 dark:text-white">
              {formatCurrency(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="text-sm text-ink-400 line-through dark:text-ink-500">
                {formatCurrency(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
          {product.badge ? (
            <span className="rounded-full bg-champagne/70 px-2.5 py-1 text-xs font-bold text-ink-950 dark:bg-jewel-gold/25 dark:text-champagne">
              {product.badge}
            </span>
          ) : null}
        </div>
        <ProductCardActions product={product} />
      </div>
    </article>
  );
}
