import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft, RefreshCw, CheckCircle2, ShieldCheck, Building2 } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingWhatsApp from '../components/ui/FloatingWhatsApp.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { getStaggerDelay, staggerStageProps, useInViewOnce } from '../components/ui/revealUtils.js';
import BookingForm from '../components/sections/BookingForm.jsx';
import ProjectStatsBar from '../components/projectDetail/ProjectStatsBar.jsx';
import ProjectModelsTabs from '../components/projectDetail/ProjectModelsTabs.jsx';
import ProjectGallery from '../components/projectDetail/ProjectGallery.jsx';
import PlanLightbox from '../components/projectDetail/PlanLightbox.jsx';
import { groupGuarantees } from '../components/projectDetail/guaranteeGroups.js';
import { sortUnitsForDisplay } from '../components/projectDetail/unitOrder.js';
import { fetchProject, fetchModels, fetchUnits } from '../services/api.js';
import { models as staticModels } from '../data/modelsData.js';
import { units as staticUnits } from '../data/unitsData.js';

const fallbackShamkhaProject = {
  _id: 'shamkha-default',
  slug: 'shamkha',
  name: 'تاون هاوس الشامخة',
  tagline: 'مجتمع سكني فاخر بتصاميم عصرية وضمانات شاملة',
  description: 'مشروع تاون هاوس الشامخة بالدمام يجمع بين الخصوصية التامة والاستقلالية المعمارية في موقع استراتيجي مطل على حديقة الأثير العامة.',
  city: 'الدمام',
  district: 'حي حديقة الأثير',
  status: 'available',
  heroImageUrl: '/images/shamkha/hero-exterior.webp',
  masterplanUrl: '/images/shamkha/masterplan.webp',
  contactPhone: '0543555223',
  whatsappNumber: '966543555223',
  specs: ['وحدات مستقلة', 'عدادات مستقلة', 'كراج خاص', 'تأسيس مصعد'],
  guarantees: [
    { title: 'التمديدات الصحية', duration: 'توريدات معتمدة', details: 'مواصفات قياسية' },
    { title: 'العوازل المائية والحرارية', duration: 'عزل معتمد', details: 'مواصفات قياسية' },
  ],
};

const fallbackFormattedModels = staticModels.map((m) => ({
  _id: `model-${m.code}`,
  code: m.code,
  name: m.name,
  area: m.area,
  totalArea: m.totalArea,
  floors: m.floors,
  bedrooms: m.rooms || 3,
  bathrooms: m.baths || 4,
  startingPrice: 0,
  description: m.subtitle || m.description || '',
  floorPlanImageUrl: m.mediaViews?.floorplan?.local || m.image,
  renderImageUrl: m.image,
}));

const STATUS_LABELS = {
  available: 'متاح للحجز',
  under_development: 'قيد التطوير والإنشاء',
  completed: 'مكتمل بالكامل',
};

function extractAreaNumber(model) {
  if (typeof model?.totalArea === 'number' && model.totalArea > 0) return model.totalArea;
  const raw = String(model?.area || '');
  const matches = raw.match(/\d+(?:\.\d+)?/g);
  if (!matches || matches.length === 0) return 0;
  return Math.max(...matches.map(Number).filter((n) => !Number.isNaN(n)));
}

function toTrimmedPlanUrl(url) {
  if (!url || typeof url !== 'string') return '';
  return url.replace(/^(\/images\/shamkha\/plan-[a-f]-[12])\.webp$/i, '$1.webp');
}

