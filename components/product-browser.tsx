"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { categories } from "@/lib/products";
import type { Category, Product } from "@/lib/types";
import { cn } from "@/lib/utils";

type CategoryFilter = Category | "All";
type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const allFilters: CategoryFilter[] = ["All", ...categories];

function isCategoryFilter(value: string | null): value is CategoryFilter {
  return value === "All" || categories.some((category) => category === value);
}

export function ProductBrowser({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const initialCategory = searchParams.get("category");
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState<CategoryFilter>(
    isCategoryFilter(initialCategory) ? initialCategory : "All"
  );
  const [sort, setSort] = useState<SortOption>("featured");

  const syncUrl = (nextQuery: string, nextCategory: CategoryFilter) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    } else {
      params.delete("q");
    }

    if (nextCategory !== "All") {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    const suffix = params.toString();
    router.replace(suffix ? `${pathname}?${suffix}` : pathname, {
      scroll: false
    });
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matches = products.filter((product) => {
      const categoryMatch =
        category === "All" ? true : product.category === category;
      const searchMatch = normalizedQuery
        ? [
            product.name,
            product.category,
            product.description,
            product.materials,
            product.stone
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery)
        : true;

      return categoryMatch && searchMatch;
    });

    return [...matches].sort((a, b) => {
      if (sort === "price-asc") {
        return a.price - b.price;
      }
      if (sort === "price-desc") {
        return b.price - a.price;
      }
      if (sort === "rating") {
        return b.rating - a.rating;
      }
      return products.indexOf(a) - products.indexOf(b);
    });
  }, [category, products, query, sort]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    syncUrl("", "All");
  };

  return (
    <section className="container-shell py-12">
      <div className="grid gap-5 rounded-lg border border-ink-200 bg-white/86 p-4 shadow-sm md:grid-cols-[1fr_auto] md:items-center dark:border-white/10 dark:bg-white/[0.04]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              const nextQuery = event.target.value;
              setQuery(nextQuery);
              syncUrl(nextQuery, category);
            }}
            placeholder="Search rings, pearls, emeralds..."
            className="focus-ring h-12 w-full rounded-full border border-ink-200 bg-white pl-11 pr-4 text-sm text-ink-900 placeholder:text-ink-400 dark:border-white/10 dark:bg-ink-950 dark:text-white"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="inline-flex items-center gap-2 text-sm font-semibold text-ink-500 dark:text-ink-200">
            <SlidersHorizontal className="h-4 w-4" />
            Sort
          </label>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            className="focus-ring h-12 rounded-full border border-ink-200 bg-white px-4 text-sm font-semibold text-ink-900 dark:border-white/10 dark:bg-ink-950 dark:text-white"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {allFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => {
              setCategory(filter);
              syncUrl(query, filter);
            }}
            className={cn(
              "focus-ring rounded-full border px-4 py-2 text-sm font-semibold transition duration-300",
              category === filter
                ? "border-ink-950 bg-ink-950 text-white dark:border-champagne dark:bg-champagne dark:text-ink-950"
                : "border-ink-200 bg-white text-ink-600 hover:border-jewel-gold hover:text-jewel-gold dark:border-white/10 dark:bg-white/[0.04] dark:text-ink-100"
            )}
          >
            {filter}
          </button>
        ))}
        {category !== "All" || query ? (
          <button
            type="button"
            onClick={clearFilters}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-sm font-semibold text-ink-500 transition hover:text-jewel-ruby dark:text-ink-200"
          >
            <X className="h-4 w-4" />
            Clear
          </button>
        ) : null}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-ink-500 dark:text-ink-200">
          Showing {filteredProducts.length} of {products.length} pieces
        </p>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up opacity-0"
              style={{ animationDelay: `${Math.min(index * 45, 420)}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-lg border border-ink-200 bg-white/80 p-10 text-center dark:border-white/10 dark:bg-white/[0.04]">
          <h2 className="font-display text-3xl text-ink-950 dark:text-white">
            No pieces found
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-500 dark:text-ink-200">
            Try a different stone, material, or category to discover more of the collection.
          </p>
          <button type="button" onClick={clearFilters} className="button-primary mt-6">
            Reset collection
          </button>
        </div>
      )}
    </section>
  );
}
