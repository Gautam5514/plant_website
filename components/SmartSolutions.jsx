import React from 'react';

const brands = [
  {
    name: 'Layers',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
        <path
          d="M12 3.5 20 8l-8 4.5L4 8l8-4.5Zm0 7.2 6.8 3.8L12 18.3 5.2 14.5 12 10.7Zm0 5.8 4.9 2.8L12 22l-4.9-2.8L12 16.5Z"
          fill="currentColor"
          opacity="0.95"
        />
      </svg>
    ),
  },
  {
    name: 'Quotient',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
        <path
          d="M12 3.5a8.5 8.5 0 1 0 0 17 8.8 8.8 0 0 0 4.8-1.4l2 1.9 1.4-1.4-1.9-2A8.8 8.8 0 0 0 20.5 12 8.5 8.5 0 0 0 12 3.5Zm0 3.1a5.4 5.4 0 1 1 0 10.8c-.8 0-1.5-.2-2.2-.5l4.7-4.6H9.7V9.4h7.7v7.7H14.5v-2.7l-2.4 2.4c1.8 0 3.2-1.5 3.2-3.4A3.3 3.3 0 0 0 12 10a3.4 3.4 0 0 0 0 6.8"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'Circooles',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5" fill="currentColor" opacity="0.95" />
        <circle cx="16" cy="16" r="5" fill="currentColor" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: 'Hourglass',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
        <path
          d="M6 4h12v3.2c0 1.2-.5 2.3-1.4 3.1L13.9 12l2.7 1.7c.9.8 1.4 1.9 1.4 3.1V20H6v-3.2c0-1.2.5-2.3 1.4-3.1l2.7-1.7-2.7-1.7A4.2 4.2 0 0 1 6 7.2V4Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'Command+R',
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
        <path
          d="M6 5.5h10.8c.7 0 1.2.6 1.2 1.2v10.6l-7.7-7.7A3 3 0 0 0 8.2 9H6.7A1.2 1.2 0 0 1 5.5 7.8V6.7c0-.7.6-1.2 1.2-1.2Zm0 13h4.8l5.6-5.6-4-4H6.7c-.7 0-1.2.6-1.2 1.2v7.2c0 .7.6 1.2 1.2 1.2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

function BrandItem({ brand }) {
  return (
    <div className="flex items-center justify-center gap-3 text-[#d8e4c9] transition-transform duration-300 hover:-translate-y-0.5 hover:text-white">
      <span className="shrink-0">{brand.icon}</span>
      <span className="text-[1.7rem] font-medium tracking-[-0.03em]">{brand.name}</span>
    </div>
  );
}

export default function SmartSolutions() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2.25rem] bg-[#4f7f20] px-6 py-10 shadow-[0_30px_65px_-38px_rgba(60,95,25,0.8)] sm:px-10 md:rounded-[2.75rem] md:px-12 md:py-11 lg:px-16">
          <p className="text-center text-sm font-semibold tracking-[0.18em] text-[#edf3e4] sm:text-[15px]">
            Trusted by 200+ top industry leading companies
          </p>

          <div className="mt-9 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {brands.map((brand) => (
              <BrandItem key={brand.name} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
