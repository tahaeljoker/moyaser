import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, ShieldCheck } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';

export default function HomeContactCta({ settings }) {
  const cta = settings?.siteContent?.homeContactCta;
  const pickStr = (v, fb) => (typeof v === 'string' && v.trim() ? v.trim() : fb);
  const ctaTitle = pickStr(cta?.title, 'هل تبحث عن مستشارك العقاري الموثوق بالمنطقة الشرقية؟');
  const ctaDesc = pickStr(
    cta?.desc,
    'فريقنا الهندسي والتسويقي على أتم الاستعداد لمناقشة تطلعاتكم السكنية والإجابة على كافة الاستفسارات المتعلقة بالمشاريع والوحدات وتسهيلات التمويل البنكي.'
  );
  const ctaButtonLabel = pickStr(cta?.buttonLabel, 'احجز جلسة استشارية');

  const whatsappNumber = settings?.whatsappNumber || '966543555223';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'السلام عليكم، أود حجز موعد استشارة عقارية لمشاريع شركة مُيسر للتطوير العقاري.'
  )}`;

  return (
    <section className="py-20 lg:py-24 bg-maysar-sand text-maysar-deep relative overflow-hidden" dir="rtl">
      <Reveal className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-cream border border-[#c4a46a]/45 text-xs font-semibold text-maysar-green">
          <ShieldCheck className="w-4 h-4 text-maysar-gold" />
          <span>استشارات التملك والاستثمار السكني</span>
        </div>

        <h2
          className="text-2xl sm:text-4xl lg:text-5xl font-semibold font-display text-maysar-green tracking-normal leading-tight"
          style={{ lineHeight: 1.5 }}
        >
          {ctaTitle}
        </h2>

        <p className="text-xs sm:text-base text-maysar-deep/80 max-w-2xl mx-auto leading-relaxed font-normal">
          {ctaDesc}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream font-bold text-xs sm:text-sm transition-colors duration-300 shadow-xs inline-flex items-center gap-2"
          >
            <span>{ctaButtonLabel}</span>
            <ArrowLeft className="w-4 h-4 text-maysar-gold" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-xl bg-maysar-cream border border-[#c4a46a]/60 text-maysar-green hover:bg-white text-xs sm:text-sm font-bold transition-colors duration-300 inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-maysar-gold" />
            <span>محادثة واتساب مباشرة</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
