"use client";

import { useState, useEffect, useCallback } from "react";

const CART_STORAGE_KEY = "cyber_farm_cart_count";
const CART_EVENT_NAME = "cyber-farm-cart-updated";

export function useCart() {
  const [cartCount, setCartCount] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const saved = window.localStorage.getItem(CART_STORAGE_KEY);
        if (saved !== null) {
          const parsed = Number.parseInt(saved, 10);
          if (!Number.isNaN(parsed) && parsed >= 0) {
            setCartCount(parsed);
          }
        }
      } catch {
        // Ignore storage errors
      }
    };

    syncFromStorage();
    window.addEventListener(CART_EVENT_NAME, syncFromStorage);
    return () => window.removeEventListener(CART_EVENT_NAME, syncFromStorage);
  }, []);

  const addToCart = useCallback((quantity: number = 1, label?: string) => {
    setCartCount((prev) => {
      const next = prev + quantity;
      try {
        window.localStorage.setItem(CART_STORAGE_KEY, String(next));
        window.dispatchEvent(new Event(CART_EVENT_NAME));
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    if (label) {
      setToastMessage(`เพิ่ม "${label}" ลงตะกร้าแล้ว`);
      setTimeout(() => {
        setToastMessage(null);
      }, 2500);
    }
  }, []);

  return {
    cartCount,
    toastMessage,
    addToCart,
    clearToast: () => setToastMessage(null),
  };
}
