import Reveal from '../ui/Reveal.jsx';
import { getStaggerDelay } from '../ui/revealUtils.js';

export default function HomeStatsBand({
  projectsCount = null,
  unitsCount = null,
  modelsCount = null,
  availableUnitsCount = null,
  loading = false,
}) {
  const formatStat = (val) => {
    if (loading || typeof val !== 'number' || Number.isNaN(val) || val <= 0) {
      return '—';
    }
    return val;
  };

  const stats = [
    { label: 'المشاريع المطروحة', value: formatStat(projectsCount) },
    { label: 'الوحدات', value: formatStat(unitsCount) },
    { label: 'النماذج', value: formatStat(modelsCount) },
    { label: 'متاح للحجز', value: formatStat(availableUnitsCount) },
  ];

  return (
    <section className="py-16 md:py-20 bg-maysar-green border-y border-[#c4a46a]/30" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
          {stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={getStaggerDelay(idx, 120)} direction="up">
              <div className="rounded-3xl bg-maysar-deep border border-[#c4a46a]/35 px-5 py-7 text-center space-y-2 shadow-xs">
                <span className="block font-display font-semibold text-3xl sm:text-5xl text-maysar-gold tabular-nums">
                  {stat.value}
                </span>
                <span className="block text-xs sm:text-sm font-medium text-maysar-cream/85">
                  {stat.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
