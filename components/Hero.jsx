"use client";
import React, { useState } from 'react';
import Image from 'next/image';

const initialCards = [
  { id: 1, title: 'Smart Farm', label: 'Your Crop Data', time: '11:10', date: '06.1.2025', image: '/images/hero_leaf_magnify.png' },
  { id: 2, title: 'Soil Monitor', label: 'Moisture Levels', time: '14:20', date: '06.2.2025', image: '/images/eco_small.png' },
  { id: 3, title: 'Drone Scan', label: 'Field Analysis', time: '09:45', date: '06.3.2025', image: '/images/eco_large.png' }
];

const socialLinks = [
  {
    id: 'ig',
    label: 'Instagram',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.95 1.65a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
      </svg>
    ),
  },
  {
    id: 'in',
    label: 'LinkedIn',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5A1.98 1.98 0 1 0 5 7.46 1.98 1.98 0 0 0 4.98 3.5ZM3.5 8.75h2.96V20.5H3.5V8.75Zm5.22 0h2.84v1.6h.04c.4-.75 1.37-1.84 3.23-1.84 3.45 0 4.08 2.27 4.08 5.22v6.77h-2.96v-6c0-1.43-.03-3.27-1.99-3.27-2 0-2.3 1.56-2.3 3.17v6.1H8.72V8.75Z" />
      </svg>
    ),
  },
  {
    id: 'yt',
    label: 'YouTube',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19a2.97 2.97 0 0 0-2.09-2.1C17.66 4.6 12 4.6 12 4.6s-5.66 0-7.49.49a2.97 2.97 0 0 0-2.09 2.1c-.5 1.83-.5 5.64-.5 5.64s0 3.8.5 5.63a2.97 2.97 0 0 0 2.1 2.1c1.82.49 7.48.49 7.48.49s5.66 0 7.49-.49a2.97 2.97 0 0 0 2.09-2.1c.5-1.83.5-5.63.5-5.63s0-3.81-.5-5.64ZM9.97 16.3V9.36l6.1 3.47-6.1 3.47Z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const [cards, setCards] = useState(initialCards);

  const handleDismiss = (e) => {
    e.stopPropagation();
    setCards(prev => {
      const newStack = [...prev];
      const frontCard = newStack.shift(); 
      newStack.push(frontCard); 
      return newStack;
    });
  };

  return (
    <section className="relative mx-auto mt-6 h-[90vh] min-h-[680px] w-[96vw] max-w-[1400px] overflow-hidden rounded-[2.5rem]">
      {/* Background Image */}
      <Image 
        src="/images/hero_greenhouse.png" 
        layout="fill" 
        objectFit="cover" 
        alt="Farmers in greenhouse"
        priority
        className="opacity-95 object-top"
      />
      {/* Subtle overlay so text pops */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none"></div>

      {/* Main Content Area */}
      <div className="absolute inset-0 z-10 flex w-full flex-col justify-end px-6 pb-8 pt-24 sm:px-8 sm:pb-10 md:px-12 md:pb-12 md:pt-28 lg:px-10 lg:pb-6 lg:pt-32 xl:px-14 xl:pb-8">
        
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          
          {/* Left Hero Text Section */}
          <div className="flex max-w-3xl flex-col items-start lg:max-w-[44rem] lg:self-end">
            {/* Light Green Badge */}
            <div className="mb-9 flex cursor-pointer items-center gap-3 rounded-full bg-[#cdfc8e] px-4 py-2 text-xs font-bold text-[#4d6a2e] shadow-md transition hover:bg-[#bbf071]">
              Version 2.0 is here
              <span className="font-semibold text-[11px] opacity-80 flex items-center gap-1">Read more <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg></span>
            </div>

            {/* Title */}
            <h1 className="mb-7 text-[3.5rem] font-bold leading-[0.94] tracking-[-0.07em] text-white sm:text-[4.3rem] md:text-[5.2rem] lg:text-[5.4rem] xl:text-[6rem]">
              Sustainable <span className="ml-2 inline-flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white align-middle md:h-[68px] md:w-[68px]"><svg className="h-8 w-8 text-[#5b7f36]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22S4 16 4 9a8 8 0 1116 0c0 7-8 13-8 13zm0-18A6 6 0 006 9c0 4.6 4.3 9.4 6 11.2 1.7-1.8 6-6.6 6-11.2A6 6 0 0012 4z"/></svg></span><br/>
              Farming Through
              <br />
              <span className="italic font-semibold">Innovation</span>
            </h1>

            {/* Subtitle */}
            <p className="mb-10 max-w-[36rem] text-[15px] font-medium leading-relaxed text-white/90 sm:text-[17px] md:text-[18px]">
              Smart technology, data-driven insights, and eco-friendly solutions that help farmers grow more with less.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <button className="flex items-center gap-3 rounded-full bg-[#111] py-2.5 pl-6 pr-2 text-[13px] font-bold tracking-wide text-white shadow-lg transition hover:bg-black">
                GET STARTED
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
                  </svg>
                </span>
              </button>
              
              <button className="rounded-full border border-white/50 bg-white/10 px-8 py-3.5 text-[14px] font-medium text-white backdrop-blur-md transition hover:bg-white/20">
                Discover
              </button>
            </div>
          </div>

          {/* Right Floating Stacked Cards & Social Links */}
          <div className="flex flex-col items-end gap-7 self-end sm:gap-8 lg:translate-y-4 xl:translate-y-5">
            
            {/* The Interactive Stacked Deck */}
            <div className="perspective-1000 relative hidden h-[300px] w-[340px] md:block lg:h-[330px] lg:w-[360px]">
              {cards.map((card, index) => {
                const isFront = index === 0;
                
                // Visible deck offset logic (shift Up and Right)
                const style = {
                  transform: `translate(${index * 12}px, -${index * 22}px) scale(${1 - index * 0.05})`,
                  opacity: 1 - index * 0.25,
                  zIndex: cards.length - index,
                  filter: index > 0 ? `blur(${index * 1.5}px)` : 'none',
                };
                
                if (index > 2) return null;

                return (
                  <div 
                    key={card.id}
                    className={`absolute inset-0 rounded-[1.75rem] border border-white/60 bg-white/95 p-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isFront ? 'cursor-default' : 'cursor-pointer'}`}
                    style={style}
                    onClick={!isFront ? handleDismiss : undefined}
                  >
                    {/* Header Row */}
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-3">
                        {/* Fake Avatar */}
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#5b7f36] to-[#b3f36d] flex items-center justify-center text-white text-xs font-bold">
                          {card.title[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-900 text-[15px]">{card.title}</span>
                          <span className="text-[#5b7f36] text-[11px] font-semibold">{card.label}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        {isFront ? (
                          <button 
                            onClick={handleDismiss} 
                            className="bg-gray-100/50 hover:bg-gray-200 text-gray-800 rounded-full w-7 h-7 flex items-center justify-center transition focus:outline-none mb-1"
                            aria-label="Next card"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        ) : (
                          <span className="text-gray-400 text-[12px] font-bold block mb-1">{card.time}</span>
                        )}
                        {isFront && <span className="text-gray-400 text-[10px] font-medium block">{card.date}</span>}
                      </div>
                    </div>

                    {/* Main Card Image */}
                    <div className="relative h-[180px] w-full overflow-hidden rounded-[1.25rem] lg:h-[205px]">
                       <Image 
                         src={card.image} 
                         layout="fill" 
                         objectFit="cover" 
                         alt={card.title} 
                       />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {socialLinks.map((platform) => (
                <button
                  key={platform.id}
                  aria-label={platform.label}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white shadow-sm backdrop-blur-md transition hover:scale-105 hover:bg-white/40 lg:h-13 lg:w-13"
                >
                  {platform.icon}
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
