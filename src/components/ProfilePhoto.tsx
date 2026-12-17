import profileImg from '../assets/profile.jpg';

interface ProfilePhotoProps {
  /** Alt text for accessibility */
  alt: string;
  /** Visual framing shape */
  variant?: 'hero-blob' | 'badge';
  /** Extra classes for the outer wrapper */
  className?: string;
}

/**
 * Single component wrapping the owner's portrait.
 * To swap the photo later, simply replace `src/assets/profile.jpg`
 * (or update the import at the top of this file).
 */
export function ProfilePhoto({
  alt,
  variant = 'hero-blob',
  className = '',
}: ProfilePhotoProps) {
  if (variant === 'badge') {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border-2 border-[#66cc99]/60 bg-[#d3feea] ${className}`}
      >
        <img
          src={profileImg}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Organic Memphis blob/arch frame with crisp studio backing */}
      <div
        className="relative overflow-hidden border-[3px] border-[#d3feea]/85 bg-[#f7fcfa] shadow-[10px_10px_0px_#F43F7E]"
        style={{
          borderRadius: '48% 52% 42% 58% / 44% 40% 60% 56%',
        }}
      >
        <img
          src={profileImg}
          alt={alt}
          loading="eager"
          decoding="async"
          className="relative z-10 h-full w-full object-cover object-top"
        />
        {/* Crisp malachite inner highlight rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-4 ring-inset ring-[#66cc99]/35"
        />
      </div>
    </div>
  );
}
