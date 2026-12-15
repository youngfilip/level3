import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { StoreContextValue } from "./storeContextValue";

const CART_STORAGE_KEY = "shopping-cart";

const readStoredCart = () => {
  try {
    const storedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    return Array.isArray(storedCart) ? storedCart : [];
  } catch {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  }
};

export const StoreProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState(readStoredCart);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const productKey = `${product.source}-${product.id}`;
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.key === productKey);
      if (existingProduct) {
        return currentCart.map((item) =>
          item.key === productKey ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...currentCart, { ...product, key: productKey, quantity: 1 }];
    });
    toast.success(`${product.title} added to cart`);
  };

  const updateQuantity = (productKey, quantity) => {
    setCart((currentCart) =>
      quantity < 1
        ? currentCart.filter((item) => item.key !== productKey)
        : currentCart.map((item) =>
          item.key === productKey ? { ...item, quantity } : item,
        ),
    );
  };

  const removeFromCart = (productKey) => {
    setCart((currentCart) => currentCart.filter((item) => item.key !== productKey));
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <StoreContextValue.Provider
      value={{ searchTerm, setSearchTerm, cart, cartCount, addToCart, updateQuantity, removeFromCart }}
    >
      {children}
    </StoreContextValue.Provider>
  );
};

