import { FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { AccentTone, SocialLink, portfolioContent } from '../data/content';
import { MemphisSquiggle, WaveDivider } from '../components/MemphisShapes';

const SOCIAL_STYLES: Record<AccentTone, string> = {
  mint: 'hover:border-[#66cc99] hover:text-[#66cc99]',
  pink: 'hover:border-[#F43F7E] hover:text-[#F43F7E]',
  yellow: 'hover:border-[#F5E942] hover:text-[#F5E942]',
  coral: 'hover:border-[#FF9F43] hover:text-[#FF9F43]',
};

function SocialIcon({ icon }: { icon: SocialLink['icon'] }) {
  if (icon === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }
  if (icon === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  if (icon === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
      </svg>
    );
  }
  return <Mail className="h-5 w-5" aria-hidden="true" />;
}

export function ContactSection() {
  const { contact, socials } = portfolioContent;
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard API is unavailable
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleMailtoSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');
    const mailBody = encodeURIComponent(bodyLines);
    window.location.href = `mailto:${contact.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#07301a]/65 pb-20 pt-6 sm:pb-28"
    >
      <WaveDivider
        fill="rgba(7, 48, 26, 0.65)"
        accentStroke="#F5E942"
        className="-mt-12 mb-12"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Big Poster CTA & Socials */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6"
          >
            <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#FF9F43]/50 bg-[#071A11] px-3.5 py-1 text-xs font-bold text-[#FF9F43]">
              <span className="h-2 w-2 rounded-full bg-[#66cc99]" />
              05 // GET IN TOUCH
            </span>

            <h2
              id="contact-heading"
              className="mt-4 font-display font-extrabold tracking-tight text-[#F2FBF6]"
              style={{ fontSize: 'clamp(2.35rem, 5.8vw, 4.5rem)', lineHeight: 0.96 }}
            >
              {contact.headline}
            </h2>

            <MemphisSquiggle className="mt-4 h-5 w-28" color="#F43F7E" />

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#d3feea] sm:text-lg">
              {contact.subline}
            </p>
            <p className="mt-2 max-w-lg text-sm text-[#B9DFC9]">
              {contact.availabilityNote}
            </p>

            {/* Primary Email & Copy Controls */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border-2 border-[#071A11] bg-[#66cc99] px-6 py-3 font-display text-sm font-extrabold text-[#071A11] shadow-[5px_5px_0px_#F5E942] transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#66cc99]/50 bg-[#0B1E14] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#d3feea] transition-colors hover:border-[#F5E942] hover:text-[#F5E942]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#66cc99]" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <p className="font-mono-label mb-3 text-[11px] text-[#84B49A]">
                SOCIAL PROFILES
              </p>
              <ul className="flex flex-wrap gap-3">
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.label} (${social.handle})`}
                      className={`inline-flex min-h-[46px] items-center gap-2.5 rounded-2xl border-2 border-[#66cc99]/30 bg-[#0B1E14] px-4 py-2.5 text-sm font-semibold text-[#F2FBF6] transition-colors ${SOCIAL_STYLES[social.accent]}`}
                    >
                      <SocialIcon icon={social.icon} />
                      <span>{social.label}</span>
                      {social.isTodo && (
                        <span className="rounded bg-[#F5E942]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#F5E942]">
                          TODO
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Quick Mailto Composer Card */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleMailtoSubmit}
              className="rounded-[1.75rem] border-2 border-[#66cc99]/40 bg-[#0B1E14] p-6 shadow-[8px_8px_0px_#F43F7E] sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-xl font-extrabold text-[#F2FBF6]">
                  Quick Message
                </h3>
                <span className="font-mono-label rounded-full bg-[#07301a] px-3 py-1 text-[10px] text-[#66cc99]">
                  OPENS EMAIL APP
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-label mb-1.5 block text-[11px] text-[#d3feea]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Alex Reyes"
                    className="min-h-[46px] w-full rounded-xl border-2 border-[#66cc99]/30 bg-[#071A11] px-4 py-2.5 text-sm text-[#F2FBF6] placeholder:text-[#84B49A]/70 focus:border-[#F5E942] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-label mb-1.5 block text-[11px] text-[#d3feea]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Web Development Project / Internship"
                    className="min-h-[46px] w-full rounded-xl border-2 border-[#66cc99]/30 bg-[#071A11] px-4 py-2.5 text-sm text-[#F2FBF6] placeholder:text-[#84B49A]/70 focus:border-[#F5E942] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-label mb-1.5 block text-[11px] text-[#d3feea]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, team, or question..."
                    className="w-full rounded-xl border-2 border-[#66cc99]/30 bg-[#071A11] px-4 py-3 text-sm text-[#F2FBF6] placeholder:text-[#84B49A]/70 focus:border-[#F5E942] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#071A11] bg-[#F5E942] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider text-[#071A11] shadow-[4px_4px_0px_#66cc99] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
