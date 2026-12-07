import { Link } from 'react-router-dom';
import { MapPin, ArrowLeft } from 'lucide-react';

const statusBadge = {
  available: { label: 'متاح للحجز', cls: 'bg-maysar-green text-maysar-gold border-[#c4a46a]/40' },
  under_development: { label: 'قيد التطوير والإنشاء', cls: 'bg-maysar-deep text-maysar-gold border-[#c4a46a]/40' },
  completed: { label: 'مكتمل بالكامل', cls: 'bg-maysar-deep text-maysar-cream border-white/20' },
};

export default function ProjectCard({ project }) {
  const badge = statusBadge[project.status] || statusBadge.available;

  return (
    <div
      className="group h-full bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 overflow-hidden shadow-xs hover:border-maysar-green/40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none flex flex-col justify-between"
      dir="rtl"
    >
      <div className="flex-1 flex flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-maysar-deep">
          {project.heroImageUrl && (
            <img
              src={project.heroImageUrl}
              alt={project.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
              loading="lazy"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-maysar-deep/75 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-4 right-4 z-10">
            <span className={`px-3 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md shadow-xs ${badge.cls}`}>
              {badge.label}
            </span>
          </div>
        </div>

        <div className="flex-1 p-7 sm:p-8 bg-white/80 space-y-4">
          {(project.city || project.district) && (
            <div className="flex items-center gap-1.5 text-xs text-maysar-deep/70">
              <MapPin className="w-3.5 h-3.5 text-maysar-green" />
              <span>{project.city} {project.district ? `— ${project.district}` : ''}</span>
            </div>
          )}

          <h3 className="text-xl sm:text-2xl font-semibold font-display text-maysar-green leading-snug">
            {project.name}
          </h3>

          {(project.tagline || project.description) && (
            <p className="text-xs sm:text-sm text-maysar-deep/80 line-clamp-2 leading-relaxed font-normal">
              {project.tagline || project.description}
            </p>
          )}

          {project.specs && project.specs.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {project.specs.slice(0, 4).map((s, i) => (
                <span
                  key={i}
                  className="text-[10px] bg-maysar-cream text-maysar-green px-2.5 py-1 rounded-lg border border-[#c4a46a]/30 font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-7 sm:px-8 py-5 border-t border-[#c4a46a]/25 flex items-center justify-between bg-maysar-sand">
        <span className="text-xs font-bold text-maysar-deep/75">تواصل لمعرفة السعر</span>
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-maysar-green hover:text-maysar-gold transition"
        >
          <span>التفاصيل والنماذج</span>
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform motion-reduce:transition-none motion-reduce:transform-none" />
        </Link>
      </div>
    </div>
  );
}
