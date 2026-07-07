export type Category = "Rings" | "Necklaces" | "Earrings" | "Bracelets";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  image: string;
  gallery: string[];
  badge?: string;
  description: string;
  details: string[];
  materials: string;
  stone: string;
  dimensions: string;
  care: string;
  accent: "emerald" | "sapphire" | "ruby" | "gold" | "rose";
  rating: number;
};

export type CartLine = {
  productId: string;
  quantity: number;
};

export type CartEntry = CartLine & {
  product: Product;
};
