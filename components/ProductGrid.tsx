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
        scrollContainer.scrollLeft += 2.4;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [filteredProducts]);

  return (
    <section id="products" className="pt-24 pb-0 bg-[#F5F2EB] overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 mb-20">
        
        {/* Header Area - Centered & Reduced */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#A8A29E] mb-4 block">Curated Selection</span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-tight tracking-tight">
            The Collection
          </h1>
        </div>
      </div>

      {/* Horizontal Scrollable Container - Full Bleed Feel */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto no-scrollbar gap-8 px-6 md:px-12 pb-12 cursor-grab active:cursor-grabbing"
        style={{ scrollBehavior: 'auto' }}
      >
        {PRODUCTS.map(product => (
          <div key={product.id} className="flex-none w-[70vw] md:w-[400px]">
            <ProductCard product={product} onClick={onProductClick} />
          </div>
        ))}
        {/* Duplicate items for a pseudo-infinite feel */}
        {PRODUCTS.length > 0 && PRODUCTS.map(product => (
          <div key={`${product.id}-dup`} className="flex-none w-[70vw] md:w-[400px]">
            <ProductCard product={product} onClick={onProductClick} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
