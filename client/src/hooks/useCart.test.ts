import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCart } from "./useCart";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

describe("useCart", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should initialize with empty cart", () => {
    const { result } = renderHook(() => useCart());
    
    // Wait for isLoaded to be true
    expect(result.current.cart).toEqual([]);
    expect(result.current.total).toBe(0);
    expect(result.current.itemCount).toBe(0);
  });

  it("should add item to cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart({
        id: 1,
        name: "Xiaomi Redmi Note 15",
        price: 899,
        image: "image.jpg",
        quantity: 1,
      });
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0]?.name).toBe("Xiaomi Redmi Note 15");
    expect(result.current.itemCount).toBe(1);
    expect(result.current.total).toBe(899);
  });

  it("should increase quantity when adding duplicate item", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart({
        id: 1,
        name: "Xiaomi Redmi Note 15",
        price: 899,
        image: "image.jpg",
        quantity: 1,
      });
    });

    act(() => {
      result.current.addToCart({
        id: 1,
        name: "Xiaomi Redmi Note 15",
        price: 899,
        image: "image.jpg",
        quantity: 1,
      });
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0]?.quantity).toBe(2);
    expect(result.current.itemCount).toBe(2);
    expect(result.current.total).toBe(1798);
  });

  it("should remove item from cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart({
        id: 1,
        name: "Xiaomi Redmi Note 15",
        price: 899,
        image: "image.jpg",
        quantity: 1,
      });
    });

    act(() => {
      result.current.removeFromCart(1);
    });

    expect(result.current.cart).toHaveLength(0);
    expect(result.current.total).toBe(0);
  });

  it("should update item quantity", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart({
        id: 1,
        name: "Xiaomi Redmi Note 15",
        price: 899,
        image: "image.jpg",
        quantity: 1,
      });
    });

    act(() => {
      result.current.updateQuantity(1, 3);
    });

    expect(result.current.cart[0]?.quantity).toBe(3);
    expect(result.current.total).toBe(2697);
  });

  it("should remove item when quantity is set to 0", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart({
        id: 1,
        name: "Xiaomi Redmi Note 15",
        price: 899,
        image: "image.jpg",
        quantity: 1,
      });
    });

    act(() => {
      result.current.updateQuantity(1, 0);
    });

    expect(result.current.cart).toHaveLength(0);
  });

  it("should clear cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart({
        id: 1,
        name: "Xiaomi Redmi Note 15",
        price: 899,
        image: "image.jpg",
        quantity: 1,
      });
      result.current.addToCart({
        id: 2,
        name: "Poco X7 Pro",
        price: 1299,
        image: "image2.jpg",
        quantity: 1,
      });
    });

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.cart).toHaveLength(0);
    expect(result.current.total).toBe(0);
  });

  it("should persist cart to localStorage", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart({
        id: 1,
        name: "Xiaomi Redmi Note 15",
        price: 899,
        image: "image.jpg",
        quantity: 2,
      });
    });

    const stored = localStorage.getItem("nstech_cart");
    expect(stored).toBeTruthy();
    const parsed = JSON.parse(stored!);
    expect(parsed).toHaveLength(1);
    expect(parsed[0]?.quantity).toBe(2);
  });
});
