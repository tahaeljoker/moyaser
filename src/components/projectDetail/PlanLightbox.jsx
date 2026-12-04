import { useEffect, useCallback } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';

export default function PlanLightbox({ isOpen, plans = [], currentIndex = 0, onClose, onNavigate }) {
  const count = plans.length;

  const handlePrev = useCallback(() => {
    if (count <= 1) return;
    onNavigate((currentIndex - 1 + count) % count);
  }, [count, currentIndex, onNavigate]);

  const handleNext = useCallback(() => {
    if (count <= 1) return;
    onNavigate((currentIndex + 1) % count);
  }, [count, currentIndex, onNavigate]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') handlePrev();
      else if (e.key === 'ArrowLeft') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || count === 0) return null;

  const active = plans[currentIndex] || plans[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.title || active.modelName}
      dir="rtl"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-maysar-deep/90 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-3xl bg-maysar-cream border border-[#c4a46a]/45 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Top Dark Green Header Bar with Gold Headline & Number Counter */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#c4a46a]/30 bg-maysar-green text-maysar-cream">
          <div className="min-w-0">
            <span className="block font-display text-base sm:text-lg font-semibold text-maysar-gold truncate">
              {active.modelCode ? `نموذج ${active.modelCode} — ${active.modelName}` : active.modelName}
            </span>
            {active.title && (
              <span className="block text-xs text-maysar-cream/80 truncate">{active.title}</span>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              dir="ltr"
              className="px-3 py-1 rounded-full bg-maysar-deep border border-[#c4a46a]/40 text-xs font-bold text-maysar-gold font-mono tabular-nums"
            >
              {currentIndex + 1} / {count}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="w-9 h-9 rounded-full bg-maysar-cream border border-[#c4a46a]/35 text-maysar-green hover:bg-maysar-deep hover:text-maysar-cream transition-colors motion-reduce:transition-none flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Light Cream Contained Floor Plan Canvas */}
        <div className="relative bg-maysar-cream p-4 sm:p-8 flex items-center justify-center min-h-[300px] sm:min-h-[480px]">
          <img
            src={active.url}
            alt={active.title || active.modelName}
            className="w-auto h-auto max-w-full max-h-[68vh] object-contain mx-auto"
          />

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="السابق"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-maysar-cream/95 border border-[#c4a46a]/45 text-maysar-green hover:bg-maysar-green hover:text-maysar-cream shadow-sm transition-colors motion-reduce:transition-none flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="التالي"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-maysar-cream/95 border border-[#c4a46a]/45 text-maysar-green hover:bg-maysar-green hover:text-maysar-cream shadow-sm transition-colors motion-reduce:transition-none flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
