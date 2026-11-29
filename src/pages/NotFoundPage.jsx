import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Building2, AlertCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import { fetchSiteSettings } from '../services/api.js';

export default function NotFoundPage() {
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
    <div className="min-h-screen bg-[#ece6d6] text-[#0a2e23] flex flex-col font-sans" dir="rtl">
      <Navbar settings={settings} />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-lg w-full bg-[#fbf9f3] rounded-2xl border border-[#e3dbc6] border-t-[4px] border-t-[#c9ab68] p-8 sm:p-10 text-center shadow-[0_20px_50px_-15px_rgba(6,38,28,0.14)] space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0b3a2c] text-[#c9ab68] border border-[#c9ab68]/40 flex items-center justify-center">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <span className="font-mono text-sm font-bold text-[#c9ab68] tracking-widest block">404</span>
            <h1 className="text-2xl sm:text-3xl font-black font-heading text-[#0a2e23]">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {desc}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl bg-[#0b3a2c] hover:bg-[#06261c] text-white text-xs font-bold inline-flex items-center gap-2 transition"
            >
              <Home className="w-4 h-4 text-[#c9ab68]" />
              <span>العودة للرئيسية</span>
            </Link>
            <Link
              to="/projects"
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#f4efe2] text-[#0a2e23] border border-[#e3dbc6] text-xs font-bold inline-flex items-center gap-2 transition"
            >
              <Building2 className="w-4 h-4 text-[#0b3a2c]" />
              <span>تصفح المشاريع</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
