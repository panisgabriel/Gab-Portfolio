import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { ProfilePhoto } from '../components/ProfilePhoto';
import { Icon } from '../components/Icon';
import { Decoration } from '../components/Decoration';
import { Logo } from '../components/Logo';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { profile } = portfolioContent;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReduced ? 0 : 0.08 },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="memphis-grid relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#339966]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-[#F43F7E]/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Poster Headline Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 lg:col-span-7"
        >
          {/* Status sticker badge */}
          <motion.div variants={itemVariants} className="mb-5 inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#66cc99]/50 bg-[#0F2B1D] px-4 py-1.5 text-xs font-medium text-[#d3feea] shadow-[4px_4px_0px_#339966]">
              <Icon name="sparkle" size={18} lazy={false} />
              <span className="font-mono-label text-[11px] tracking-widest">
                {profile.statusBadge}
              </span>
            </span>
          </motion.div>

          {/* Giant Memphis Display Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold uppercase tracking-tight text-[#F2FBF6]"
            style={{
              fontSize: 'clamp(2.65rem, 6.8vw, 5.5rem)',
              lineHeight: 0.94,
            }}
          >
            <span className="block">GABRIEL</span>
            <span className="mt-1 inline-flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[#66cc99]">S. PANIS</span>
              <span
                aria-hidden="true"
                className="hidden rotate-3 rounded-xl border-2 border-[#071A11] bg-[#F43F7E] px-3 py-1 font-mono text-xs font-bold tracking-widest text-[#F2FBF6] shadow-[3px_3px_0px_#F5E942] sm:inline-block"
              >
                IT • DEV
              </span>
            </span>
          </motion.h1>

          {/* Squiggle sprite accent */}
          <motion.div variants={itemVariants} className="mt-4">
            <Decoration
              name="squiggle"
              size={92}
              rotation={-4}
              float={false}
              className="opacity-95"
            />
          </motion.div>

          {/* Lighter italic subline */}
          <motion.p
            variants={itemVariants}
            className="mt-3 max-w-xl font-body text-xl font-normal italic leading-snug text-[#F43F7E] sm:text-2xl md:text-[1.65rem]"
          >
            {profile.heroSubline}
            <span className="not-italic text-[#d3feea]"> — {profile.institution}</span>
          </motion.p>

          {/* Primary & Secondary Pill CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#071A11] bg-[#F5E942] px-7 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-[#071A11] shadow-[5px_5px_0px_#F43F7E] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 sm:text-base"
            >
              <span>View my work</span>
              <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border-2 border-[#66cc99]/70 bg-[#0F2B1D] px-7 py-3 font-display text-sm font-bold uppercase tracking-wide text-[#d3feea] shadow-[5px_5px_0px_#04100A] transition-colors duration-150 hover:border-[#F5E942] hover:text-[#F5E942] sm:text-base"
            >
              <Icon name="contact" size={20} lazy={false} />
              <span>Contact me</span>
            </a>

            <a
              href={profile.cvUrl}
              download="Gabriel-S-Panis-CV.pdf"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border-2 border-[#F43F7E]/75 bg-[#091C12] px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-[#F2FBF6] shadow-[5px_5px_0px_#66cc99] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#F5E942] hover:text-[#F5E942] active:translate-y-0 sm:text-base"
            >
              <Icon name="download" size={20} lazy={false} />
              <span>Download CV</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Profile Blob & Floating Memphis Sprite Decorations */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative mx-auto flex w-full max-w-[320px] items-center justify-center sm:max-w-[390px] lg:col-span-5 lg:max-w-[430px]"
        >
          {/* Halftone dots patch behind photo */}
          <div
            aria-hidden="true"
            className="halftone-dots pointer-events-none absolute -right-4 -top-5 h-40 w-40 text-[#66cc99]/35 sm:-right-7 sm:-top-7 sm:h-52 sm:w-52"
          />

          {/* Secondary yellow tilted frame behind blob */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 -rotate-6 border-2 border-dashed border-[#F5E942]/55"
            style={{ borderRadius: '52% 48% 58% 42% / 46% 58% 42% 54%' }}
          />

          {/* Profile Photo masked inside organic blob */}
          <ProfilePhoto
            alt={`Portrait of ${profile.fullName}`}
            variant="hero-blob"
            className="relative z-10 aspect-[4/4.4] w-full"
          />

          {/* Floating Memphis Ring (scales down on small screens) */}
          <Decoration
            name="ring"
            size={68}
            rotation={-10}
            className="absolute -left-3 top-4 z-20 w-12 sm:-left-8 sm:w-[68px]"
          />

          {/* Floating Isometric Cube */}
          <Decoration
            name="cube"
            size={68}
            rotation={8}
            className="absolute -right-2 bottom-10 z-20 w-12 sm:-right-8 sm:w-[68px]"
          />

          {/* Floating Zigzag + Plus (desktop/tablet only so mobile stays clean) */}
          <Decoration
            name="zigzag-plus"
            size={64}
            rotation={12}
            hideOnMobile
            className="absolute -right-6 top-8 z-20"
          />

          {/* Tilted sticker chip with GP logo */}
          <div className="absolute -bottom-3 left-2 z-20 flex -rotate-3 items-center gap-2.5 rounded-xl border-2 border-[#071A11] bg-[#d3feea] px-3.5 py-2 shadow-[4px_4px_0px_#66cc99] sm:left-0">
            <Logo variant="tile" height={30} alt="" />
            <div>
              <p className="font-mono-label text-[10px] font-bold text-[#07301a]">
                {profile.badgeCode}
              </p>
              <p className="font-display text-xs font-extrabold text-[#071A11] sm:text-sm">
                Aspiring Web Dev
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
