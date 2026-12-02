import { Phone, MessageCircle, Bell } from 'lucide-react';
import { brand } from '../../data/projectData.js';

export default function InfoBar({ settings = null }) {
  const currentWhatsApp = settings?.whatsappNumber || brand.whatsapp;
  const currentPhone = settings?.phoneNumber || brand.phoneDisplay;
  const waUrl = `https://api.whatsapp.com/send?phone=${currentWhatsApp}&text=${encodeURIComponent(
    'السلام عليكم، أود الاستفسار عن مشروع تاون هاوس الشامخة بالدمام.'
  )}`;

  const announcement = settings?.announcementBar?.enabled && settings?.announcementBar?.text
    ? settings.announcementBar.text
    : null;

  return (
    <div className="bg-[#243127] text-maysar-cream/85 text-xs border-b border-maysar-cream/10 font-sans">
      {announcement && (
        <div className="bg-maysar-deep text-maysar-cream py-1.5 px-4 text-center font-bold text-[11px] flex items-center justify-center gap-1.5 border-b border-maysar-cream/10">
          <Bell className="w-3.5 h-3.5 text-maysar-cream" />
          <span>{announcement}</span>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-maysar-cream/70 animate-pulse motion-reduce:animate-none" />
          <span>خدمة العملاء: {settings?.officeInfo?.workingHours || brand.workingHours || '—'} | {settings?.city || brand.city || '—'}</span>
        </div>
        <div className="flex items-center gap-4">
          <a href={`tel:${brand.phone}`} className="text-maysar-gold hover:text-maysar-cream transition flex items-center gap-1.5 font-mono tabular-nums font-bold" dir="ltr">
            <Phone className="w-3.5 h-3.5 text-maysar-cream" />
            <span>{currentPhone || '—'}</span>
          </a>
          <span className="text-maysar-cream/25">|</span>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-maysar-cream hover:text-maysar-cream/80 font-bold transition flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4" />
            <span>واتساب المبيعات الرسمي</span>
          </a>
        </div>
      </div>
    </div>
  );
}
