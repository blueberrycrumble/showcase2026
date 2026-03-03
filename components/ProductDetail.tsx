/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onInquiry: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onInquiry }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const sizes = ['S', 'M', 'L'];
  const showSizes = product.category === 'Wearable';

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const totalScrollable = rect.height - windowHeight;
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Phase 1: Reveal Headline (0 -> 0.3)
  const revealProgress = Math.max(0, Math.min(1, scrollProgress / 0.3));
  
  // Phase 2: Global Scroll Up (0.3 -> 0.7)
  const exitProgress = Math.max(0, Math.min(1, (scrollProgress - 0.3) / 0.4));
  
  // Phase 3: Info Card Rise (0.7 -> 1.0)
  const cardRiseProgress = Math.max(0, Math.min(1, (scrollProgress - 0.7) / 0.3));

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#F5F2EB]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Global Wrapper for Phase 2 Exit */}
        <div 
          className="relative w-full h-full"
          style={{ 
            transform: `translateY(${-exitProgress * 100}vh)`
          }}
        >
          {/* 1. Headline Section */}
          <div 
            className="absolute top-0 left-0 w-full h-[35vh] flex flex-col justify-end px-6 md:px-12 pb-16 z-0"
            style={{ 
              opacity: revealProgress,
              transform: `translateY(${(1 - revealProgress) * -20}px)`
            }}
          >
            <button 
              onClick={onBack}
              className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-8"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              Back to Collection
            </button>
            
            <div className="max-w-4xl">
              <h1 className="text-5xl md:text-8xl font-serif text-[#2C2A26] leading-[0.85] tracking-tighter">
                {product.name}
              </h1>
            </div>
          </div>

          {/* 2. Full-Screen Image Section */}
          <div 
            className="absolute left-0 w-full h-screen bg-[#EBE7DE] z-10"
            style={{ 
              top: 0,
              transform: `translateY(${revealProgress * 35}vh)`,
            }}
          >
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* 3. Overlapping Info Card */}
          <div 
            className="absolute left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] md:w-full max-w-2xl bg-[#F5F2EB] p-8 md:p-16 shadow-[0_50px_100px_rgba(0,0,0,0.15)] border border-[#D6D1C7]/30 z-20"
            style={{ 
              bottom: 0,
              transform: `translate(-50%, ${100 - (cardRiseProgress * 15)}vh)`,
              opacity: cardRiseProgress > 0 ? 1 : 0
            }}
          >
            <div className="flex flex-col gap-8">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-2 block">{product.category}</span>
                  <h2 className="text-3xl md:text-4xl font-serif text-[#2C2A26]">{product.name}</h2>
                </div>
                <span className="text-2xl font-serif text-[#2C2A26]">${product.price}</span>
              </div>

              <p className="text-[#5D5A53] leading-relaxed font-light text-lg">
                {product.longDescription || product.description}
              </p>

              {showSizes && (
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#2C2A26] mb-4">Select Size</span>
                  <div className="flex gap-3">
                    {sizes.map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-10 h-10 flex items-center justify-center border text-xs transition-all duration-300 ${
                          selectedSize === size 
                            ? 'border-[#2C2A26] bg-[#2C2A26] text-[#F5F2EB]' 
                            : 'border-[#D6D1C7] text-[#5D5A53] hover:border-[#2C2A26]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-6">
                <button 
                  onClick={onInquiry}
                  className="w-full py-5 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-xs font-bold hover:bg-[#433E38] transition-all duration-500"
                >
                  Inquire Now — ${product.price}
                </button>
                
                <ul className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs text-[#5D5A53] uppercase tracking-wider">
                      <span className="w-1 h-1 bg-[#2C2A26] rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
