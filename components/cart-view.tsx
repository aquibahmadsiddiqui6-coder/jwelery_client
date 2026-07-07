"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/app/providers";
import { ProductImage } from "@/components/product-image";
import { formatCurrency } from "@/lib/utils";

export function CartView() {
  const { cartEntries, subtotal, updateQuantity, removeFromCart, clearCart } =
    useStore();
  const estimatedTax = subtotal * 0.06;
  const total = subtotal + estimatedTax;

  if (cartEntries.length === 0) {
    return (
      <section className="container-shell py-20">
        <div className="mx-auto max-w-2xl rounded-lg border border-ink-200 bg-white/82 p-10 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
          <ShoppingBag className="mx-auto h-12 w-12 text-jewel-gold" />
          <h1 className="mt-5 font-display text-4xl text-ink-950 dark:text-white">
            Your cart is empty
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-ink-500 dark:text-ink-200">
            Add a signature piece or keep browsing the full collection.
          </p>
          <Link href="/products" className="button-primary mt-7">
            Shop jewelry
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-shell py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Shopping Cart</p>
          <h1 className="mt-3 font-display text-5xl text-ink-950 dark:text-white">
            Your selected pieces
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="focus-ring inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink-500 transition hover:text-jewel-ruby dark:text-ink-200"
        >
          <Trash2 className="h-4 w-4" />
          Clear cart
        </button>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {cartEntries.map((entry) => (
            <article
              key={entry.productId}
              className="grid gap-4 rounded-lg border border-ink-200 bg-white/86 p-4 shadow-sm sm:grid-cols-[120px_1fr] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <Link href={`/products/${entry.product.slug}`} className="focus-ring rounded-md">
                <ProductImage
                  src={entry.product.image}
                  alt={entry.product.name}
                  className="aspect-square rounded-md"
                />
              </Link>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-jewel-gold">
                    {entry.product.category}
                  </p>
                  <Link
                    href={`/products/${entry.product.slug}`}
                    className="focus-ring mt-2 block rounded-sm font-display text-2xl text-ink-950 transition hover:text-jewel-emerald dark:text-white"
                  >
                    {entry.product.name}
                  </Link>
                  <p className="mt-2 text-sm text-ink-500 dark:text-ink-200">
                    {entry.product.materials}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                  <div className="inline-flex h-11 items-center rounded-full border border-ink-200 bg-white dark:border-white/10 dark:bg-white/5">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(entry.productId, entry.quantity - 1)
                      }
                      className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-bold">
                      {entry.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(entry.productId, entry.quantity + 1)
                      }
                      className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="min-w-24 text-right text-lg font-bold text-ink-950 dark:text-white">
                    {formatCurrency(entry.product.price * entry.quantity)}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(entry.productId)}
                    className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-400 transition hover:bg-jewel-ruby hover:text-white"
                    aria-label={`Remove ${entry.product.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit rounded-lg border border-ink-200 bg-white/86 p-6 shadow-lift dark:border-white/10 dark:bg-white/[0.04]">
          <h2 className="font-display text-3xl text-ink-950 dark:text-white">
            Order summary
          </h2>
          <dl className="mt-6 space-y-4 text-sm text-ink-500 dark:text-ink-200">
            <div className="flex justify-between gap-4">
              <dt>Subtotal</dt>
              <dd className="font-semibold text-ink-950 dark:text-white">
                {formatCurrency(subtotal)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Estimated tax</dt>
              <dd className="font-semibold text-ink-950 dark:text-white">
                {formatCurrency(estimatedTax)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Insured delivery</dt>
              <dd className="font-semibold text-jewel-emerald">Included</dd>
            </div>
          </dl>
          <div className="mt-6 flex justify-between border-t border-ink-200 pt-5 text-lg font-bold text-ink-950 dark:border-white/10 dark:text-white">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <button
            type="button"
            disabled
            className="mt-6 inline-flex w-full cursor-not-allowed items-center justify-center rounded-full bg-ink-300 px-5 py-3 text-sm font-semibold text-white dark:bg-white/15 dark:text-ink-200"
          >
            Checkout unavailable in demo
          </button>
          <Link href="/products" className="button-secondary mt-3 w-full">
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}
