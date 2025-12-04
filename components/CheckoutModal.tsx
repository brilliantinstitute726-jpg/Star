import React, { useState } from 'react';
import { X, CheckCircle, Banknote } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CheckoutDetails } from '../types';
import { CURRENCY_SYMBOL } from '../constants';

export default function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, cartTotal, placeOrder } = useShop();
  const [details, setDetails] = useState<CheckoutDetails>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'cod'
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  if (!isCheckoutOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Only Cash on Delivery
    setTimeout(() => {
        placeOrder(details);
        setOrderComplete(true);
        setIsProcessing(false);
    }, 1500);
  };

  if (orderComplete) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-white p-8 w-full max-w-md text-center shadow-2xl rounded-sm">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} />
          </div>
          <h2 className="text-2xl font-serif font-bold mb-2">Order Placed!</h2>
          <p className="text-gray-500 mb-6">Thank you, {details.fullName}. We have received your order request. You will pay cash upon delivery.</p>
          <button 
            onClick={() => {
              setOrderComplete(false);
              setIsCheckoutOpen(false);
            }}
            className="w-full bg-black text-white py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white w-full max-w-4xl relative shadow-2xl flex flex-col md:flex-row my-8 max-h-[90vh]">
        <button 
          onClick={() => setIsCheckoutOpen(false)} 
          className="absolute top-4 right-4 text-gray-400 hover:text-black z-10"
        >
          <X size={24} />
        </button>

        {/* Left: Form */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto">
          <h2 className="text-2xl font-serif font-bold mb-6">Cash on Delivery Checkout</h2>
          <form id="checkout-form" onSubmit={handlePayment} className="space-y-4">
            
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100 pb-2 mb-4">Shipping Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Full Name</label>
                <input required name="fullName" value={details.fullName} onChange={handleChange} type="text" className="w-full border border-gray-300 p-2 text-sm focus:border-black outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Phone</label>
                <input required name="phone" value={details.phone} onChange={handleChange} type="tel" className="w-full border border-gray-300 p-2 text-sm focus:border-black outline-none" placeholder="+91 9876543210" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Email</label>
              <input required name="email" value={details.email} onChange={handleChange} type="email" className="w-full border border-gray-300 p-2 text-sm focus:border-black outline-none" placeholder="john@example.com" />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Address</label>
              <input required name="address" value={details.address} onChange={handleChange} type="text" className="w-full border border-gray-300 p-2 text-sm focus:border-black outline-none" placeholder="123 Fashion St" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">City</label>
                <input required name="city" value={details.city} onChange={handleChange} type="text" className="w-full border border-gray-300 p-2 text-sm focus:border-black outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Zip Code</label>
                <input required name="zipCode" value={details.zipCode} onChange={handleChange} type="text" className="w-full border border-gray-300 p-2 text-sm focus:border-black outline-none" />
              </div>
            </div>

            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100 pb-2 mb-4 mt-8">Payment Method</h3>
            
            <div className="space-y-3">
              <label className={`flex items-center p-4 border border-black bg-gray-50 cursor-pointer`}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="cod" 
                  checked={true}
                  readOnly
                  className="accent-black w-4 h-4"
                />
                <div className="ml-4 flex items-center gap-2">
                  <Banknote size={20} />
                  <span className="font-medium text-sm">Cash on Delivery</span>
                </div>
              </label>
            </div>
          </form>
        </div>

        {/* Right: Order Summary */}
        <div className="w-full md:w-80 bg-gray-50 p-6 md:p-10 border-l border-gray-100">
           <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Order Summary</h3>
           
           <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
             {cart.map(item => (
               <div key={item.id} className="flex gap-3">
                 <img src={item.image} className="w-12 h-16 object-cover" alt="" />
                 <div className="flex-1">
                   <p className="text-xs font-bold text-gray-900 line-clamp-2">{item.name}</p>
                   <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                 </div>
                 <p className="text-xs font-medium">{CURRENCY_SYMBOL} {(item.price * item.quantity).toLocaleString('en-IN')}</p>
               </div>
             ))}
           </div>

           <div className="border-t border-gray-200 pt-4 space-y-2 text-sm text-gray-600">
             <div className="flex justify-between">
               <span>Subtotal</span>
               <span>{CURRENCY_SYMBOL} {cartTotal.toLocaleString('en-IN')}</span>
             </div>
             <div className="flex justify-between">
               <span>Shipping</span>
               <span>Free</span>
             </div>
             <div className="flex justify-between font-bold text-black text-base pt-2 border-t border-gray-200 mt-2">
               <span>Total</span>
               <span>{CURRENCY_SYMBOL} {cartTotal.toLocaleString('en-IN')}</span>
             </div>
           </div>

           <button 
            type="submit" 
            form="checkout-form"
            disabled={isProcessing}
            className={`w-full mt-8 bg-black text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors ${isProcessing ? 'opacity-75 cursor-not-allowed' : ''}`}
          >
            {isProcessing ? 'Processing Order...' : `Complete Order`}
          </button>
        </div>

      </div>
    </div>
  );
}
