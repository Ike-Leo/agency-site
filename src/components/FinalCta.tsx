import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CONTACT } from '../data/content';
import { Reveal } from './Reveal';

interface FinalCtaProps {
  selectedPlan?: string | null;
  onClearPlan?: () => void;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function FinalCta({ selectedPlan, onClearPlan }: FinalCtaProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedWebsite = website.trim();

    if (!trimmedName || !trimmedEmail) {
      setErrorMessage('Please enter your name and email address.');
      return;
    }

    const payload = {
      name: trimmedName,
      email: trimmedEmail,
      website: trimmedWebsite || 'Not provided',
      planInterest: selectedPlan || 'Free 3-minute audit',
      source: 'inspirecreativesystems.com',
      submittedAt: new Date().toISOString(),
    };

    const endpoint = import.meta.env.VITE_LEAD_ENDPOINT?.trim();

    if (!endpoint) {
      console.info('[Inspire Creative Systems] Free Audit Lead (local mode):', payload);
      setStatus('success');
      return;
    }

    try {
      setStatus('submitting');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      setStatus('success');
    } catch (err) {
      console.error('[Inspire Creative Systems] Lead submission error:', err);
      setStatus('error');
      setErrorMessage(
        'Could not send right now — please message us directly on WhatsApp or email below.'
      );
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setWebsite('');
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-black px-5 py-28 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="liquid-glass-strong relative overflow-hidden rounded-[36px] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            {/* Ambient subtle corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-60 blur-[110px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(200,255,61,0.16) 0%, rgba(255,255,255,0.05) 45%, transparent 72%)',
              }}
            />

            <div className="relative grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              {/* Left Copy & Direct Contact */}
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C8FF3D]">
                  Free 3-Minute Video Audit
                </p>
                <h2
                  id="contact-heading"
                  className="mt-4 text-[clamp(2.35rem,5vw,4.25rem)] font-medium leading-[0.92] tracking-[-2px] text-white"
                >
                  Your customers shop at 2am. Let&apos;s make sure you{' '}
                  <span className="font-serif font-normal italic tracking-normal">
                    answer
                  </span>
                  .
                </h2>

                <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-white/70 sm:text-lg">
                  Drop your store URL or Instagram handle. Within 24 hours we&apos;ll send a
                  custom 3-minute video showing exact sales leaking after hours — and how
                  we&apos;d fix it in 2–3 days.
                </p>

                {/* Direct WhatsApp + Email Links */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <motion.a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-normal text-white transition-colors hover:bg-white/[0.07]"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 3C7.03 3 3 6.92 3 11.75C3 13.42 3.49 14.98 4.33 16.31L3 21L7.88 19.71C9.12 20.38 10.52 20.75 12 20.75C16.97 20.75 21 16.83 21 12C21 7.17 16.97 3 12 3Z"
                        stroke="#C8FF3D"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.5 9.25C9.75 11.2 12.1 13.55 14.05 13.8L15.1 12.75C15.35 12.5 15.72 12.45 16.02 12.63L17.15 13.3C17.55 13.54 17.65 14.07 17.35 14.43C16.75 15.15 15.75 15.65 14.55 15.5C11.4 15.1 8.2 11.9 7.8 8.75C7.65 7.55 8.15 6.55 8.87 5.95C9.23 5.65 9.76 5.75 10 6.15L10.67 7.28C10.85 7.58 10.8 7.95 10.55 8.2L9.5 9.25Z"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>WhatsApp us</span>
                  </motion.a>

                  <motion.a
                    href={`mailto:${CONTACT.email}?subject=Free%203-Minute%20Storefront%20Audit`}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-normal text-white/85 transition-colors hover:bg-white/[0.07] hover:text-white"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="2.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M4 7L12 13L20 7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{CONTACT.email}</span>
                  </motion.a>
                </div>
              </div>

              {/* Right Form Card */}
              <div className="rounded-[26px] border border-white/10 bg-black/65 p-6 sm:p-8">
                {status === 'success' ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-start py-4"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C8FF3D]/40 bg-[#C8FF3D]/15 text-[#C8FF3D]">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 22 22"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 11.5L9 15.5L17 7"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <h3 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-white">
                      Audit request received.
                    </h3>
                    <p className="mt-2.5 text-sm font-light leading-relaxed text-white/70">
                      Thanks, {name || 'friend'}. We&apos;ll record your 3-minute video audit
                      and send it to <span className="text-white">{email}</span> within 24
                      hours.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-6 rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      Submit another website
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {selectedPlan && (
                      <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#C8FF3D]/30 bg-[#C8FF3D]/[0.07] px-3.5 py-2 text-xs">
                        <span className="text-white/85">
                          Selected plan:{' '}
                          <strong className="font-medium text-[#C8FF3D]">
                            {selectedPlan}
                          </strong>
                        </span>
                        {onClearPlan && (
                          <button
                            type="button"
                            onClick={onClearPlan}
                            className="text-white/55 transition-colors hover:text-white"
                            aria-label="Clear selected plan"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="audit-name"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-white/55"
                      >
                        Your name
                      </label>
                      <input
                        id="audit-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Ama Mensah"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-white/40 focus:bg-white/[0.06]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="audit-email"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-white/55"
                      >
                        Email address
                      </label>
                      <input
                        id="audit-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="ama@yourbrand.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-white/40 focus:bg-white/[0.06]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="audit-website"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-white/55"
                      >
                        Website or Instagram handle
                      </label>
                      <input
                        id="audit-website"
                        name="website"
                        type="text"
                        autoComplete="url"
                        placeholder="yourshop.com or @yourbrand"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-white/40 focus:bg-white/[0.06]"
                      />
                    </div>

                    {errorMessage && (
                      <p role="alert" className="text-xs font-normal text-amber-300">
                        {errorMessage}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === 'submitting'}
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-colors hover:bg-white/90 disabled:opacity-60 sm:text-base"
                    >
                      <span>
                        {status === 'submitting' ? 'Sending request…' : 'Book a free audit'}
                      </span>
                      <span aria-hidden="true">→</span>
                    </motion.button>

                    <p className="pt-1 text-center text-[11px] font-light text-white/45">
                      Zero pressure · 3-minute Loom audit delivered in 24h · $0 setup for first
                      3 clients
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
