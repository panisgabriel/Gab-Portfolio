import { portfolioContent } from '../data/content';

export function MarqueeStrip() {
  const items = portfolioContent.marqueeItems;
  // Duplicate items for a seamless infinite loop
  const track = [...items, ...items];

  return (
    <section
      aria-label="Personal keywords banner"
      className="marquee-wrapper relative z-10 overflow-hidden border-y-[3px] border-[#071A11] bg-[#66cc99] py-3.5 text-[#071A11] shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
    >
      <div className="animate-marquee items-center gap-6 px-4">
        {track.map((word, index) => {
          const dotColors = ['bg-[#F43F7E]', 'bg-[#F5E942]', 'bg-[#07301a]'];
          return (
            <div
              key={`${word}-${index}`}
              className="flex shrink-0 items-center gap-6"
            >
              <span className="font-display text-lg font-extrabold tracking-wide sm:text-xl">
                {word}
              </span>
              <span
                aria-hidden="true"
                className={`inline-block h-3 w-3 rotate-45 border-2 border-[#071A11] ${
                  dotColors[index % dotColors.length]
                }`}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
