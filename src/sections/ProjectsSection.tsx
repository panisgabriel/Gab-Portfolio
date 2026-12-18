import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import { AccentTone, ProjectItem, portfolioContent } from '../data/content';
import { Icon } from '../components/Icon';
import { Decoration } from '../components/Decoration';

const PROJECT_THEME: Record<
  AccentTone,
  { previewBg: string; pill: string; border: string; shadow: string }
> = {
  mint: {
    previewBg: 'from-[#66cc99] via-[#339966] to-[#07301a]',
    pill: 'bg-[#66cc99] text-[#071A11]',
    border: 'border-[#66cc99]/60',
    shadow: 'shadow-[8px_8px_0px_#66cc99]',
  },
  pink: {
    previewBg: 'from-[#F43F7E] via-[#b8255b] to-[#2d0a1a]',
    pill: 'bg-[#F43F7E] text-[#F2FBF6]',
    border: 'border-[#F43F7E]/60',
    shadow: 'shadow-[8px_8px_0px_#F43F7E]',
  },
  yellow: {
    previewBg: 'from-[#F5E942] via-[#c7b61b] to-[#242107]',
    pill: 'bg-[#F5E942] text-[#071A11]',
    border: 'border-[#F5E942]/60',
    shadow: 'shadow-[8px_8px_0px_#F5E942]',
  },
  coral: {
    previewBg: 'from-[#FF9F43] via-[#cc6c16] to-[#291505]',
    pill: 'bg-[#FF9F43] text-[#071A11]',
    border: 'border-[#FF9F43]/60',
    shadow: 'shadow-[8px_8px_0px_#FF9F43]',
  },
};

function ProjectHalftonePreview({ project }: { project: ProjectItem }) {
  const theme = PROJECT_THEME[project.accent];

  return (
    <div
      className={`relative h-44 w-full overflow-hidden rounded-2xl border-2 border-[#071A11] bg-gradient-to-br ${theme.previewBg} sm:h-48`}
    >
      {/* Halftone pattern overlay */}
      <div
        aria-hidden="true"
        className="halftone-dots pointer-events-none absolute inset-0 text-[#071A11]/30"
      />

      {/* Geometric SVG motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 160"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
        fill="none"
      >
        {project.motif === 'grid' && (
          <>
            <rect
              x="28"
              y="26"
              width="86"
              height="86"
              rx="18"
              fill="#071A11"
              fillOpacity="0.28"
              stroke="#d3feea"
              strokeWidth="3"
            />
            <circle cx="246" cy="54" r="28" fill="#F5E942" fillOpacity="0.85" />
            <path
              d="M150 120L190 50L230 120H150Z"
              fill="#F43F7E"
              stroke="#071A11"
              strokeWidth="3"
            />
          </>
        )}
        {project.motif === 'waves' && (
          <>
            <circle cx="72" cy="78" r="38" stroke="#F5E942" strokeWidth="10" />
            <path
              d="M132 108C154 74 176 74 198 108C220 142 242 62 264 96C278 118 292 106 300 94"
              stroke="#d3feea"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect
              x="210"
              y="24"
              width="44"
              height="44"
              rx="10"
              transform="rotate(14 210 24)"
              fill="#66cc99"
              stroke="#071A11"
              strokeWidth="3"
            />
          </>
        )}
        {project.motif === 'network' && (
          <>
            <line x1="70" y1="54" x2="170" y2="92" stroke="#d3feea" strokeWidth="4" />
            <line x1="170" y1="92" x2="255" y2="46" stroke="#d3feea" strokeWidth="4" />
            <line x1="170" y1="92" x2="240" y2="128" stroke="#d3feea" strokeWidth="4" />
            <circle cx="70" cy="54" r="18" fill="#66cc99" stroke="#071A11" strokeWidth="3" />
            <circle cx="170" cy="92" r="22" fill="#F43F7E" stroke="#071A11" strokeWidth="3" />
            <circle cx="255" cy="46" r="15" fill="#F5E942" stroke="#071A11" strokeWidth="3" />
            <circle cx="240" cy="128" r="14" fill="#d3feea" stroke="#071A11" strokeWidth="3" />
          </>
        )}
      </svg>

      {/* Role / Placeholder Badge */}
      {project.isPlaceholder ? (
        <span className="absolute left-3 top-3 rounded-lg border-2 border-[#071A11] bg-[#F5E942] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#071A11] shadow-[2px_2px_0px_#071A11]">
          Placeholder Project
        </span>
      ) : project.role ? (
        <span className="absolute left-3 top-3 rounded-lg border-2 border-[#071A11] bg-[#d3feea] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#071A11] shadow-[2px_2px_0px_#F43F7E]">
          {project.role}
        </span>
      ) : null}
    </div>
  );
}

