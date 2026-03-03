/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="group relative cursor-pointer overflow-hidden bg-[#EBE7DE] aspect-[2/3]" onClick={() => onClick(product)}>
      <img 
        src={product.imageUrl} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
      />
      
      {/* Overlay Content - Always visible with subtle gradient for readability */}
      <div className="absolute inset-0 bg-black/20 flex items-center justify-center p-[20%]">
        <h3 className="text-2xl md:text-3xl font-serif text-[#F5F2EB] text-center leading-tight break-words">
          {product.name}
        </h3>
      </div>

      {/* Category Tag */}
      <div className="absolute top-6 right-6">
        <div className="px-4 py-2 rounded-full border border-[#2C2A26]/20 bg-[#F5F2EB]/80 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#2C2A26] group-hover:border-[#2C2A26] transition-all duration-500">
          <span className="text-[10px] font-bold text-[#2C2A26] group-hover:text-[#F5F2EB] uppercase tracking-[0.2em] transition-colors">
            {product.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
