"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export interface CartItem {
  productId: number;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  mode: "standard" | "group-buy" | "split-buy" | "gifting";
  groupId?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: "pending" | "confirmed" | "preparing" | "picked-up" | "in-transit" | "delivered";
  riderName?: string;
  riderPhone?: string;
  riderLocation?: { lat: number; lng: number };
  estimatedDelivery?: string;
  paymentMethod: string;
  address: string;
  createdAt: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  placeOrder: (address: string, paymentMethod: string) => Order;
  lastOrder: Order | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

let orderIdCounter = 1000;

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  const addToCart = useCallback((item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === item.productId && c.mode === item.mode);
      if (existing) {
        return prev.map((c) =>
          c.productId === item.productId && c.mode === item.mode
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prev) => prev.filter((c) => c.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((c) => c.productId !== productId));
    } else {
      setCart((prev) =>
        prev.map((c) => (c.productId === productId ? { ...c, quantity } : c))
      );
    }
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const placeOrder = useCallback((address: string, paymentMethod: string) => {
    const deliveryFee = cartTotal > 100 ? 0 : 5.99;
    const tax = cartTotal * 0.08;
    const total = cartTotal + deliveryFee + tax;
    const order: Order = {
      id: `ORD-${++orderIdCounter}`,
      items: [...cart],
      subtotal: cartTotal,
      deliveryFee,
      tax,
      total,
      status: "confirmed",
      riderName: "Alex Rider",
      riderPhone: "+1-555-0123",
      riderLocation: { lat: 40.7128, lng: -74.006 },
      estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      paymentMethod,
      address,
      createdAt: new Date().toISOString(),
    };
    setLastOrder(order);
    setCart([]);
    return order;
  }, [cart, cartTotal]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount, placeOrder, lastOrder }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
