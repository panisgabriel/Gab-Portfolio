import { motion, useReducedMotion } from 'framer-motion';
import { AccentTone, portfolioContent } from '../data/content';
import { Icon } from '../components/Icon';

const GROUP_ACCENTS: Record<
  AccentTone,
  {
    headerBg: string;
    headerText: string;
    cardBorder: string;
    chipBg: string;
    chipText: string;
    chipShadow: string;
  }
> = {
  mint: {
    headerBg: 'bg-[#66cc99]',
    headerText: 'text-[#071A11]',
    cardBorder: 'border-[#66cc99]/35',
    chipBg: 'bg-[#0F2B1D] hover:bg-[#66cc99] hover:text-[#071A11]',
    chipText: 'text-[#d3feea]',
    chipShadow: 'shadow-[3px_3px_0px_#339966]',
  },
  pink: {
    headerBg: 'bg-[#F43F7E]',
    headerText: 'text-[#F2FBF6]',
    cardBorder: 'border-[#F43F7E]/35',
    chipBg: 'bg-[#1D1220] hover:bg-[#F43F7E] hover:text-[#F2FBF6]',
    chipText: 'text-[#FFE2EE]',
    chipShadow: 'shadow-[3px_3px_0px_#F43F7E]',
  },
  yellow: {
    headerBg: 'bg-[#F5E942]',
    headerText: 'text-[#071A11]',
    cardBorder: 'border-[#F5E942]/35',
    chipBg: 'bg-[#192412] hover:bg-[#F5E942] hover:text-[#071A11]',
    chipText: 'text-[#FAF5B2]',
    chipShadow: 'shadow-[3px_3px_0px_#F5E942]',
  },
  coral: {
    headerBg: 'bg-[#FF9F43]',
    headerText: 'text-[#071A11]',
    cardBorder: 'border-[#FF9F43]/35',
    chipBg: 'bg-[#211A11] hover:bg-[#FF9F43] hover:text-[#071A11]',
    chipText: 'text-[#FFE4C7]',
    chipShadow: 'shadow-[3px_3px_0px_#FF9F43]',
  },
};

const STICKER_TILTS = [-2, 1.5, -1.2, 2.2, -1.8, 1];

export function SkillsSection() {
  const prefersReduced = useReducedMotion();
  const { skills } = portfolioContent;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-[#07301a]/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#F43F7E]/50 bg-[#071A11] px-3.5 py-1 text-xs font-bold text-[#F43F7E]">
            <Icon name="skills" size={16} />
            03 // SKILLS STICKER BOARD
          </span>
          <h2
            id="skills-heading"
            className="mt-3 font-display font-extrabold tracking-tight text-[#F2FBF6]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.4rem)', lineHeight: 1.05 }}
          >
            Tools, Tech &amp;{' '}
            <span className="italic font-normal text-[#F43F7E]">
              Growing Craft
            </span>
          </h2>
          <p className="mt-3 text-base text-[#B9DFC9]">
            No arbitrary percentages — just the core areas I actively build with
            and keep sharpening every semester.
          </p>
        </div>

        {/* 2x2 Sticker Cluster Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group, groupIdx) => {
            const theme = GROUP_ACCENTS[group.accent];
            return (
              <motion.div
                key={group.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReduced ? 0 : groupIdx * 0.06,
                }}
                className={`relative overflow-hidden rounded-[1.75rem] border-2 bg-[#091C12] p-6 shadow-[var(--shadow-card)] sm:p-7 ${theme.cardBorder}`}
              >
                {/* Halftone corner texture */}
                <div
                  aria-hidden="true"
                  className="halftone-dots-sm pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-[#66cc99]/15"
                />

                {/* Category sticker header */}
                <div className="relative z-10 mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#071A11] bg-[#071A11] shadow-[3px_3px_0px_#04100A]">
                      <Icon name={group.icon} size={24} />
                    </span>
                    <h3
                      className={`inline-block rounded-xl border-2 border-[#071A11] px-4 py-1.5 font-display text-base font-extrabold shadow-[3px_3px_0px_#04100A] sm:text-lg ${theme.headerBg} ${theme.headerText}`}
                    >
                      {group.category}
                    </h3>
                  </div>
                  <span className="hidden shrink-0 whitespace-nowrap font-mono text-xs text-[#84B49A] sm:inline">
                    {group.items.length} stickers
                  </span>
                </div>

                {/* Tilted sticker chip cloud */}
                <ul className="relative z-10 flex flex-wrap gap-3">
                  {group.items.map((skill, idx) => {
                    const tilt = STICKER_TILTS[(idx + groupIdx) % STICKER_TILTS.length];
                    return (
                      <motion.li
                        key={skill}
                        style={{ rotate: prefersReduced ? 0 : tilt }}
                        whileHover={
                          prefersReduced
                            ? undefined
                            : {
                                rotate: [tilt, tilt - 4, tilt + 4, 0],
                                scale: 1.06,
                                transition: { duration: 0.35 },
                              }
                        }
                        className={`cursor-default select-none rounded-xl border-2 border-[#071A11] px-3.5 py-2 text-sm font-bold transition-colors duration-150 ${theme.chipBg} ${theme.chipText} ${theme.chipShadow}`}
                      >
                        {skill}
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
