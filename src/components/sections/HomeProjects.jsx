import { Link } from 'react-router-dom';
import { MapPin, ArrowLeft, Building2, RefreshCw } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { staggerStageProps, useInViewOnce } from '../ui/revealUtils.js';

const statusBadge = {
  available: { label: 'متاح للحجز', cls: 'bg-maysar-green text-maysar-gold border-[#c4a46a]/40' },
  under_development: { label: 'قيد التطوير والإنشاء', cls: 'bg-maysar-deep text-maysar-gold border-[#c4a46a]/40' },
  completed: { label: 'مكتمل بالكامل', cls: 'bg-maysar-deep text-maysar-cream border-white/20' },
};

function ZigzagProjectRow({ project, isReversed }) {
  const [rowRef, inView, prefersReduced] = useInViewOnce({ threshold: 0.15 });
  const badge = statusBadge[project.status] || statusBadge.available;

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
      className={`group bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 overflow-hidden shadow-xs hover:border-maysar-green/40 transition-[opacity,transform,border-color] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Media Column */}
        <div
          className={`lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] bg-maysar-deep overflow-hidden ${isReversed ? 'lg:order-2' : ''
            }`}
        >
          <img
            src={project.heroImageUrl || '/images/shamkha/hero-exterior.webp'}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maysar-deep/75 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-4 right-4 z-10">
            <span className={`px-3 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md shadow-xs ${badge.cls}`}>
              {badge.label}
            </span>
          </div>
        </div>

        {/* Text Column with 3-Stage Scroll Caption */}
        <div
          className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white/80 space-y-5 ${isReversed ? 'lg:order-1' : ''
            }`}
        >
          <div className="space-y-3">
            {/* Stage 1: Label */}
            <div
              style={stage1.style}
              className={`flex items-center gap-1.5 text-xs text-maysar-deep/70 ${stage1.className}`}
            >
              <MapPin className="w-3.5 h-3.5 text-maysar-green" />
              <span>{project.city} {project.district ? `— ${project.district}` : ''}</span>
            </div>

            {/* Stage 2: Title */}
            <h3
              style={stage2.style}
              className={`text-xl sm:text-2xl font-semibold font-display text-maysar-green ${stage2.className}`}
            >
              {project.name}
            </h3>

            {/* Stage 3: Description */}
            <p
              style={stage3.style}
              className={`text-xs sm:text-sm text-maysar-deep/80 leading-relaxed ${stage3.className}`}
            >
              {project.tagline || project.description}
            </p>

            {project.specs && project.specs.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-1.5">
                {project.specs.slice(0, 3).map((s, i) => (
                  <span key={i} className="text-[10px] bg-maysar-cream text-maysar-green px-2.5 py-1 rounded-lg border border-[#c4a46a]/30 font-medium">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#c4a46a]/25 flex items-center justify-between">
            <span className="text-[11px] font-bold text-maysar-deep/75">تواصل لمعرفة السعر</span>
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-maysar-green hover:text-maysar-gold transition"
            >
              <span>التفاصيل والنماذج</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform motion-reduce:transition-none motion-reduce:transform-none" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomeProjects({ projects = [], loading = false }) {
  const displayProjects = projects.length > 0
    ? projects.filter((p) => p.slug !== 'shamkha')
    : [];

  const effectiveProjects = displayProjects.length > 0 ? displayProjects : projects;

  return (
    <section className="py-20 md:py-28 bg-maysar-cream border-b border-[#c4a46a]/25 overflow-hidden" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-sand border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
              <Building2 className="w-3.5 h-3.5 text-maysar-gold" />
              <span>محفظة التطوير السكني</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-[1.3]">
              مشاريع سكنية نوعية بالمنطقة الشرقية
            </h2>
            <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed font-normal">
              نطور مجتمعات تاون هاوس حديثة تلبي تطلعات السكن الراقي والاستثمار الآمن، مع التزام تام بجودة التنفيذ واستقلالية الوحدات.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#c4a46a]/60 hover:border-maysar-green text-maysar-green text-xs font-bold transition duration-300 hover:bg-maysar-sand self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>دليل المشاريع السكنية</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* Dynamic Project Zigzag Rows */}
        {loading ? (
          <div className="py-16 text-center text-xs text-maysar-deep/60 flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-5 h-5 animate-spin text-maysar-green" />
            <span>جاري تحديث بيانات المشاريع...</span>
          </div>
        ) : effectiveProjects.length === 0 ? (
          <Reveal className="p-12 text-center space-y-2 bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 text-xs text-maysar-deep/75">
            <p>يتم حالياً تجهيز وإطلاق المشاريع السكنية القادمة من قبل فريق التطوير.</p>
            <Link to="/contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-maysar-green pt-2">
              <span>تواصل للاستفسار عن الطروحات الجديدة</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </Reveal>
        ) : (
          <div className="space-y-8">
            {effectiveProjects.slice(0, 3).map((project, idx) => (
              <ZigzagProjectRow
                key={project._id || project.slug}
                project={project}
                isReversed={idx % 2 === 1}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