function normalizeModel(raw, isShamkhaProject) {
  const codeKey = String(raw?.code || '').trim().toUpperCase();
  const fb = isShamkhaProject
    ? staticModels.find((s) => String(s.code || '').toUpperCase() === codeKey)
    : null;

  const rawPrimaryPlan = raw?.floorPlanImageUrl || fb?.mediaViews?.floorplan?.local || '';
  const primaryPlan = toTrimmedPlanUrl(rawPrimaryPlan);
  const planImages = [];
  if (primaryPlan) {
    planImages.push({ title: fb?.gallery?.find((g) => toTrimmedPlanUrl(g.url) === primaryPlan || g.url === rawPrimaryPlan)?.title || '', url: primaryPlan });
  }
  if (fb?.gallery) {
    fb.gallery.forEach((g) => {
      if (g?.url && g.url.includes('plan-')) {
        const trimmedUrl = toTrimmedPlanUrl(g.url);
        if (!planImages.some((p) => p.url === trimmedUrl)) {
          planImages.push({ title: g.title || '', url: trimmedUrl });
        }
      }
    });
  }

  return {
    ...raw,
    renderImageUrl: raw?.renderImageUrl || fb?.image || '',
    floorPlanImageUrl: primaryPlan,
    planImages,
    bedrooms: raw?.bedrooms !== undefined && raw?.bedrooms !== null && raw?.bedrooms !== ''
      ? raw.bedrooms
      : (fb?.rooms || ''),
    bathrooms: raw?.bathrooms !== undefined && raw?.bathrooms !== null && raw?.bathrooms !== ''
      ? raw.bathrooms
      : (fb?.baths ?? ''),
    description: raw?.description || fb?.subtitle || fb?.description || '',
    totalArea: raw?.totalArea ?? fb?.totalArea,
  };
}

