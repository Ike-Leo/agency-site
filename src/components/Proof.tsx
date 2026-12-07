import { motion, useReducedMotion } from 'framer-motion';
import { CONTACT, PROOF_STATS } from '../data/content';
import { Reveal } from './Reveal';

export default function Proof() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative bg-black px-5 py-28 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                Live Proof · Case Study
              </p>
              <h2
                id="work-heading"
                className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[0.92] tracking-[-2px] text-white"
              >
                Don&apos;t take our word — inspect{' '}
                <span className="font-serif font-normal italic tracking-normal">
                  acewigshop.com
                </span>
                .
              </h2>
            </div>

            <motion.a
              href={CONTACT.liveProofUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="liquid-glass inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
            >
              <span>Visit the live store ↗</span>
            </motion.a>
          </div>
        </Reveal>

        {/* Glass Browser-Frame Mockup (100% self-contained CSS + SVG, zero external images) */}
        <Reveal delay={0.12} className="mt-12">
          <div className="liquid-glass-strong overflow-hidden rounded-[32px] p-3 sm:p-4">
            {/* Fake Browser Chrome */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-3 pb-3.5 pt-1">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>

              <div className="flex min-w-0 flex-1 items-center justify-center">
                <div className="flex w-full max-w-sm items-center justify-center gap-2 rounded-full border border-white/10 bg-black/60 px-4 py-1.5 text-xs text-white/75">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 5V3.75C3.5 2.51 4.51 1.5 5.75 1.5H6.25C7.49 1.5 8.5 2.51 8.5 3.75V5M2.75 5H9.25C9.66 5 10 5.34 10 5.75V9.75C10 10.16 9.66 10.5 9.25 10.5H2.75C2.34 10.5 2 10.16 2 9.75V5.75C2 5.34 2.34 5 2.75 5Z"
                      stroke="#C8FF3D"
                      strokeWidth="1.1"
                    />
                  </svg>
                  <span className="truncate font-normal tracking-wide">acewigshop.com</span>
                </div>
              </div>

              <span className="hidden text-[11px] uppercase tracking-[0.16em] text-white/40 sm:inline">
                Production
              </span>
            </div>

            {/* Viewport: Editorial Storefront Preview Graphic */}
            <div
              role="img"
              aria-label="Preview of the acewigshop.com storefront built by Inspire Creative Systems, featuring instant mobile checkout, live inventory lock and a 24/7 AI front desk assistant."
              className="relative mt-3 overflow-hidden rounded-[22px] border border-white/10 bg-[#070708] p-6 sm:p-10"
            >
              {/* Tasteful ambient architectural glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-[110px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(200,255,61,0.14) 0%, rgba(255,255,255,0.06) 45%, transparent 72%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full blur-[100px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)',
                }}
              />

              {/* Storefront Mini Nav */}
              <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-xl italic text-white">Ace Wig Shop</span>
                  <span className="hidden text-[11px] uppercase tracking-[0.2em] text-white/40 sm:inline">
                    Accra · NYC · London
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-white/60">
                  <span className="hidden sm:inline">Raw Burmese</span>
                  <span className="hidden sm:inline">HD Lace</span>
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-white">
                    USD / GHS
                  </span>
                </div>
              </div>

              {/* Storefront Content Grid */}
              <div className="relative mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                {/* Left: Featured Collection Cards */}
                <div className="space-y-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8FF3D]">
                      Ready-to-ship luxury units
                    </p>
                    <p className="mt-2 max-w-md text-2xl font-medium leading-[0.98] tracking-[-1px] text-white sm:text-4xl">
                      Sub-second load.{' '}
                      <span className="font-serif font-normal italic">Zero</span> oversold
                      units.
                    </p>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {/* Product card 1 */}
                    <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-4">
                      <div className="relative flex h-28 items-end justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black p-3">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 180 90"
                          className="absolute inset-0 h-full w-full opacity-35"
                        >
                          <path
                            d="M-10 75 C 35 15, 95 10, 190 55"
                            stroke="white"
                            strokeWidth="1"
                            fill="none"
                          />
                          <path
                            d="M-10 85 C 45 25, 105 20, 190 65"
                            stroke="white"
                            strokeOpacity="0.5"
                            strokeWidth="1"
                            fill="none"
                          />
                          <path
                            d="M-10 62 C 30 8, 90 4, 190 46"
                            stroke="#C8FF3D"
                            strokeOpacity="0.45"
                            strokeWidth="0.9"
                            fill="none"
                          />
                        </svg>
                        <span className="relative rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#C8FF3D]">
                          2 left · Live lock
                        </span>
                      </div>
                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-white">
                          24&quot; Raw Straight 13×4
                        </span>
                        <span className="text-xs font-medium text-white/80">$340</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-white/45">
                        HD Swiss Lace · Ships today via DHL
                      </p>
                    </div>

                    {/* Product card 2 */}
                    <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-4">
                      <div className="relative flex h-28 items-end justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-zinc-800 via-zinc-950 to-black p-3">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 180 90"
                          className="absolute inset-0 h-full w-full opacity-35"
                        >
                          <circle
                            cx="135"
                            cy="26"
                            r="38"
                            stroke="white"
                            strokeOpacity="0.35"
                            strokeWidth="1"
                            fill="none"
                          />
                          <circle
                            cx="135"
                            cy="26"
                            r="24"
                            stroke="#C8FF3D"
                            strokeOpacity="0.4"
                            strokeWidth="1"
                            fill="none"
                          />
                        </svg>
                        <span className="relative rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/80">
                          In stock · Accra &amp; UK
                        </span>
                      </div>
                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-white">
                          22&quot; Burmese Curly 5×5
                        </span>
                        <span className="text-xs font-medium text-white/80">$315</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-white/45">
                        Glueless ready · Install booking built-in
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Embedded AI Front Desk Drawer Preview */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-black/70 p-4 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#C8FF3D]" />
                        <span className="text-xs font-medium text-white">
                          Ace AI Concierge
                        </span>
                      </div>
                      <span className="text-[10px] uppercase tracking-wider text-white/45">
                        Online 24/7
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-2.5 text-xs">
                      <div className="ml-auto max-w-[85%] rounded-xl bg-white/[0.08] px-3 py-2 text-white/85">
                        Do you deliver to London by Saturday?
                      </div>
                      <div className="mr-auto max-w-[92%] rounded-xl border border-[#C8FF3D]/25 bg-white/[0.02] px-3 py-2 text-white/85">
                        Yes! Order before 4pm GMT for DHL 48-hour delivery to London (£22).
                        Want me to reserve the 22&quot; Burmese Curly in your cart?
                      </div>
                      <div className="ml-auto max-w-[72%] rounded-xl bg-white/[0.08] px-3 py-2 text-white/85">
                        Yes please, send the link.
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] text-white/55">
                    <span>Answered in 6.4s · Cart reserved</span>
                    <span className="font-medium text-[#C8FF3D]">Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Stats Row */}
        <Reveal delay={0.18} className="mt-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {PROOF_STATS.map((stat) => (
              <div
                key={stat.label}
                className="liquid-glass flex items-baseline justify-between rounded-3xl px-6 py-5 sm:flex-col sm:items-start sm:gap-1"
              >
                <span className="text-3xl font-medium tracking-[-1.5px] text-white sm:text-4xl">
                  {stat.value}
                </span>
                <span className="text-sm font-light text-white/60">{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
