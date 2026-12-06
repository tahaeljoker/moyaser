import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { brand } from '../../data/projectData.js';
import { fetchSiteSettings } from '../../services/api.js';
import { getNavigationItems } from './Navbar.jsx';

export default function Footer({ settings = null }) {
  const [fetchedSettings, setFetchedSettings] = useState(null);
  useEffect(() => {
    if (settings) return undefined;
    let active = true;
    fetchSiteSettings()
      .then((res) => {
        if (active && res?.data) setFetchedSettings(res.data);
      })
      .catch((err) => console.error('[Footer] Failed to load site settings:', err));
    return () => { active = false; };
  }, [settings]);

  const navigationItems = getNavigationItems(settings || fetchedSettings);
  const phone = settings?.phoneNumber || brand.phoneDisplay;
  const waNumber = settings?.whatsappNumber || brand.whatsapp;
  const waUrl = `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodeURIComponent('السلام عليكم، أود الاستفسار عن مشاريع شركة مُيسر للتطوير العقاري.')}`;
  const locationText = brand.city && brand.country ? `${brand.city} — ${brand.country}` : (brand.city || '—');

  return (
    <footer
      className="bg-[#243127] text-maysar-cream border-t border-maysar-cream/10 pt-16 pb-24 font-sans"
      dir="rtl"
    >
      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-maysar-cream/10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center">
              <div className="bg-maysar-sand p-2.5 rounded-2xl inline-flex items-center justify-center shadow-xs border border-maysar-cream/20">
                <img src={brand.logo} alt={brand.developer} className="h-10 w-auto object-contain" />
              </div>
            </div>
            <p className="text-xs sm:text-sm text-maysar-cream/80 leading-relaxed max-w-sm">
              شركة تطوير عقاري سعودية متخصصة في ابتكار مشاريع سكنية نوعية ومجتمعات تاون هاوس راقية تحقق الاستقلالية وجودة الحياة العائلية بالمنطقة الشرقية.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-semibold text-maysar-gold font-display">قنوات التواصل والمبيعات</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-maysar-cream/90">
              <li className="flex items-center gap-2">
                <span className="text-maysar-cream/65">الهاتف:</span>
                <a href={`tel:${brand.phone}`} className="text-maysar-gold hover:text-maysar-cream transition font-bold font-mono tabular-nums" dir="ltr">{phone || '—'}</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-maysar-cream/65">الواتساب:</span>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-maysar-cream hover:text-maysar-cream/80 transition font-bold inline-flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" /><span>محادثة فورية مباشرة</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-maysar-cream/65">المدينة:</span>
                <span>{locationText}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-maysar-gold font-display">روابط سريعة</h4>
            <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm text-maysar-cream/80">
              {navigationItems.map((item) => (
                <Link key={item.to} to={item.to} className="hover:text-maysar-cream transition">{item.label}</Link>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-maysar-cream/70 gap-4">
          <p className="tabular-nums">{new Date().getFullYear()} {brand.developer} - جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>{settings?.siteCopy?.footerBadge1?.trim() || 'وحدات مستقلة'}</span>
            <span>•</span>
            <span>{settings?.siteCopy?.footerBadge2?.trim() || 'تصاميم عصرية'}</span>
            <span>•</span>
            <span>{settings?.siteCopy?.footerBadge3?.trim() || 'ضمانات شاملة'}</span>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
