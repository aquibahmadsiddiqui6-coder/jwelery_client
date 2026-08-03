"use client";

import { Check, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/app/providers";
import type { Product } from "@prisma/client";
import { cn } from "@/lib/utils";

export function ProductCardActions({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [added, setAdded] = useState(false);
  const wished = isWishlisted(product.id);

  const handleAdd = () => {
    addToCart(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <div className="mt-4 flex items-center gap-2">
      <button
        type="button"
        onClick={handleAdd}
        className="focus-ring inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-ink-950 px-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-jewel-emerald dark:bg-white dark:text-ink-950 dark:hover:bg-champagne"
        aria-label={`Add ${product.name} to cart`}
      >
        {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
        <span>{added ? "Added" : "Add"}</span>
      </button>
      <button
        type="button"
        onClick={() => toggleWishlist(product.id)}
        className={cn(
          "focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border transition duration-300 hover:-translate-y-0.5",
          wished
            ? "border-jewel-ruby bg-jewel-ruby text-white"
            : "border-ink-200 bg-white text-ink-700 hover:border-jewel-ruby hover:text-jewel-ruby dark:border-white/15 dark:bg-white/5 dark:text-white"
        )}
        aria-label={
          wished
            ? `Remove ${product.name} from wishlist`
            : `Add ${product.name} to wishlist`
        }
      >
        <Heart className={cn("h-4 w-4", wished && "fill-current")} />
      </button>
    </div>
  );
}
