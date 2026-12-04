import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowLeft, Layers } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { staggerStageProps, useInViewOnce } from '../ui/revealUtils.js';

const MEDIA_VIEWS = [
  { label: 'الواجهة الخارجية', url: '/images/shamkha/hero-exterior.webp' },
  { label: 'التشطيبات الداخلية', url: '/images/shamkha/interior-1.webp' },
  { label: 'المخطط العام', url: '/images/shamkha/masterplan.webp' },
];

const SPECS = [
  { label: 'الوحدات', value: '15 تاون هاوس' },
  { label: 'النماذج', value: '6 نماذج (A–F)' },
  { label: 'المسطحات', value: '302 – 428 م²' },
  { label: 'الاستقلالية', value: 'وحدات مستقلة بالكامل' },
];

export default function FeaturedShamkha({ settings = null }) {
  const [activeMedia, setActiveMedia] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cardRef, cardInView, prefersReduced] = useInViewOnce({ threshold: 0.15 });
  const fp = settings?.siteContent?.featuredProject;
  const pickStr = (v, fb) => (typeof v === 'string' && v.trim() ? v.trim() : fb);

  const badge = pickStr(fp?.badge, 'المشروع الأيقوني الرائد');
  const title = pickStr(fp?.title, 'تاون هاوس الشامخة — الدمام');
  const description = pickStr(
    fp?.description,
    'مجتمع سكني متكامل يجمع بين الاستقلالية الإنشائية التامة وجودة البناء المستدامة في موقع استراتيجي مطل مباشرة على حديقة الأثير العامة.'
  );
  const ctaLabel = pickStr(fp?.ctaLabel, 'استعرض تفاصيل المشروع');

  const validSpecs = Array.isArray(fp?.specs)
    ? fp.specs
        .filter((s) => s && typeof s.label === 'string' && s.label.trim() && typeof s.value === 'string' && s.value.trim())
        .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
    : [];
  const specs = validSpecs.length > 0 ? validSpecs : SPECS;

  const validMedia = Array.isArray(fp?.media)
    ? fp.media
        .filter((m) => m && typeof m.label === 'string' && m.label.trim() && typeof m.url === 'string' && m.url.trim())
        .map((m) => ({ label: m.label.trim(), url: m.url.trim() }))
    : [];
  const mediaViews = validMedia.length > 0 ? validMedia : MEDIA_VIEWS;

  useEffect(() => {
    if (paused || prefersReduced || mediaViews.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveMedia((prev) => (prev + 1) % mediaViews.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, prefersReduced, mediaViews.length]);

  const stage1 = staggerStageProps(cardInView, prefersReduced, 80);
  const stage2 = staggerStageProps(cardInView, prefersReduced, 200);
  const stage3 = staggerStageProps(cardInView, prefersReduced, 320);

  return (
    <section className="py-20 md:py-28 bg-maysar-cream border-b border-[#c4a46a]/25 overflow-hidden" dir="rtl">
      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={cardRef}
          className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-10"
        >
          {/* Top-Left on Desktop (RTL col 2): Crossfade Gallery */}
          <div
            className="order-1 lg:order-2 lg:col-span-7 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] rounded-3xl border border-[#c4a46a]/30 bg-maysar-deep overflow-hidden shadow-xs"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {mediaViews.map((view, idx) => (
              <img
                key={view.url || idx}
                src={view.url}
                alt={`${title} — ${view.label}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  idx === activeMedia ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              />
            ))}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-maysar-deep/75 via-transparent to-transparent pointer-events-none" />

            {/* Status Badge */}
            <div className="absolute top-4 right-4 z-20">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-maysar-green/95 text-maysar-gold border border-[#c4a46a]/40 backdrop-blur-md shadow-xs">
                متاح للحجز
              </span>
            </div>

            {/* Media Thumbnails Switcher */}
            <div className="absolute bottom-4 right-4 left-4 z-20 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {mediaViews.map((view, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveMedia(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition backdrop-blur-md ${
                      activeMedia === idx
                        ? 'bg-maysar-gold text-maysar-deep shadow-sm'
                        : 'bg-maysar-deep/75 text-maysar-cream hover:bg-maysar-deep'
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right on Desktop (RTL col 1): Section Header + Editorial Specs */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-sand border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                <Layers className="w-3.5 h-3.5 text-maysar-gold" />
                <span>{badge}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
                {title}
              </h2>
              <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="rounded-3xl bg-white/80 border border-[#c4a46a]/30 p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="space-y-3">
                <div
                  style={stage1.style}
                  className={`flex items-center gap-2 text-xs font-semibold text-maysar-deep/70 ${stage1.className}`}
                >
                  <MapPin className="w-4 h-4 text-maysar-green" />
                  <span>الدمام — حي حديقة الأثير</span>
                </div>

                <h3
                  style={stage2.style}
                  className={`text-xl sm:text-2xl font-semibold font-display text-maysar-green leading-tight ${stage2.className}`}
                >
                  خصوصية فيلا منفصلة بتصميم تاون هاوس ذكي
                </h3>

                <p
                  style={stage3.style}
                  className={`text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal ${stage3.className}`}
                >
                  تتميز كل وحدة بمدخل وكراج سيارة خاص، وعدادات مياه وكهرباء مستقلة، وتأسيس مصعد لجميع النماذج العلوية، مع عوازل حرارية ومائية معتمدة.
                </p>

                {/* Key Spec Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {specs.map((item, i) => (
                    <div key={i} className="p-3 rounded-xl bg-maysar-cream border border-[#c4a46a]/30">
                      <span className="text-[10px] text-maysar-deep/65 block font-medium">{item.label}</span>
                      <span className="text-xs sm:text-sm font-bold text-maysar-green font-display tabular-nums mt-0.5 block">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-5 border-t border-[#c4a46a]/25 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-maysar-deep/60 block font-semibold">حالة الحجز</span>
                  <span className="text-xs sm:text-sm font-bold text-maysar-green">تواصل لمعرفة السعر</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to="/projects/shamkha"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#c4a46a]/60 hover:border-maysar-green text-maysar-green text-xs font-bold transition duration-300 hover:bg-maysar-sand whitespace-nowrap"
                  >
                    <span>{ctaLabel}</span>
                  </Link>
                  <Link
                    to="/projects/shamkha"
                    className="px-5 py-2.5 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream text-xs font-bold transition flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                  >
                    <span>استكشف النماذج والوحدات</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
