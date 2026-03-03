/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useMemo, useRef, useEffect } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import ProductCard from './ProductCard';

const categories = ['All', 'Audio', 'Wearable', 'Mobile', 'Home'];

interface ProductGridProps {
  onProductClick: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onProductClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    // Reset scroll position when category changes
    scrollContainer.scrollLeft = 0;

    let animationFrameId: number;
    const scroll = () => {
      if (scrollContainer.scrollWidth <= scrollContainer.clientWidth) return;

      // If we've scrolled past the first set of items, reset to start
      const halfWidth = scrollContainer.scrollWidth / 2;
      if (scrollContainer.scrollLeft >= halfWidth) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += 0.8;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [filteredProducts]);

  return (
    <section id="products" className="pt-12 pb-0 bg-[#F5F2EB] overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 mb-32">
        
        {/* Header Area - Bold & Editorial */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-[#A8A29E] mb-6 block">Curated Selection</span>
            <h1 className="text-6xl md:text-9xl font-serif text-[#2C2A26] leading-[0.9] tracking-tighter">
              The <br/> Collection
            </h1>
          </div>
          
          {/* Minimal Filter */}
          <div className="flex flex-wrap gap-8 md:gap-12 pb-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs uppercase tracking-[0.2em] font-bold pb-2 border-b-2 transition-all duration-500 ${
                  activeCategory === cat 
                    ? 'border-[#2C2A26] text-[#2C2A26]' 
                    : 'border-transparent text-[#A8A29E] hover:text-[#2C2A26]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Container - Full Bleed Feel */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto no-scrollbar gap-12 px-6 md:px-12 pb-12 cursor-grab active:cursor-grabbing"
        style={{ scrollBehavior: 'auto' }}
      >
        {filteredProducts.map(product => (
          <div key={product.id} className="flex-none w-[80vw] md:w-[600px]">
            <ProductCard product={product} onClick={onProductClick} />
          </div>
        ))}
        {/* Duplicate items for a pseudo-infinite feel - only if we have items */}
        {filteredProducts.length > 0 && filteredProducts.map(product => (
          <div key={`${product.id}-dup`} className="flex-none w-[80vw] md:w-[600px]">
            <ProductCard product={product} onClick={onProductClick} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
