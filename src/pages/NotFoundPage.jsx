import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Building2, AlertCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { fetchSiteSettings } from '../services/api.js';

export default function NotFoundPage({ navigationSettings = null }) {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchSiteSettings().then((r) => r?.data && setSettings(r.data)).catch(() => {});
  }, []);

  const nf = settings?.siteContent?.notFound;
  const title = typeof nf?.title === 'string' && nf.title.trim() ? nf.title.trim() : 'الصفحة غير موجودة';
  const desc =
    typeof nf?.desc === 'string' && nf.desc.trim()
      ? nf.desc.trim()
      : 'عذراً، الرابط الذي تحاول الوصول إليه غير متوفر أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو تصفح مشاريعنا.';

  return (
    <div className="min-h-screen bg-maysar-cream text-maysar-deep flex flex-col font-sans" dir="rtl">
      <Navbar settings={navigationSettings} />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <Reveal className="max-w-lg w-full rounded-3xl overflow-hidden border border-maysar-deep/10 shadow-sm">
          <div className="bg-[#243127] text-maysar-cream px-8 pt-10 pb-8 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-maysar-deep/70 border border-maysar-cream/20 text-maysar-cream flex items-center justify-center">
              <AlertCircle className="w-7 h-7" />
            </div>
            <span className="font-display text-4xl sm:text-5xl font-semibold text-maysar-gold tracking-widest tabular-nums block">404</span>
            <h1 className="text-2xl sm:text-3xl font-semibold font-display text-maysar-cream" style={{ lineHeight: 1.5 }}>
              {title}
            </h1>
          </div>

          <div className="bg-maysar-sand p-8 sm:p-10 text-center space-y-6">
            <p className="text-xs sm:text-sm text-maysar-deep/80 leading-relaxed">
              {desc}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="px-6 py-3 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream text-xs font-bold inline-flex items-center gap-2 transition"
              >
                <Home className="w-4 h-4" />
                <span>العودة للرئيسية</span>
              </Link>
              <Link
                to="/projects"
                className="px-6 py-3 rounded-xl bg-maysar-cream hover:bg-white text-maysar-green border border-maysar-deep/15 text-xs font-bold inline-flex items-center gap-2 transition"
              >
                <Building2 className="w-4 h-4" />
                <span>تصفح المشاريع</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </main>
      <Footer settings={navigationSettings} />
    </div>
  );
}
