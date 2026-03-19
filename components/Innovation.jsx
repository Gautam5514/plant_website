import React from 'react';
import Image from 'next/image';

export default function Innovation() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-16 bg-[#f7f8f6] rounded-[2.5rem] my-16 shadow-sm border border-gray-100/50">
      
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-8 px-2">
        <h2 className="text-4xl md:text-[2.75rem] font-bold text-[#333333] tracking-tight leading-tight">
          Powered by Innovation
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed max-w-[420px] pt-2">
          Fast, reliable, and cost-effective logistics solutions tailored to your business — from local deliveries to global freight forwarding.
        </p>
      </div>

      {/* Grid Area */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Card 1: AI & Machine Learning */}
        <div className="md:col-span-2 relative h-[450px] w-full rounded-[2rem] overflow-hidden group shadow-md cursor-pointer">
          <Image 
            src="/images/innovation_ai.png" 
            layout="fill" 
            objectFit="cover" 
            alt="AI & Machine Learning" 
            className="transition-transform duration-1000 group-hover:scale-[1.03]"
          />
          {/* Dark gradient for text visibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
          
          <div className="absolute bottom-8 left-8 right-8 z-10 flex flex-col items-start">
            <h3 className="text-3xl md:text-[2rem] font-bold text-white mb-6">AI & Machine Learning</h3>
            
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-3 bg-white text-gray-900 pl-4 pr-1.5 py-1.5 rounded-full text-[11px] font-bold tracking-wide hover:bg-gray-100 transition shadow-sm">
                JOIN OUR TEAM
                <span className="w-7 h-7 bg-black rounded-full flex items-center justify-center text-white">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
                  </svg>
                </span>
              </button>
              
              <button className="px-6 py-2.5 bg-transparent border border-white/50 text-white rounded-full text-[13px] font-medium hover:bg-white/10 transition backdrop-blur-sm">
                Discover
              </button>
            </div>
          </div>
        </div>

        {/* Card 2: Farm Management Software */}
        <div className="md:col-span-1 relative h-[450px] w-full rounded-[2rem] overflow-hidden group shadow-md cursor-pointer">
          <Image 
            src="/images/innovation_vertical.png" 
            layout="fill" 
            objectFit="cover" 
            alt="Farm Management Software" 
            className="transition-transform duration-1000 group-hover:scale-[1.03]"
          />
          
          <div className="absolute top-4 right-4 w-10 h-10 bg-[#5d7c38] rounded-full flex items-center justify-center text-white shadow-md hover:bg-[#4a632d] transition z-10">
             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
             </svg>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent flex items-end p-6 z-10 pointer-events-none">
            <h3 className="font-bold text-gray-900 text-lg leading-tight w-[80%]">
              Farm Management<br />Software
            </h3>
          </div>
        </div>

        {/* Card 3: Smart Irrigation Solution */}
        <div className="md:col-span-1 relative h-[450px] w-full rounded-[2rem] overflow-hidden group shadow-md cursor-pointer">
          <Image 
            src="/images/innovation_drone.png" 
            layout="fill" 
            objectFit="cover" 
            alt="Smart Irrigation Solution" 
            className="transition-transform duration-1000 group-hover:scale-[1.03]"
          />
          
          <div className="absolute top-4 right-4 w-10 h-10 bg-[#5d7c38] rounded-full flex items-center justify-center text-white shadow-md hover:bg-[#4a632d] transition z-10">
             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
             </svg>
          </div>

          <div className="absolute inset-x-4 bottom-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-5 z-10 shadow-lg">
            <h3 className="text-white font-medium text-sm leading-relaxed">
              Smart Irrigation<br />Solution
            </h3>
          </div>
        </div>

      </div>
    </section>
  );
}
