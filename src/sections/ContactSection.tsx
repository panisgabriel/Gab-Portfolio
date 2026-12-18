import { FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Send } from 'lucide-react';
import { AccentTone, portfolioContent } from '../data/content';
import { WaveDivider } from '../components/MemphisShapes';
import { Icon } from '../components/Icon';
import { Decoration } from '../components/Decoration';

const SOCIAL_STYLES: Record<AccentTone, string> = {
  mint: 'hover:border-[#66cc99] hover:text-[#66cc99]',
  pink: 'hover:border-[#F43F7E] hover:text-[#F43F7E]',
  yellow: 'hover:border-[#F5E942] hover:text-[#F5E942]',
  coral: 'hover:border-[#FF9F43] hover:text-[#FF9F43]',
};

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

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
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
              <Icon name="contact" size={16} />
              05 // GET IN TOUCH
            </span>

            <h2
              id="contact-heading"
              className="mt-4 font-display font-extrabold tracking-tight text-[#F2FBF6]"
              style={{ fontSize: 'clamp(2rem, 4.4vw, 3.45rem)', lineHeight: 0.98 }}
            >
              {contact.headline}
            </h2>

            <Decoration
              name="squiggle"
              size={84}
              rotation={-3}
              float={false}
              className="mt-4"
            />

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#d3feea] sm:text-lg">
              {contact.subline}
            </p>
            <p className="mt-2 max-w-lg text-sm text-[#B9DFC9]">
              {contact.availabilityNote}
            </p>

            {/* Primary Email, Copy & Phone Controls */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border-2 border-[#071A11] bg-[#66cc99] px-6 py-3 font-display text-sm font-extrabold text-[#071A11] shadow-[5px_5px_0px_#F5E942] transition-transform hover:-translate-y-0.5"
              >
                <Icon name="email" size={20} />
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

              <a
                href={`tel:${contact.phone}`}
                aria-label={`Call ${contact.phone}`}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border-2 border-[#66cc99]/50 bg-[#0B1E14] px-5 py-3 font-mono text-sm font-bold text-[#d3feea] transition-colors hover:border-[#F43F7E] hover:text-[#F43F7E]"
              >
                <Icon name="phone" size={20} />
                <span>{contact.phone}</span>
              </a>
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
                      <Icon name={social.icon} size={22} />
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
            className="relative lg:col-span-6"
          >
            <Decoration
              name="ring"
              size={60}
              rotation={14}
              hideOnMobile
              className="absolute -right-6 -top-7 z-20"
            />
            <form
              onSubmit={handleMailtoSubmit}
              className="relative rounded-[1.75rem] border-2 border-[#66cc99]/40 bg-[#0B1E14] p-6 shadow-[8px_8px_0px_#F43F7E] sm:p-8"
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
