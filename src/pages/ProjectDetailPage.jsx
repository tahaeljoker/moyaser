import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft, RefreshCw, CheckCircle2, ShieldCheck, Layers, Building2 } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingWhatsApp from '../components/ui/FloatingWhatsApp.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import BookingForm from '../components/sections/BookingForm.jsx';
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
  contactPhone: '0500550223',
  whatsappNumber: '966500550223',
  specs: ['وحدات مستقلة', 'عدادات مستقلة', 'كراج خاص', 'تأسيس مصعد'],
  guarantees: [
    { title: 'التمديدات الصحية', duration: 'توريدات معتمدة', details: 'مواصفات قياسية' },
    { title: 'العوازل المائية والحرارية', duration: 'عزل معتمد', details: 'مواصفات قياسية' },
  ],
};

const fallbackFormattedModels = staticModels.map((m) => ({
  _id: `model-${m.code}`, code: m.code, name: m.name, area: m.area, floors: m.floors, bedrooms: m.rooms || 3, bathrooms: m.baths || 4, startingPrice: 0, description: m.subtitle || m.description || '', floorPlanImageUrl: m.mediaViews?.floorplan?.local || m.image, renderImageUrl: m.image,
}));

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const requestedModel = searchParams.get('model');
  const [project, setProject] = useState(null);
  const [models, setModels] = useState([]);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeModel, setActiveModel] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [activeTab, setActiveTab] = useState('specs');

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

  useEffect(() => {
    if (models.length > 0) {
      const match = requestedModel ? models.find((m) => m.code?.toUpperCase() === requestedModel.toUpperCase()) : null;
      setActiveModel(match || models[0]);
      if (match) {
        const el = document.getElementById('project-models-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [requestedModel, models]);

  if (loading) return (
    <div className="min-h-screen bg-maysar-cream flex items-center justify-center text-xs text-maysar-deep/75 gap-2 font-sans" dir="rtl">
      <RefreshCw className="w-5 h-5 text-maysar-green animate-spin motion-reduce:animate-none" /><span>جاري تحميل بيانات المشروع...</span>
    </div>
  );

  if (!project) return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col justify-between font-sans" dir="rtl">
      <Navbar />
      <div className="max-w-md mx-auto text-center py-24 space-y-4 px-4">
        <h1 className="text-xl font-semibold text-maysar-green font-display">المشروع غير موجود</h1>
        <p className="text-xs text-maysar-deep/75">تأكد من صحة الرابط أو تصفح المشاريع المتاحة.</p>
        <Link to="/projects" className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-maysar-green hover:bg-maysar-deep text-maysar-cream text-xs font-bold rounded-xl transition">
          <span>العودة للمشاريع</span><ArrowLeft className="w-4 h-4" />
        </Link>
      </div>
      <Footer />
    </div>
  );

  const vs = project.visibleSections || {};

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar />
      <section className="relative bg-[#243127] text-maysar-cream py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img src={project.heroImageUrl || '/images/shamkha/hero-exterior.webp'} alt={project.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#243127] via-[#243127]/85 to-[#243127]/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-deep/70 text-xs text-maysar-cream border border-maysar-cream/20">
            <MapPin className="w-3.5 h-3.5" /><span>{project.city} {project.district ? `- ${project.district}` : ''}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold font-display text-maysar-gold leading-tight">{project.name}</h1>
          <p className="text-xs sm:text-sm text-maysar-cream/85 max-w-2xl leading-relaxed">{project.description || project.tagline}</p>
          <div className="flex flex-wrap items-center gap-4 pt-3 text-xs">
            <span className="bg-maysar-deep/60 px-3.5 py-2 rounded-xl border border-maysar-cream/20 text-maysar-cream">وحدات مستقلة</span>
            <a href="#booking" className="px-6 py-2.5 bg-maysar-cream hover:bg-white text-maysar-green rounded-xl font-bold transition">احجز استشارة المشروع</a>
          </div>
        </div>
      </section>

      {vs.models !== false && models.length > 0 && (
        <section id="project-models-section" className="py-20 md:py-28 bg-maysar-cream border-b border-[#c4a46a]/25">
          <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-sand border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                <Layers className="w-3.5 h-3.5 text-maysar-gold" />
                <span>التصاميم الهندسية</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
                النماذج والمخططات <span className="text-maysar-gold">المعمارية</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#c4a46a]/25">
              {models.map((m) => (
                <button
                  key={m._id || m.code}
                  onClick={() => setActiveModel(m)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition whitespace-nowrap ${activeModel?.code === m.code
                      ? 'bg-maysar-green border-maysar-green text-maysar-cream'
                      : 'bg-maysar-sand text-maysar-deep border-[#c4a46a]/35 hover:border-maysar-green/40'
                    }`}
                >
                  نموذج {m.code}: {m.name}
                </button>
              ))}
            </div>
            {activeModel && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-maysar-sand p-6 sm:p-8 rounded-3xl border border-[#c4a46a]/30 shadow-xs">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl sm:text-2xl font-semibold font-display text-maysar-green">نموذج {activeModel.code} - {activeModel.name}</h3>
                    <span className="font-display text-xs font-semibold text-maysar-gold bg-[#243127] px-3.5 py-1.5 rounded-xl border border-[#c4a46a]/35 tabular-nums">
                      {Number(activeModel.startingPrice) > 0 ? `${Number(activeModel.startingPrice).toLocaleString('en-US')} ر.س` : 'تواصل لمعرفة السعر'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed">{activeModel.description}</p>
                  <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                    {[
                      ['المساحة', activeModel.area || '—'],
                      ['الأدوار', activeModel.floors || '—'],
                      ['غرف النوم', activeModel.bedrooms ? `${activeModel.bedrooms} أجنحة` : '—'],
                      ['دورات المياه', activeModel.bathrooms !== undefined && activeModel.bathrooms !== null && activeModel.bathrooms !== '' ? activeModel.bathrooms : '—'],
                    ].map(([lbl, val], idx) => (
                      <div key={idx} className="p-3.5 bg-maysar-cream rounded-2xl border border-[#c4a46a]/30">
                        <span className="text-maysar-deep/65 block text-[10px] mb-0.5">{lbl}</span>
                        <span className="font-bold text-maysar-green tabular-nums">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-white border border-[#c4a46a]/25">
                  <img src={activeModel.floorPlanImageUrl || activeModel.renderImageUrl || '/images/shamkha/masterplan.webp'} alt={activeModel.name} className="w-full h-80 object-contain p-4" />
                </div>
              </div>
            )}
          </Reveal>
        </section>
      )}

      {vs.unitMatrix !== false && units.length > 0 && (
        <section className="py-20 md:py-28 bg-maysar-sand border-b border-[#c4a46a]/25">
          <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-cream border border-[#c4a46a]/40 text-xs font-bold text-maysar-green">
                <Building2 className="w-3.5 h-3.5 text-maysar-gold" />
                <span>مصفوفة الوحدات السكنية</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
                الوحدات وحالة التوفر (<span className="text-maysar-gold tabular-nums">{units.length || '—'}</span> وحدة)
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
              {units.map((u) => {
                const isSelected = selectedUnit?.unitCode === u.unitCode;
                const priceLabel = Number(u.price) > 0 ? `${Number(u.price).toLocaleString('en-US')} ر.س` : 'تواصل لمعرفة السعر';
                return (
                  <div
                    key={u.unitCode}
                    onClick={() => setSelectedUnit(u)}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${isSelected
                        ? 'bg-maysar-green text-maysar-cream border-maysar-green shadow-sm'
                        : 'bg-maysar-cream border-[#c4a46a]/30 text-maysar-deep hover:border-maysar-green/40'
                      }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono font-bold text-xs tabular-nums">{u.unitCode || '—'}</span>
                        <span
                          className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${isSelected
                              ? 'bg-maysar-deep text-maysar-gold border border-[#c4a46a]/35'
                              : u.status === 'available'
                                ? 'bg-maysar-green text-maysar-gold'
                                : 'bg-maysar-sand text-maysar-deep/80'
                            }`}
                        >
                          {u.status === 'available' ? 'متاح' : u.status === 'reserved' ? 'محجوز' : 'مباع'}
                        </span>
                      </div>
                      <span className={`text-[11px] block ${isSelected ? 'text-maysar-cream/80' : 'text-maysar-deep/70'}`}>نموذج {u.model || '—'}</span>
                    </div>
                    <div className={`mt-3 pt-2 border-t text-[11px] font-bold tabular-nums ${isSelected ? 'border-maysar-cream/20' : 'border-[#c4a46a]/25'}`}>{priceLabel}</div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </section>
      )}

      <section className="py-20 md:py-24 bg-maysar-cream border-b border-[#c4a46a]/25">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap gap-2 border-b border-[#c4a46a]/25 pb-3">
            {[['specs', 'المواصفات الفنية'], ['guarantees', 'الضمانات المعتمدة'], ['afterSales', 'خدمات ما بعد البيع']].map(([k, lbl]) => (
              <button
                key={k}
                onClick={() => setActiveTab(k)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition ${activeTab === k
                    ? 'bg-maysar-green border-maysar-green text-maysar-cream'
                    : 'bg-maysar-sand text-maysar-deep border-[#c4a46a]/35 hover:border-maysar-green/40'
                  }`}
              >
                {lbl}
              </button>
            ))}
          </div>
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              {(project.specs?.length ? project.specs : ['وحدات مستقلة', 'عوازل معتمدة', 'كراج خاص']).map((s, i) => (
                <div key={i} className="p-5 rounded-3xl bg-maysar-sand border border-[#c4a46a]/30 flex items-center gap-3 text-maysar-deep shadow-xs">
                  <div className="w-10 h-10 rounded-2xl bg-maysar-cream border border-[#c4a46a]/35 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-maysar-green" />
                  </div>
                  <span className="font-medium">{s}</span>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'guarantees' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              {(project.guarantees || []).map((g, i) => (
                <div key={i} className="p-6 rounded-3xl bg-maysar-sand border border-[#c4a46a]/30 space-y-1.5 shadow-xs">
                  <span className="font-semibold text-maysar-green font-display text-sm block">{g.title}</span>
                  <span className="text-maysar-deep font-bold block">{g.duration}</span>
                  <span className="text-maysar-deep/75 text-[11px] block">{g.details}</span>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'afterSales' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {(project.afterSales || []).map((a, i) => (
                <div key={i} className="p-5 rounded-3xl bg-maysar-sand border border-[#c4a46a]/30 flex items-center gap-3 text-maysar-deep shadow-xs">
                  <div className="w-10 h-10 rounded-2xl bg-maysar-cream border border-[#c4a46a]/35 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-maysar-green" />
                  </div>
                  <span className="font-medium">{a}</span>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </section>

      <section id="booking" className="py-20 md:py-28 bg-maysar-sand">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
              حجز معاينة في <span className="text-maysar-gold">{project.name}</span>
            </h2>
            <p className="text-xs sm:text-sm text-maysar-deep/80">سجل اهتمامك وسيتم التواصل معك من قبل مستشار المبيعات المسؤول.</p>
          </div>
          <BookingForm
            projectId={project._id}
            projectName={project.name}
            selectedUnitCode={selectedUnit?.unitCode}
            unitOptions={units.map((u) => [u.unitCode, `وحدة ${u.unitCode} — نموذج ${u.model}`])}
            onShowToast={() => { }}
          />
        </Reveal>
      </section>

      <Footer />
      <FloatingWhatsApp whatsappNumber={project.whatsappNumber} projectName={project.name} />
    </div>
  );
}
