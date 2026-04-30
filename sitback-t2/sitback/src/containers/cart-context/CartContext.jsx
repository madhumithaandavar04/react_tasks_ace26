import { createContext, useContext, useState, useCallback, useMemo, memo } from 'react';
import { getFromStorage, saveToStorage } from '../../utils/helpers';
export const CartActionsContext = createContext();
export const CartStateContext = createContext();

export const CartProvider = memo(({ children }) => {
  const [cartItems, setCartItems] = useState(() => getFromStorage('sitback-cart', []));

  const addToCart = useCallback((product) => {

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      let updated;
      if (existing) {
        updated = prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updated = [...prev, { ...product, quantity: 1 }];
      }
      saveToStorage('sitback-cart', updated);
      return updated;
    });
  }, []);

  const increaseQuantity = useCallback((productId) => {
    setCartItems((prev) => {
      const updated = prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      );
      saveToStorage('sitback-cart', updated);
      return updated;
    });
  }, []);

  const decreaseQuantity = useCallback((productId) => {
    setCartItems((prev) => {
      const updated = prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
      saveToStorage('sitback-cart', updated);
      return updated;
    });
  }, []);

  const clearCart = useCallback(() => {
    saveToStorage('sitback-cart', []);
    setCartItems([]);
  }, []);

  const totalAmount = useMemo(() => cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  ), [cartItems]);
  const actions = useMemo(() => ({ addToCart, increaseQuantity, decreaseQuantity, clearCart }), [addToCart, increaseQuantity, decreaseQuantity, clearCart]);
  const value = useMemo(() => ({ cartItems, totalAmount }), [cartItems, totalAmount]);
  return (
    <CartStateContext.Provider value={value}>
      <CartActionsContext.Provider value={actions}>
        {children}
      </CartActionsContext.Provider>
    </CartStateContext.Provider>
  );
});

export default CartProvider;
