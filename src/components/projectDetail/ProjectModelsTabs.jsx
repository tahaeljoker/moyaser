import { useRef, useState } from 'react';
import { Layers, Maximize2, ChevronDown } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import { getStaggerDelay, staggerStageProps, useInViewOnce } from '../ui/revealUtils.js';

function parseRoomSchedule(description) {
  if (typeof description !== 'string' || !description.trim()) return null;
  const items = description
    .split(' / ')
    .map((s) => s.trim())
    .filter(Boolean);
  if (items[0]?.startsWith('المساحة الإجمالية')) {
    items.shift();
  }
  if (items.length < 3) return null;
  return items.map((item) => {
    const match = item.match(/^(.*?)\s+(\d+(?:\.\d+)?\s*[×x*]\s*\d+(?:\.\d+)?(?:\s*\S+)?)$/);
    if (match) {
      return { name: match[1].trim(), dimension: match[2].trim() };
    }
    return { name: item, dimension: '' };
  });
}

export default function ProjectModelsTabs({
  models = [],
  activeModel = null,
  onSelectModel,
  onOpenPlanLightbox,
}) {
  const triggerRefs = useRef([]);
  const [, , prefersReduced] = useInViewOnce();
  const [expandedSchedules, setExpandedSchedules] = useState({});

  if (!models || models.length === 0) return null;

  const openCode = activeModel ? activeModel.code : '';

  const handleToggle = (model) => {
    if (!onSelectModel) return;
    if (openCode === model.code) {
      onSelectModel(null);
    } else {
      onSelectModel(model);
    }
  };

  const handleKeyDown = (e, idx) => {
    const total = models.length;
    if (total <= 1) return;
    let nextIdx = null;
    if (e.key === 'ArrowDown') nextIdx = (idx + 1) % total;
    else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + total) % total;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = total - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      triggerRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="project-models-section"
      className="py-20 md:py-28 bg-maysar-cream text-maysar-deep border-b border-[#c4a46a]/25 scroll-mt-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal direction="right" className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maysar-green border border-[#c4a46a]/40 text-xs font-bold text-maysar-cream">
            <Layers className="w-3.5 h-3.5 text-maysar-cream" />
            <span>التصاميم الهندسية</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold font-display text-maysar-green leading-tight">
            النماذج والمخططات المعمارية
          </h2>
        </Reveal>

        {/* Dark Green Accordion Cards on Cream Band with Zigzag Panels */}
        <div className="space-y-4">
          {models.map((m, idx) => {
            const isOpen = openCode === m.code;
            const isReversed = idx % 2 === 1;
            const revealDir = idx % 2 === 0 ? 'left' : 'right';
            const triggerId = `model-accordion-btn-${m.code || idx}`;
            const panelId = `model-accordion-panel-${m.code || idx}`;
            const renderSrc = m.renderImageUrl || '';
            const plans =
              Array.isArray(m.planImages) && m.planImages.length > 0
                ? m.planImages
                : m.floorPlanImageUrl
                  ? [{ title: '', url: m.floorPlanImageUrl }]
                  : [];

            const priceLabel =
              Number(m.startingPrice) > 0
                ? `${Number(m.startingPrice).toLocaleString('en-US')} ر.س`
                : 'تواصل لمعرفة السعر';

            const shortSpec =
              m.floors ||
              (m.bedrooms !== undefined && m.bedrooms !== null && m.bedrooms !== ''
                ? typeof m.bedrooms === 'number'
                  ? `${m.bedrooms} أجنحة`
                  : m.bedrooms
                : '—');

            const specRows = [
              ['المساحة', m.area || '—'],
              ['الأدوار', m.floors || '—'],
              [
                'غرف النوم',
                m.bedrooms !== undefined && m.bedrooms !== null && m.bedrooms !== ''
                  ? typeof m.bedrooms === 'number'
                    ? `${m.bedrooms} أجنحة`
                    : m.bedrooms
                  : '—',
              ],
              [
                'دورات المياه',
                m.bathrooms !== undefined && m.bathrooms !== null && m.bathrooms !== ''
                  ? m.bathrooms
                  : '—',
              ],
            ];

            const stage1 = staggerStageProps(isOpen, prefersReduced, 80);
            const stage2 = staggerStageProps(isOpen, prefersReduced, 200);
            const stage3 = staggerStageProps(isOpen, prefersReduced, 320);

            return (
              <Reveal
                key={m._id || m.code || idx}
                delay={getStaggerDelay(idx, 100)}
                direction={revealDir}
              >
                <div
                  className={`rounded-2xl sm:rounded-3xl bg-maysar-green text-maysar-cream border transition-colors motion-reduce:transition-none overflow-hidden ${
                    isOpen
                      ? 'border-[#c4a46a]/70 shadow-sm'
                      : 'border-[#c4a46a]/35 hover:border-[#c4a46a]/65'
                  }`}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[idx] = el;
                    }}
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(m)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className="w-full px-4 py-4 sm:px-7 sm:py-5 flex items-center justify-between gap-3 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c4a46a]"
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-maysar-deep text-[11px] font-bold text-maysar-gold tabular-nums shrink-0">
                          نموذج {m.code || '—'}
                        </span>
                        <span className="font-display font-semibold text-base sm:text-xl text-maysar-cream min-w-0">
                          {m.name || '—'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-maysar-cream/75">
                        <span className="font-semibold text-maysar-gold tabular-nums">
                          {m.area || '—'}
                        </span>
                        <span aria-hidden="true" className="text-maysar-cream/35">•</span>
                        <span className="min-w-0">{shortSpec}</span>
                      </div>
                    </div>

                    <span className="w-9 h-9 rounded-full bg-maysar-deep border border-[#c4a46a]/40 flex items-center justify-center shrink-0">
                      <ChevronDown
                        className={`w-4 h-4 text-maysar-cream transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>

                  {/* Smooth Height Accordion Panel */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`px-4 pb-5 pt-2 sm:px-7 sm:pb-7 border-t border-[#c4a46a]/25 space-y-6 ${
                          isOpen ? 'visible' : 'invisible'
                        }`}
                      >
                        {/* Zigzag Image + Specs Pair with Staggered Captions */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center pt-2">
                          {/* Specs Table + Model Summary */}
                          <div className={`lg:col-span-6 space-y-4 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                            <div style={stage1.style} className={`flex flex-wrap items-center justify-between gap-2 ${stage1.className}`}>
                              <h3 className="font-display font-semibold text-lg text-maysar-cream">
                                نموذج {m.code || '—'} — {m.name || '—'}
                              </h3>
                              <span className="font-display text-xs font-semibold text-maysar-gold bg-maysar-deep px-3.5 py-1.5 rounded-full border border-[#c4a46a]/40 tabular-nums shrink-0">
                                {priceLabel}
                              </span>
                            </div>

                            {(() => {
                              const roomTiles = parseRoomSchedule(m.description);
                              if (!roomTiles) {
                                return (
                                  <p
                                    style={stage2.style}
                                    className={`text-xs sm:text-sm text-maysar-cream/85 leading-relaxed ${stage2.className}`}
                                  >
                                    {m.description || '—'}
                                  </p>
                                );
                              }
                              const stableModelKey = m.code || m.name || m._id || String(idx);
                              const isScheduleExpanded = Boolean(expandedSchedules[stableModelKey]);
                              const visibleTiles = isScheduleExpanded ? roomTiles : roomTiles.slice(0, 6);
                              const hasMoreTiles = roomTiles.length > 6;
                              return (
                                <div style={stage2.style} className={stage2.className}>
                                  <div className="grid grid-cols-2 gap-2.5">
                                    {visibleTiles.map((tile, tIdx) => (
                                      <div
                                        key={`${tile.name}-${tIdx}`}
                                        className="rounded-xl bg-maysar-deep border border-[#c4a46a]/30 px-3 py-2.5 text-right"
                                      >
                                        <div className="text-xs font-medium text-maysar-cream leading-snug">
                                          {tile.name}
                                        </div>
                                        {tile.dimension && (
                                          <div className="mt-1 text-[11px] font-bold text-maysar-gold tabular-nums">
                                            {tile.dimension}
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                  {hasMoreTiles && (
                                    <button
                                      type="button"
                                      tabIndex={isOpen ? 0 : -1}
                                      onClick={() =>
                                        setExpandedSchedules((prev) => ({
                                          ...prev,
                                          [stableModelKey]: !prev[stableModelKey],
                                        }))
                                      }
                                      className="mt-2.5 w-full flex items-center justify-center gap-1.5 rounded-xl bg-maysar-deep border border-[#c4a46a]/30 hover:border-[#c4a46a]/60 px-3 py-2 text-xs font-semibold text-maysar-gold transition-colors motion-reduce:transition-none"
                                    >
                                      <span>{isScheduleExpanded ? 'إخفاء' : 'التفاصيل'}</span>
                                      <ChevronDown
                                        className={`w-3.5 h-3.5 transition-transform duration-200 motion-reduce:transition-none ${
                                          isScheduleExpanded ? 'rotate-180' : ''
                                        }`}
                                      />
                                    </button>
                                  )}
                                </div>
                              );
                            })()}

                            <div
                              style={stage3.style}
                              className={`rounded-2xl bg-maysar-deep border border-[#c4a46a]/30 divide-y divide-[#c4a46a]/20 overflow-hidden text-xs ${stage3.className}`}
                            >
                              {specRows.map(([lbl, val]) => (
                                <div key={lbl} className="flex items-center justify-between gap-3 px-4 py-3">
                                  <span className="text-maysar-cream/75 font-medium shrink-0">{lbl}</span>
                                  <span className="font-bold text-maysar-gold text-left tabular-nums">{val}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Render + Trimmed Object-Contain Floor Plans */}
                          <div className={`lg:col-span-6 space-y-4 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                            {renderSrc && (
                              <div className="rounded-2xl overflow-hidden bg-maysar-deep border border-[#c4a46a]/30 aspect-[16/10]">
                                <img
                                  src={renderSrc}
                                  alt={m.name || `نموذج ${m.code}`}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                              </div>
                            )}

                            {plans.length > 0 ? (
                              <div className={`grid grid-cols-1 ${plans.length > 1 ? 'sm:grid-cols-2' : ''} gap-3.5`}>
                                {plans.map((plan, pIdx) => (
                                  <button
                                    key={plan.url + pIdx}
                                    type="button"
                                    tabIndex={isOpen ? 0 : -1}
                                    onClick={() => onOpenPlanLightbox(m, plan.url)}
                                    aria-label={plan.title || `المخطط الهندسي — نموذج ${m.code || ''}`}
                                    className="group relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-maysar-cream border border-[#c4a46a]/35 hover:border-maysar-green p-3 sm:p-4 transition-colors motion-reduce:transition-none text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a46a]"
                                  >
                                    <img
                                      src={plan.url}
                                      alt={plan.title || `المخطط الهندسي — نموذج ${m.code || ''}`}
                                      className="w-full h-full object-contain mx-auto transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
                                      loading="lazy"
                                    />
                                    <span className="absolute top-2.5 left-2.5 z-10 w-8 h-8 rounded-full bg-white/95 border border-[#c4a46a]/35 text-maysar-green group-hover:bg-maysar-green group-hover:text-maysar-cream transition-colors motion-reduce:transition-none flex items-center justify-center shadow-xs">
                                      <Maximize2 className="w-3.5 h-3.5" />
                                    </span>
                                  </button>
                                ))}
                              </div>
                            ) : (
                              <div className="rounded-2xl bg-maysar-deep border border-[#c4a46a]/25 p-6 text-center text-xs text-maysar-cream/70">
                                —
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
