import Link from "next/link";
import { Gem, Instagram, Mail, MapPin, Phone } from "lucide-react";
const categories = ["Rings", "Necklaces", "Earrings", "Bracelets"];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink-200/80 bg-white/70 dark:border-white/10 dark:bg-ink-950/70">
      <div className="container-shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="focus-ring inline-flex items-center gap-3 rounded-full">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink-950 text-champagne dark:bg-champagne dark:text-ink-950">
                <Gem className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl text-ink-950 dark:text-white">
                Luxe & Loom
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-ink-500 dark:text-ink-200">
              Fine jewelry shaped by modern restraint, rich materials, and a quiet sense of occasion.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition hover:border-jewel-gold hover:text-jewel-gold dark:border-white/15 dark:text-white"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="mailto:concierge@luxeandloom.example"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition hover:border-jewel-gold hover:text-jewel-gold dark:border-white/15 dark:text-white"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-ink-950 dark:text-white">
              Shop
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ink-500 dark:text-ink-200">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${category}`}
                    className="focus-ring rounded-sm transition hover:text-jewel-gold"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-ink-950 dark:text-white">
              Company
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ink-500 dark:text-ink-200">
              <li>
                <Link href="/about" className="focus-ring rounded-sm transition hover:text-jewel-gold">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="focus-ring rounded-sm transition hover:text-jewel-gold">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="focus-ring rounded-sm transition hover:text-jewel-gold">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="focus-ring rounded-sm transition hover:text-jewel-gold">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-ink-950 dark:text-white">
              Concierge
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-ink-500 dark:text-ink-200">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-jewel-gold" />
                <span>18 Mercer Street, New York, NY</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-jewel-gold" />
                <span>+1 (212) 555-0148</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-jewel-gold" />
                <span>concierge@luxeandloom.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-200 pt-6 text-sm text-ink-500 md:flex-row md:items-center md:justify-between dark:border-white/10 dark:text-ink-200">
          <p>© {new Date().getFullYear()} Luxe & Loom. All rights reserved.</p>
          <p>Crafted as a deploy-ready jewelry storefront demo.</p>
        </div>
      </div>
    </footer>
  );
}
