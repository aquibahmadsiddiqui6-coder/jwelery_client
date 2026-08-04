"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useStore } from "@/app/providers";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@prisma/client";

export function WishlistView() {
  const { wishlistIds } = useStore();
  const [products, setProducts] = useState<Product[]>([]);

useEffect(() => {
  fetch("/api/products")
    .then((res) => res.json())
    .then(setProducts)
    .catch(console.error);
}, []);

const wishedProducts = products.filter((product) =>
  wishlistIds.includes(product.id)
);

  if (wishedProducts.length === 0) {
    return (
      <section className="container-shell py-20">
        <div className="mx-auto max-w-2xl rounded-lg border border-ink-200 bg-white/82 p-10 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
          <Heart className="mx-auto h-12 w-12 text-jewel-ruby" />
          <h1 className="mt-5 font-display text-4xl text-ink-950 dark:text-white">
            Your wishlist is waiting
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-ink-500 dark:text-ink-200">
            Save the pieces you love and return to them whenever the moment feels right.
          </p>
          <Link href="/products" className="button-primary mt-7">
            Explore collection
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-shell py-12">
      <p className="eyebrow">Wishlist</p>
      <h1 className="mt-3 font-display text-5xl text-ink-950 dark:text-white">
        Saved favorites
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-500 dark:text-ink-200">
        Your personal edit of pieces to revisit, compare, and style.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {wishedProducts.map((product, index) => (
          <div
            key={product.id}
            className="animate-fade-up opacity-0"
            style={{ animationDelay: `${Math.min(index * 55, 360)}ms` }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
