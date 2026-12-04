import Reveal from '../ui/Reveal.jsx';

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
    <section className="py-12 md:py-16 bg-maysar-sand border-y border-[#c4a46a]/30" dir="rtl">
      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-maysar-cream border border-[#c4a46a]/35 px-5 py-6 text-center space-y-2"
            >
              <span className="block font-display font-semibold text-3xl sm:text-4xl text-maysar-green tabular-nums">
                {stat.value}
              </span>
              <span className="block text-xs sm:text-sm font-medium text-maysar-deep/80">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
