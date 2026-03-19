import React from 'react';
import Image from 'next/image';

export default function Journey() {
  return (
    <section className="w-full bg-white px-5 py-24 sm:px-8 lg:px-12 flex flex-col items-center">
      <div className="mx-auto w-full max-w-7xl flex flex-col items-center lg:flex-row gap-16 lg:gap-20">
        
        {/* Left Column: Text Content */}
        <div className="flex-1 w-full max-w-xl self-center lg:self-start pt-4 lg:pt-12">
          
          {/* Top Tag */}
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[2px] w-12 bg-[#ff6b6b] rounded-full"></div>
            <span className="text-[#ff6b6b] text-xs font-bold uppercase tracking-[0.2em]">How It Works</span>
          </div>

          <h2 className="text-[2.5rem] font-bold leading-[1.15] text-[#1a202c] sm:text-[3rem] md:text-[3.5rem] tracking-tight mb-6">
            Start Your Smart Farming<br />Journey
          </h2>
          
          <p className="max-w-[450px] text-[15px] leading-[1.8] text-[#718096] mb-12 border-b border-gray-100 pb-12">
            Talk to our experts and discover how AgriTech solutions can transform your farm. Our team will confirm your booking via email within 24 hours.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-10">
            {/* Feature 1 */}
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 rounded-full bg-[#5b7f36] flex items-center justify-center text-white shadow-md">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                 </svg>
              </div>
              <h4 className="text-[17px] font-bold text-gray-900 tracking-tight">Transparent Pricing</h4>
              <p className="text-[#718096] text-[13px] leading-relaxed">
                Gain insights into areas where costs can be cut without compromising quality, and eliminate redundancies in supply chains, inventory, and staffing. Lower your operational costs and reinvest.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-[13px] font-bold text-gray-900 hover:text-[#5b7f36] transition mt-2">
                Learn More <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 rounded-full bg-[#5b7f36] flex items-center justify-center text-white shadow-md">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16m-10 8h.01M16 12h.01" />
                 </svg>
              </div>
              <h4 className="text-[17px] font-bold text-gray-900 tracking-tight">Precision Farming</h4>
              <p className="text-[#718096] text-[13px] leading-relaxed">
                Customize your reports by category, date, or amount, and gain clarity on where your money is going, so you can adjust your spending, optimize savings, and reach your financial goals faster.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-[13px] font-bold text-gray-900 hover:text-[#5b7f36] transition mt-2">
                Learn More <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>
          </div>

          <button className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-[#5b7f36] pl-7 pr-2 py-2 text-[13px] font-bold tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-[#4d6a2e] hover:shadow-xl hover:-translate-y-1">
            <span>JOIN OUR TEAM</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#5b7f36] transition-transform duration-500 group-hover:rotate-45">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
              </svg>
            </div>
          </button>
        </div>

        {/* Right Column: Image and Form */}
        <div className="flex-1 w-full relative h-[700px] lg:h-[800px] rounded-[2.5rem] overflow-hidden shadow-2xl group">
          <Image 
            src="/images/journey_field.png" 
            layout="fill" 
            objectFit="cover" 
            alt="Aerial view of green agricultural field" 
            className="transition-transform duration-[2s] ease-out group-hover:scale-105"
          />
          {/* Subtle overlay for depth */}
          <div className="absolute inset-0 bg-black/10 transition-opacity duration-700 group-hover:bg-black/20"></div>

          {/* Floating Booking Form Container with Glassmorphing outer border */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] sm:w-[85%] max-w-[420px] bg-white/30 backdrop-blur-md rounded-[2rem] p-3 sm:p-4 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border border-white/50">
            {/* Inner Solid White Form Card */}
            <div className="bg-white rounded-[1.5rem] p-6 sm:p-8 w-full shadow-inner">
              <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">Booking</h3>

              <form className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-gray-700">First Name</label>
                    <input 
                      type="text" 
                      placeholder="First Name" 
                      className="w-full bg-transparent border border-gray-200 rounded-xl px-4 py-3 text-[13px] focus:border-[#5b7f36] focus:ring-1 focus:ring-[#5b7f36] outline-none transition placeholder:text-gray-400"
                    />
                  </div>
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-gray-700">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Last Name" 
                      className="w-full bg-transparent border border-gray-200 rounded-xl px-4 py-3 text-[13px] focus:border-[#5b7f36] focus:ring-1 focus:ring-[#5b7f36] outline-none transition placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-gray-700">Email</label>
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="w-full bg-transparent border border-gray-200 rounded-xl px-4 py-3 text-[13px] focus:border-[#5b7f36] focus:ring-1 focus:ring-[#5b7f36] outline-none transition placeholder:text-gray-400"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-gray-700">Phone</label>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full bg-transparent border border-gray-200 rounded-xl px-4 py-3 text-[13px] focus:border-[#5b7f36] focus:ring-1 focus:ring-[#5b7f36] outline-none transition placeholder:text-gray-400"
                  />
                </div>

                <button 
                  type="button"
                  className="w-full bg-[#5b7f36] text-white py-3.5 rounded-xl text-[13px] font-bold tracking-wide mt-2 shadow-md hover:bg-[#4d6a2e] transition"
                >
                  Get Started
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
