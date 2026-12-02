import { Building2 } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import PageHero from '../sections/PageHero.jsx';

export default function ProjectsHeader({ projectCount = null, settings = null }) {
  const countDisplay =
    typeof projectCount === 'number' && projectCount > 0 ? `${projectCount}+ مشاريع` : '—';

  return (
    <div dir="rtl">
      <PageHero
        eyebrow="مشاريعنا"
        icon={Building2}
        titleLine1="مشاريع سكنية"
        titleLine2="صُممت لتدوم أجيالاً"
        subtitle={
          settings?.siteCopy?.projectsHeaderDesc?.trim() ||
          'استكشف مجتمعات تاون هاوس ودوبلكسات مُيسر للتطوير العقاري بالمنطقة الشرقية. وحدات مستقلة إنشائياً تُنفذ وفق متطلبات كود البناء السعودي.'
        }
        hasFloatingBar
      />

      {/* Floating 3-Cell Stat Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-[60px]">
        <Reveal delay={120} className="bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-3">
            <div className="min-w-0 p-5 sm:p-7 border-b sm:border-b-0 sm:border-l border-[#c4a46a]/30">
              <span className="text-[11px] sm:text-xs text-maysar-deep/65 block font-medium">المشاريع المطروحة</span>
              <span className="text-lg sm:text-xl font-semibold font-display text-maysar-green leading-snug tabular-nums mt-1.5 block">
                {countDisplay}
              </span>
            </div>

            <div className="min-w-0 p-5 sm:p-7 border-b sm:border-b-0 sm:border-l border-[#c4a46a]/30">
              <span className="text-[11px] sm:text-xs text-maysar-deep/65 block font-medium">الملكية العقارية</span>
              <span className="text-lg sm:text-xl font-semibold font-display text-maysar-green leading-snug tabular-nums mt-1.5 block">
                {settings?.siteCopy?.projectsHeaderStat?.trim() || 'وحدات مستقلة'}
              </span>
            </div>

            <div className="min-w-0 p-5 sm:p-7">
              <span className="text-[11px] sm:text-xs text-maysar-deep/65 block font-medium">الضمانات المعتمدة</span>
              <span className="text-lg sm:text-xl font-semibold font-display text-maysar-green leading-snug tabular-nums mt-1.5 block">
                توثيق وشهادات المصنع
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
