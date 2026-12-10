"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface BespokeCartItem {
  id: string;
  createdAt: string;
  roomLabel: string;
  roomImageDataUrl: string;
  sofaStyle: string;
  sofaFabric: string;
  sofaColorHex: string;
  pillowStyle: string;
  pillowColorHex: string;
  tableStyle: string;
  lightStyle: string;
  estimatedPrice: string;
  monogramText?: string;
}

interface CartContextValue {
  items: BespokeCartItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<BespokeCartItem, "id" | "createdAt">) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "racraft_bespoke_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BespokeCartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage read errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore quota errors for large base64 previews
    }
  }, [items]);

  const addItem = (item: Omit<BespokeCartItem, "id" | "createdAt">) => {
    const entry: BespokeCartItem = {
      ...item,
      id: `item-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
    };
    setItems((prev) => [entry, ...prev]);
    setIsOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider
      value={{ items, isOpen, setIsOpen, addItem, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
