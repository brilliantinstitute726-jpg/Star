import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Order, CheckoutDetails, OrderStatus } from '../types';
import { PRODUCTS } from '../constants';

interface ShopContextType {
  products: Product[];
  isAdmin: boolean;
  userEmail: string;
  login: (email: string) => void;
  logout: () => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  isLoginOpen: boolean;
  setLoginOpen: (isOpen: boolean) => void;
  editingProduct: Product | null;
  setEditingProduct: (product: Product | null) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (isOpen: boolean) => void;
  cartTotal: number;

  // Orders
  orders: Order[];
  placeOrder: (details: CheckoutDetails) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  isOrdersOpen: boolean;
  setIsOrdersOpen: (isOpen: boolean) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [userEmail, setUserEmail] = useState<string>('');
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  // Initialize Data
  useEffect(() => {
    const storedProducts = localStorage.getItem('prao_products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(PRODUCTS);
    }

    const storedEmail = localStorage.getItem('prao_user_email');
    if (storedEmail) {
      setUserEmail(storedEmail);
    }

    const storedCart = localStorage.getItem('prao_cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }

    const storedOrders = localStorage.getItem('prao_orders');
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }
  }, []);

  // Persist Products
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('prao_products', JSON.stringify(products));
    }
  }, [products]);

  // Persist Cart
  useEffect(() => {
    localStorage.setItem('prao_cart', JSON.stringify(cart));
  }, [cart]);

  // Persist Orders
  useEffect(() => {
    localStorage.setItem('prao_orders', JSON.stringify(orders));
  }, [orders]);

  const login = (email: string) => {
    setUserEmail(email);
    localStorage.setItem('prao_user_email', email);
    setLoginOpen(false);
  };

  const logout = () => {
    setUserEmail('');
    localStorage.removeItem('prao_user_email'); 
    window.location.reload(); 
  };

  // Admin Check
  const isAdmin = userEmail === 'sbi275200@gmail.com';

  const addProduct = (product: Product) => {
    setProducts([...products, product]);
    setEditingProduct(null);
  };

  const updateProduct = (product: Product) => {
    setProducts(products.map((p) => (p.id === product.id ? product : p)));
    setEditingProduct(null);
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
    setEditingProduct(null);
  };

  // Cart Functions
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Order Functions
  const placeOrder = (details: CheckoutDetails) => {
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      customer: details,
      items: [...cart], // Copy current cart
      total: cartTotal,
      status: 'Pending'
    };
    
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        isAdmin,
        userEmail,
        login,
        logout,
        addProduct,
        updateProduct,
        deleteProduct,
        isLoginOpen,
        setLoginOpen,
        editingProduct,
        setEditingProduct,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        cartTotal,
        orders,
        placeOrder,
        updateOrderStatus,
        isOrdersOpen,
        setIsOrdersOpen
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};