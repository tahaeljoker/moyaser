import { useEffect, useState } from 'react';
import { Building2, ShieldCheck, Layers, CheckCircle2, Award } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingWhatsApp from '../components/ui/FloatingWhatsApp.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import ClosingCtaBand from '../components/sections/ClosingCtaBand.jsx';
import { brand } from '../data/projectData.js';
import { fetchSiteSettings } from '../services/api.js';

const VALUES = [
  {
    icon: Layers,
    title: 'الاستقلالية المعمارية',
    desc: 'كل وحدة سكنية مصممة بعدادات منفصلة ومداخل وكراجات خاصة تضمن الخصوصية الكاملة.',
  },
  {
    icon: ShieldCheck,
    title: 'الجودة الإنشائية المستدامة',
    desc: 'التزام صارم باشتراطات كود البناء السعودي.',
  },
  {
    icon: CheckCircle2,
    title: 'الشفافية والموثوقية',
    desc: 'توثيق لكافة مراحل التنفيذ وضمانات المواد.',
  },
  {
    icon: Award,
    title: 'خدمات ما بعد البيع',
    desc: 'مرافقة مستمرة للعميل تشمل الصيانة المجانية في السنة الأولى وتأسيس وإدارة اتحاد الملاك لتيسير السكن.',
  },
];

export default function AboutPage({ navigationSettings = null }) {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchSiteSettings().then((r) => r?.data && setSettings(r.data)).catch(() => {});
  }, []);

  const rawValues = settings?.siteContent?.aboutValues;
  const validValues = Array.isArray(rawValues)
    ? rawValues
        .filter((v) => v && typeof v.title === 'string' && v.title.trim() && typeof v.desc === 'string' && v.desc.trim())
        .map((v, idx) => ({
          icon: VALUES[idx % VALUES.length].icon,
          title: v.title.trim(),
          desc: v.desc.trim(),
        }))
    : [];
  const values = validValues.length > 0 ? validValues : VALUES;

  const headquarters = brand.city && brand.country ? `${brand.city} — ${brand.country}` : '—';

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar settings={navigationSettings} />

      {/* 1. Hero (Centered Dark Green Band matching Home Hero) */}
      <PageHero
        eyebrow="عن مُيسر"
        icon={Building2}
        titleLine1="رواد ابتكار"
        titleLine2="المجتمعات السكنية المستقلة"
        subtitle="شركة مُيسر للتطوير العقاري هي مؤسسة وطنية متخصصة في تطوير مشاريع التاون هاوس والدوبلكسات الفاخرة بالمنطقة الشرقية، تركز على تلبية تطلعات الأسرة السعودية في مسكن يجمع بين الأناقة والاستدامة."
        hasFloatingBar
      />

      {/* Floating Developer Facts Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-[56px] w-full">
        <Reveal delay={120} className="bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="min-w-0 p-5 sm:p-7 border-b sm:border-b-0 sm:border-l border-[#c4a46a]/30">
              <span className="text-[11px] sm:text-xs text-maysar-deep/65 block font-medium">المقر الرئيسي</span>
              <span className="text-base sm:text-xl font-semibold font-display text-maysar-green leading-snug mt-1.5 block">
                {headquarters}
              </span>
            </div>

            <div className="min-w-0 p-5 sm:p-7">
              <span className="text-[11px] sm:text-xs text-maysar-deep/65 block font-medium">كود البناء</span>
              <span className="text-base sm:text-xl font-semibold font-display text-maysar-green leading-snug tabular-nums mt-1.5 block">
                معتمد ومطابق 100%
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <main className="flex-1 w-full">
        {/* 2. Cream Band: Who We Are */}
        <section className="py-20 md:py-28 bg-maysar-cream border-b border-[#c4a46a]/25 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <Reveal className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-sand border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                <Layers className="w-3.5 h-3.5 text-maysar-gold" />
                <span>منهجيتنا في التطوير</span>
              </div>
              <h2
                className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight"
                style={{ lineHeight: 1.5 }}
              >
                أكثر من مجرد مبانٍ.. نصنع <span className="text-maysar-gold">أسلوب حياة</span> عائلي
              </h2>
              <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">
                انطلقت شركة مُيسر برؤية ترتكز على معالجة التحديات السكنية التقليدية من خلال توفير وحدات تتمتع باستقلالية تامة شبيهة بالفيلا المستقلة وبقيمة استثمارية مدروسة تناسب برامج التمويل البنكي المدعوم.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="group bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 overflow-hidden shadow-xs hover:border-maysar-green/40 transition-[opacity,transform,border-color] duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 p-7 sm:p-9 lg:p-11 flex flex-col justify-center bg-white/80 space-y-5">
                    <div className="w-12 h-12 rounded-2xl bg-maysar-cream border border-[#c4a46a]/35 flex items-center justify-center text-maysar-green">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">
                      نختار مواقع مشاريعنا بعناية فائقة لتكون مجاورة للحدائق العامة والمحاور الحيوية، مع تطبيق معايير كفاءة الطاقة والإنارة الطبيعية والأفنية السماوية في كل تصميم.
                    </p>
                  </div>

                  <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] bg-maysar-deep overflow-hidden">
                    <img
                      src="/images/shamkha/hero-exterior.webp"
                      alt={brand.developer}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Sand Band: Our Values */}
        <section className="py-20 md:py-28 bg-maysar-sand border-b border-[#c4a46a]/25 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <Reveal className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-cream border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                <Award className="w-3.5 h-3.5 text-maysar-gold" />
                <span>ركائزنا الأساسية</span>
              </div>
              <h2
                className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight"
                style={{ lineHeight: 1.5 }}
              >
                القيم التي نبني بها <span className="text-maysar-gold">ثقة</span> عملائنا
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((v, idx) => {
                const Icon = v.icon;
                return (
                  <Reveal key={idx} delay={(idx % 2) * 100} className="h-full">
                    <div className="h-full p-6 sm:p-7 rounded-3xl bg-maysar-cream border border-[#c4a46a]/30 hover:border-maysar-green/40 hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none flex items-start gap-4">
                      <div className="w-11 h-11 shrink-0 rounded-2xl bg-white border border-[#c4a46a]/30 flex items-center justify-center text-maysar-green shadow-xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 space-y-2">
                        <h3 className="text-base font-semibold text-maysar-green font-display leading-snug">
                          {v.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">{v.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Cream Closing CTA Band */}
        <ClosingCtaBand
          variant="cream"
          title={<>تصفح <span className="text-maysar-gold">مشاريعنا</span> السكنية المتاحة</>}
          subtitle="تعرف على نماذج تاون هاوس الشامخة والخيارات السكنية المتاحة حالياً."
          ctaTo="/projects"
          ctaLabel="دليل المشاريع"
        />
      </main>

      <Footer settings={navigationSettings} />
      <FloatingWhatsApp />
    </div>
  );
}
