import Link from "next/link";
import { ProductCardActions } from "@/components/product-actions";
import { ProductImage } from "@/components/product-image";
import type { Product } from "@prisma/client";
import { formatCurrency } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group rounded-lg border border-ink-200/80 bg-white/86 p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-jewel-gold/50 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.04]">
      <Link
       href={`/products/${product.id}`}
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
          
        </div>
        <Link
          href={`/products/${product.id}`}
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
            
          </div>
          
          
        </div>
        <ProductCardActions product={product} />
      </div>
    </article>
  );
}
