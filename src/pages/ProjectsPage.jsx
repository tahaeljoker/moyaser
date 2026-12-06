import { useState, useEffect, useMemo } from 'react';
import { RefreshCw, ShieldCheck, Compass } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingWhatsApp from '../components/ui/FloatingWhatsApp.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import ClosingCtaBand from '../components/sections/ClosingCtaBand.jsx';
import ProjectsHeader from '../components/projects/ProjectsHeader.jsx';
import ProjectsFilterBar from '../components/projects/ProjectsFilterBar.jsx';
import ProjectCard from '../components/projects/ProjectCard.jsx';
import { fetchProjects, fetchSiteSettings } from '../services/api.js';

export default function ProjectsPage({ navigationSettings = null }) {
  const [projects, setProjects] = useState([]);
  const [settings, setSettings] = useState(null);
  const [activeStatus, setActiveStatus] = useState('all');
  const [activeCity, setActiveCity] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSiteSettings().then((r) => r?.data && setSettings(r.data)).catch(() => { });
    fetchProjects()
      .then((res) => {
        if (res?.data && res.data.length > 0) {
          setProjects(res.data);
        } else {
          setProjects([]);
        }
      })
      .catch((err) => {
        console.warn('[ProjectsPage] Fetch warning:', err.message);
        setProjects([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const cities = useMemo(() => {
    const list = projects.map((p) => p.city?.trim()).filter(Boolean);
    return Array.from(new Set(list));
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchStatus = activeStatus === 'all' || p.status === activeStatus;
      const matchCity = activeCity === 'all' || p.city?.trim() === activeCity;
      return matchStatus && matchCity;
    });
  }, [projects, activeStatus, activeCity]);

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar settings={navigationSettings} />

      {/* Architectural Header (Single Dark Green Band) + Floating Stat Bar */}
      <ProjectsHeader projectCount={loading ? null : projects.length} settings={settings} />

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        {/* Cream Band: Filter Bar & 2-Col Projects Grid */}
        <section className="py-16 md:py-24 bg-maysar-cream border-b border-[#c4a46a]/25 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Dynamic Calm Filter Bar */}
            <Reveal>
              <ProjectsFilterBar
                activeStatus={activeStatus}
                onStatusChange={setActiveStatus}
                activeCity={activeCity}
                onCityChange={setActiveCity}
                cities={cities}
                resultCount={filtered.length}
              />
            </Reveal>

            {/* Content Presentation: 2 large cards per row on desktop, 1 on phone */}
            {loading ? (
              <div className="py-24 text-center text-xs text-maysar-deep/60 flex flex-col items-center justify-center gap-3">
                <RefreshCw className="w-6 h-6 animate-spin motion-reduce:animate-none text-maysar-green" />
                <span className="font-medium">جاري تحميل سجل المشاريع العقارية...</span>
              </div>
            ) : filtered.length === 0 ? (
              <Reveal className="p-16 text-center space-y-4 bg-maysar-sand rounded-3xl border border-[#c4a46a]/30 shadow-xs">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-maysar-cream border border-[#c4a46a]/35 flex items-center justify-center text-maysar-green">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-base font-semibold font-display text-maysar-green">لا توجد مشاريع مسجلة وفق هذا الفرز</h3>
                <p className="text-xs text-maysar-deep/75 max-w-sm mx-auto leading-relaxed font-normal">
                  يمكنك إعادة ضبط خيارات التصفية أو التواصل المباشر مع مستشارنا العقاري للاستفسار عن المشاريع المستقبلية.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveStatus('all');
                    setActiveCity('all');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-full bg-maysar-cream border border-[#c4a46a]/40 text-xs font-bold text-maysar-green hover:bg-maysar-green hover:text-maysar-cream transition-colors"
                >
                  إعادة تعيين الفرز
                </button>
              </Reveal>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filtered.map((project, idx) => (
                  <Reveal key={project._id || project.slug} delay={(idx % 2) * 100} className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Sand Band: Closing Consultation CTA */}
        <ClosingCtaBand
          variant="sand"
          badge="استشارات التملك والاستثمار العقاري"
          badgeIcon={ShieldCheck}
          title={<>هل تبحث عن وحدة <span className="text-maysar-gold">بمواصفات معمارية</span> خاصة؟</>}
          subtitle="مستشارونا الهندسيون متواجدون لمساعدتك في اختيار النموذج الملائم لأسرتك وتوضيح تفاصيل الوحدات وتسهيلات التمويل البنكي."
          ctaTo="/contact"
          ctaLabel="طلب استشارة عقارية"
        />
      </main>

      <Footer settings={navigationSettings} />
      <FloatingWhatsApp />
    </div>
  );
}
