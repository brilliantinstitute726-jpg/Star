import React, { useState } from 'react';
import { Plus, Edit2 } from 'lucide-react';
import { Product } from '../types';
import { CURRENCY_SYMBOL } from '../constants';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { isAdmin, setEditingProduct, addToCart } = useShop();

  // Format price with commas for INR
  const formattedPrice = new Intl.NumberFormat('en-IN').format(product.price);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div 
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 mb-4 cursor-pointer">
        
        {/* Admin Edit Overlay */}
        {isAdmin && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setEditingProduct(product);
            }}
            className="absolute top-2 right-2 z-20 bg-black text-white p-2 rounded-full shadow-lg hover:bg-gray-800 transition-colors"
            title="Edit Product"
          >
            <Edit2 size={14} />
          </button>
        )}

        {/* Badge */}
        {product.isNew && (
          <span className="absolute top-2 left-2 z-10 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-black shadow-sm">
            New
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out ${isHovered ? 'scale-105' : 'scale-100'}`}
          loading="lazy"
        />

        {/* Overlay / Quick Add Button (Visible on hover for desktop, subtle on mobile) */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden md:block`}>
          <button 
            onClick={handleAddToCart}
            className="w-full bg-white text-black py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors shadow-lg flex items-center justify-center gap-2"
          >
             <Plus size={14} /> Add to Cart
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-grow text-center md:text-left">
        <h3 className="text-sm md:text-base font-medium text-gray-900 group-hover:text-gray-600 transition-colors cursor-pointer line-clamp-1 font-serif">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-gray-500 font-light">
          {CURRENCY_SYMBOL} {formattedPrice}
        </p>
      </div>
      
      {/* Mobile Add to Cart Button (Always visible on mobile) */}
      <button 
        onClick={handleAddToCart}
        className="mt-3 md:hidden w-full border border-gray-200 py-2 text-xs font-bold uppercase tracking-widest text-gray-900 active:bg-black active:text-white transition-colors"
      >
        Add to Cart
      </button>

    </div>
  );
};

export default ProductCard;