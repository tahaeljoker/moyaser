import { useEffect, useState } from 'react';

export default function PageHero({
  eyebrow,
  icon: Icon = null,
  titleLine1,
  titleLine2,
  subtitle,
  hasFloatingBar = false,
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(rafId);
  }, []);

  const revealMotion = `transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
    mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
  }`;

  return (
    <section
      dir="rtl"
      className={`relative w-full flex items-center justify-center overflow-hidden bg-[#243127] text-[#F8F7F4] ${
        hasFloatingBar ? 'pt-16 pb-28 sm:pt-20 sm:pb-32' : 'py-16 sm:py-24'
      }`}
    >
      {/* Flat Brand Mark Watermark (matches Hero.jsx) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 431 549"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none select-none absolute -bottom-14 -right-8 sm:-bottom-20 sm:-right-10 lg:-bottom-24 lg:-right-12 w-[185px] sm:w-[250px] lg:w-[295px] h-auto z-0"
      >
        <path
          fill="#1c271f"
          d="M1 116 Q1 112 5 110 L211 2 Q215.5 0 220 2 L426 110 Q430 112 430 116 L430 459 L391 480 L391 141 Q391 136 387 134 L219 46 Q215.5 44 212 46 L43 134 Q39 136 39 141 L39 480 L1 459 Z"
        />
        <path
          fill="#4e4b2b"
          d="M80 163 Q80 159 84 157 L211 91 Q215.5 89 220 91 L346 157 Q350 159 350 163 L350 201 L215.5 134 L80 201 Z"
        />
        <path
          fill="#1c271f"
          d="M80 214 L133 187 Q136 186 136 190 L138 242 C148 214 170 202 192 202 C214 202 231 213 240 242 C250 214 271 202 293 202 C320 202 344 220 350 259 L350 475 L292 506 L292 270 C292 252 280 244 266 244 C252 244 240 253 240 272 L240 533 L215.5 546 L190 533 L190 272 C190 253 179 244 164 244 C150 244 138 253 138 272 L138 505 L80 475 Z"
        />
      </svg>

      {/* Centered Hero Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
        {eyebrow && (
          <div
            className={`inline-flex items-center gap-2 rounded-full border border-[#c4a46a]/40 bg-[#1c271f] px-4 py-1.5 text-xs sm:text-[13px] font-medium text-[#c4a46a] ${revealMotion}`}
          >
            {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
            <span>{eyebrow}</span>
          </div>
        )}

        <h1
          className={`mt-6 font-display font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.35] tracking-normal text-[#F8F7F4] delay-150 ${revealMotion}`}
        >
          {titleLine1 && <span className="block">{titleLine1}</span>}
          <span className={`block text-maysar-gold ${titleLine1 ? 'mt-3 sm:mt-4' : ''}`}>
            {titleLine2}
          </span>
        </h1>

        {subtitle && (
          <p
            className={`mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F8F7F4]/85 font-sans delay-300 ${revealMotion}`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
