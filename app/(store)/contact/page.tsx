import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Luxe & Loom concierge for appointments, styling advice, and jewelry care questions."
};

export default function ContactPage() {
  return (
    <main>
      <section className="container-shell grid gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-ink-950 md:text-6xl dark:text-white">
            Speak with the concierge
          </h1>
          <p className="mt-6 text-base leading-8 text-ink-600 dark:text-ink-100">
            Book a private appointment, ask about a piece, or get guidance on sizing, styling, and care.
          </p>

          <div className="mt-8 grid gap-4">
            {[
              {
                icon: MapPin,
                label: "Visit",
                value: "18 Mercer Street, New York, NY"
              },
              {
                icon: Phone,
                label: "Call",
                value: "+1 (212) 555-0148"
              },
              {
                icon: Mail,
                label: "Email",
                value: "concierge@luxeandloom.example"
              }
            ].map((item) => (
              <div
                key={item.label}
                className="flex gap-4 rounded-lg border border-ink-200 bg-white/80 p-4 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-champagne text-ink-950">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-jewel-gold">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink-800 dark:text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}
