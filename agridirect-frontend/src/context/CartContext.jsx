import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems]       = useState([]);
  const [selected, setSelected] = useState([]);

  const addItem = (product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
    setSelected((prev) =>
      prev.includes(product.id) ? prev : [...prev, product.id]
    );
  };

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
    setSelected((prev) => prev.filter((id) => id !== productId));
  };

  const updateQty = (productId, quantity) => {
    if (quantity <= 0) return removeItem(productId);
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  const toggleSelect = (productId) => {
    setSelected((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const selectAll   = () => setSelected(items.map((i) => i.product.id));
  const deselectAll = () => setSelected([]);

  const clearCart = () => { setItems([]); setSelected([]); };

  const selectedItems = items.filter((i) => selected.includes(i.product.id));
  const total  = selectedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const count  = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, selected, selectedItems,
      addItem, removeItem, updateQty,
      toggleSelect, selectAll, deselectAll,
      clearCart, total, count
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);