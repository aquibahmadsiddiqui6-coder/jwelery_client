import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gem, HandHeart, Leaf, Sparkles } from "lucide-react";
import { ProductImage } from "@/components/product-image";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Luxe & Loom, a modern fine jewelry atelier focused on refined materials and everyday heirlooms."
};

const values = [
  {
    icon: Gem,
    title: "Material clarity",
    copy: "Precious metals, luminous stones, and product details are selected for lasting beauty."
  },
  {
    icon: HandHeart,
    title: "Human touch",
    copy: "Each piece is designed around comfort, proportion, and the small rituals of daily wear."
  },
  {
    icon: Leaf,
    title: "Responsible choices",
    copy: "Recycled metals and lab-grown stones appear throughout the collection."
  }
];

export default function AboutPage() {
  return (
    <main>
      <section className="container-shell grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">About Luxe & Loom</p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-ink-950 md:text-6xl dark:text-white">
            Fine jewelry with a modern pulse
          </h1>
          <p className="mt-6 text-base leading-8 text-ink-600 dark:text-ink-100">
            Luxe & Loom is a concept jewelry atelier built around quiet luxury, wearable silhouettes, and pieces that can move between everyday polish and milestone moments.
          </p>
          <Link href="/products" className="button-primary mt-8">
            Explore the collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ProductImage
          src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1400&q=85"
          alt="Gold jewelry displayed in soft light"
          className="aspect-[5/4] rounded-lg shadow-lift"
          priority
        />
      </section>

      <section className="container-shell py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-lg border border-ink-200 bg-white/86 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne text-ink-950">
                <value.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-2xl text-ink-950 dark:text-white">
                {value.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-ink-500 dark:text-ink-200">
                {value.copy}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white/65 py-20 dark:bg-white/[0.03]">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Design Approach</p>
            <h2 className="mt-3 font-display text-4xl text-ink-950 md:text-5xl dark:text-white">
              Proportions first, ornament second
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-ink-600 dark:text-ink-100">
            <p>
              Every sample piece in this demo starts from a practical question: how should it feel on the body? The answer guides the height of a setting, the weight of a chain, the curve of a cuff, and the finish that makes a piece feel personal.
            </p>
            <p>
              The result is a storefront that feels editorial and commercial at once, with a catalog structure ready for real merchandising data later.
            </p>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="rounded-lg bg-ink-950 p-8 text-white shadow-lift md:p-10 dark:bg-black/35">
          <Sparkles className="h-6 w-6 text-champagne" />
          <h2 className="mt-5 max-w-3xl font-display text-4xl md:text-5xl">
            Built for jewelry discovery, wishlisting, and refined browsing.
          </h2>
          <Link href="/contact" className="button-secondary mt-8 border-white/30 bg-white/10 text-white hover:bg-white hover:text-ink-950">
            Contact concierge
          </Link>
        </div>
      </section>
    </main>
  );
}
