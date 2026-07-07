"use client";

import { Gem } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ProductImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
};

export function ProductImage({
  src,
  alt,
  priority = false,
  className,
  imageClassName,
  fallbackClassName
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-white via-champagne/35 to-ink-100 dark:from-ink-800 dark:via-ink-900 dark:to-ink-950",
        className
      )}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full object-cover transition duration-700 hover:scale-105",
            imageClassName
          )}
        />
      ) : (
        <div
          className={cn(
            "flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center text-ink-500 dark:text-ink-100",
            fallbackClassName
          )}
        >
          <Gem className="h-14 w-14 text-jewel-gold" strokeWidth={1.25} />
          <span className="font-display text-2xl text-ink-900 dark:text-white">
            {alt}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/12 via-transparent to-white/12 dark:from-ink-950/35" />
    </div>
  );
}
