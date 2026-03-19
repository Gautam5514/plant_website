import React from 'react';

const features = [
  {
    title: 'Eco-Friendly',
    desc: 'Get your products delivered to your door quickly and reliably.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#3d4634]" fill="none" aria-hidden="true">
        <path
          d="M17.4 6.2c-3.8.2-6.7 2.1-8.5 5.6-1.4 2.7-1.7 5.3-1.7 6.6 1.4 0 4.1-.3 6.8-1.7 3.5-1.8 5.4-4.7 5.6-8.5 0-.5-.4-.9-.9-.9h-1.3Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M8.4 17.4c1.6-2.2 3.7-4.3 6.5-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Punctual',
    desc: 'Get your products delivered to your door quickly and reliably.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#3d4634]" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="1.9" />
        <path d="M12 8.6v3.9h3.1" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Verified Staff',
    desc: 'Get your products delivered to your door quickly and reliably.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#3d4634]" fill="none" aria-hidden="true">
        <path
          d="m12 4.5 5 1.8a1 1 0 0 1 .7 1v4.4c0 4.1-2.4 6.8-5.2 8.1a1.2 1.2 0 0 1-1 0c-2.8-1.3-5.2-4-5.2-8.1V7.3a1 1 0 0 1 .7-1l5-1.8Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="m9.8 12.3 1.6 1.6 3-3.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: '100% Satisfaction',
    desc: 'Get your products delivered to your door quickly and reliably.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#3d4634]" fill="none" aria-hidden="true">
        <path
          d="m12 4.5 5 1.8a1 1 0 0 1 .7 1v4.4c0 4.1-2.4 6.8-5.2 8.1a1.2 1.2 0 0 1-1 0c-2.8-1.3-5.2-4-5.2-8.1V7.3a1 1 0 0 1 .7-1l5-1.8Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="m10.1 12.1 1.5 1.6 2.7-3.1" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function LeafAccent() {
  return (
    <>
      <span className="absolute right-5 top-1 h-4 w-7 rotate-[24deg] rounded-full bg-[#74d537]" />
      <span className="absolute right-2 top-5 h-3.5 w-6 rotate-[-28deg] rounded-full bg-[#8ae14c]" />
    </>
  );
}

function FeatureCard({ feature }) {
  return (
    <article className="flex flex-col items-center text-center">
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#d6e6b8] bg-[#edf8c9] shadow-[0_12px_28px_-24px_rgba(79,127,32,0.55)]">
        <LeafAccent />
        {feature.icon}
      </div>

      <h3 className="mt-8 text-[1.85rem] font-semibold tracking-[-0.04em] text-[#2f302f]">
        {feature.title}
      </h3>
      <p className="mt-3 max-w-[17rem] text-[15px] leading-7 text-[#8b8b8b]">{feature.desc}</p>
    </article>
  );
}

export default function Reliable() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-4 text-sm font-medium text-[#69706a]">
            <span>Why Choose Us</span>
            <span className="h-px w-20 bg-[#cfd4cf]" />
          </div>

          <h2 className="mt-8 text-[2.8rem] font-semibold leading-[1.08] tracking-[-0.06em] text-[#111122] sm:text-[3.6rem] lg:text-[4.3rem]">
            Reliable. Sustainable. Guaranteed
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[#9d9fa4] sm:text-[16px]">
            We provide top-notch residential and commercial cleaning services tailored to your
            needs. Trusted, trained, and always on time.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 xl:grid-cols-4 xl:gap-10">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
