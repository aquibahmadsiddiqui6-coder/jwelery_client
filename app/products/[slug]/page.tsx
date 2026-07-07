import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Star } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { ProductDetailActions } from "@/components/product-detail-actions";
import { ProductImage } from "@/components/product-image";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/products";
import { formatCurrency } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug
  }));
}

export async function generateMetadata({
  params
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found"
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | Luxe & Loom`,
      description: product.description,
      type: "website",
      images: [
        {
          url: product.image,
          alt: product.name
        }
      ]
    }
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.gallery,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: "Luxe & Loom"
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `/products/${product.slug}`
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: 48
    }
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="container-shell py-10">
        <Link
          href="/products"
          className="focus-ring inline-flex items-center gap-2 rounded-full text-sm font-semibold text-ink-500 transition hover:text-jewel-gold dark:text-ink-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to collection
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="grid gap-4 sm:grid-cols-[1fr_0.62fr]">
            <ProductImage
              src={product.gallery[0] ?? product.image}
              alt={product.name}
              priority
              className="aspect-[4/5] rounded-lg shadow-lift"
            />
            <div className="grid gap-4">
              {(product.gallery.length > 1 ? product.gallery.slice(1) : [product.image]).map(
                (image, index) => (
                  <ProductImage
                    key={image}
                    src={image}
                    alt={`${product.name} view ${index + 2}`}
                    className="aspect-square rounded-lg"
                  />
                )
              )}
              <div className="rounded-lg border border-ink-200 bg-white/86 p-5 dark:border-white/10 dark:bg-white/[0.04]">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-jewel-gold">
                  Materials
                </p>
                <p className="mt-3 text-sm leading-6 text-ink-600 dark:text-ink-100">
                  {product.materials} with {product.stone.toLowerCase()}.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-champagne px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ink-950">
                {product.category}
              </span>
              {product.badge ? (
                <span className="rounded-full border border-ink-200 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ink-600 dark:border-white/10 dark:text-ink-100">
                  {product.badge}
                </span>
              ) : null}
            </div>

            <h1 className="mt-5 font-display text-5xl leading-tight text-ink-950 md:text-6xl dark:text-white">
              {product.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-ink-950 dark:text-white">
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice ? (
                  <span className="text-lg text-ink-400 line-through dark:text-ink-500">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                ) : null}
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-ink-500 dark:text-ink-200">
                <Star className="h-4 w-4 fill-jewel-gold text-jewel-gold" />
                {product.rating.toFixed(1)}
              </span>
            </div>

            <p className="mt-6 text-base leading-8 text-ink-600 dark:text-ink-100">
              {product.description}
            </p>

            <ProductDetailActions product={product} />

            <div className="mt-8 grid gap-4 rounded-lg border border-ink-200 bg-white/76 p-5 dark:border-white/10 dark:bg-white/[0.04]">
              {product.details.map((detail) => (
                <div key={detail} className="flex gap-3 text-sm text-ink-600 dark:text-ink-100">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-jewel-emerald" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>

            <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
              {[
                ["Stone", product.stone],
                ["Dimensions", product.dimensions],
                ["Care", product.care],
                ["Material", product.materials]
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg border border-ink-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <dt className="font-bold uppercase tracking-[0.18em] text-ink-400">
                    {label}
                  </dt>
                  <dd className="mt-2 leading-6 text-ink-700 dark:text-ink-100">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Complete the edit</p>
            <h2 className="mt-3 font-display text-4xl text-ink-950 dark:text-white">
              More from {product.category}
            </h2>
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </section>
    </main>
  );
}
