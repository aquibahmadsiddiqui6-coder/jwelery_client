import Link from "next/link";
import { Gem } from "lucide-react";

export default function NotFound() {
  return (
    <main className="container-shell py-24">
      <div className="mx-auto max-w-2xl rounded-lg border border-ink-200 bg-white/82 p-10 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
        <Gem className="mx-auto h-12 w-12 text-jewel-gold" />
        <h1 className="mt-5 font-display text-5xl text-ink-950 dark:text-white">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-ink-500 dark:text-ink-200">
          The piece or page you are looking for is no longer in this collection.
        </p>
        <Link href="/products" className="button-primary mt-7">
          Return to shop
        </Link>
      </div>
    </main>
  );
}
