import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AccentTone, EducationItem, portfolioContent } from '../data/content';
import { ZigzagDivider } from '../components/MemphisShapes';
import { Icon } from '../components/Icon';
import { Decoration } from '../components/Decoration';

const STOP_COLORS: Record<AccentTone, { bg: string; ring: string; badge: string }> = {
  mint: {
    bg: 'bg-[#66cc99]',
    ring: 'border-[#66cc99]/50',
    badge: 'text-[#66cc99]',
  },
  pink: {
    bg: 'bg-[#F43F7E]',
    ring: 'border-[#F43F7E]/50',
    badge: 'text-[#F43F7E]',
  },
  yellow: {
    bg: 'bg-[#F5E942]',
    ring: 'border-[#F5E942]/50',
    badge: 'text-[#F5E942]',
  },
  coral: {
    bg: 'bg-[#FF9F43]',
    ring: 'border-[#FF9F43]/50',
    badge: 'text-[#FF9F43]',
  },
};

function GeometricStop({
  shape,
  accent,
}: {
  shape: EducationItem['shape'];
  accent: AccentTone;
}) {
  const fillMap: Record<AccentTone, string> = {
    mint: '#66cc99',
    pink: '#F43F7E',
    yellow: '#F5E942',
    coral: '#FF9F43',
  };
  const fill = fillMap[accent];

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#071A11] bg-[#0B1E14] shadow-[4px_4px_0px_#04100A]">
      {shape === 'circle' && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill={fill} />
        </svg>
      )}
      {shape === 'square' && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <rect x="6" y="6" width="20" height="20" rx="4" fill={fill} />
        </svg>
      )}
      {shape === 'triangle' && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <polygon points="16,5 28,26 4,26" fill={fill} />
        </svg>
      )}
      {shape === 'squiggle' && (
        <svg viewBox="0 0 36 24" className="h-6 w-7" fill="none" aria-hidden="true">
          <path
            d="M3 16C7 6 12 6 16 14C20 22 25 4 33 12"
            stroke={fill}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}

export function EducationSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { education } = portfolioContent;

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const offset = direction === 'next' ? 360 : -360;
    el.scrollBy({ left: offset, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ZigzagDivider stroke="#F43F7E" className="mb-12" />

        {/* Header & Desktop Scroll Controls */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#F5E942]/45 bg-[#0B1E14] px-3.5 py-1 text-xs font-bold text-[#F5E942]">
              <Icon name="education" size={16} />
              02 // EDUCATION
            </span>
            <h2
              id="education-heading"
              className="mt-3 font-display font-extrabold tracking-tight text-[#F2FBF6]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.4rem)', lineHeight: 1.05 }}
            >
              Academic{' '}
              <span className="italic font-normal text-[#66cc99]">
                Stops &amp; Milestones
              </span>
            </h2>
          </div>

          <Decoration
            name="triangle-halftone"
            size={64}
            rotation={14}
            hideOnMobile
            className="hidden lg:block"
          />

          {/* Horizontal scroll controls visible on lg+ */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label="Scroll education timeline left"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#66cc99]/50 bg-[#0F2B1D] text-[#d3feea] transition-colors hover:border-[#F5E942] hover:text-[#F5E942]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label="Scroll education timeline right"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#66cc99]/50 bg-[#0F2B1D] text-[#d3feea] transition-colors hover:border-[#F5E942] hover:text-[#F5E942]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Vertical Timeline (< lg) */}
        <div className="relative space-y-6 pl-6 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[23px] top-4 w-1 rounded-full bg-gradient-to-b from-[#66cc99] via-[#F43F7E] to-[#FF9F43]"
          />
          {education.map((item, idx) => {
            const colors = STOP_COLORS[item.accent];
            return (
              <motion.article
                key={item.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: prefersReduced ? 0 : idx * 0.05 }}
                className="relative pl-8"
              >
                <div className="absolute -left-6 top-4 z-10">
                  <GeometricStop shape={item.shape} accent={item.accent} />
                </div>

                <div
                  className={`rounded-[1.5rem] border-2 bg-[#0B1E14] p-5 shadow-[var(--shadow-card)] ${colors.ring}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`font-mono-label text-[11px] font-bold ${colors.badge}`}>
                      {item.level}
                    </span>
                    <span className="rounded-full bg-[#07301a] px-3 py-0.5 font-mono text-xs text-[#d3feea]">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-[#F2FBF6]">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#66cc99]">
                    {item.program}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B9DFC9]">
                    {item.details}
                  </p>
                  {item.isTodo && (
                    <span className="mt-3 inline-block rounded-md border border-dashed border-[#F5E942]/60 bg-[#F5E942]/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F5E942]">
                      TODO: Update in src/data/content.ts
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Desktop Horizontal-Scrolling Timeline (lg+) */}
        <div className="hidden lg:block">
          <div
            ref={scrollRef}
            className="timeline-scroll relative flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pt-4"
            tabIndex={0}
            aria-label="Horizontal education timeline"
          >
            {education.map((item, idx) => {
              const colors = STOP_COLORS[item.accent];
              return (
                <motion.article
                  key={item.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: prefersReduced ? 0 : idx * 0.06 }}
                  className="relative flex w-[340px] shrink-0 snap-start flex-col"
                >
                  {/* Stop marker + connecting horizontal dashed rail */}
                  <div className="relative mb-5 flex items-center">
                    <GeometricStop shape={item.shape} accent={item.accent} />
                    {idx < education.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="ml-3 h-0.5 flex-1 border-t-[3px] border-dashed border-[#66cc99]/45"
                      />
                    )}
                  </div>

                  {/* Card body */}
                  <div
                    className={`flex flex-1 flex-col justify-between rounded-[1.5rem] border-2 bg-[#0B1E14] p-6 shadow-[6px_6px_0px_#04100A] transition-transform duration-200 hover:-translate-y-1 ${colors.ring}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono-label text-[11px] font-bold ${colors.badge}`}
                        >
                          {item.level}
                        </span>
                        <span className="rounded-full bg-[#07301a] px-3 py-1 font-mono text-[11px] text-[#d3feea]">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-extrabold leading-snug text-[#F2FBF6]">
                        {item.institution}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold text-[#66cc99]">
                        {item.program}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#B9DFC9]">
                        {item.details}
                      </p>
                    </div>

                    {item.isTodo ? (
                      <div className="mt-5">
                        <span className="inline-block rounded-md border border-dashed border-[#F5E942]/60 bg-[#F5E942]/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F5E942]">
                          TODO: Update in content.ts
                        </span>
                      </div>
                    ) : item.period === 'Present' ? (
                      <div className="mt-5">
                        <span className="inline-block rounded-full bg-[#66cc99]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#66cc99]">
                          Current Institution
                        </span>
                      </div>
                    ) : null}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
