import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CURRENCY_SYMBOL } from '../constants';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, cartTotal, setIsCheckoutOpen } = useShop();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
        <div className="h-full w-full bg-white shadow-2xl flex flex-col animate-slide-in-right">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100">
            <h2 className="text-lg font-serif font-bold text-black uppercase tracking-wider">
              Shopping Cart ({cart.reduce((a, c) => a + c.quantity, 0)})
            </h2>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="text-gray-400 hover:text-black transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-400">
                <ShoppingBag size={48} className="opacity-20" />
                <p className="text-sm font-medium uppercase tracking-widest">Your cart is empty</p>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="mt-4 border-b border-black text-black text-xs font-bold uppercase tracking-widest pb-1"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <ul className="space-y-6">
                {cart.map((item) => (
                  <li key={item.id} className="flex gap-4">
                    <div className="h-24 w-20 flex-shrink-0 overflow-hidden border border-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3 className="font-serif line-clamp-2 pr-4"><a href="#">{item.name}</a></h3>
                        <p className="whitespace-nowrap font-light">{CURRENCY_SYMBOL} {item.price.toLocaleString('en-IN')}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                      
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <p className="text-gray-500">Qty {item.quantity}</p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="font-medium text-red-500 hover:text-red-700 flex items-center gap-1 text-xs uppercase tracking-wider"
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer / Checkout */}
          {cart.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-6 bg-gray-50">
              <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                <p className="uppercase tracking-widest text-sm font-bold">Subtotal</p>
                <p className="font-serif text-lg">{CURRENCY_SYMBOL} {cartTotal.toLocaleString('en-IN')}</p>
              </div>
              <p className="mt-0.5 text-xs text-gray-500 mb-6">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full flex items-center justify-center bg-black px-6 py-4 text-sm font-bold text-white shadow-sm hover:bg-gray-900 uppercase tracking-widest transition-colors"
                >
                  Checkout Now
                </button>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full flex items-center justify-center border border-gray-300 px-6 py-4 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-black uppercase tracking-widest transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}