import { motion, useReducedMotion } from 'framer-motion';
import { AccentTone, portfolioContent } from '../data/content';
import { ProfilePhoto } from '../components/ProfilePhoto';
import { WaveDivider } from '../components/MemphisShapes';
import { Icon } from '../components/Icon';
import { Decoration } from '../components/Decoration';

const ACCENT_STYLES: Record<
  AccentTone,
  { iconBg: string; hoverBorder: string; labelText: string }
> = {
  mint: {
    iconBg: 'bg-[#07301a] border-[#66cc99]/60',
    hoverBorder: 'hover:border-[#66cc99] focus-within:border-[#66cc99]',
    labelText: 'text-[#66cc99]',
  },
  pink: {
    iconBg: 'bg-[#2a0e1b] border-[#F43F7E]/60',
    hoverBorder: 'hover:border-[#F43F7E] focus-within:border-[#F43F7E]',
    labelText: 'text-[#F43F7E]',
  },
  coral: {
    iconBg: 'bg-[#291a0d] border-[#FF9F43]/60',
    hoverBorder: 'hover:border-[#FF9F43] focus-within:border-[#FF9F43]',
    labelText: 'text-[#FF9F43]',
  },
  yellow: {
    iconBg: 'bg-[#262309] border-[#F5E942]/60',
    hoverBorder: 'hover:border-[#F5E942] focus-within:border-[#F5E942]',
    labelText: 'text-[#F5E942]',
  },
};

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const { profile, introParagraphs, infoCards } = portfolioContent;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#07301a]/55 pb-20 pt-4 sm:pb-28"
    >
      <WaveDivider fill="rgba(7, 48, 26, 0.55)" accentStroke="#66cc99" className="-mt-12 mb-10" />

      {/* Subtle floating halftone blob decoration on wide screens */}
      <Decoration
        name="blob-halftone"
        size={96}
        rotation={-12}
        hideOnMobile
        className="absolute right-8 top-12 opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col gap-3">
          <span className="font-mono-label inline-flex w-fit items-center gap-2 rounded-full border border-[#66cc99]/40 bg-[#071A11] px-3.5 py-1 text-xs font-bold text-[#66cc99]">
            <Icon name="about" size={16} />
            01 // ABOUT ME
          </span>
          <h2
            id="about-heading"
            className="font-display font-extrabold tracking-tight text-[#F2FBF6]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.4rem)', lineHeight: 1.05 }}
          >
            Driven by curiosity,{' '}
            <span className="italic font-normal text-[#F5E942]">
              built with purpose.
            </span>
          </h2>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Student ID Card Badge + Exact Intro Paragraphs */}
          <div className="space-y-8 lg:col-span-6">
            {/* Tilted Student ID Card / Badge */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="malachite-surface relative rounded-[1.75rem] border-2 border-[#66cc99]/50 p-5 shadow-[8px_8px_0px_#339966] transition-transform duration-300 sm:p-6 lg:-rotate-1 lg:hover:rotate-0"
            >
              {/* Lanyard slot + Memphis sticker tag */}
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="font-mono-label rounded-md bg-[#071A11] px-2.5 py-1 text-[10px] font-bold text-[#d3feea] ring-1 ring-[#66cc99]/40">
                  STUDENT ID // {profile.badgeCode}
                </span>
                <div
                  aria-hidden="true"
                  className="h-3 w-12 rounded-full border border-[#66cc99]/40 bg-[#071A11]"
                />
                <span className="rounded-full bg-[#F43F7E] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F2FBF6]">
                  ACTIVE
                </span>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <ProfilePhoto
                  alt={`${profile.fullName} student badge portrait`}
                  variant="badge"
                  className="h-32 w-28 shrink-0 self-start sm:h-36 sm:w-32"
                />
                <div className="min-w-0 space-y-2">
                  <p className="font-mono-label text-[11px] text-[#66cc99]">
                    CARDHOLDER
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-[#F2FBF6]">
                    {profile.fullName}
                  </h3>
                  <p className="text-sm font-medium leading-snug text-[#d3feea]">
                    {profile.role}
                  </p>
                  <div className="flex items-center gap-1.5 pt-1 text-xs text-[#B9DFC9]">
                    <Icon name="location" size={16} />
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>

              {/* Barcode-inspired Memphis footer stripe */}
              <div
                aria-hidden="true"
                className="mt-5 flex items-center justify-between border-t border-[#66cc99]/25 pt-4"
              >
                <div className="flex items-center gap-1">
                  {[10, 4, 14, 6, 8, 16, 4, 10, 6, 12].map((w, i) => (
                    <span
                      key={i}
                      className="inline-block h-4 rounded-xs bg-[#d3feea]/75"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] text-[#84B49A]">
                  NBSC • IT DEPT
                </span>
              </div>
            </motion.div>

            {/* Exact Intro Copy + Download CV */}
            <div className="space-y-4 rounded-[1.5rem] border border-[#66cc99]/25 bg-[#091D13]/90 p-6 text-base leading-relaxed text-[#d3feea] shadow-[var(--shadow-card)] sm:p-7 sm:text-[1.05rem]">
              {introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <div className="pt-2">
                <a
                  href={profile.cvUrl}
                  download="Gabriel-S-Panis-CV.pdf"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border-2 border-[#071A11] bg-[#66cc99] px-6 py-2.5 font-display text-sm font-extrabold uppercase tracking-wide text-[#071A11] shadow-[4px_4px_0px_#F43F7E] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Icon name="download" size={18} />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: 4 Rounded Dark-UI Info Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {infoCards.map((card, idx) => {
              const style = ACCENT_STYLES[card.accent];
              return (
                <motion.article
                  key={card.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: prefersReduced ? 0 : idx * 0.06 }}
                  tabIndex={0}
                  className={`group rounded-[1.5rem] border-2 border-[#66cc99]/20 bg-[#0B1E14] p-5 shadow-[0_14px_30px_rgba(2,10,6,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0F2A1C] focus:outline-none sm:p-6 ${style.hoverBorder}`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 shadow-[3px_3px_0px_#04100A] transition-transform duration-200 group-hover:scale-105 ${style.iconBg}`}
                    >
                      <Icon name={card.icon} size={28} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-mono-label text-[11px] font-bold ${style.labelText}`}
                      >
                        {card.label}
                      </p>
                      <p className="mt-1.5 font-body text-base font-semibold leading-snug text-[#F2FBF6] sm:text-lg">
                        {card.value}
                      </p>
                    </div>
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
