import { ArrowUp } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { Logo } from '../components/Logo';
import { Icon } from '../components/Icon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t-2 border-[#66cc99]/25 bg-[#05120C] text-[#B9DFC9]">
      {/* Small Memphis geometric pattern strip */}
      <div
        aria-hidden="true"
        className="flex h-3 w-full overflow-hidden border-b border-[#071A11]"
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const colors = [
            'bg-[#66cc99]',
            'bg-[#F43F7E]',
            'bg-[#F5E942]',
            'bg-[#339966]',
            'bg-[#FF9F43]',
          ];
          return <span key={i} className={`flex-1 ${colors[i % colors.length]}`} />;
        })}
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-4">
          <Logo variant="mono" monoTone="mint" height={34} alt="GP monogram" />
          <div>
            <div className="flex items-center gap-2">
              <Logo variant="wordmark" height={22} alt={portfolioContent.profile.fullName} />
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#84B49A]">
              <Icon name="location" size={14} />
              <span>
                © {year} • {portfolioContent.profile.institution}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={portfolioContent.profile.cvUrl}
            download="Gabriel-S-Panis-CV.pdf"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#F43F7E]/60 bg-[#0B1E14] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#F2FBF6] transition-colors hover:border-[#F5E942] hover:text-[#F5E942]"
          >
            <Icon name="download" size={16} />
            <span>Download CV</span>
          </a>

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#66cc99]/40 bg-[#0B1E14] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#d3feea] transition-colors hover:border-[#F5E942] hover:text-[#F5E942]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
