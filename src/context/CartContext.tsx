"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

// Describe the information each cart item must contain
type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

//Describes the data and functions available throughout the app.
type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: Omit<CartItem, "quantity">) => void;
  increaseQuantity: (name: string) => void;
  decreaseQuantity: (name: string) => void;
  isLoaded: boolean;
};

//Creates the shared context.
const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("glowpoint-cart");

    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);

      const validCart = Array.isArray(parsedCart)
        ? parsedCart.filter(
            (item) =>
              typeof item.id === "string" &&
              item.id.length > 0 &&
              Number.isInteger(item.quantity) &&
              item.quantity > 0,
          )
        : [];

      setCartItems(validCart);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("glowpoint-cart", JSON.stringify(cartItems));
  }, [cartItems, isLoaded]);

  const increaseQuantity = (name: string) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.name === name ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQuantity = (name: string) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.name === name ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  //Makes cart information available to other components.
  const addToCart = (product: Omit<CartItem, "quantity">) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      console.log("New cart product:", product);
      return [...currentItems, { ...product, quantity: 1 }];
    });
  };
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        isLoaded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

//Allow any component tp access the cart.
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
