import type { Product } from "@prisma/client";

export type Category = "Rings" | "Necklaces" | "Earrings" | "Bracelets";





export type CartLine = {
  id?: string;
  productId: string;
  quantity: number;
  product?: Product;
};

export type CartEntry = CartLine & {
  product: Product;
};
