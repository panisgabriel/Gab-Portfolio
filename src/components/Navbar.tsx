import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { IconName } from '../assets/icons';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { Decoration } from './Decoration';
import { portfolioContent } from '../data/content';

export interface NavItem {
  id: string;
  label: string;
  icon: IconName;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', icon: 'about' },
  { id: 'education', label: 'Education', icon: 'education' },
  { id: 'skills', label: 'Skills', icon: 'skills' },
  { id: 'projects', label: 'Projects', icon: 'projects' },
  { id: 'contact', label: 'Contact', icon: 'contact' },
];

function BrandLogo() {
  return (
    <a
      href="#top"
      className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-1.5 focus-visible:outline-none"
      aria-label={`${portfolioContent.profile.fullName} — Back to top`}
    >
      <Logo
        variant="main"
        height={32}
        alt=""
        className="transition-transform duration-200 group-hover:-rotate-3"
      />
      <Logo
        variant="wordmark"
        height={24}
        alt={portfolioContent.profile.brandMark}
        className="hidden sm:inline-flex"
      />
    </a>
  );
}

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex w-full max-w-5xl items-center justify-between rounded-full border-2 border-[#66cc99]/35 bg-[#091F14]/90 px-3 py-1.5 shadow-[0_14px_34px_rgba(2,10,6,0.7)] backdrop-blur-md sm:px-4"
        >
          <BrandLogo />

          {/* Desktop pill navigation */}
          <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-semibold transition-colors lg:px-3.5 lg:text-sm ${
                      isActive
                        ? 'text-[#071A11]'
                        : 'text-[#d3feea] hover:text-[#F5E942]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'activeNavPill'}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#66cc99] shadow-[2px_2px_0px_#F43F7E]"
                      />
                    )}
                    <Icon name={item.icon} size={18} lazy={false} />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop quick CTA */}
          <a
            href="#contact"
            className="hidden min-h-[44px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border-2 border-[#071A11] bg-[#F5E942] px-4 text-xs font-bold uppercase tracking-wider text-[#071A11] shadow-[3px_3px_0px_#F43F7E] transition-transform hover:-translate-y-0.5 active:translate-y-0 md:inline-flex"
          >
            <Icon name="sparkle" size={16} lazy={false} />
            <span>Say Hi</span>
          </a>

          {/* Mobile menu trigger (>=44px touch target) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#66cc99]/50 bg-[#0F2B1D] text-[#d3feea] transition-colors hover:border-[#F5E942] md:hidden"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} lazy={false} />
          </button>
        </nav>
      </header>

      {/* Mobile Full-Screen Memphis Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#071A11] px-6 pb-10 pt-24 md:hidden"
          >
            {/* Decorative halftone + Memphis sprite shapes */}
            <div
              aria-hidden="true"
              className="halftone-dots pointer-events-none absolute right-0 top-20 h-44 w-44 text-[#66cc99]/15"
            />
            <Decoration
              name="ring"
              size={64}
              rotation={-12}
              float={false}
              className="absolute bottom-8 right-6 opacity-80"
            />
            <Decoration
              name="squiggle"
              size={72}
              rotation={10}
              float={false}
              className="absolute bottom-24 left-6 opacity-75"
            />

            <ul className="relative z-10 flex flex-col gap-3">
              <li>
                <a
                  href="#top"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[56px] items-center justify-between rounded-2xl border-2 border-[#66cc99]/20 bg-[#0E261B] px-5 py-3 font-display text-2xl font-extrabold text-[#F2FBF6] hover:text-[#66cc99]"
                >
                  <span className="flex items-center gap-3">
                    <Icon name="home" size={28} lazy={false} />
                    <span>Home</span>
                  </span>
                  <span className="font-mono-label text-xs text-[#66cc99]">00</span>
                </a>
              </li>
              {NAV_ITEMS.map((item, idx) => {
                const accents = [
                  'hover:text-[#66cc99]',
                  'hover:text-[#F43F7E]',
                  'hover:text-[#F5E942]',
                  'hover:text-[#FF9F43]',
                  'hover:text-[#66cc99]',
                ];
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex min-h-[56px] items-center justify-between rounded-2xl border-2 border-[#66cc99]/20 bg-[#0E261B] px-5 py-3 font-display text-2xl font-extrabold text-[#F2FBF6] transition-colors ${accents[idx % accents.length]}`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon name={item.icon} size={28} lazy={false} />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono-label text-xs text-[#66cc99]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="relative z-10 mt-8 flex items-center gap-4 rounded-2xl border-2 border-[#F5E942]/40 bg-[#0F2B1D] p-4">
              <Logo variant="tile" height={44} alt="" />
              <div>
                <p className="font-mono-label text-[11px] text-[#F5E942]">
                  {portfolioContent.profile.badgeCode}
                </p>
                <p className="mt-0.5 text-sm text-[#d3feea]">
                  {portfolioContent.profile.role}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
