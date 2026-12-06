import { useState, useEffect, useCallback } from 'react';
import { Image as ImageIcon, Eye, X, ChevronRight, ChevronLeft } from 'lucide-react';

const defaultGallery = [
  { url: '/images/shamkha/interior-1.webp', title: 'مجلس الضيوف الفاخر', category: 'interior' },
  { url: '/images/shamkha/interior-2.webp', title: 'صالة المعيشة والاستقبال', category: 'interior' },
  { url: '/images/shamkha/interior-3.webp', title: 'المطبخ وتوزيع المساحات', category: 'interior' },
  { url: '/images/shamkha/interior-4.webp', title: 'جناح الماستر الرئاسي', category: 'interior' },
  { url: '/images/shamkha/interior-5.webp', title: 'التشطيبات العصرية', category: 'interior' },
  { url: '/images/shamkha/masterplan.webp', title: 'المخطط العام للمشروع', category: 'masterplan' },
];

const isMasterplanImage = (image) =>
  image?.category === 'masterplan' ||
  (typeof image?.url === 'string' && image.url.includes('masterplan'));

export default function ProjectGallery({ settings }) {
  const rawList = Array.isArray(settings?.galleryImages) && settings.galleryImages.length > 0
    ? settings.galleryImages
    : defaultGallery;

  const images = rawList.map((img) =>
    typeof img === 'string'
      ? { url: img, title: 'مشروع تاون هاوس الشامخة', category: img.includes('masterplan') ? 'masterplan' : 'interior' }
      : { url: img?.url || '', title: img?.title || '', category: img?.category || 'interior' }
  ).filter((img) => Boolean(img.url));

  const filters = [
    { id: 'all', label: 'الكل', hasImages: images.length > 0 },
    { id: 'exterior', label: 'واجهات', hasImages: images.some((img) => !isMasterplanImage(img) && img.category === 'exterior') },
    { id: 'interior', label: 'داخلي', hasImages: images.some((img) => !isMasterplanImage(img) && img.category === 'interior') },
    { id: 'finishes', label: 'تشطيبات', hasImages: images.some((img) => !isMasterplanImage(img) && img.category === 'finishes') },
  ].filter((filter) => filter.hasImages);

  const [activeFilter, setActiveFilter] = useState('all');
  const [activeIdx, setActiveIdx] = useState(null);

  const filteredImages = activeFilter === 'all'
    ? images
    : images.filter((img) => !isMasterplanImage(img) && img.category === activeFilter);

  const handleFilterChange = (filter) => {
    setActiveIdx(null);
    setActiveFilter(filter);
  };

  const handlePrev = useCallback(() => {
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : filteredImages.length - 1));
  }, [filteredImages.length]);

  const handleNext = useCallback(() => {
    setActiveIdx((prev) => (prev < filteredImages.length - 1 ? prev + 1 : 0));
  }, [filteredImages.length]);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') handlePrev();
      if (e.key === 'ArrowLeft') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, handlePrev, handleNext]);

  return (
    <section id="gallery-section" className="py-14 md:py-20 bg-white border-b border-slate-200" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/80 mb-2">
            <ImageIcon className="w-3.5 h-3.5 text-emerald-800" />
            <span>معرض الصور والمخطط العام</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
            تفاصيل معمارية وتشطيبات متقنة
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            جولة مرئية توثق رحابة المجالس وتشطيبات مشروع تاون هاوس الشامخة ومخططه المعتمد.
          </p>
        </div>

        {filters.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-7" role="group" aria-label="تصفية صور المشروع">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={activeFilter === filter.id}
                onClick={() => handleFilterChange(filter.id)}
                className={`px-4 py-2 rounded-full border text-xs font-bold transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-maysar-green text-maysar-cream border-maysar-green'
                    : 'bg-white text-maysar-green border-slate-200 hover:border-maysar-green'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredImages.map((img, idx) => {
            const isMasterplan = isMasterplanImage(img);
            return (
              <div
                key={img.url || idx}
                onClick={() => setActiveIdx(idx)}
                className="group relative rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xs hover:shadow-md transition cursor-pointer aspect-4/3"
              >
                <img
                  src={img.url}
                  alt={img.title || 'صورة من مشروع تاون هاوس الشامخة'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    {isMasterplan && (
                      <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-[10px] font-bold">
                        المخطط العام
                      </span>
                    )}
                    <span className="mr-auto p-1.5 rounded-lg bg-white/20 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold font-heading line-clamp-1">
                      {img.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeIdx !== null && filteredImages[activeIdx] && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-3.5 border-b border-white/10 text-white">
              <span className="text-xs font-bold font-heading">{filteredImages[activeIdx].title}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 font-mono">
                  {activeIdx + 1} / {filteredImages.length}
                </span>
                <button
                  onClick={() => setActiveIdx(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                  aria-label="إغلاق المعاينة"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative max-h-[75vh] flex items-center justify-center bg-black p-2">
              <img
                src={filteredImages[activeIdx].url}
                alt={filteredImages[activeIdx].title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
              <button
                onClick={handlePrev}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 transition cursor-pointer"
                aria-label="الصورة السابقة"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 transition cursor-pointer"
                aria-label="الصورة التالية"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
