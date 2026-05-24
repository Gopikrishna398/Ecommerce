/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { allProducts } from "../data/mock.js";

const ShopContext = createContext(null);
const CART_KEY = "ecomm-cart";
const WISHLIST_KEY = "ecomm-wishlist";

const readStoredValue = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStoredValue(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStoredValue(WISHLIST_KEY, []));
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const cartItems = useMemo(
    () =>
      cart
        .map((entry) => {
          const product = allProducts.find((item) => item.id === entry.productId);
          if (!product) return null;
          return {
            ...product,
            quantity: entry.quantity,
            total: product.price * entry.quantity,
          };
        })
        .filter(Boolean),
    [cart],
  );

  const wishlistItems = useMemo(
    () => wishlist.map((productId) => allProducts.find((item) => item.id === productId)).filter(Boolean),
    [wishlist],
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.total, 0);
  const shipping = cartItems.length ? 0 : 0;
  const tax = Number((cartSubtotal * 0.08).toFixed(2));
  const grandTotal = cartSubtotal + shipping + tax;

  const addToCart = (productId, quantity = 1) => {
    const product = allProducts.find((item) => item.id === productId);
    if (!product) return;

    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.productId === productId);
      if (existingItem) {
        return currentCart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...currentCart, { productId, quantity }];
    });

    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (productId) => {
    const product = allProducts.find((item) => item.id === productId);
    setCart((currentCart) => currentCart.filter((item) => item.productId !== productId));
    if (product) toast.success(`${product.name} removed from cart`);
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    );
  };

  const toggleWishlist = (productId) => {
    const product = allProducts.find((item) => item.id === productId);
    setWishlist((currentWishlist) => {
      const exists = currentWishlist.includes(productId);
      if (exists) {
        if (product) toast.success(`${product.name} removed from wishlist`);
        return currentWishlist.filter((id) => id !== productId);
      }
      if (product) toast.success(`${product.name} saved to wishlist`);
      return [...currentWishlist, productId];
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const moveWishlistItemToCart = (productId) => {
    addToCart(productId, 1);
    setWishlist((currentWishlist) => currentWishlist.filter((id) => id !== productId));
  };

  const value = {
    cartItems,
    wishlistItems,
    cartCount,
    wishlistCount: wishlistItems.length,
    cartSubtotal,
    shipping,
    tax,
    grandTotal,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleWishlist,
    isWishlisted,
    moveWishlistItemToCart,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }
  return context;
}
