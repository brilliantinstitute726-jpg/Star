import React, { useState } from 'react';
import { X, Calendar, MapPin, Phone, User, Package, ChevronDown, Search } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CURRENCY_SYMBOL } from '../constants';
import { OrderStatus } from '../types';

export default function OrdersModal() {
  const { isOrdersOpen, setIsOrdersOpen, orders, isAdmin, updateOrderStatus } = useShop();
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOrdersOpen || !isAdmin) return null;

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'Accepted':
      case 'Shipped':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  // Filter orders based on search query
  const filteredOrders = orders.filter(order => 
    order.customer.phone.includes(searchQuery) || 
    order.customer.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-5xl h-[85vh] relative shadow-2xl flex flex-col rounded-sm">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-serif font-bold text-black">Incoming Orders ({orders.length})</h2>
          <button 
            onClick={() => setIsOrdersOpen(false)} 
            className="text-gray-400 hover:text-black transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search Bar */}
        <div className="px-6 py-4 bg-white border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text"
              placeholder="Search by Mobile Number, Name, or Order ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-black text-sm transition-colors"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <Package size={48} className="mb-4 opacity-20" />
              <p className="text-sm font-bold uppercase tracking-widest">
                {searchQuery ? 'No orders match your search.' : 'No orders received yet.'}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredOrders.map((order) => (
                <div key={order.id} className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden">
                  
                  {/* Order Header */}
                  <div className="bg-gray-100 px-6 py-4 border-b border-gray-200 flex flex-wrap gap-4 justify-between items-center">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block">Order ID</span>
                      <span className="text-sm font-bold text-black">{order.id}</span>
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block">Date</span>
                      <span className="text-sm text-gray-700">{new Date(order.date).toLocaleDateString()} {new Date(order.date).toLocaleTimeString()}</span>
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block">Total</span>
                      <span className="text-sm font-bold text-black">{CURRENCY_SYMBOL} {order.total.toLocaleString('en-IN')}</span>
                    </div>
                     <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-1">Status Action</span>
                      <div className="relative inline-block">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                          className={`appearance-none pl-3 pr-8 py-1 rounded text-[10px] font-bold uppercase tracking-widest border focus:outline-none cursor-pointer ${getStatusColor(order.status)}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Accepted">Accepted</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-600">
                          <ChevronDown size={12} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Customer Info */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-100 pb-2">Customer Details</h4>
                      <div className="space-y-3 text-sm text-gray-700">
                        <div className="flex items-center gap-3">
                          <User size={16} className="text-gray-400" />
                          <span className="font-bold">{order.customer.fullName}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone size={16} className="text-gray-400" />
                          <span className={`${searchQuery && order.customer.phone.includes(searchQuery) ? 'bg-yellow-100 font-bold' : ''}`}>{order.customer.phone}</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <MapPin size={16} className="text-gray-400 mt-1" />
                          <span>
                            {order.customer.address}, {order.customer.city} - {order.customer.zipCode}
                          </span>
                        </div>
                         <div className="ml-7 text-gray-500 text-xs mt-1">
                          Email: {order.customer.email}
                        </div>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-100 pb-2">Items Ordered</h4>
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex gap-4">
                            <img src={item.image} alt="" className="w-12 h-16 object-cover bg-gray-100" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-black line-clamp-1">{item.name}</p>
                              <p className="text-xs text-gray-500">Qty: {item.quantity} x {CURRENCY_SYMBOL} {item.price.toLocaleString('en-IN')}</p>
                            </div>
                            <div className="text-sm font-medium">
                              {CURRENCY_SYMBOL} {(item.price * item.quantity).toLocaleString('en-IN')}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}