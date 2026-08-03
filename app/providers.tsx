"use client";

import { useAuth } from "@clerk/nextjs";
import type { Product } from "@prisma/client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type Theme = "light" | "dark";

export type CartLine = {
  productId: string;
  quantity: number;
};

export type CartEntry = CartLine & {
  product: Product;
};

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

type StoreContextValue = {
  cartItems: CartLine[];
  cartEntries: CartEntry[];
  wishlistIds: string[];

  cartCount: number;
  wishlistCount: number;
  subtotal: number;

  addToCart: (productId: string, quantity?: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (
    productId: string,
    quantity: number
  ) => Promise<void>;

  clearCart: () => Promise<void>;

  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

const CART_KEY = "luxe-loom-cart";
const WISHLIST_KEY = "luxe-loom-wishlist";
const THEME_KEY = "luxe-loom-theme";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function sanitizeCart(lines: CartLine[]) {
  return lines.map((line) => ({
    productId: line.productId,
    quantity: Math.max(1, Math.min(99, Number(line.quantity) || 1)),
  }));
}

function sanitizeWishlist(ids: string[]) {
  return ids;
}

function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY) as Theme | null;

    const preferred: Theme =
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

    setTheme(stored ?? preferred);
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    if (ready) {
      localStorage.setItem(THEME_KEY, theme);
    }
  }, [theme, ready]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () =>
        setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
function StoreProvider({ children }: { children: React.ReactNode }) {
  const { isSignedIn, userId } = useAuth();
  useEffect(() => {
  if (!isSignedIn || !userId) return;

  fetch("/api/sync-user", {
    method: "POST",
  }).catch((err) => {
    console.error("Failed to sync user:", err);
  });
}, [isSignedIn, userId]);

  const [cartItems, setCartItems] = useState<CartLine[]>([]);
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  const fetchCart = useCallback(async () => {
  if (!isSignedIn) return;

  try {
    const res = await fetch("/api/cart");

    if (!res.ok) return;

    const data = await res.json();

    setCartItems(
      data.map((item: any) => ({
        productId: item.productId,
        quantity: item.quantity,
      }))
    );

    setCartEntries(
      data.map((item: any) => ({
        productId: item.productId,
        quantity: item.quantity,
        product: item.product,
      }))
    );

  } catch (error) {
    console.error("Failed to load cart:", error);
  }
}, [isSignedIn]);
useEffect(() => {
  if (isSignedIn) {
    fetchCart();
  }
}, [isSignedIn, fetchCart]);



const mergeGuestCart = useCallback(async () => {
  if (!isSignedIn) return;

  const guestCart = sanitizeCart(readJson<CartLine[]>(CART_KEY, []));

  if (guestCart.length === 0) return;

  try {
    const res = await fetch("/api/cart/merge", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cartItems: guestCart,
      }),
    });

    if (res.ok) {
      localStorage.removeItem(CART_KEY);
      await fetchCart();
    }
  } catch (error) {
    console.error("Failed to merge guest cart:", error);
  }
}, [isSignedIn, fetchCart]);

useEffect(() => {
  if (isSignedIn) {
    mergeGuestCart();
  }
}, [isSignedIn, mergeGuestCart]);

 useEffect(() => {
  if (isSignedIn) return;

  const storedCart = sanitizeCart(readJson<CartLine[]>(CART_KEY, []));
  const storedWishlist = sanitizeWishlist(readJson<string[]>(WISHLIST_KEY, []));

  setCartItems(storedCart);
 setWishlistIds(storedWishlist);

  setReady(true);
}, [isSignedIn]);

  useEffect(() => {
  if (!ready || isSignedIn) return;

  window.localStorage.setItem(
    CART_KEY,
    JSON.stringify(cartItems)
  );
}, [cartItems, ready, isSignedIn]);
  useEffect(() => {
    if (ready) {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    }
  }, [ready, wishlistIds]);

const addToCart = useCallback(
  async (productId: string, quantity = 1) => {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          quantity,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to add to cart");
      }

      // Reload cart from database
      await fetchCart();
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  },
  [fetchCart]
);

  const removeFromCart = useCallback(
  async (productId: string) => {
    if (isSignedIn) {
      try {
        const res = await fetch(`/api/cart/${productId}`, {
          method: "DELETE",
        });

        if (res.ok) {
          await fetchCart();
          return;
        }
      } catch (error) {
        console.error("Failed to remove item:", error);
      }
    }

    setCartItems((current) =>
      current.filter((line) => line.productId !== productId)
    );
  },
  [isSignedIn, fetchCart]
);

  const updateQuantity = useCallback(
  async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const safeQuantity = Math.max(1, Math.min(99, quantity));

    if (isSignedIn) {
      try {
        const res = await fetch(`/api/cart/${productId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            quantity: safeQuantity,
          }),
        });

        if (res.ok) {
          await fetchCart();
          return;
        }
      } catch (error) {
        console.error("Failed to update quantity:", error);
      }
    }

    setCartItems((current) =>
      current.map((line) =>
        line.productId === productId
          ? {
              ...line,
              quantity: safeQuantity,
            }
          : line
      )
    );
  },
  [isSignedIn, fetchCart, removeFromCart]
);

  const clearCart = useCallback(async () => {
  if (isSignedIn) {
    try {
      const res = await fetch("/api/cart/clear", {
        method: "DELETE",
      });

      if (res.ok) {
        await fetchCart();
        return;
      }
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  }

  setCartItems([]);
}, [isSignedIn, fetchCart]);

  

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  
  const subtotal = useMemo(
    () =>
      cartEntries.reduce(
        (total, entry) => total + entry.product.price * entry.quantity,
        0
      ),
    [cartEntries]
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartEntries,
      wishlistIds,
      cartCount: cartItems.reduce((total, line) => total + line.quantity, 0),
      wishlistCount: wishlistIds.length,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted
    }),
    [
      addToCart,
      cartEntries,
      cartItems,
      clearCart,
      isWishlisted,
      removeFromCart,
      subtotal,
      toggleWishlist,
      updateQuantity,
      wishlistIds
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <StoreProvider>{children}</StoreProvider>
    </ThemeProvider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside Providers");
  }

  return context;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside Providers");
  }

  return context;
}
