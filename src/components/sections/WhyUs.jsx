import { ShieldCheck, FileCheck, Layers, Award } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { getStaggerDelay } from '../ui/revealUtils.js';

const PILLARS = [
  {
    icon: Layers,
    title: 'استقلالية إنشائية تامة',
    desc: 'نضمن الخصوصية العائلية المطلقة عبر مداخل وكراجات سيارات مستقلة، وجدران إنشائية منفصلة بدون أي فواصل مشتركة.',
  },
  {
    icon: FileCheck,
    title: 'استقلالية كاملة للوحدات',
    desc: 'كافة وحداتنا متوافقة مع حلول كافة البنوك والجهات التمويلية.',
  },
  {
    icon: ShieldCheck,
    title: 'كود البناء السعودي',
    desc: 'تطبيق دقيق لكافة اشتراطات كود البناء السعودي تحت إشراف هندسي معتمد.',
  },
  {
    icon: Award,
    title: 'مواد وتوريدات معتمدة',
    desc: 'توريدات معتمدة من كبرى المصانع الوطنية مباشرة وفق المواصفات القياسية.',
  },
];

export default function WhyUs({ settings = null }) {
  const rawPillars = settings?.siteContent?.whyUsPillars;
  const validPillars = Array.isArray(rawPillars)
    ? rawPillars
        .filter((p) => p && typeof p.title === 'string' && p.title.trim() && typeof p.desc === 'string' && p.desc.trim())
        .map((p, idx) => ({
          icon: PILLARS[idx % PILLARS.length].icon,
          title: p.title.trim(),
          desc: p.desc.trim(),
        }))
    : [];
  const pillars = validPillars.length > 0 ? validPillars : PILLARS;

  return (
    <section className="py-20 md:py-28 bg-maysar-cream text-maysar-deep border-b border-[#c4a46a]/25 overflow-hidden" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <Reveal className="max-w-2xl space-y-3 bg-maysar-green rounded-3xl p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-deep border border-[#c4a46a]/45 text-xs font-bold text-maysar-gold">
            <Award className="w-3.5 h-3.5 text-maysar-gold" />
            <span>معايير التطوير العقاري</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-gold leading-tight">
            لماذا تختار السكن في مشاريع مُيسر؟
          </h2>
          <p className="text-xs sm:text-sm text-maysar-cream/85 leading-relaxed font-normal">
            نعمل وفق فلسفة تطويرية واضحة تضع راحة العائلة السعودية واستدامة العقار على المدى الطويل في صميم كل تفصيلة هندسية.
          </p>
        </Reveal>

        {/* 2x2 Staggered Cards Grid Next to Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              const isCreamCard = idx === 1 || idx === 2;
              return (
                <Reveal key={idx} delay={getStaggerDelay(idx, 120)} direction="up" className="h-full">
                  <div
                    className={`h-full p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between space-y-4 ${
                      isCreamCard
                        ? 'bg-maysar-sand border-[#c4a46a]/45 text-maysar-deep hover:border-maysar-gold'
                        : 'bg-maysar-deep border-[#c4a46a]/35 text-maysar-cream hover:border-maysar-gold'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center shadow-xs ${
                        isCreamCard
                          ? 'bg-maysar-green border-[#c4a46a]/40 text-maysar-gold'
                          : 'bg-maysar-green border-[#c4a46a]/40 text-maysar-gold'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-semibold font-display text-maysar-gold leading-snug">
                        {idx === 1 ? (settings?.siteCopy?.whyUsIndependenceTitle?.trim() || item.title) : item.title}
                      </h3>
                      <p
                        className={`text-xs leading-relaxed font-normal ${
                          isCreamCard ? 'text-maysar-deep/85' : 'text-maysar-cream/85'
                        }`}
                      >
                        {idx === 1 ? (settings?.siteCopy?.whyUsIndependenceDesc?.trim() || item.desc) : item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal direction="left" className="lg:col-span-5 h-full">
            <div className="rounded-3xl overflow-hidden border border-[#c4a46a]/35 bg-maysar-deep min-h-[280px] h-full">
              <img
                src="/images/shamkha/interior-2.webp"
                alt="معايير التطوير العقاري"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
