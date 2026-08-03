"use client";

import { Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/app/providers";
import type { Product } from "@prisma/client";
import { cn } from "@/lib/utils";

export function ProductDetailActions({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const wished = isWishlisted(product.id);

  const handleAdd = () => {
    addToCart(product.id, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mt-8 space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex h-12 items-center rounded-full border border-ink-200 bg-white dark:border-white/10 dark:bg-white/5">
          <button
            type="button"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full text-ink-700 dark:text-white"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-10 text-center text-sm font-bold text-ink-950 dark:text-white">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((current) => Math.min(9, current + 1))}
            className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full text-ink-700 dark:text-white"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button type="button" onClick={handleAdd} className="button-primary min-w-52">
          {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
          {added ? "Added to cart" : "Add to cart"}
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={cn(
            "focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full border transition duration-300 hover:-translate-y-0.5",
            wished
              ? "border-jewel-ruby bg-jewel-ruby text-white"
              : "border-ink-200 bg-white text-ink-700 hover:border-jewel-ruby hover:text-jewel-ruby dark:border-white/10 dark:bg-white/5 dark:text-white"
          )}
          aria-label={
            wished
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
        >
          <Heart className={cn("h-5 w-5", wished && "fill-current")} />
        </button>
      </div>

      <div className="grid gap-3 rounded-lg border border-ink-200 bg-white/76 p-4 text-sm text-ink-600 sm:grid-cols-3 dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-100">
        {["Complimentary insured delivery", "30 day returns", "Lifetime care guidance"].map(
          (item) => (
            <div key={item} className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-jewel-emerald" />
              <span>{item}</span>
            </div>
          )
        )}
      </div>
    </div>
  );
}
