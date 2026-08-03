import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Diamond, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { CategoryShowcase } from "@/components/category-showcase";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { getAllProducts, getFeaturedProducts } from "@/lib/db";

export const metadata: Metadata = {
  title: "Fine Jewelry for Modern Heirlooms",
  description:
    "Discover premium rings, necklaces, earrings, and bracelets in the Luxe & Loom jewelry storefront."
};

const heroImage =
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1800&q=90";

const trustItems = [
  {
    icon: Diamond,
    title: "Responsibly sourced",
    copy: "Materials selected for traceability, durability, and refined finish."
  },
  {
    icon: Truck,
    title: "Insured delivery",
    copy: "Every order is packaged with care and protected in transit."
  },
  {
    icon: ShieldCheck,
    title: "Lifetime guidance",
    copy: "Care instructions and concierge support for long-term wear."
  }
];

export default async function HomePage()  {
   const products = await getAllProducts();
  const featuredProducts = await getFeaturedProducts();

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <ProductImage
            src={heroImage}
            alt="Diamond and gold jewelry arrangement"
            priority
            className="h-full min-h-[74vh] rounded-none"
            imageClassName="h-full min-h-[74vh]"
            fallbackClassName="min-h-[74vh]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/88 via-ink-950/52 to-ink-950/12" />
        </div>
        <div className="container-shell flex min-h-[74vh] items-center py-20">
          <div className="max-w-3xl animate-fade-up text-white">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-champagne backdrop-blur">
              <Sparkles className="h-4 w-4" />
              Fine jewelry atelier
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              Luxe & Loom
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/82 sm:text-lg">
              Modern heirlooms in gold, pearls, sapphires, and diamonds. Build your edit from refined everyday pieces to luminous occasion jewelry.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="button-primary">
                Shop collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className="button-secondary border-white/30 bg-white/10 text-white hover:bg-white hover:text-ink-950 dark:border-white/30">
                Our atelier
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell -mt-8 relative z-10">
        <div className="grid gap-3 rounded-lg border border-white/70 bg-white/90 p-4 shadow-lift backdrop-blur md:grid-cols-3 dark:border-white/10 dark:bg-ink-900/88">
          {trustItems.map((item) => (
            <div key={item.title} className="flex gap-4 rounded-md p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-champagne text-ink-950">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-semibold text-ink-950 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm leading-6 text-ink-500 dark:text-ink-200">
                  {item.copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CategoryShowcase />

      <section className="container-shell py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Featured Edit</p>
            <h2 className="mt-3 font-display text-4xl text-ink-950 md:text-5xl dark:text-white">
              Pieces with presence
            </h2>
          </div>
          <Link href="/products" className="button-secondary w-fit">
            Browse {products.length} pieces
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up opacity-0"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink-950 py-20 text-white dark:bg-black/30">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Atelier Notes</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Jewelry that feels considered from clasp to setting
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Hand-finished surfaces", "Comfortable daily proportions", "Gift-ready packaging", "Care-forward materials"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.06] p-5"
                >
                  <Sparkles className="h-5 w-5 text-champagne" />
                  <p className="mt-4 font-semibold">{item}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
