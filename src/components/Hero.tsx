import { motion, useReducedMotion } from 'framer-motion';
import { CONTACT } from '../data/content';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-black px-5 pb-20 pt-32 sm:px-8 sm:pt-36 lg:px-12"
    >
      {/* Pure CSS animated gradient mesh / aurora (zero external assets) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-aurora-slow absolute -left-[18%] -top-[16%] h-[68vh] w-[72vw] rounded-full opacity-75 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle at 38% 42%, rgba(255,255,255,0.16) 0%, rgba(160,170,185,0.07) 42%, transparent 72%)',
          }}
        />
        <div
          className="animate-aurora-slower absolute -right-[14%] top-[12%] h-[62vh] w-[62vw] rounded-full opacity-70 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle at 60% 45%, rgba(200,255,61,0.12) 0%, rgba(255,255,255,0.06) 38%, transparent 72%)',
          }}
        />
        <div
          className="absolute bottom-[-18%] left-[20%] h-[46vh] w-[60vw] rounded-full opacity-60 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.09) 0%, transparent 70%)',
          }}
        />
        {/* Hairline subtle grid + fractal grain */}
        <div className="hairline-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />
        <div className="hero-grain absolute inset-0 opacity-[0.14] mix-blend-overlay" />
        {/* Bottom fade into pure black */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
        {/* Left: Editorial Headline & CTAs */}
        <div className="max-w-3xl">
          <motion.div
            {...fadeUp(0.02)}
            className="liquid-glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-normal tracking-wide text-white/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF3D] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF3D]" />
            </span>
            <span>Ghana · US · UK Diaspora Commerce &amp; Hospitality</span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            {...fadeUp(0.1)}
            className="text-[clamp(2.9rem,6.8vw,5.75rem)] font-medium leading-[0.9] tracking-[-2px] text-white"
          >
            We build storefronts that{' '}
            <span className="font-serif font-normal italic tracking-[-0.01em] text-white">
              answer
            </span>{' '}
            — while you sleep.
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-7 max-w-xl text-lg font-light leading-relaxed text-white/70 sm:text-xl"
          >
            Your customers shop at 2am your time — and right now, nobody&apos;s answering.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            {...fadeUp(0.28)}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href="#contact"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-colors hover:bg-white/90 sm:text-base"
            >
              <span>Book a free audit</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 7.5H12M12 7.5L8 3.5M12 7.5L8 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>

            <motion.a
              href="#work"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="liquid-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.06] sm:text-base"
            >
              <span>See live proof</span>
            </motion.a>
          </motion.div>

          {/* Social-proof row */}
          <motion.div
            {...fadeUp(0.36)}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-6 text-xs font-normal tracking-wide text-white/55 sm:text-sm"
          >
            <span className="text-white/80">Live on 4 continents</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="text-white/80">
              2am replies in <span className="text-[#C8FF3D]">&lt;10s</span>
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>
              Powered by{' '}
              <a
                href={CONTACT.liveProofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#C8FF3D] hover:decoration-[#C8FF3D]"
              >
                acewigshop.com
              </a>
            </span>
          </motion.div>
        </div>

        {/* Right: Floating "2:14 AM · Answered in 9s" Liquid Glass Chat Mockup */}
        <motion.div
          {...fadeUp(0.32)}
          className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0"
        >
          {/* Ambient radial glow behind glass card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-60 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 60% 30%, rgba(200,255,61,0.16), rgba(255,255,255,0.05) 50%, transparent 72%)',
            }}
          />

          <div className="animate-float-gentle liquid-glass-strong relative rounded-[28px] bg-white/[0.02] p-5 sm:p-6">
            {/* Top Status Strip */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#C8FF3D]/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF3D]" />
                </span>
                <span className="text-xs font-medium tracking-wide text-white">
                  2:14 AM · Answered in 9s
                </span>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-normal text-white/65">
                AI Front Desk
              </span>
            </div>

            {/* Chat thread */}
            <div className="mt-4 space-y-3.5 text-sm">
              {/* Customer Bubble */}
              <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm border border-white/10 bg-white/[0.06] px-4 py-3">
                <div className="mb-1 flex items-center justify-between gap-2 text-[11px] text-white/45">
                  <span>Maya · Brooklyn, NY</span>
                  <span>9:14 PM EST</span>
                </div>
                <p className="font-light leading-snug text-white/90">
                  Hi! Is the 24&quot; Raw Burmese HD frontal ready to ship to NY before Friday?
                  Can I book an install slot too?
                </p>
              </div>

              {/* AI Front Desk Reply */}
              <div className="mr-auto max-w-[92%] rounded-2xl rounded-tl-sm border border-[#C8FF3D]/25 bg-black/55 px-4 py-3.5">
                <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-medium text-[#C8FF3D]">AI Concierge</span>
                  <span className="text-white/45">2:14 AM GMT · 9s</span>
                </div>
                <p className="font-light leading-snug text-white/90">
                  Yes — 2 units in stock right now ($340 USD, DHL Express arrives Thursday).
                  I&apos;ve held checkout for you and opened Saturday 11am for installation.
                </p>

                {/* Embedded action chip */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-black">
                    Checkout link sent
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] text-white/75">
                    Slot held · Sat 11:00
                  </span>
                </div>
              </div>
            </div>

            {/* Footer summary */}
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] text-white/50">
              <span>Owner notified on WhatsApp at 7:00 AM</span>
              <span className="font-medium text-white/85">+$340 captured</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
