import React from 'react';

const steps = [
  {
    title: 'Collect Data',
    desc: 'Capture live field signals from crop health, soil condition, water flow, and local climate activity.',
    tilt: '-rotate-[3deg]',
  },
  {
    title: 'Analyze',
    desc: 'Turn raw inputs into clear intelligence with AI models that detect patterns, stress, and growth shifts early.',
    tilt: 'rotate-[2deg]',
  },
  {
    title: 'Act',
    desc: 'Trigger recommendations and automated responses so every intervention happens at the right time.',
    tilt: '-rotate-[1.5deg]',
  },
  {
    title: 'Optimize',
    desc: 'Continuously refine farming performance with feedback loops that improve yield, timing, and efficiency.',
    tilt: 'rotate-[2.5deg]',
  },
];

function Clover({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path
        d="M31.9 30.2c-4.6-8.7-12.4-14.7-19.7-14.7-5.8 0-9.4 4.1-9.4 9.1 0 8.7 10.1 16.7 24.5 17.3-8.7 4.6-14.7 12.4-14.7 19.7 0 5.8 4.1 9.4 9.1 9.4 8.7 0 16.7-10.1 17.3-24.5 4.6 8.7 12.4 14.7 19.7 14.7 5.8 0 9.4-4.1 9.4-9.1 0-8.7-10.1-16.7-24.5-17.3 8.7-4.6 14.7-12.4 14.7-19.7 0-5.8-4.1-9.4-9.1-9.4-8.7 0-16.7 10.1-17.3 24.5Z"
        fill="currentColor"
      />
      <circle cx="32" cy="32" r="6.5" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function Spark() {
  return (
    <svg viewBox="0 0 36 20" className="h-6 w-10 text-[#ecf4db]" fill="none" aria-hidden="true">
      <path d="M5 16c2.5-2.2 3.8-5.6 3.8-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M17 12c1.3-2 1.9-4.7 1.9-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 17c2.7-1.8 4.2-4.3 4.8-7.9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function StepCard({ step }) {
  return (
    <article
      className={`flex min-h-[250px] flex-col rounded-[2rem] bg-[#f9fde9] p-6 text-left shadow-[0_20px_50px_-30px_rgba(22,36,6,0.55)] transition-transform duration-300 hover:-translate-y-1 ${step.tilt}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ffcb10] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.4)]">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#4f7f20]" fill="none" aria-hidden="true">
          <rect x="4.5" y="6.5" width="15" height="11" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M8 10h8M8 13.5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      <h3 className="mt-6 text-[1.85rem] font-semibold tracking-[-0.04em] text-[#1f260f]">{step.title}</h3>
      <p className="mt-4 text-[15px] leading-7 text-[#667053]">{step.desc}</p>
      <button className="mt-auto pt-6 text-sm font-semibold text-[#485d22] transition-colors hover:text-black">
        Learn More
      </button>
    </article>
  );
}

export default function HowItWorks() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="relative rounded-[2.4rem] bg-[#4f7f20] px-6 pb-20 pt-12 shadow-[0_38px_90px_-52px_rgba(53,84,20,0.9)] sm:px-10 md:rounded-[2.8rem] md:px-12 md:pt-14 lg:px-14">
          <Clover className="absolute left-6 top-10 h-20 w-20 text-[#7ebc32]/35 sm:left-10 sm:top-14 sm:h-24 sm:w-24" />
          <Clover className="absolute right-8 top-10 h-10 w-10 text-[#7ebc32]/40 sm:right-10 sm:top-14 sm:h-12 sm:w-12" />
          <div className="absolute left-1/2 top-10 -translate-x-1/2 sm:top-12">
            <Spark />
          </div>

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2 className="text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:text-[3.2rem] md:text-[4rem]">
              How Our
              <br />
              Technology Works
            </h2>
          </div>

          <div className="relative z-10 mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
            {steps.map((step) => (
              <StepCard key={step.title} step={step} />
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 flex translate-y-1/2 justify-center">
            <button className="inline-flex items-center justify-center rounded-[1.5rem] bg-[#ffcb10] px-10 py-5 text-[1.15rem] font-semibold tracking-[-0.03em] text-[#2b2508] shadow-[0_18px_40px_-22px_rgba(255,203,16,0.9)] transition-colors hover:bg-[#ffd63d]">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