export default function ProjectDetailPage({ navigationSettings = null }) {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const requestedModel = searchParams.get('model');

  const [project, setProject] = useState(null);
  const [models, setModels] = useState([]);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeModelCode, setActiveModelCode] = useState('');
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [activeTab, setActiveTab] = useState('specs');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [hasPassedHero, setHasPassedHero] = useState(false);
  const [isBookingVisible, setIsBookingVisible] = useState(false);

  const heroSectionRef = useRef(null);
  const bookingSectionRef = useRef(null);
  const [heroCaptionRef, heroCaptionInView, heroPrefersReduced] = useInViewOnce({ threshold: 0.1 });

  useEffect(() => {
    setLoading(true);
    const isShamkha = !slug || slug === 'shamkha';

    Promise.allSettled([fetchProject(slug), fetchModels({ slug }), fetchUnits({ slug })])
      .then(([projRes, modelsRes, unitsRes]) => {
        const projData = projRes.status === 'fulfilled' ? projRes.value?.data : null;
        const modelsData = modelsRes.status === 'fulfilled' ? modelsRes.value?.data : null;
        const unitsData = unitsRes.status === 'fulfilled' ? unitsRes.value?.data : null;
        setProject(projData || (isShamkha ? fallbackShamkhaProject : null));
        setModels((modelsData && modelsData.length > 0) ? modelsData : (isShamkha ? fallbackFormattedModels : []));
        setUnits((unitsData && unitsData.length > 0) ? unitsData : (isShamkha ? staticUnits : []));
      })
      .catch(() => {
        setProject(isShamkha ? fallbackShamkhaProject : null);
        setModels(isShamkha ? fallbackFormattedModels : []);
        setUnits(isShamkha ? staticUnits : []);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const isShamkhaProject = !slug || slug === 'shamkha' || project?.slug === 'shamkha';

  const normalizedModels = useMemo(
    () => models.map((m) => normalizeModel(m, isShamkhaProject)),
    [models, isShamkhaProject]
  );

  useEffect(() => {
    if (normalizedModels.length === 0) return;
    const match = requestedModel
      ? normalizedModels.find((m) => m.code?.toUpperCase() === requestedModel.toUpperCase())
      : null;
    setActiveModelCode((match || normalizedModels[0])?.code || '');
    if (match) {
      const el = document.getElementById('project-models-section');
      if (el) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    }
  }, [requestedModel, normalizedModels]);

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHasPassedHero(!entry.isIntersecting && entry.boundingClientRect.top <= 0);
      },
      { threshold: 0.05 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [loading, project]);

  useEffect(() => {
    const el = bookingSectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsBookingVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loading, project]);

  const activeModel = useMemo(
    () => normalizedModels.find((m) => m.code === activeModelCode) || null,
    [normalizedModels, activeModelCode]
  );

  const allPlans = useMemo(() => {
    const list = [];
    normalizedModels.forEach((m) => {
      (m.planImages || []).forEach((p) => {
        list.push({
          url: p.url,
          title: p.title || '',
          modelCode: m.code || '',
          modelName: m.name || '',
        });
      });
    });
    return list;
  }, [normalizedModels]);

  const handleOpenPlanLightbox = useCallback(
    (model, planUrl = null) => {
      const targetUrl = planUrl || model?.floorPlanImageUrl || model?.planImages?.[0]?.url;
      if (!targetUrl || allPlans.length === 0) return;
      const idx = allPlans.findIndex((p) => p.modelCode === model.code && p.url === targetUrl);
      setLightboxIndex(idx >= 0 ? idx : 0);
    },
    [allPlans]
  );

  const scrollToBooking = useCallback(() => {
    const el = bookingSectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-maysar-cream flex items-center justify-center text-xs text-maysar-deep gap-2 font-sans" dir="rtl">
        <RefreshCw className="w-5 h-5 text-maysar-green animate-spin motion-reduce:animate-none" />
        <span>جاري تحميل بيانات المشروع...</span>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col justify-between font-sans" dir="rtl">
        <Navbar settings={navigationSettings} />
        <div className="max-w-md mx-auto text-center py-24 space-y-4 px-4">
          <div className="p-8 rounded-3xl bg-maysar-green text-maysar-cream border border-[#c4a46a]/35 space-y-4">
            <h1 className="text-xl font-semibold text-maysar-gold font-display">المشروع غير موجود</h1>
            <p className="text-xs text-maysar-cream/80">تأكد من صحة الرابط أو تصفح المشاريع المتاحة.</p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-maysar-cream hover:bg-white text-maysar-green text-xs font-bold rounded-xl transition"
            >
              <span>العودة للمشاريع</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <Footer settings={navigationSettings} />
      </div>
    );
  }

  const vs = project.visibleSections || {};
  const projectHeroImage = project.heroImageUrl || project.heroImage || '';
  const guarantees = Array.isArray(project.guarantees) ? project.guarantees.filter(Boolean) : [];
  const groupedGuarantees = groupGuarantees(guarantees);
  const orderedUnits = sortUnitsForDisplay(units);
  const landmarks = Array.isArray(project.landmarks)
    ? project.landmarks.filter((item) => item && (item.name || item.label))
    : [];
  const statusLabel = STATUS_LABELS[project.status] || '—';
  const locationLabel = project.city
    ? `${project.city}${project.district ? ` — ${project.district}` : ''}`
    : '—';

  const unitsCount = units.length > 0 ? units.length : null;
  const availableCount = units.length > 0
    ? units.filter((u) => u.status === 'available').length
    : null;
  const modelsCount = normalizedModels.length > 0 ? normalizedModels.length : null;
  const largestArea = normalizedModels.length > 0
    ? Math.max(...normalizedModels.map(extractAreaNumber), 0)
    : 0;

  const showStickyCta = hasPassedHero && !isBookingVisible && lightboxIndex === null;
  const heroStage1 = staggerStageProps(heroCaptionInView, heroPrefersReduced, 60);
  const heroStage2 = staggerStageProps(heroCaptionInView, heroPrefersReduced, 180);
  const heroStage3 = staggerStageProps(heroCaptionInView, heroPrefersReduced, 300);

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar settings={navigationSettings} />

      {/* 1. Full-Bleed Hero with Subtle Slow Zoom & Staggered Caption */}
      <section
        ref={heroSectionRef}
        style={projectHeroImage ? { backgroundImage: `url("${projectHeroImage}")` } : undefined}
        className="relative min-h-[380px] sm:min-h-[430px] flex items-center bg-[#243127] bg-cover bg-center text-maysar-cream pt-10 pb-20 sm:pt-14 sm:pb-24 overflow-hidden"
      >
        {projectHeroImage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-[#182018]/85 via-[#182018]/65 to-[#182018]/55"
          />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
          <img
            src="/brand/brand-logo.png"
            alt=""
            className="h-[210px] sm:h-[280px] lg:h-[340px] w-auto max-w-[70vw] object-contain opacity-[0.12]"
          />
        </div>

        <div ref={heroCaptionRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-5">
            <div style={heroStage1.style} className={`flex flex-wrap items-center gap-2.5 ${heroStage1.className}`}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-cream text-xs font-bold text-maysar-green border border-[#c4a46a]/45 shadow-xs">
                <MapPin className="w-3.5 h-3.5 text-maysar-green shrink-0" />
                <span>{locationLabel}</span>
              </span>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-maysar-deep/90 text-xs font-bold text-maysar-cream border border-[#c4a46a]/40 backdrop-blur-sm">
                {statusLabel}
              </span>
            </div>

            <h1
              style={heroStage2.style}
              className={`text-3xl sm:text-5xl font-semibold font-display text-maysar-gold leading-tight ${heroStage2.className}`}
            >
              {project.name || '—'}
            </h1>

            <p
              style={heroStage3.style}
              className={`text-xs sm:text-base text-maysar-cream/90 max-w-2xl leading-relaxed font-normal ${heroStage3.className}`}
            >
              {project.description || project.tagline || '—'}
            </p>

            <Reveal direction="up" delay={360} className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={scrollToBooking}
                className="px-6 py-3 rounded-xl bg-maysar-cream hover:bg-white text-maysar-green font-bold text-xs sm:text-sm transition-colors duration-300 shadow-xs inline-flex items-center gap-2"
              >
                <span>احجز استشارة المشروع</span>
                <ArrowLeft className="w-4 h-4 text-maysar-green" />
              </button>

              {vs.models !== false && normalizedModels.length > 0 && (
                <a
                  href="#project-models-section"
                  className="px-6 py-3 rounded-xl bg-maysar-deep/75 hover:bg-maysar-deep text-maysar-cream border border-[#c4a46a]/40 backdrop-blur-sm font-bold text-xs sm:text-sm transition-colors duration-300"
                >
                  النماذج والمخططات المعمارية
                </a>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Overlapping Stats Bar (Real Values Only, 2 Cols on Phone) */}
      <ProjectStatsBar
        unitsCount={unitsCount}
        availableCount={availableCount}
        modelsCount={modelsCount}
        largestArea={largestArea > 0 ? largestArea : null}
      />

      {/* 3. Architectural Models Section (Dark Green Cards on Cream Band) */}
      {vs.models !== false && normalizedModels.length > 0 && (
        <ProjectModelsTabs
          models={normalizedModels}
          activeModel={activeModel}
          onSelectModel={(m) => setActiveModelCode(m ? m.code : '')}
          onOpenPlanLightbox={handleOpenPlanLightbox}
        />
      )}

      {/* 4. Unit Matrix Section (Cream Band + Dark Green Unit Cards) */}
      {vs.unitMatrix !== false && units.length > 0 && (
        <section className="py-20 md:py-28 bg-maysar-cream text-maysar-deep border-b border-[#c4a46a]/25 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal direction="right" className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-green border border-[#c4a46a]/40 text-xs font-bold text-maysar-cream">
                <Building2 className="w-3.5 h-3.5 text-maysar-cream" />
                <span>مصفوفة الوحدات السكنية</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
                الوحدات وحالة التوفر (<span className="tabular-nums">{units.length || '—'}</span> وحدة)
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
              {orderedUnits.map((u, idx) => {
                const isSelected = selectedUnit?.unitCode === u.unitCode;
                const priceLabel = Number(u.price) > 0
                  ? `${Number(u.price).toLocaleString('en-US')} ر.س`
                  : 'تواصل لمعرفة السعر';

                return (
                  <Reveal
                    key={u.unitCode}
                    delay={getStaggerDelay(idx % 5, 80)}
                    direction={idx % 2 === 0 ? 'up' : 'fade'}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedUnit(u)}
                      className={`w-full h-full p-4 rounded-2xl border transition-colors text-right flex flex-col justify-between ${isSelected
                        ? 'bg-maysar-deep text-maysar-cream border-[#c4a46a]/70 shadow-sm'
                        : 'bg-maysar-green border-[#c4a46a]/35 text-maysar-cream hover:border-[#c4a46a]/70'
                        }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-mono font-bold text-xs tabular-nums text-maysar-gold">
                            {u.unitCode || '—'}
                          </span>
                          <span
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${isSelected
                              ? 'bg-maysar-cream text-maysar-green border-transparent'
                              : u.status === 'available'
                                ? 'bg-maysar-cream text-maysar-green border-transparent'
                                : 'bg-maysar-sand text-maysar-deep/75 border-[#c4a46a]/25'
                              }`}
                          >
                            {u.status === 'available' ? 'متاح' : u.status === 'reserved' ? 'محجوز' : 'مباع'}
                          </span>
                        </div>
                        <span className="text-[11px] block text-maysar-cream/85">
                          نموذج {u.model || '—'}
                        </span>
                      </div>
                      <div
                        className={`mt-3 pt-2 border-t text-[11px] font-bold tabular-nums ${isSelected
                          ? 'border-maysar-cream/20 text-maysar-gold'
                          : 'border-[#c4a46a]/25 text-maysar-gold'
                          }`}
                      >
                        {priceLabel}
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {vs.gallery !== false && (
        <ProjectGallery gallery={project.galleryImages || project.gallery || []} projectName={project.name} />
      )}

      {vs.location !== false && landmarks.length > 0 && (
        <section className="py-16 md:py-20 bg-maysar-cream text-maysar-deep border-b border-[#c4a46a]/25 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
            <Reveal direction="right">
              <h2 className="text-2xl sm:text-3xl font-semibold font-display text-maysar-green">المعالم القريبة</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {landmarks.map((item, index) => {
                const distance = item.distance !== undefined && item.distance !== null && item.distance !== ''
                  ? item.distance
                  : (item.minutes !== undefined && item.minutes !== null ? `${item.minutes} دقيقة` : '');
                return (
                  <Reveal key={`${item.name || item.label}-${index}`} delay={getStaggerDelay(index, 80)}>
                    <div className="h-full p-5 rounded-2xl bg-maysar-green border border-[#c4a46a]/35 flex items-center justify-between gap-3 text-maysar-cream">
                      <div className="flex items-center gap-2 min-w-0">
                        <MapPin className="w-4 h-4 text-maysar-gold shrink-0" />
                        <span className="font-semibold">{item.name || item.label}</span>
                      </div>
                      {distance !== '' && <span className="text-xs font-bold text-maysar-gold tabular-nums shrink-0">{distance}</span>}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. Specs, Guarantees & After-Sales Tabs (Cream Band + Staggered Green Cards) */}
      {(() => {
        const specsItems = project.specs?.length
          ? project.specs
          : ['وحدات مستقلة', 'عوازل معتمدة', 'كراج خاص'];
        const afterSalesItems = Array.isArray(project.afterSales)
          ? project.afterSales.filter(Boolean)
          : [];
        const availableTabs = [
          ...(specsItems.length > 0 ? [['specs', 'المواصفات الفنية']] : []),
          ...(guarantees.length > 0 ? [['guarantees', 'الضمانات المعتمدة']] : []),
          ...(vs.afterSales !== false && afterSalesItems.length > 0
            ? [['afterSales', 'خدمات ما بعد البيع']]
            : []),
        ];
        if (availableTabs.length === 0) return null;
        const effectiveTab = availableTabs.some(([k]) => k === activeTab)
          ? activeTab
          : availableTabs[0][0];

        return (
          <section className="py-20 md:py-24 bg-maysar-cream text-maysar-deep border-b border-[#c4a46a]/25 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              {availableTabs.length > 1 && (
                <Reveal direction="right">
                  <div className="flex items-center gap-2 border-b border-[#c4a46a]/25 pb-3 overflow-x-auto">
                    {availableTabs.map(([k, lbl]) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setActiveTab(k)}
                        className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${effectiveTab === k
                          ? 'bg-maysar-green border-maysar-green text-maysar-cream'
                          : 'bg-maysar-cream text-maysar-deep border-[#c4a46a]/45 hover:border-maysar-green/60'
                          }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </Reveal>
              )}

              {effectiveTab === 'specs' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                  {specsItems.map((s, i) => (
                    <Reveal key={i} delay={getStaggerDelay(i, 100)} direction={i % 2 === 0 ? 'left' : 'right'}>
                      <div className="h-full p-5 rounded-3xl bg-maysar-green border border-[#c4a46a]/35 flex items-center gap-3 text-maysar-cream shadow-xs">
                        <div className="w-10 h-10 rounded-2xl bg-maysar-deep text-maysar-cream flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <span className="font-medium">{s}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}

              {effectiveTab === 'guarantees' && guarantees.length > 0 && (
                <div className="space-y-10">
                  {groupedGuarantees.map((group) => (
                    <div key={group.id} className="space-y-4">
                      {group.label && (
                        <Reveal direction="right">
                          <div className="flex items-center gap-3">
                            <h3 className="text-sm sm:text-base font-semibold font-display text-maysar-green whitespace-nowrap">{group.label}</h3>
                            <span className="flex-1 h-px bg-[#c4a46a]/40" />
                          </div>
                        </Reveal>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                        {group.items.map((g, i) => (
                          <Reveal key={`${group.id}-${i}`} delay={getStaggerDelay(i, 100)} direction={i % 2 === 0 ? 'left' : 'right'}>
                            <div className="h-full p-6 rounded-3xl bg-maysar-green border border-[#c4a46a]/35 space-y-1.5 shadow-xs">
                              <span className="font-semibold text-maysar-cream font-display text-sm block">{typeof g === 'string' ? g : g.title || '—'}</span>
                              {typeof g !== 'string' && <span className="text-maysar-gold font-bold block">{g.duration || '—'}</span>}
                              {typeof g !== 'string' && g.details && <span className="text-maysar-cream/75 text-[11px] block">{g.details}</span>}
                            </div>
                          </Reveal>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {effectiveTab === 'afterSales' && afterSalesItems.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  {afterSalesItems.map((a, i) => (
                    <Reveal key={i} delay={getStaggerDelay(i, 100)} direction={i % 2 === 0 ? 'left' : 'right'}>
                      <div className="h-full p-5 rounded-3xl bg-maysar-green border border-[#c4a46a]/35 flex items-center gap-3 text-maysar-cream shadow-xs">
                        <div className="w-10 h-10 rounded-2xl bg-maysar-deep text-maysar-cream flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <span className="font-medium">{a}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })()}

      {/* 6. Booking Section (Cream Band Wrapping Booking Card) */}
      <section
        id="booking"
        ref={bookingSectionRef}
        className="py-20 md:py-28 pb-24 sm:pb-28 bg-maysar-cream text-maysar-deep scroll-mt-28 overflow-hidden"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal direction="up" className="text-center space-y-3">
            <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
              حجز معاينة في {project.name || '—'}
            </h2>
            <p className="text-xs sm:text-sm text-maysar-deep/80">
              سجل اهتمامك وسيتم التواصل معك من قبل مستشار المبيعات المسؤول.
            </p>
          </Reveal>

          <Reveal direction="up" delay={120}>
            <BookingForm
              projectId={project._id}
              projectName={project.name}
              selectedUnitCode={selectedUnit?.unitCode}
              unitOptions={units.map((u) => [u.unitCode, `وحدة ${u.unitCode} — نموذج ${u.model}`])}
              onShowToast={() => { }}
            />
          </Reveal>
        </div>
      </section>

      <Footer settings={navigationSettings} />
      <FloatingWhatsApp whatsappNumber={project.whatsappNumber} projectName={project.name} />

      {/* 7. Sticky Bottom CTA Bar (Shown only after scrolling past Hero; hidden while Booking Form or Lightbox is active) */}
      <div
        aria-hidden={!showStickyCta}
        className={`fixed bottom-0 inset-x-0 z-30 bg-maysar-cream/95 backdrop-blur-md border-t border-[#c4a46a]/40 shadow-[0_-8px_28px_rgba(24,32,24,0.12)] transition-all duration-300 motion-reduce:transition-none ${showStickyCta
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-full pointer-events-none'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pl-16 sm:pl-48 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block font-display text-sm sm:text-base font-semibold text-maysar-green truncate">
              {project.name || '—'}
            </span>
            <span className="block text-[11px] text-maysar-deep/75 truncate tabular-nums">
              {selectedUnit?.unitCode ? `وحدة ${selectedUnit.unitCode}` : locationLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToBooking}
            className="px-4 sm:px-6 py-2.5 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream text-xs sm:text-sm font-bold transition-colors motion-reduce:transition-none inline-flex items-center gap-2 shrink-0 shadow-xs"
          >
            <span>احجز استشارة المشروع</span>
            <ArrowLeft className="w-4 h-4 text-maysar-cream" />
          </button>
        </div>
      </div>

      {/* 8. Plan Lightbox */}
      <PlanLightbox
        isOpen={lightboxIndex !== null}
        plans={allPlans}
        currentIndex={lightboxIndex ?? 0}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
