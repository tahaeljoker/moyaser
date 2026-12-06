import { Link } from 'react-router-dom';
import { Compass, Building, Users2, ArrowLeft } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { staggerStageProps, useInViewOnce } from '../ui/revealUtils.js';

const SERVICES = [
  {
    icon: Building,
    image: '/images/shamkha/hero-exterior.webp',
    title: 'تطوير المجتمعات السكنية',
    desc: 'انتقاء المواقع الحيوية في المنطقة الشرقية وتطوير مشاريع تاون هاوس متكاملة تجمع جمالية الواجهات وتكامل الخدمات الحضرية.',
  },
  {
    icon: Compass,
    image: '/images/shamkha/interior-3.webp',
    title: 'الإشراف الهندسي وضبط الجودة',
    desc: 'مراقبة فنية صارمة لمراحل التنفيذ من الأساسات وحتى التشطيب النهائي بما يطابق كود البناء السعودي.',
  },
  {
    icon: Users2,
    image: '/images/shamkha/interior-4.webp',
    title: 'تسهيل التملك والاستشارات العقارية',
    desc: 'تقديم الاستشارات التخصصية لمساعدة الأسر في اختيار النموذج الأنسب، ومتابعة إجراءات التمويل البنكي.',
  },
];

function ZigzagServiceRow({ srv, desc, isReversed }) {
  const [rowRef, inView, prefersReduced] = useInViewOnce({ threshold: 0.15 });
  const Icon = srv.icon;

  const stage1 = staggerStageProps(inView, prefersReduced, 80);
  const stage2 = staggerStageProps(inView, prefersReduced, 200);
  const stage3 = staggerStageProps(inView, prefersReduced, 320);

  return (
    <div
      ref={rowRef}
      style={
        prefersReduced
          ? undefined
          : {
            transitionDuration: '700ms',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }
      }
      className={`group rounded-3xl border border-[#c4a46a]/30 hover:border-maysar-green/40 overflow-hidden transition-[opacity,transform,border-color] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Media Column (lg:col-span-6) */}
        <div
          className={`lg:col-span-6 relative aspect-[16/10] w-full bg-maysar-green overflow-hidden ${isReversed ? 'lg:order-2' : ''
            }`}
        >
          <img
            src={srv.image}
            alt={srv.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
            loading="lazy"
          />
        </div>

        {/* Text Column Directly on Section Background (lg:col-span-6) */}
        <div
          className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-5 ${isReversed
              ? 'lg:order-1 lg:border-l lg:border-[#c4a46a]/25'
              : 'lg:border-r lg:border-[#c4a46a]/25'
            }`}
        >
          <div className="space-y-4">
            {/* Stage 1: Gold Label & Icon */}
            <div
              style={stage1.style}
              className={`inline-flex items-center gap-2.5 text-xs font-bold text-maysar-green ${stage1.className}`}
            >
              <div className="w-10 h-10 rounded-2xl bg-maysar-green border border-[#c4a46a]/35 flex items-center justify-center text-maysar-gold shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <span>خدمة تطوير معتمدة</span>
            </div>

            {/* Stage 2: Gold Title */}
            <h3
              style={stage2.style}
              className={`text-xl sm:text-2xl font-semibold font-display text-maysar-deep leading-snug ${stage2.className}`}
            >
              {srv.title}
            </h3>

            {/* Stage 3: Light Cream Body Text */}
            <p
              style={stage3.style}
              className={`text-xs sm:text-sm text-maysar-deep/75 leading-relaxed font-normal ${stage3.className}`}
            >
              {desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomeServices({ settings = null }) {
  const rawItems = settings?.siteContent?.homeServicesItems;
  const validItems = Array.isArray(rawItems)
    ? rawItems
      .filter((s) => s && typeof s.title === 'string' && s.title.trim() && typeof s.desc === 'string' && s.desc.trim())
      .map((s, idx) => ({
        icon: SERVICES[idx % SERVICES.length].icon,
        image: SERVICES[idx % SERVICES.length].image,
        title: s.title.trim(),
        desc: s.desc.trim(),
      }))
    : [];
  const services = validItems.length > 0 ? validItems : SERVICES;

  return (
    <section className="py-20 md:py-28 bg-maysar-cream text-maysar-deep border-b border-[#c4a46a]/25 overflow-hidden" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Centered Header */}
        <Reveal delay={0} direction="up" className="text-center max-w-2xl mx-auto space-y-3 bg-maysar-green rounded-3xl p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-deep border border-[#c4a46a]/40 text-xs font-bold text-maysar-gold">
            <Compass className="w-3.5 h-3.5 text-maysar-gold" />
            <span>مجالات الاختصاص والتطوير</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-gold leading-tight">
            خدماتنا في التطوير العقاري
          </h2>
          <p className="text-xs sm:text-sm text-maysar-cream/85 leading-relaxed font-normal">
            نقدم حلولاً متكاملة ترتكز على الخبرة الإنشائية العميقة والشراكات المعتمدة لنلبي تطلعات التملك والاستثمار السكني الواعد.
          </p>
        </Reveal>

        {/* Full-Width Zigzag Service Rows */}
        <div className="space-y-8">
          {services.map((srv, idx) => (
            <ZigzagServiceRow
              key={idx}
              srv={srv}
              desc={idx === 2 ? (settings?.siteCopy?.homeServicesConsultationDesc?.trim() || srv.desc) : srv.desc}
              isReversed={idx % 2 === 1}
            />
          ))}
        </div>

        {/* End-Aligned Outline Button in RTL */}
        <Reveal delay={120} direction="up" className="flex justify-end">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#c4a46a]/60 hover:border-maysar-gold text-maysar-deep text-xs hover:text-maysar-cream font-bold transition duration-300 hover:bg-maysar-green whitespace-nowrap"
          >
            <span>عرض تفاصيل الخدمات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
