"use client";

import {
  SignInButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  X
} from "lucide-react";
import { useState } from "react";
import { useStore, useTheme } from "@/app/providers";
const categories = ["Rings", "Necklaces", "Earrings", "Bracelets"];
import { cn } from "@/lib/utils";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

function CountBadge({ count }: { count: number }) {
  if (count === 0) {
    return null;
  }

  return (
    <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-jewel-ruby px-1 text-[10px] font-bold text-white">
      {count}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useStore();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  
  // ✅ Moved hook to the top of the component
  const { isSignedIn } = useUser(); 

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-pearl/88 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/86">
      <div className="container-shell">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="focus-ring flex min-w-fit items-center gap-3 rounded-full"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink-950 text-champagne shadow-glow dark:bg-champagne dark:text-ink-950">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-2xl text-ink-950 dark:text-white">
                Luxe & Loom
              </span>
              <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-ink-500 dark:text-ink-200">
                Fine Jewelry
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "focus-ring rounded-full px-4 py-2 text-sm font-semibold transition",
                  pathname === link.href ||
                    (link.href === "/products" && pathname.startsWith("/products"))
                    ? "bg-ink-950 text-white dark:bg-white dark:text-ink-950"
                    : "text-ink-600 hover:bg-ink-100 hover:text-ink-950 dark:text-ink-100 dark:hover:bg-white/10 dark:hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/products"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700"
              aria-label="Search products"
            >
              <Search className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <Link
              href="/wishlist"
              className="focus-ring relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700"
            >
              <Heart className="h-4 w-4" />
              <CountBadge count={wishlistCount} />
            </Link>

            <Link
              href="/cart"
              className="focus-ring relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-950 text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <CountBadge count={cartCount} />
            </Link>

            {/* ✅ Implemented Clerk Authentication UI */}
            <div className="ml-2 flex items-center justify-center">
              {isSignedIn ? (
                <UserButton />
              ) : (
                <SignInButton mode="modal">
                  <button className="focus-ring inline-flex h-11 items-center justify-center rounded-full bg-ink-950 px-5 text-sm font-semibold text-white transition hover:bg-ink-800 dark:bg-white dark:text-ink-950 dark:hover:bg-ink-100">
                    Sign In
                  </button>
                </SignInButton>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-900 lg:hidden dark:border-white/15 dark:bg-white/5 dark:text-white"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-ink-200 bg-pearl p-4 shadow-lift lg:hidden dark:border-white/10 dark:bg-ink-950">
          <nav className="container-shell grid gap-2" aria-label="Mobile navigation">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="focus-ring rounded-md px-4 py-3 text-base font-semibold text-ink-800 hover:bg-ink-100 dark:text-white dark:hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 py-2">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/products?category=${category}`}
                  onClick={closeMenu}
                  className="focus-ring rounded-md border border-ink-200 px-4 py-3 text-sm font-semibold text-ink-600 dark:border-white/10 dark:text-ink-100"
                >
                  {category}
                </Link>
              ))}
            </div>
            
            {/* ✅ Implemented Mobile Clerk Auth UI */}
            <div className="py-2">
               {isSignedIn ? (
                <div className="flex items-center gap-3 px-4 py-2">
                  <UserButton />
                  <span className="text-sm font-semibold text-ink-800 dark:text-white">Account Settings</span>
                </div>
              ) : (
                <SignInButton mode="modal">
                  <button className="w-full rounded-md bg-ink-950 py-3 text-sm font-semibold text-white dark:bg-white dark:text-ink-950">
                    Sign In
                  </button>
                </SignInButton>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="focus-ring inline-flex items-center justify-center rounded-md border border-ink-200 py-3 dark:border-white/10"
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </button>
              <Link
                href="/wishlist"
                onClick={closeMenu}
                className="focus-ring relative inline-flex items-center justify-center rounded-md border border-ink-200 py-3 dark:border-white/10"
                aria-label="Open wishlist"
              >
                <Heart className="h-5 w-5" />
                <CountBadge count={wishlistCount} />
              </Link>
              <Link
                href="/cart"
                onClick={closeMenu}
                className="focus-ring relative inline-flex items-center justify-center rounded-md bg-ink-950 py-3 text-white dark:bg-champagne dark:text-ink-950"
                aria-label="Open shopping cart"
              >
                <ShoppingBag className="h-5 w-5" />
                <CountBadge count={cartCount} />
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}