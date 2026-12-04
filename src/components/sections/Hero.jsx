import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Hero({ settings = null }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(rafId);
  }, []);

  const sc = settings?.siteContent;
  const pickStr = (v, fb) => (typeof v === 'string' && v.trim() ? v.trim() : fb);
  const heroEyebrow = pickStr(sc?.heroEyebrow, 'ميسر للتطوير العقاري');
  const heroTitleLine1 = pickStr(sc?.heroTitleLine1, 'مجتمعات سكنية مستقلة');
  const heroTitleLine2 = pickStr(sc?.heroTitleLine2, 'بالمنطقة الشرقية');
  const heroCtaPrimary = pickStr(sc?.heroCtaPrimary, 'استكشف مشاريعنا ←');
  const heroCtaSecondary = pickStr(sc?.heroCtaSecondary, 'احجز معاينة');

  return (
    <section
      dir="rtl"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#243127] text-[#F8F7F4]"
    >
      {/* Flat Brand Mark Watermark (derived from public/brand/brand-mark.png) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 431 549"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[290px] sm:h-[380px] lg:h-[460px] w-auto z-0"
      >
        {/* Outer Frame */}
        <path
          fill="#1c271f"
          d="M1 116 Q1 112 5 110 L211 2 Q215.5 0 220 2 L426 110 Q430 112 430 116 L430 459 L391 480 L391 141 Q391 136 387 134 L219 46 Q215.5 44 212 46 L43 134 Q39 136 39 141 L39 480 L1 459 Z"
        />
        {/* Middle Chevron Band */}
        <path
          fill="#4e4b2b"
          d="M80 163 Q80 159 84 157 L211 91 Q215.5 89 220 91 L346 157 Q350 159 350 163 L350 201 L215.5 134 L80 201 Z"
        />
        {/* Letter M */}
        <path
          fill="#1c271f"
          d="M80 214 L133 187 Q136 186 136 190 L138 242 C148 214 170 202 192 202 C214 202 231 213 240 242 C250 214 271 202 293 202 C320 202 344 220 350 259 L350 475 L292 506 L292 270 C292 252 280 244 266 244 C252 244 240 253 240 272 L240 533 L215.5 546 L190 533 L190 272 C190 253 179 244 164 244 C150 244 138 253 138 272 L138 505 L80 475 Z"
        />
      </svg>

      {/* Centered Hero Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20 flex flex-col items-center text-center">
        {/* Pill Eyebrow */}
        <div
          className={`inline-flex items-center justify-center rounded-full border border-[#c4a46a]/40 bg-[#1c271f] px-4 py-1.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          <span
            role="img"
            aria-label={heroEyebrow}
            className="block w-[176px] h-[85px] sm:w-[204px] sm:h-[99px] shrink-0"
            style={{
              backgroundImage: 'url(/brand/brand-logo.png)',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'bottom center',
              backgroundSize: '100% auto',
            }}
          />
        </div>

        {/* Two-Line H1 */}
        <h1
          className={`mt-6 font-display font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.35] tracking-normal text-[#F8F7F4] transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          <span className="block">{heroTitleLine1}</span>
          <span className="block mt-3 sm:mt-4 text-maysar-gold">{heroTitleLine2}</span>
        </h1>

        {/* Subline */}
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed text-[#F8F7F4]/85 transition-all duration-700 delay-300 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          {settings?.heroSubtitle?.trim() || 'تصاميم عصرية.'}
        </p>

        {/* Action Buttons */}
        <div
          className={`mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-[450ms] ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          <Link
            to="/projects"
            className="px-7 py-3.5 rounded-[8px] bg-[#1c271f] border border-[#c4a46a]/75 hover:border-[#c4a46a] hover:bg-[#182018] text-[#F8F7F4] text-sm font-bold inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-[2px] motion-reduce:transform-none"
          >
            {heroCtaPrimary}
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-[8px] bg-maysar-gold hover:bg-[#d5b978] border border-maysar-gold text-[#182018] text-sm font-bold transition-all duration-300 hover:-translate-y-[2px] motion-reduce:transform-none"
          >
            {heroCtaSecondary}
          </Link>
        </div>

        {/* Project Line */}
        <div
          className={`mt-8 flex items-center justify-center gap-2.5 text-sm text-[#F8F7F4]/85 transition-all duration-700 delay-[600ms] ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          <span>{settings?.projectName?.trim() ? `◆ ${settings.projectName.trim()}` : '◆ تاون هاوس الشامخة – الدمام'}</span>
        </div>
      </div>
    </section>
  );
}
