import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import { useShop } from '../context/ShopContext';
import { Plus, Search } from 'lucide-react';

export default function ProductGrid() {
  const { products, isAdmin, setEditingProduct } = useShop();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique categories from products
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [products]);

  // Filter products based on category AND search query
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddNew = () => {
    setEditingProduct({
      id: `new-${Date.now()}`,
      name: '',
      price: 0,
      image: '',
      link: '#',
      category: activeCategory !== 'All' ? activeCategory : '', // Auto-fill current category
      isNew: false
    });
  };

  return (
    <section id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      
      {/* Search and Category Control Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        
        {/* Category Filter Bar */}
        <div className="overflow-x-auto pb-2 custom-scrollbar flex-1">
          <div className="flex space-x-2 md:space-x-4 min-w-max px-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category as string)}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-full border ${
                  activeCategory === category 
                    ? 'bg-black text-white border-black' 
                    : 'bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-64 flex-shrink-0">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-black text-sm transition-colors"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        </div>
      </div>

      {/* Filter/Sort Header */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
        <span className="text-sm text-gray-500 uppercase tracking-wider">
          {filteredProducts.length} Products Found
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-16">
        
        {/* Admin Add New Card */}
        {isAdmin && (
          <div 
            onClick={handleAddNew}
            className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg aspect-[3/4] cursor-pointer hover:border-black hover:bg-gray-50 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors mb-4">
              <Plus size={24} />
            </div>
            <span className="text-sm font-bold uppercase tracking-widest text-gray-500 group-hover:text-black">Add Product</span>
            {activeCategory !== 'All' && (
               <span className="text-[10px] text-gray-400 mt-1">to {activeCategory}</span>
            )}
          </div>
        )}

        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {/* Empty State */}
      {filteredProducts.length === 0 && !isAdmin && (
        <div className="py-20 text-center">
          <p className="text-gray-400 text-sm">No products match your search.</p>
          <button 
            onClick={() => {setSearchQuery(''); setActiveCategory('All');}}
            className="mt-4 text-black border-b border-black text-xs font-bold uppercase tracking-widest pb-1"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Load More (Visual) - Only show if not filtering and have items */}
      {filteredProducts.length > 0 && !searchQuery && (
        <div className="mt-16 text-center">
          <button className="inline-block px-8 py-3 border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300">
            Load More
          </button>
        </div>
      )}
    </section>
  );
}