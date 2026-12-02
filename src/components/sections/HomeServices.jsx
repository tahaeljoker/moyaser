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
      className={`group bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 overflow-hidden shadow-xs hover:border-maysar-green/40 transition-[opacity,transform,border-color] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div
          className={`lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[260px] bg-maysar-deep overflow-hidden ${
            isReversed ? 'lg:order-2' : ''
          }`}
        >
          <img
            src={srv.image}
            alt={srv.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
            loading="lazy"
          />
        </div>

        <div
          className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white/80 space-y-5 ${
            isReversed ? 'lg:order-1' : ''
          }`}
        >
          <div className="space-y-4">
            {/* Stage 1: Label / Icon */}
            <div
              style={stage1.style}
              className={`w-12 h-12 rounded-2xl bg-maysar-cream border border-[#c4a46a]/35 flex items-center justify-center text-maysar-green group-hover:bg-maysar-green group-hover:text-maysar-cream transition-[opacity,transform,background-color,color] duration-300 ${stage1.className}`}
            >
              <Icon className="w-6 h-6" />
            </div>

            {/* Stage 2: Title */}
            <h3
              style={stage2.style}
              className={`text-xl font-semibold font-display text-maysar-green ${stage2.className}`}
            >
              {srv.title}
            </h3>

            {/* Stage 3: Description */}
            <p
              style={stage3.style}
              className={`text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal ${stage3.className}`}
            >
              {desc}
            </p>
          </div>

          <div className="pt-4 border-t border-[#c4a46a]/25 flex items-center text-xs font-bold text-maysar-green">
            <Link to="/services" className="flex items-center gap-1.5 hover:text-maysar-gold transition">
              <span>خدمة تطوير معتمدة</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform motion-reduce:transition-none motion-reduce:transform-none" />
            </Link>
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
    <section className="py-20 md:py-28 bg-maysar-cream border-b border-[#c4a46a]/25 overflow-hidden" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-sand border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
              <Compass className="w-3.5 h-3.5 text-maysar-gold" />
              <span>مجالات الاختصاص والتطوير</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
              خدماتنا في التطوير العقاري
            </h2>
            <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">
              نقدم حلولاً متكاملة ترتكز على الخبرة الإنشائية العميقة والشراكات المعتمدة لنلبي تطلعات التملك والاستثمار السكني الواعد.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#c4a46a]/60 hover:border-maysar-green text-maysar-green text-xs font-bold transition duration-300 hover:bg-maysar-sand self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>عرض تفاصيل الخدمات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* Zigzag Alternating Image & Text Rows */}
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
      </div>
    </section>
  );
}
