import React, { useState } from 'react';
import { Menu, ShoppingBag, X, LogOut, ClipboardList, User } from 'lucide-react';
import { APP_NAME } from '../constants';
import { useShop } from '../context/ShopContext';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { userEmail, isAdmin, logout, cart, setIsCartOpen, setIsOrdersOpen, setLoginOpen } = useShop();

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      
      {/* Admin Bar - Only visible if logged in as Admin */}
      {isAdmin && (
        <div className="bg-black text-white text-[10px] font-bold uppercase tracking-widest py-1 text-center flex justify-center items-center gap-4">
          <span>Admin Mode • {userEmail}</span>
          <button 
            onClick={() => setIsOrdersOpen(true)}
            className="flex items-center gap-1 bg-white text-black px-2 py-0.5 rounded-sm text-[9px] hover:bg-gray-200"
          >
            <ClipboardList size={10} /> View Orders
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Mobile Menu Button (Left) */}
          <div className="flex items-center md:hidden">
             <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 -ml-2 text-gray-600 hover:text-black transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo (Center on mobile, Left on Desktop) */}
          <div className="flex-1 flex justify-center md:justify-start">
            <a href="#" className="text-xl md:text-2xl font-serif font-bold tracking-wider uppercase text-black">
              {APP_NAME}
            </a>
          </div>

          {/* Icons (Right) */}
          <div className="flex items-center space-x-2 md:space-x-4 flex-1 justify-end">
            
            {/* Login / User / Logout */}
            {userEmail ? (
              <button 
                onClick={logout}
                className="p-2 text-gray-600 hover:text-red-600 transition-colors hidden md:block"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            ) : (
              <button 
                onClick={() => setLoginOpen(true)}
                className="p-2 text-gray-600 hover:text-black transition-colors hidden md:block"
                title="Login"
              >
                <User size={20} />
              </button>
            )}

            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-gray-600 hover:text-black transition-colors relative"
            >
              <ShoppingBag size={20} />
              {cartItemCount > 0 && (
                <span className="absolute top-1 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-black rounded-full min-w-[18px]">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div 
        className={`md:hidden fixed inset-0 z-40 bg-white transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ top: '64px' }} // Below header
      >
        <div className="px-4 py-8 space-y-6 flex flex-col items-center justify-center h-full pb-32">
            <div className="w-full text-center space-y-6">
              
              {userEmail ? (
                <div className="space-y-6 flex flex-col items-center">
                  <p className="text-sm font-bold uppercase tracking-widest text-black">{userEmail}</p>
                   {isAdmin && (
                    <button 
                      onClick={() => { setIsOrdersOpen(true); setIsMobileMenuOpen(false); }}
                      className="w-full max-w-xs text-center border border-black text-black text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-white py-3 transition-colors"
                    >
                      View Orders
                    </button>
                  )}
                  <button 
                    onClick={logout} 
                    className="text-sm font-bold uppercase tracking-widest text-red-500 hover:text-red-700"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => { setLoginOpen(true); setIsMobileMenuOpen(false); }}
                  className="w-full max-w-xs text-center bg-black text-white text-sm font-bold uppercase tracking-widest hover:bg-gray-800 py-3 transition-colors"
                >
                  Login
                </button>
              )}
              
            </div>
        </div>
      </div>
    </header>
  );
}