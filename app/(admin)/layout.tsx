import { ReactNode } from "react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-[#0b1220] text-white">

      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-[#111827]">

        <div className="p-6 border-b border-white/10">
          <h1 className="text-2xl font-bold">
            Luxe & Loom
          </h1>

          <p className="text-sm text-neutral-400">
            Admin Panel
          </p>
        </div>

        <nav className="flex flex-col p-4 gap-2">

          <Link
            href="/admin"
            className="rounded-lg px-4 py-3 hover:bg-white/10"
          >
            📊 Dashboard
          </Link>

          <Link
            href="/admin/products"
            className="rounded-lg px-4 py-3 hover:bg-white/10"
          >
            💎 Products
          </Link>

          <Link
            href="/admin/orders"
            className="rounded-lg px-4 py-3 hover:bg-white/10"
          >
            📦 Orders
          </Link>

          <Link
            href="/admin/customers"
            className="rounded-lg px-4 py-3 hover:bg-white/10"
          >
            👤 Customers
          </Link>

          <Link
            href="/admin/settings"
            className="rounded-lg px-4 py-3 hover:bg-white/10"
          >
            ⚙️ Settings
          </Link>

        </nav>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        {children}
      </main>

    </div>
  );
}