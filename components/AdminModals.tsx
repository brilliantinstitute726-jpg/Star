import React, { useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';

export default function AdminModals() {
  const { 
    isLoginOpen, 
    setLoginOpen, 
    login, 
    editingProduct, 
    setEditingProduct, 
    addProduct, 
    updateProduct, 
    deleteProduct,
    products 
  } = useShop();

  // --- Login State ---
  const [emailInput, setEmailInput] = useState('');

  // --- Edit Product State ---
  const [formData, setFormData] = useState<Product>({
    id: '',
    name: '',
    price: 0,
    image: '',
    link: '#',
    category: '',
    isNew: false
  });

  // Get unique categories for autocomplete
  const uniqueCategories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));

  useEffect(() => {
    if (editingProduct) {
      setFormData(editingProduct);
    } else {
      // Reset form for new product
      setFormData({
        id: `new-${Date.now()}`,
        name: '',
        price: 0,
        image: 'https://picsum.photos/seed/new/800/1000',
        link: '#',
        category: '',
        isNew: false
      });
    }
  }, [editingProduct]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(emailInput);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if updating existing or adding new
    const isExisting = products.some(p => p.id === formData.id);
    
    if (isExisting) {
      updateProduct(formData);
    } else {
      addProduct(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'price') {
      setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  if (!isLoginOpen && !editingProduct) return null;

  return (
    <>
      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 w-full max-w-md relative shadow-2xl">
            <button 
              onClick={() => setLoginOpen(false)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-serif font-bold mb-6 text-center">Member Login</h2>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black transition-colors"
                  placeholder="Enter your email"
                  required 
                />
              </div>
              <button type="submit" className="w-full bg-black text-white py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
                Sign In
              </button>
              <p className="text-center text-xs text-gray-400 mt-4">
                Don't have an account? Contact support.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-6 md:p-8 w-full max-w-2xl relative shadow-2xl max-h-[90vh] overflow-y-auto">
             <button 
              onClick={() => setEditingProduct(null)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              <X size={24} />
            </button>
            
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl md:text-2xl font-serif font-bold">
                 {products.some(p => p.id === formData.id) ? 'Edit Product' : 'Add New Product'}
              </h2>
              {products.some(p => p.id === formData.id) && (
                <button 
                  type="button"
                  onClick={() => deleteProduct(formData.id)}
                  className="text-red-500 hover:text-red-700 flex items-center gap-2 text-xs uppercase font-bold tracking-widest"
                >
                  <Trash2 size={16} /> Delete
                </button>
              )}
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Name</label>
                  <input 
                    name="name"
                    type="text" 
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Price (INR)</label>
                  <input 
                    name="price"
                    type="number" 
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black transition-colors"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Image URL</label>
                  <input 
                    name="image"
                    type="text" 
                    value={formData.image}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black transition-colors"
                    placeholder="https://..."
                    required
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Paste a URL for the product image.</p>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Category</label>
                  <input 
                    name="category"
                    type="text" 
                    value={formData.category}
                    onChange={handleChange}
                    list="category-options"
                    className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black transition-colors"
                    placeholder="e.g. Gowns, Jewelry..."
                  />
                  <datalist id="category-options">
                    {uniqueCategories.map(cat => (
                      <option key={cat as string} value={cat as string} />
                    ))}
                  </datalist>
                </div>
                 <div className="flex items-center">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input 
                      name="isNew"
                      type="checkbox" 
                      checked={formData.isNew || false}
                      onChange={handleChange}
                      className="w-5 h-5 text-black border-gray-300 focus:ring-black"
                    />
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-900">Mark as New Arrival</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 py-3 border border-gray-300 text-gray-600 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-black text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}