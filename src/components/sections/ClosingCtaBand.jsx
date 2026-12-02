import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';

export default function ClosingCtaBand({
  variant = 'sand',
  badge = null,
  badgeIcon: BadgeIcon = null,
  title,
  subtitle,
  ctaTo,
  ctaLabel,
}) {
  const isSand = variant === 'sand';

  return (
    <section
      className={`py-20 lg:py-24 ${isSand ? 'bg-maysar-sand' : 'bg-maysar-cream border-t border-[#c4a46a]/25'} text-maysar-deep relative overflow-hidden`}
      dir="rtl"
    >
      <Reveal className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {badge && (
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full ${
              isSand ? 'bg-maysar-cream' : 'bg-maysar-sand'
            } border border-[#c4a46a]/45 text-xs font-semibold text-maysar-green`}
          >
            {BadgeIcon && <BadgeIcon className="w-4 h-4 text-maysar-gold" />}
            <span>{badge}</span>
          </div>
        )}

        <h2
          className="text-2xl sm:text-4xl lg:text-5xl font-semibold font-display text-maysar-green tracking-normal leading-tight"
          style={{ lineHeight: 1.5 }}
        >
          {title}
        </h2>

        {subtitle && (
          <p className="text-xs sm:text-base text-maysar-deep/80 max-w-2xl mx-auto leading-relaxed font-normal">
            {subtitle}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
          <Link
            to={ctaTo}
            className="px-7 py-3.5 rounded-xl bg-maysar-green hover:bg-maysar-deep text-maysar-cream font-bold text-xs sm:text-sm transition-colors duration-300 shadow-xs inline-flex items-center gap-2"
          >
            <span>{ctaLabel}</span>
            <ArrowLeft className="w-4 h-4 text-maysar-gold" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
