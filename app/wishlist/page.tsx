import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist-view";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "View your saved Luxe & Loom jewelry favorites."
};

export default function WishlistPage() {
  return <WishlistView />;
}
