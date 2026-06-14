import { createContext, useContext, useState } from "react";

// 1. Create the context
const CartContext = createContext();

// 2. Provider
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  // cartItems = [{ _id, name, price, image, quantity }, ...]

  // ── Add item or increase quantity ──
  const addToCart = (item) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i._id === item._id);
      if (exists) {
        return prev.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // ── Remove item or decrease quantity ──
  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i._id === id);
      if (exists?.quantity === 1) {
        return prev.filter((i) => i._id !== id);
      }
      return prev.map((i) =>
        i._id === id ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  // ── Delete item completely ──
  const deleteFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i._id !== id));
  };

  // ── Clear entire cart ──
  const clearCart = () => setCartItems([]);

  // ── Total count (badge number) ──
  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  // ── Total price ──
  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        deleteFromCart,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// 3. Custom hook
export function useCart() {
  return useContext(CartContext);
}
