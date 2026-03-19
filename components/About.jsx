'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const aboutText = "We are an agri-tech company dedicated to transforming traditional farming with modern solutions. Our mission is to empower farmers and agribusinesses through precision farming, AI-enabled tools, and sustainable practices that ensure higher yields, reduced costs, and environmental care.";

const floatingImages = [
  {
    // Magnifying glass on leaf
    src: 'https://images.unsplash.com/photo-1530836369250-ef71a3f5e4bf?q=80&w=400&auto=format&fit=crop',
    alt: 'Magnifying glass over a leaf',
    className:
      'left-[10%] top-[40%] h-16 w-24 -rotate-[12deg] sm:left-[22%] sm:top-[35%] sm:h-20 sm:w-28 lg:left-[28%] lg:top-[38%]',
  },
  {
    // Farmer with tablet
    src: 'https://images.unsplash.com/photo-1592982537447-6f2a6a0a0f08?q=80&w=400&auto=format&fit=crop',
    alt: 'Farmer using tablet in field',
    className:
      'right-[10%] top-[20%] h-16 w-24 rotate-[10deg] sm:right-[22%] sm:top-[15%] sm:h-20 sm:w-28 lg:right-[28%] lg:top-[12%]',
  },
];

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function About() {
  const sectionRef = useRef(null);
  const frameRef = useRef(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateProgress = () => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      
      // We want the effect to happen while the section is in the viewport
      const totalTravel = viewportHeight + rect.height;
      const travelled = viewportHeight - rect.top;
      
      // Add a slight padding so the animation finishes before scrolling past
      const nextProgress = clamp((travelled - viewportHeight * 0.2) / (totalTravel * 0.6), 0, 1);
      
      setProgress(nextProgress);
      frameRef.current = 0;
    };

    const requestTick = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(updateProgress);
    };

    requestTick(); // initial check
    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick);

    return () => {
      window.removeEventListener('scroll', requestTick);
      window.removeEventListener('resize', requestTick);
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const words = aboutText.split(' ');

  return (
    <section ref={sectionRef} className="relative w-full bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-10 overflow-hidden min-h-[500px] flex items-center justify-center">
      <div className="mx-auto w-full max-w-5xl relative">
        
        {/* Floating Images (Only visible on md+ to avoid blocking text on mobile) */}
        <div className="hidden sm:block absolute inset-0 pointer-events-none z-0">
          {floatingImages.map((image) => (
            <div
              key={image.alt}
              className={`absolute overflow-hidden rounded-xl border border-white bg-white p-1 shadow-lg transition-transform duration-700 ease-out ${image.className}`}
              style={{
                transform: `translateY(${(1 - progress) * 30}px) scale(${0.9 + progress * 0.1}) ${image.className.includes('rotate-[10deg]') ? 'rotate(10deg)' : 'rotate(-10deg)'}`,
                opacity: clamp(progress * 2, 0, 1),
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 112px, 144px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Word-by-Word Reveal Text */}
        <div className="relative z-10 text-center px-4 sm:px-12 md:px-20 mx-auto">
          <h2 className="text-[1.35rem] leading-[1.6] md:text-[1.75rem] md:leading-[1.7] lg:text-[2.15rem] lg:leading-[1.7] font-medium tracking-tight text-[#1a202c]">
            {words.map((word, index) => {
              // Calculate when this specific word should start highlighting
              const startPos = index / words.length;
              // Smooth transition window per word
              const wordProgress = clamp((progress - startPos) * 10, 0, 1);
              
              // Interpolate opacity from 0.25 (inactive) to 1 (active)
              const opacity = 0.25 + (wordProgress * 0.75);

              return (
                <span 
                  key={index} 
                  className="inline-block mr-[0.25em] transition-opacity duration-300"
                  style={{ color: `rgba(26, 32, 44, ${opacity})` }}
                >
                  {word}
                </span>
              );
            })}
          </h2>
        </div>

      </div>
    </section>
  );
}
