import { MapPin } from 'lucide-react';

const STATUS_OPTIONS = [
  { id: 'all', label: 'كافة الحالات' },
  { id: 'available', label: 'متاح للحجز' },
  { id: 'under_development', label: 'قيد التطوير' },
  { id: 'completed', label: 'مكتمل' },
];

export default function ProjectsFilterBar({
  activeStatus,
  onStatusChange,
  activeCity,
  onCityChange,
  cities = [],
  resultCount = 0,
}) {
  return (
    <div className="py-3 space-y-4 border-b border-[#c4a46a]/25" dir="rtl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
        {/* Status Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {STATUS_OPTIONS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onStatusChange(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors duration-200 whitespace-nowrap ${
                activeStatus === tab.id
                  ? 'bg-maysar-green border-maysar-green text-maysar-cream'
                  : 'bg-maysar-sand border-[#c4a46a]/35 text-maysar-deep hover:border-maysar-green/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Live Count */}
        <div className="flex items-center justify-end">
          <span className="text-xs font-medium text-maysar-deep/80 tabular-nums">
            عرض <span className="font-bold text-maysar-green">{resultCount}</span> {resultCount === 1 ? 'مشروع' : 'مشاريع'}
          </span>
        </div>
      </div>

      {/* City Chips Row */}
      {cities.length > 0 && (
        <div className="flex items-center gap-2 pt-3 pb-2 border-t border-[#c4a46a]/25 overflow-x-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-maysar-deep/80 shrink-0 ml-1">
            <MapPin className="w-3.5 h-3.5 text-maysar-green" />
            <span>المدينة:</span>
          </div>
          <button
            type="button"
            onClick={() => onCityChange('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-200 whitespace-nowrap ${
              activeCity === 'all'
                ? 'bg-maysar-green border-maysar-green text-maysar-cream'
                : 'bg-maysar-sand border-[#c4a46a]/35 text-maysar-deep hover:border-maysar-green/40'
            }`}
          >
            كافة المدن
          </button>
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => onCityChange(city)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-200 whitespace-nowrap ${
                activeCity === city
                  ? 'bg-maysar-green border-maysar-green text-maysar-cream'
                  : 'bg-maysar-sand border-[#c4a46a]/35 text-maysar-deep hover:border-maysar-green/40'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