function ProjectCardBody({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-1 flex-col justify-between pt-5">
      <div>
        <h3 className="font-display text-xl font-extrabold text-[#F2FBF6] sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#B9DFC9] sm:text-[0.95rem]">
          {project.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-lg border border-[#66cc99]/30 bg-[#071A11] px-2.5 py-1 font-mono text-[11px] font-bold text-[#d3feea]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {/* Links row */}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#66cc99]/20 pt-4">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-[#071A11] bg-[#66cc99] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#071A11] transition-transform hover:-translate-y-0.5"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        ) : (
          <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-dashed border-[#66cc99]/40 px-4 py-2 font-mono text-[11px] text-[#84B49A]">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Demo link TODO</span>
          </span>
        )}

        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-[#66cc99]/45 bg-[#071A11] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#d3feea] transition-colors hover:border-[#F5E942] hover:text-[#F5E942]"
          >
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Source Code</span>
          </a>
        ) : (
          <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-dashed border-[#66cc99]/40 px-4 py-2 font-mono text-[11px] text-[#84B49A]">
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Repo link TODO</span>
          </span>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { projects } = portfolioContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const prefersReduced = useReducedMotion();

  const nextProject = () => setActiveIdx((prev) => (prev + 1) % projects.length);
  const prevProject = () =>
    setActiveIdx((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 sm:py-28"
    >
      <Decoration
        name="zigzag-plus"
        size={74}
        rotation={-8}
        hideOnMobile
        className="pointer-events-none absolute right-8 top-12 opacity-65"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Desktop View Mode Toggle */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#66cc99]/45 bg-[#0B1E14] px-3.5 py-1 text-xs font-bold text-[#66cc99]">
              <Icon name="projects" size={16} />
              04 // SELECTED WORK
            </span>
            <h2
              id="projects-heading"
              className="mt-3 font-display font-extrabold tracking-tight text-[#F2FBF6]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.4rem)', lineHeight: 1.05 }}
            >
              Projects{' '}
              <span className="italic font-normal text-[#F5E942]">
                &amp; Experiments
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#B9DFC9] sm:text-base">
              Real-world builds and collaborative software projects.
            </p>
          </div>

          {/* View Switcher (Deck vs Grid on Desktop when multiple projects exist) */}
          {projects.length > 1 && (
            <div className="hidden items-center gap-2 rounded-full border-2 border-[#66cc99]/35 bg-[#0B1E14] p-1 md:inline-flex">
              <button
                type="button"
                onClick={() => setViewMode('deck')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                  viewMode === 'deck'
                    ? 'bg-[#66cc99] text-[#071A11]'
                    : 'text-[#d3feea] hover:text-[#F5E942]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Deck</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#66cc99] text-[#071A11]'
                    : 'text-[#d3feea] hover:text-[#F5E942]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Cards</span>
              </button>
            </div>
          )}
        </div>

        {/* SINGLE PROJECT FEATURED SPOTLIGHT (all viewports) */}
        {projects.length === 1 && (
          <motion.article
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className={`grid gap-6 rounded-[1.75rem] border-2 bg-[#0B1E14] p-5 sm:p-7 md:grid-cols-12 md:items-center md:gap-8 ${
              PROJECT_THEME[projects[0].accent].border
            } ${PROJECT_THEME[projects[0].accent].shadow}`}
          >
            <div className="md:col-span-5">
              <ProjectHalftonePreview project={projects[0]} />
            </div>
            <div className="md:col-span-7 [&>div]:md:pt-0">
              <ProjectCardBody project={projects[0]} />
            </div>
          </motion.article>
        )}

        {/* MOBILE VIEW (< md) for multiple projects */}
        {projects.length > 1 && (
          <div className="md:hidden">
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
              {projects.map((project) => {
                const theme = PROJECT_THEME[project.accent];
                return (
                  <article
                    key={project.id}
                    className={`flex w-[86vw] max-w-[350px] shrink-0 snap-center flex-col rounded-[1.75rem] border-2 bg-[#0B1E14] p-5 ${theme.border} ${theme.shadow}`}
                  >
                    <ProjectHalftonePreview project={project} />
                    <ProjectCardBody project={project} />
                  </article>
                );
              })}
            </div>
            <p className="mt-2 text-center font-mono text-[11px] text-[#84B49A]">
              Swipe horizontally to browse cards
            </p>
          </div>
        )}

        {/* DESKTOP DECK MODE (md+) */}
        {projects.length > 1 && viewMode === 'deck' && (
          <div className="hidden md:block">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left selector list & controls */}
              <div className="space-y-4 lg:col-span-5">
                {projects.map((proj, idx) => {
                  const isActive = idx === activeIdx;
                  const theme = PROJECT_THEME[proj.accent];
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`flex w-full items-center justify-between rounded-2xl border-2 px-5 py-4 text-left transition-all ${
                        isActive
                          ? `bg-[#0F2B1D] ${theme.border} translate-x-1 shadow-[4px_4px_0px_#04100A]`
                          : 'border-[#66cc99]/20 bg-[#0A1B12]/70 hover:border-[#66cc99]/50'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <span className="font-mono-label block text-[10px] text-[#84B49A]">
                          0{idx + 1} // {proj.isPlaceholder ? 'PLACEHOLDER' : 'FEATURED'}
                        </span>
                        <span className="mt-0.5 block truncate font-display text-lg font-bold text-[#F2FBF6]">
                          {proj.title}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${theme.pill}`}
                      >
                        {isActive ? 'Front' : 'Inspect'}
                      </span>
                    </button>
                  );
                })}

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={prevProject}
                    aria-label="Previous project card"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#66cc99]/50 bg-[#0F2B1D] text-[#d3feea] transition-colors hover:border-[#F5E942] hover:text-[#F5E942]"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextProject}
                    aria-label="Next project card"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#66cc99]/50 bg-[#0F2B1D] text-[#d3feea] transition-colors hover:border-[#F5E942] hover:text-[#F5E942]"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <span className="ml-2 font-mono text-xs text-[#84B49A]">
                    Card {activeIdx + 1} of {projects.length}
                  </span>
                </div>
              </div>

              {/* Right Overlapping Tilted Stack */}
              <div className="relative flex min-h-[480px] items-center justify-center lg:col-span-7">
                {projects.map((project, idx) => {
                  const offset = (idx - activeIdx + projects.length) % projects.length;
                  const isFront = offset === 0;
                  const theme = PROJECT_THEME[project.accent];

                  const rotateDeg = offset === 0 ? 0 : offset === 1 ? 4 : -4;
                  const translateX = offset === 0 ? 0 : offset === 1 ? 26 : -24;
                  const translateY = offset * 12;
                  const scale = offset === 0 ? 1 : offset === 1 ? 0.95 : 0.91;
                  const zIndex = projects.length - offset;

                  return (
                    <motion.article
                      key={project.id}
                      onClick={() => setActiveIdx(idx)}
                      animate={
                        prefersReduced
                          ? { opacity: isFront ? 1 : 0.5, zIndex }
                          : {
                              rotate: rotateDeg,
                              x: translateX,
                              y: translateY,
                              scale,
                              zIndex,
                              opacity: isFront ? 1 : 0.78,
                            }
                      }
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      className={`absolute flex w-full max-w-[470px] cursor-pointer flex-col rounded-[1.75rem] border-2 bg-[#0B1E14] p-6 ${theme.border} ${
                        isFront ? theme.shadow : 'shadow-[0_14px_30px_rgba(0,0,0,0.6)]'
                      }`}
                    >
                      <ProjectHalftonePreview project={project} />
                      <ProjectCardBody project={project} />
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* DESKTOP GRID MODE (md+) */}
        {projects.length > 1 && viewMode === 'grid' && (
          <div className="hidden gap-6 md:grid md:grid-cols-3">
            {projects.map((project, idx) => {
              const theme = PROJECT_THEME[project.accent];
              const tilt = idx === 0 ? '-rotate-1' : idx === 2 ? 'rotate-1' : '';
              return (
                <article
                  key={project.id}
                  className={`flex flex-col rounded-[1.75rem] border-2 bg-[#0B1E14] p-5 transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${tilt} ${theme.border} ${theme.shadow}`}
                >
                  <ProjectHalftonePreview project={project} />
                  <ProjectCardBody project={project} />
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
