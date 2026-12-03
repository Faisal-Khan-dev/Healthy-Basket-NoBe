"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { PRODUCTS } from "@/data/products";

// ─────────────────────────────────────────────
//  Types
// ─────────────────────────────────────────────
export interface CartItem {
  id: string; // slug
  name: string;
  price: number;
  imageSrc: string;
  quantity: number;
  variant?: string;
}

interface CartState {
  items: CartItem[];
  isHydrated: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: Omit<CartItem, "quantity"> & { quantity?: number } }
  | { type: "REMOVE_ITEM"; payload: { id: string } }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] };

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  // For animation: a ref to the cart icon DOM element
  cartIconRef: React.RefObject<HTMLDivElement | null>;
  // Notify that an "add" just happened so the navbar can trigger the badge pulse
  lastAdded: string | null;
}

// ─────────────────────────────────────────────
//  Reducer
// ─────────────────────────────────────────────
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.id === action.payload.id);
      const qty = action.payload.quantity ?? 1;
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + qty }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          { ...action.payload, quantity: qty },
        ],
      };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
    case "UPDATE_QUANTITY":
      if (action.payload.quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload.id
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      };
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "LOAD_CART":
      return { items: action.payload, isHydrated: true };
    default:
      return state;
  }
}

// ─────────────────────────────────────────────
//  Context
// ─────────────────────────────────────────────
const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "hb_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isHydrated: false,
  });
  const cartIconRef = useRef<HTMLDivElement | null>(null);
  const [lastAdded, setLastAdded] = React.useState<string | null>(null);

  // Hydrate from localStorage on mount
  useEffect(() => {
    let restoredItems: CartItem[] = [];

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const parsedItems: unknown[] = parsed;
          restoredItems = parsedItems.flatMap((entry): CartItem[] => {
            if (
              typeof entry !== "object" ||
              entry === null ||
              !("id" in entry) ||
              typeof entry.id !== "string"
            ) {
              return [];
            }

            const product = PRODUCTS.find((item) => item.slug === entry.id);
            if (!product) return [];

            const quantity =
              "quantity" in entry &&
              typeof entry.quantity === "number" &&
              Number.isInteger(entry.quantity) &&
              entry.quantity > 0
                ? entry.quantity
                : 1;

            return [{
              id: product.slug,
              name: product.name,
              price: product.salePrice || product.originalPrice,
              imageSrc: product.images[0] || "/dry-fruits.jpg",
              quantity,
            }];
          });
        }
      }
    } catch {
      // ignore
    }

    dispatch({ type: "LOAD_CART", payload: restoredItems });
  }, []);

  // Persist to localStorage on every change
  useEffect(() => {
    if (!state.isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // ignore
    }
  }, [state.isHydrated, state.items]);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      dispatch({ type: "ADD_ITEM", payload: item });
      setLastAdded(item.id);
      // Clear the lastAdded flag after a short time so the animation can re-trigger
      setTimeout(() => setLastAdded(null), 1500);
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id } });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const totalItems = state.items.reduce((acc, i) => acc + i.quantity, 0);
  const totalPrice = state.items.reduce(
    (acc, i) => acc + i.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalItems,
        totalPrice,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        cartIconRef,
        lastAdded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
