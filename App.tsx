import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import AdminModals from './components/AdminModals';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrdersModal from './components/OrdersModal';
import { ShopProvider } from './context/ShopContext';

export default function App() {
  return (
    <ShopProvider>
      <div className="min-h-screen bg-white text-gray-900 font-sans flex flex-col">
        <Header />
        <main className="flex-grow">
          <Hero />
          <ProductGrid />
        </main>
        <Footer />
        <AdminModals />
        <CartDrawer />
        <CheckoutModal />
        <OrdersModal />
      </div>
    </ShopProvider>
  );
}
