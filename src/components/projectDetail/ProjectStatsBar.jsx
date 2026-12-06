import { useEffect, useRef, useState } from 'react';
import Reveal from '../ui/Reveal.jsx';
import { getStaggerDelay } from '../ui/revealUtils.js';

function CountUpValue({ value, suffix = '' }) {
  const hasValue = typeof value === 'number' && !Number.isNaN(value) && value > 0;
  const [displayValue, setDisplayValue] = useState(0);
  const spanRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    startedRef.current = false;
    if (!hasValue) {
      setDisplayValue(0);
      return undefined;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(value);
      return undefined;
    }

    let rafId = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        const startTime = performance.now();
        const duration = 1100;
        const isDecimal = !Number.isInteger(value);

        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * value;
          setDisplayValue(isDecimal ? Number(current.toFixed(2)) : Math.floor(current));
          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            setDisplayValue(value);
          }
        };

        rafId = requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    if (spanRef.current) observer.observe(spanRef.current);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, hasValue]);

  if (!hasValue) {
    return (
      <span ref={spanRef} className="font-display font-semibold text-2xl sm:text-4xl text-maysar-gold tabular-nums">
        —
      </span>
    );
  }

  return (
    <span ref={spanRef} className="font-display font-semibold text-2xl sm:text-4xl text-maysar-gold tabular-nums">
      {displayValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}
      {suffix}
    </span>
  );
}

export default function ProjectStatsBar({
  unitsCount = null,
  availableCount = null,
  modelsCount = null,
  largestArea = null,
}) {
  const stats = [
    { label: 'الوحدات', value: unitsCount },
    { label: 'متاح للحجز', value: availableCount },
    { label: 'النماذج', value: modelsCount },
    { label: 'أكبر مساحة', value: largestArea, suffix: ' م²' },
  ];

  return (
    <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 w-full">
      <div className="rounded-3xl bg-maysar-cream p-2.5 sm:p-3 border border-[#c4a46a]/40 shadow-sm">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={getStaggerDelay(idx, 120)} direction="up">
              <div className="min-w-0 p-4 sm:p-5 rounded-2xl bg-maysar-green border border-[#c4a46a]/30 text-center space-y-1.5">
                <span className="block text-[11px] sm:text-xs font-medium text-maysar-cream/85">
                  {stat.label}
                </span>
                <div>
                  <CountUpValue value={stat.value} suffix={stat.suffix || ''} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
