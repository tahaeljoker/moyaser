import Reveal from '../ui/Reveal.jsx';
import { getStaggerDelay } from '../ui/revealUtils.js';

export default function ProjectGallery({ gallery = [], projectName = '' }) {
  const items = Array.isArray(gallery)
    ? gallery.filter((item) => item && (typeof item === 'string' ? item.trim() : item.url))
    : [];

  if (items.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-maysar-deep text-maysar-cream border-b border-[#c4a46a]/25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <Reveal direction="right">
          <h2 className="text-2xl sm:text-3xl font-semibold font-display text-maysar-gold">
            معرض الصور
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, index) => {
            const url = typeof item === 'string' ? item : item.url;
            const alt =
              (typeof item === 'object' && (item.title || item.alt || item.caption)) ||
              projectName ||
              `صورة المشروع ${index + 1}`;
            return (
              <Reveal key={`${url}-${index}`} delay={getStaggerDelay(index, 80)}>
                <div className="group rounded-2xl overflow-hidden bg-maysar-green border border-[#c4a46a]/30 aspect-[16/10]">
                  <img
                    src={url}
                    alt={alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
