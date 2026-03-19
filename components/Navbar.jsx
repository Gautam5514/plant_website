import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const navLinks = [
    { name: 'Service', hasDropdown: true },
    { name: 'Agency', hasDropdown: true },
    { name: 'Case study', hasDropdown: true },
    { name: 'Resources', hasDropdown: true },
    { name: 'Contact', hasDropdown: false },
  ];

  return (
    <nav className="absolute top-10 left-0 right-0 z-50 px-8 md:px-16 flex justify-between items-center w-full max-w-[1400px] mx-auto pointer-events-none">
      
      {/* Logo */}
      <Link href="/" className="pointer-events-auto flex items-center gap-2 bg-white px-5 py-3.5 rounded-full shadow-md hover:shadow-lg transition">
        <div className="text-[#5b7f36] flex items-center justify-center">
            {/* Minimalist Leaf Hand Icon */}
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
               <path d="M12 22S4 16 4 9a8 8 0 1116 0c0 7-8 13-8 13zm0-18A6 6 0 006 9c0 4.6 4.3 9.4 6 11.2 1.7-1.8 6-6.6 6-11.2A6 6 0 0012 4z"/>
               <path d="M12 14a3 3 0 100-6 3 3 0 000 6z"/>
            </svg>
        </div>
        <span className="text-[17px] font-extrabold tracking-tight text-gray-900">AgriviB</span>
      </Link>

      {/* Center Navigation Pill */}
      <div className="pointer-events-auto hidden md:flex items-center bg-white px-10 py-4 rounded-full shadow-md gap-10">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href="#" 
            className="flex items-center gap-1.5 text-[14px] font-semibold text-gray-700 hover:text-black transition"
          >
            {link.name}
            {link.hasDropdown && (
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </Link>
        ))}
      </div>

      {/* Right Actions */}
      <div className="pointer-events-auto flex items-center gap-3">
        {/* Menu Hamburger Circle */}
        <button className="w-14 h-14 rounded-full bg-[#5b7f36] flex flex-col items-center justify-center gap-[4px] shadow-md hover:bg-[#4d6a2e] transition group">
          <div className="w-5 h-[2px] bg-white rounded-full transition-transform group-hover:w-6"></div>
          <div className="w-5 h-[2px] bg-white rounded-full transition-transform group-hover:w-6"></div>
        </button>

        {/* Search Pill */}
        <button className="hidden sm:flex items-center gap-2 bg-white px-6 py-4 rounded-full shadow-md hover:shadow-lg transition">
          <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-[14px] font-bold text-gray-800">Search</span>
        </button>
      </div>

    </nav>
  );
}
