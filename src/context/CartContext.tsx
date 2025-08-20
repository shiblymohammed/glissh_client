// In src/context/CartContext.tsx
'use client';

import { createContext, useState, useEffect, useCallback, ReactNode, useContext } from 'react';
import { Product } from '@/components/ProductCard';

// Define the shape of an item in the cart
export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

// Define the shape of the context's value
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  increaseQuantity: (itemId: string) => void;
  decreaseQuantity: (itemId: string) => void;
  clearCart: () => void; // New function to clear the cart
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Create the provider component that will wrap our app
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = window.localStorage.getItem('glissh_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error("Failed to parse cart from localStorage", error);
      }
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('glissh_cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Failed to save cart to localStorage", error);
    }
  }, [cartItems]);

  const addToCart = (productToAdd: Product & { selectedSize?: string }, quantity: number) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => 
        item.id === productToAdd.id && item.selectedSize === productToAdd.selectedSize
      );
      if (existingItem) {
        return prevItems.map(item =>
          item.id === productToAdd.id && item.selectedSize === productToAdd.selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { ...productToAdd, quantity }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const increaseQuantity = (itemId: string) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (itemId: string) => {
    setCartItems(prevItems =>
      prevItems
        .map(item =>
          item.id === itemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // --- NEW: Function to empty the cart after checkout ---
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart, // Expose the new function
      itemCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

// Create a custom hook for easy access to the cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
