import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your Luxe & Loom shopping cart."
};

export default function CartPage() {
  return <CartView />;
}
