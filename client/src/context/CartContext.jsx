import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("foodexpress-cart"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("foodexpress-cart", JSON.stringify(cartItems));
    } catch {
      // The cart still works in memory when storage is unavailable.
    }
  }, [cartItems]);

  const addToCart = (food) => {
    setCartItems((items) => {
      if (!items.some((item) => item.id === food.id)) {
        return [...items, { ...food, quantity: 1 }];
      }
      return items.map((item) =>
        item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    });
  };

  const increaseQuantity = (id) => {
    setCartItems((items) => items.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQuantity = (id) => {
    setCartItems((items) => items.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
    ));
  };

  const removeFromCart = (id) => setCartItems((items) =>
    items.filter((item) => item.id !== id)
  );

  const clearCart = () => setCartItems([]);

  // Total Items

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total Price

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (

    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >

      {children}

    </CartContext.Provider>

  );

};

export const useCart = () => useContext(CartContext);