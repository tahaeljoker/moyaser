import { useEffect, useState } from 'react';
import { Building2, Compass, Layers, Cpu, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingWhatsApp from '../components/ui/FloatingWhatsApp.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import ClosingCtaBand from '../components/sections/ClosingCtaBand.jsx';
import { fetchSiteSettings } from '../services/api.js';

const servicesList = [
  {
    icon: Building2,
    num: '01',
    title: 'التطوير العقاري السكني الشامل',
    desc: 'تخطيط وتنفيذ مجتمعات تاون هاوس حديثة بمعايير هندسية متقدمة تضمن الاستقلالية التامة للوحدة والمدخل والكراج.',
    features: ['إشراف هندسي معتمد في جميع مراحل البناء', 'مطابقة شاملة لكود البناء السعودي الصارم'],
  },
  {
    icon: Compass,
    num: '02',
    title: 'التصميم المعماري الداخلي واستغلال الفراغات',
    desc: 'دراسات هندسية دقيقة لتوزيع المساحات تحقق أقصى درجات الراحة والخصوصية للعائلة، مع توظيف الأفنية السماوية (Sky Light) لتحقيق وفرة في الإنارة الطبيعية وتقليل استهلاك الطاقة.',
    features: ['مخططات وظيفية مدروسة للحياة اليومية', 'توزيع متوازن بين أجنحة النوم ومساحات الاستقبال', 'واجهات عصرية متناسقة مع الهوية العمرانية'],
  },
  {
    icon: Layers,
    num: '03',
    title: 'المطابخ والتشطيبات الفاخرة المعتمدة',
    desc: 'توريد وتركيب مواد تشطيب عالية الجودة بشراكة مع كبرى العلامات المعتمدة، لضمان استدامة التمديدات والدهانات والعوازل وفق المواصفات المعتمدة.',
    features: ['دهانات جوتن المعتمدة عالمياً ومحلياً', 'عوازل مائية وحرارية معتمدة من شركة الكهرباء'],
  },
  {
    icon: Cpu,
    num: '04',
    title: 'تأسيس البنية الذكية وحلول الأتمتة',
    desc: 'تجهيز الوحدات بالبنية التحتية اللازمة لدعم حلول المنازل الذكية، بما في ذلك أقفال الأبواب الإلكترونية، وأجهزة التحكم بالإضاءة والتكييف، وتأسيس شبكات الألياف البصرية.',
    features: ['تأسيس مسبق لتمديدات المصاعد في النماذج العلوية', 'نقاط تحكم ذكية للأمان ومراقبة المداخل', 'بنية اتصالات متطورة لتغطية كامل أرجاء المسكن'],
  },
];

export default function ServicesPage({ navigationSettings = null }) {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchSiteSettings().then((r) => r?.data && setSettings(r.data)).catch(() => { });
  }, []);

  const rawItems = settings?.siteContent?.servicesPageItems;
  const validItems = Array.isArray(rawItems)
    ? rawItems
      .filter((s) => s && typeof s.title === 'string' && s.title.trim() && typeof s.desc === 'string' && s.desc.trim())
      .map((s, idx) => {
        const base = servicesList[idx % servicesList.length];
        return {
          icon: base.icon,
          num: servicesList[idx]?.num || String(idx + 1).padStart(2, '0'),
          title: s.title.trim(),
          desc: s.desc.trim(),
          features: servicesList[idx]?.features || [],
        };
      })
    : [];
  const items = validItems.length > 0 ? validItems : servicesList;

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar settings={navigationSettings} />

      {/* 1. Hero (Centered Dark Green Band matching Home Hero) */}
      <PageHero
        eyebrow="مجالات اختصاصنا"
        icon={Compass}
        titleLine1="خدمات عقارية متكاملة"
        titleLine2="تبدأ من الفكرة حتى السكن"
        subtitle="نقدم منظومة تطويرية متكاملة تضمن أعلى درجات الموثوقية الهندسية والقيمة الاستثمارية المستدامة لعملائنا في المنطقة الشرقية."
      />

      <main className="flex-1 w-full">
        {/* 2. Cream Band: Services Cards */}
        <section className="py-20 md:py-28 bg-maysar-cream border-b border-[#c4a46a]/25 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {items.map((srv, idx) => {
                const Icon = srv.icon;
                return (
                  <Reveal key={idx} delay={(idx % 2) * 100} className="h-full">
                    <div className="group h-full rounded-3xl bg-maysar-sand border border-[#c4a46a]/30 hover:border-maysar-green/40 hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none shadow-xs overflow-hidden flex flex-col justify-between">
                      <div className="p-7 sm:p-8 bg-white/80 space-y-4 flex-1">
                        <div className="flex items-center justify-between">
                          <div className="w-12 h-12 rounded-2xl bg-maysar-cream border border-[#c4a46a]/35 text-maysar-green group-hover:bg-maysar-green group-hover:text-maysar-cream transition-colors duration-300 flex items-center justify-center shadow-xs">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="font-display text-sm font-semibold text-maysar-gold bg-[#243127] px-3 py-1 rounded-full border border-[#c4a46a]/35 tabular-nums">
                            {srv.num || '—'}
                          </span>
                        </div>

                        <h2 className="text-xl font-semibold text-maysar-green font-display" style={{ lineHeight: 1.6 }}>
                          {srv.title}
                        </h2>

                        <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">
                          {idx === 0 ? (settings?.siteCopy?.servicesPageDevDesc?.trim() || srv.desc) : srv.desc}
                        </p>
                      </div>

                      <div className="px-7 sm:px-8 py-5 border-t border-[#c4a46a]/25 space-y-2.5 text-xs text-maysar-gold bg-[#243127]">
                        {srv.features.map((f, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-maysar-gold shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Sand Band: Closing Consultation CTA */}
        <ClosingCtaBand
          variant="sand"
          title={<>ترغب في <span className="text-maysar-gold">استشارة هندسية</span> أو استفسار عن خدماتنا؟</>}
          subtitle="فريقنا متاح لتزويدك بكافة المخططات وجداول الكميات المعتمدة."
          ctaTo="/contact"
          ctaLabel="تواصل مع الفريق الهندسي"
        />
      </main>

      <Footer settings={navigationSettings} />
      <FloatingWhatsApp />
    </div>
  );
}
