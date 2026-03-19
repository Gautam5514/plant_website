"use client";
import React, { useState } from 'react';
import Image from 'next/image';

const images = [
  '/images/eco_small.png',
  '/images/eco_large.png',
  '/images/eco_medium.png',
  '/images/solutions_woman.png',
  '/images/journey_field.png'
];

export default function EcoFriendly() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const getPositionStyles = (index) => {
    const pos = (index - currentIndex + images.length) % images.length;
    
    // Base fluid transition properties
    const base = {
      transition: 'all 0.9s cubic-bezier(0.25, 1, 0.5, 1)',
      position: 'absolute',
      borderRadius: '2rem',
      overflow: 'hidden',
      willChange: 'transform, left, top, width, height',
    };
    
    // Map absolute positions matching the mock precisely for a wide container scenario
    switch(pos) {
      case 0: // Small Left (bottom)
        return { ...base, left: '160px', top: '400px', width: '220px', height: '150px', opacity: 1, zIndex: 10, transform: 'scale(1)' };
      case 1: // Massive Center
        return { ...base, left: '420px', top: '0px', width: '380px', height: '560px', opacity: 1, zIndex: 20, transform: 'scale(1)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' };
      case 2: // Medium Right
        return { ...base, left: '830px', top: '150px', width: '210px', height: '360px', opacity: 1, zIndex: 10, transform: 'scale(1)' };
      case 3: // Hidden Incoming Right
        return { ...base, left: '1100px', top: '250px', width: '150px', height: '200px', opacity: 0, zIndex: 0, transform: 'scale(0.8)' };
      case 4: // Hidden Exiting Left
        return { ...base, left: '-50px', top: '430px', width: '150px', height: '100px', opacity: 0, zIndex: 0, transform: 'scale(0.8)' };
      default: 
        return { ...base, opacity: 0, pointerEvents: 'none', transform: 'scale(0.5)' };
    }
  };

  return (
    <section className="w-full bg-white py-24 mb-10 overflow-x-hidden min-h-[700px]">
      {/* 
        We use a relative container that's slightly shifted or bounded to 
        safely handle the absolute positioning of the staggered cards 
      */}
      <div className="max-w-[1100px] mx-auto relative h-[600px] w-full px-5 md:px-0">
        
        {/* Left Column Text Section Matches the Mock */}
        <div className="absolute top-[80px] left-0 md:left-2 w-[340px] z-30">
          <h4 className="text-[#849277] text-[13px] font-bold tracking-wide mb-4">Sustainable by Design</h4>
          <h2 className="text-[2.2rem] md:text-[2.5rem] font-bold text-[#2a2a2a] leading-[1.1] mb-6 tracking-tight">
            Eco-Friendly Designs,<br/>Timeless Quality
          </h2>
          <p className="text-gray-400 text-[14px] leading-relaxed max-w-[320px] font-medium">
            We care about quality — and the planet. Our furniture is made from responsibly beautiful furniture sourcedmaterials.
          </p>
        </div>

        {/* Navigation Arrows at bottom left, precisely below text and beside small image */}
        <div className="absolute bottom-5 left-0 md:left-2 z-30 flex gap-4">
          <button 
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-[#f4efe6] flex items-center justify-center text-gray-700 hover:bg-[#e8dcc8] transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button 
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-[#4a6b2c] flex items-center justify-center text-white hover:bg-[#385222] transition-colors shadow-md"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        {/* Animated Carousel Image Stack */}
        <div className="absolute inset-0 w-full h-full pointer-events-none hidden md:block">
          {images.map((src, index) => (
            <div 
              key={index}
              style={getPositionStyles(index)}
              className="pointer-events-auto"
            >
              <Image 
                src={src} 
                layout="fill" 
                objectFit="cover" 
                alt={`Eco Friendly Carousel Image ${index + 1}`}
                priority={index < 3}
                className="transition-transform duration-[1.5s] ease-out hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Mobile Fallback View (Since absolute positioning is rigid for wide screens) */}
        <div className="md:hidden pt-[320px] pb-10 flex flex-col gap-6 w-full">
           <div className="w-full h-[400px] rounded-[2rem] overflow-hidden relative">
              <Image src={images[currentIndex]} layout="fill" objectFit="cover" alt="Mobile View Active" />
           </div>
           <div className="flex justify-center gap-4">
              <button onClick={prevSlide} className="w-12 h-12 rounded-full bg-[#f4efe6] flex items-center justify-center"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg></button>
              <button onClick={nextSlide} className="w-12 h-12 rounded-full bg-[#4a6b2c] text-white flex items-center justify-center"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg></button>
           </div>
        </div>

      </div>
    </section>
  );
}
