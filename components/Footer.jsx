import React from 'react';
import Image from 'next/image';

export default function Footer() {
  return (
    <>
      {/* Banner Before Footer */}
      <section className="relative w-full h-[600px]">
        <Image 
          src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2670&auto=format&fit=crop" 
          layout="fill" 
          objectFit="cover" 
          alt="Wide agricultural field" 
          className="opacity-90"
        />
        <div className="absolute inset-0 bg-green-900/30"></div>
        
        {/* Decorative Hotspots */}
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-full max-w-7xl h-full relative">
               <div className="absolute top-[30%] left-[20%] w-12 h-12 border border-white/40 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
               </div>
               <div className="absolute top-[60%] left-[40%] w-12 h-12 border border-white/40 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
               </div>
               <div className="absolute top-[40%] right-[30%] w-12 h-12 border border-white/40 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/20">
                  <div className="text-white text-xs font-bold">●</div>
               </div>
           </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Actual Footer */}
      <footer className="w-full bg-white relative pt-10 pb-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 border-b border-gray-200 pb-12">
            
            {/* Logo and Intro */}
            <div className="flex-1 max-w-sm">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold text-gray-900">Agrivib</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Empowering farmers worldwide with intelligent tech solutions, maximizing yield while minimizing environmental impact.
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-16 text-sm">
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Navigation</h4>
                <ul className="flex flex-col gap-3 text-gray-500">
                  <li><a href="#" className="hover:text-green-600 transition">About Us</a></li>
                  <li><a href="#" className="hover:text-green-600 transition">Services</a></li>
                  <li><a href="#" className="hover:text-green-600 transition">Case Studies</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Product</h4>
                <ul className="flex flex-col gap-3 text-gray-500">
                  <li><a href="#" className="hover:text-green-600 transition">Features</a></li>
                  <li><a href="#" className="hover:text-green-600 transition">Pricing</a></li>
                  <li><a href="#" className="hover:text-green-600 transition">Integration</a></li>
                </ul>
              </div>
            </div>

            {/* Newsletter */}
            <div className="flex-1 max-w-sm w-full">
               <h4 className="font-bold text-gray-900 mb-4">Get the latest updates</h4>
               <div className="relative">
                 <input 
                   type="email" 
                   placeholder="Your email address" 
                   className="w-full bg-gray-50 border border-gray-200 rounded-full py-4 pl-6 pr-16 text-sm outline-none focus:border-green-500 transition" 
                 />
                 <button className="absolute right-2 top-2 bottom-2 w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white hover:bg-green-700 shadow-md">
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                 </button>
               </div>
            </div>

          </div>

          <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
            <p>Copyright @ 2026 Agrivib. All rights reserved.</p>
            <div className="flex gap-4">
               <a href="#" className="hover:text-gray-600">Privacy Policy</a>
               <a href="#" className="hover:text-gray-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
