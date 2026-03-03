import React, { useRef, useState, useEffect } from 'react';

const galleryLayouts = [
  {
    title: "Materiality",
    desc: "Sourced from the raw elements of our planet."
  },
  {
    title: "Ecosystem",
    desc: "Designed to live in harmony with your space."
  },
  {
    title: "Tactility",
    desc: "A physical connection to the digital world."
  },
  {
    title: "Longevity",
    desc: "Built to endure, both in form and function."
  }
];

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress through the section
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - windowHeight)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="bg-[#D6D1C7]">
      {/* Horizontal Scroll Section - Increased height to allow "settling" */}
      <div ref={sectionRef} className="relative h-[300vh] bg-[#D6D1C7]">
        {/* Single Sticky Container for both Graphic and Text to prevent jittering */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          
          {/* Content Wrapper - Fixed at 50vh to minimize whitespace */}
          <div className="relative w-full h-[50vh] flex items-center">
            
            {/* Parallax Graphic (Background-ish) */}
            <div className="absolute inset-0 pointer-events-none z-0">
              <div className="h-full flex items-start justify-center px-6 md:px-24 pt-0">
                <div className="max-w-4xl w-full relative">
                  <div 
                    className="absolute top-0 left-0 opacity-30"
                    style={{ 
                      transform: `translate(0, -5%) rotate(${scrollProgress * 720}deg) scale(${0.3 + scrollProgress * 1.0})`,
                      filter: 'blur(1px)'
                    }}
                  >
                    <svg width="800" height="800" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="100" cy="100" r="80" stroke="#2C2A26" strokeWidth="0.2" strokeDasharray="2 2"/>
                      <circle cx="100" cy="100" r="60" stroke="#2C2A26" strokeWidth="0.1"/>
                      <path d="M100 10L110 90L190 100L110 110L100 190L90 110L10 100L90 90L100 10Z" stroke="#2C2A26" strokeWidth="0.1"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Horizontal Scroll Text Content */}
            <div className="relative w-full h-full overflow-hidden z-10">
              <div 
                className="flex will-change-transform h-full"
                style={{ 
                  // Finish horizontal scroll at 80% of the sticky duration
                  transform: `translateX(${-Math.min(1, scrollProgress / 0.8) * (galleryLayouts.length - 1) * 100}vw)` 
                }}
              >
                {galleryLayouts.map((item, i) => (
                  <div key={i} className="flex-none w-screen h-full flex items-center justify-center px-6 md:px-24">
                    <div className="max-w-4xl w-full">
                      <span className="text-xs font-bold uppercase tracking-[0.4em] text-[#5D5A53] mb-8 block">{item.title}</span>
                      <h3 className="text-5xl md:text-8xl font-serif text-[#2C2A26] mb-12 leading-tight">{item.desc}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Second Parallax Element - Moving faster for depth */}
          <div 
            className="absolute top-1/4 right-1/4 opacity-10 pointer-events-none"
            style={{ 
              transform: `translate(${scrollProgress * 200}px, ${scrollProgress * -100}px) rotate(${-scrollProgress * 180}deg)`,
            }}
          >
            <div className="w-64 h-64 rounded-full border border-[#2C2A26] border-dashed"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
