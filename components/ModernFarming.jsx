import React from 'react';
import Image from 'next/image';

export default function ModernFarming() {
  return (
    <section className="relative w-full overflow-hidden bg-white/50 px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        
        {/* Header Section */}
        <div className="mb-16 flex flex-col justify-between items-start gap-6 md:flex-row md:items-end">
          <h2 className="text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#3a3a3a] sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem] max-w-lg">
            Smart Solutions for<br className="hidden md:block"/> Modern Farming
          </h2>
          <p className="max-w-[420px] text-sm leading-relaxed text-[#686868] sm:text-[15px] pb-2">
            From soil to harvest, our technology powers every step of agriculture. IoT sensors ensure water reduced waste.
          </p>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8 lg:gap-10">
          
          {/* Left Column: Vertical Image Card */}
          <div className="group relative h-[450px] w-full overflow-hidden rounded-[2.5rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-transform duration-700 hover:-translate-y-2 md:col-span-6 lg:h-[550px]">
            <Image 
              src="/images/solutions_woman.png" 
              layout="fill" 
              objectFit="cover" 
              alt="Woman agronomist working on laptop in crop field" 
              className="transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            />
            {/* Soft inner glow overlay */}
            <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-black/5"></div>
          </div>

          {/* Right Column: Stacked Layout */}
          <div className="flex flex-col md:col-span-6">
            
            {/* Top Horizontal Image Card */}
            <div className="group relative h-[250px] w-full overflow-hidden rounded-[2.5rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-transform duration-700 hover:-translate-y-2 lg:h-[300px]">
               <Image 
                  src="/images/solutions_robot.png" 
                  layout="fill" 
                  objectFit="cover" 
                  alt="Robotic arm operating in high-tech vertical farm" 
                  className="transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
               <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-black/5"></div>
            </div>
            
            {/* Bottom Content Area */}
            <div className="mt-8 flex flex-col justify-between flex-1 px-4 sm:px-2">
              <p className="max-w-[500px] text-[16px] leading-[1.8] text-[#555] sm:text-[17px]">
                AI-powered <span className="font-semibold text-[#3a3a3a]">crop monitoring</span> and data insights for optimal growth. IoT sensors ensure <span className="font-semibold text-[#3a3a3a]">water efficiency</span> and reduced <span className="font-semibold text-[#3a3a3a]">waste</span>. Monitor crops, analyze fields, and detect issues faster.
              </p>
              
              <div className="mt-10 sm:mt-12">
                <button className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-[#5b7f36] pl-7 pr-2 py-2 text-sm font-semibold tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-[#4d6a2e] hover:shadow-xl hover:-translate-y-1">
                  <span>JOIN OUR TEAM</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#5b7f36] transition-transform duration-500 group-hover:rotate-45">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
