"use client";

import { useAuth } from "@clerk/nextjs";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import { products } from "@/lib/products";
import type { CartEntry, CartLine } from "@/lib/types";

type Theme = "light" | "dark";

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
updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

const CART_KEY = "luxe-loom-cart";
const WISHLIST_KEY = "luxe-loom-wishlist";
const THEME_KEY = "luxe-loom-theme";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function sanitizeCart(lines: CartLine[]) {
  return lines
    .filter((line) => products.some((product) => product.id === line.productId))
    .map((line) => ({
      productId: line.productId,
      quantity: Math.max(1, Math.min(99, Number(line.quantity) || 1))
    }));
}

function sanitizeWishlist(ids: string[]) {
  return ids.filter((id) => products.some((product) => product.id === id));
}

function mergeCartItems(stored: CartLine[], current: CartLine[]) {
  const merged = new Map<string, number>();

  for (const line of stored) {
    merged.set(line.productId, line.quantity);
  }

  for (const line of current) {
    merged.set(
      line.productId,
      Math.min(99, (merged.get(line.productId) ?? 0) + line.quantity)
    );
  }

  return Array.from(merged.entries()).map(([productId, quantity]) => ({
    productId,
    quantity
  }));
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_KEY) as Theme | null;
    const preferred: Theme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
    setTheme(stored === "light" || stored === "dark" ? stored : preferred);
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (ready) {
      window.localStorage.setItem(THEME_KEY, theme);
    }
  }, [ready, theme]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () =>
        setTheme((current) => (current === "light" ? "dark" : "light"))
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

function StoreProvider({ children }: { children: React.ReactNode }) {
  const { isSignedIn } = useAuth();

  const [cartItems, setCartItems] = useState<CartLine[]>([]);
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
  } catch (error) {
    console.error("Failed to load cart:", error);
  }
}, [isSignedIn]);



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
    const safeQuantity = Math.max(1, Math.min(99, quantity));

    // If signed in, save to database
    if (isSignedIn) {
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId,
            quantity: safeQuantity,
          }),
        });

        if (res.ok) {
          await fetchCart();
          return;
        }
      } catch (error) {
        console.error("Failed to save cart:", error);
      }
    }

    // Fallback to localStorage
    setCartItems((current) => {
      const existing = current.find(
        (line) => line.productId === productId
      );

      if (existing) {
        return current.map((line) =>
          line.productId === productId
            ? {
                ...line,
                quantity: Math.min(99, line.quantity + safeQuantity),
              }
            : line
        );
      }

      return [
        ...current,
        {
          productId,
          quantity: safeQuantity,
        },
      ];
    });
  },
  [isSignedIn, fetchCart]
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

  const cartEntries = useMemo<CartEntry[]>(
    () =>
      cartItems
        .map((line) => {
          const product = products.find((candidate) => candidate.id === line.productId);
          return product ? { ...line, product } : null;
        })
        .filter((entry): entry is CartEntry => Boolean(entry)),
    [cartItems]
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
