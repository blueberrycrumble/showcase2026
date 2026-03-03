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
    <div className="group flex flex-col gap-8 cursor-pointer" onClick={() => onClick(product)}>
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#EBE7DE]">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        
        {/* Minimal indicator */}
        <div className="absolute top-6 right-6">
          <div className="w-10 h-10 rounded-full border border-[#2C2A26]/20 flex items-center justify-center group-hover:bg-[#2C2A26] group-hover:border-[#2C2A26] transition-all duration-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-[#2C2A26] group-hover:text-[#F5F2EB] transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="max-w-md">
          <h3 className="text-4xl md:text-5xl font-serif font-medium text-[#2C2A26] mb-4 leading-none tracking-tight group-hover:opacity-60 transition-opacity">
            {product.name}
          </h3>
          <p className="text-xs font-bold text-[#A8A29E] uppercase tracking-[0.3em]">{product.category}</p>
        </div>
        <div className="pt-2">
          <span className="text-xl font-serif text-[#2C2A26]">${product.price}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
