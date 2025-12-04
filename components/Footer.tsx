import React from 'react';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { APP_NAME } from '../constants';
import { useShop } from '../context/ShopContext';

export default function Footer() {
  const { setLoginOpen, userEmail } = useShop();
  const whatsappNumber = "8949536974";
  const whatsappLink = `https://wa.me/91${whatsappNumber}`;

  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-center">
          
          {/* Brand Column */}
          <div className="col-span-1 text-center md:text-left">
            <h4 className="text-2xl font-serif font-bold text-black uppercase tracking-wider mb-4">{APP_NAME}</h4>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
              Redefining elegance for the modern era. Join us on our journey of style and sophistication.
            </p>
          </div>

          {/* Support / WhatsApp Column */}
          <div className="col-span-1 flex flex-col items-center md:items-end">
             <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">Customer Support</h4>
             <div className="flex flex-col gap-3 text-center md:text-right">
                <p className="text-gray-500 text-sm">Need help with an order or inquiry?</p>
                <a 
                  href={whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-bold hover:bg-[#128C7E] transition-colors"
                >
                  <MessageCircle size={20} />
                  Chat on WhatsApp
                </a>
                <p className="text-xs text-gray-400 mt-2 font-mono">+91 {whatsappNumber}</p>
             </div>
          </div>

        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <p className="text-xs text-gray-400">
              &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-6">
            <span className="text-gray-300 hover:text-black transition-colors cursor-pointer"><Instagram size={18} /></span>
            <span className="text-gray-300 hover:text-black transition-colors cursor-pointer"><Facebook size={18} /></span>
          </div>
        </div>
      </div>
    </footer>
  );
}