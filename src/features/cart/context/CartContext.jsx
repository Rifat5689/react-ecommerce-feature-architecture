import { createContext, useMemo, useState } from "react";
import { addItemToCart, removeItemFromCart } from "../api/cart.api";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => addItemToCart(prev, product));
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => removeItemFromCart(prev, id));
  };

  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
    }),
    [cartItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
