import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Providers } from "@/app/providers";
import "./globals.css";

const siteUrl = "https://luxe-loom-jewelry.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Luxe & Loom | Fine Jewelry",
    template: "%s | Luxe & Loom"
  },
  description:
    "Premium jewelry e-commerce demo featuring rings, necklaces, earrings, and bracelets.",
  applicationName: "Luxe & Loom",
  keywords: [
    "fine jewelry",
    "rings",
    "necklaces",
    "earrings",
    "bracelets",
    "Next.js e-commerce"
  ],
  authors: [{ name: "Luxe & Loom" }],
  openGraph: {
    title: "Luxe & Loom | Fine Jewelry",
    description:
      "Shop refined rings, necklaces, earrings, and bracelets in a premium e-commerce demo.",
    url: siteUrl,
    siteName: "Luxe & Loom",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxe & Loom | Fine Jewelry",
    description:
      "A premium jewelry storefront built with Next.js, React, TypeScript, and Tailwind CSS."
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#07111f" }
  ]
};

const themeScript = `
  try {
    const stored = localStorage.getItem("luxe-loom-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch {}
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
  <ClerkProvider>
    <Providers>
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
    </Providers>
  </ClerkProvider>
</body>
    </html>
  );
}
