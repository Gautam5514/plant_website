'use client';

import React, { useEffect, useRef, useState } from 'react';

const stats = [
  {
    value: 50,
    format: 'number',
    suffix: '+',
    desc: 'Countries served globally to empower modern agriculture.',
  },
  {
    value: 2000000,
    format: 'compact',
    desc: 'Active users relying on connected plant intelligence worldwide.',
  },
  {
    value: 85,
    format: 'number',
    suffix: '%',
    desc: 'Reduction in agricultural process resource usage through smarter systems.',
  },
  {
    value: 90,
    format: 'number',
    suffix: '%',
    desc: 'Operational accuracy achieved across precision-led growing workflows.',
  },
];

function easeOutCubic(progress) {
  return 1 - Math.pow(1 - progress, 3);
}

function formatValue(value, format, suffix = '') {
  if (format === 'compact') {
    return `${new Intl.NumberFormat('en', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value)}${suffix}`;
  }

  return `${new Intl.NumberFormat('en').format(Math.round(value))}${suffix}`;
}

function StatCard({ stat, progress, shouldShowFinalValue }) {
  const currentValue = shouldShowFinalValue ? stat.value : stat.value * progress;

  return (
    <article className="group flex min-h-[220px] flex-col items-center justify-center px-8 py-10 text-center md:min-h-[260px] md:px-10">
      <div className="mb-5 h-px w-12 bg-black/10 transition-all duration-500 group-hover:w-16 group-hover:bg-black/20" />
      <p className="text-[3.25rem] font-semibold leading-none tracking-[-0.06em] text-neutral-900 sm:text-[4rem] md:text-[4.5rem]">
        {formatValue(currentValue, stat.format, stat.suffix)}
      </p>
      <p className="mt-5 max-w-[18rem] text-sm leading-6 text-neutral-500 sm:text-[15px]">
        {stat.desc}
      </p>
    </article>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.35,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    const frameId = window.requestAnimationFrame(syncPreference);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', syncPreference);

      return () => {
        window.cancelAnimationFrame(frameId);
        mediaQuery.removeEventListener('change', syncPreference);
      };
    }

    mediaQuery.addListener(syncPreference);

    return () => {
      window.cancelAnimationFrame(frameId);
      mediaQuery.removeListener(syncPreference);
    };
  }, []);

  useEffect(() => {
    if (!hasEntered || prefersReducedMotion) return;

    let frameId;
    const duration = 1800;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const nextProgress = Math.min(elapsed / duration, 1);
      setProgress(easeOutCubic(nextProgress));

      if (nextProgress < 1) {
        frameId = window.requestAnimationFrame(animate);
        return;
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [hasEntered, prefersReducedMotion]);

  return (
    <section ref={sectionRef} className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-neutral-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,1),rgba(248,250,252,0.78))] shadow-[0_24px_80px_-48px_rgba(0,0,0,0.35)]">
        <div className="grid grid-cols-1 divide-y divide-neutral-200 md:grid-cols-2 md:divide-x md:divide-y-0 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={`${stat.value}-${stat.desc}`}
              stat={stat}
              progress={progress}
              shouldShowFinalValue={prefersReducedMotion && hasEntered}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
