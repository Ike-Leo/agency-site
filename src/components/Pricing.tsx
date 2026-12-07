import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PRICING_TIERS } from '../data/content';
import { Reveal } from './Reveal';

interface PricingProps {
  onSelectPlan?: (planName: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const prefersReducedMotion = useReducedMotion();

  const handleCtaClick = (tierName: string) => {
    const label = `${tierName} (${billing === 'annual' ? 'Annual 12-for-10' : 'Monthly'})`;
    onSelectPlan?.(label);
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative bg-black px-5 py-28 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                Simple Flat Pricing
              </p>
              <h2
                id="pricing-heading"
                className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[0.92] tracking-[-2px] text-white"
              >
                One flat fee.{' '}
                <span className="font-serif font-normal italic tracking-normal">Zero</span>{' '}
                surprise invoices.
              </h2>
            </div>

            {/* Monthly / Annual (12-for-10) toggle */}
            <div
              role="group"
              aria-label="Billing period"
              className="liquid-glass inline-flex items-center rounded-full p-1"
            >
              <button
                type="button"
                aria-pressed={billing === 'monthly'}
                onClick={() => setBilling('monthly')}
                className={`rounded-full px-5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  billing === 'monthly'
                    ? 'bg-white text-black'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billing === 'annual'}
                onClick={() => setBilling('annual')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  billing === 'annual'
                    ? 'bg-white text-black'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <span>Annual</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                    billing === 'annual'
                      ? 'bg-black text-[#C8FF3D]'
                      : 'bg-[#C8FF3D]/15 text-[#C8FF3D]'
                  }`}
                >
                  12 for 10
                </span>
              </button>
            </div>
          </div>

          {/* Setup fee ribbon */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-full border border-[#C8FF3D]/30 bg-[#C8FF3D]/[0.06] px-4 py-2 text-xs sm:text-sm">
            <span className="font-medium text-[#C8FF3D]">
              $0 setup for the first 3 clients
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-white/70">Then $250 setup · 3-month minimum</span>
          </div>
        </Reveal>

        {/* Two Pricing Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {PRICING_TIERS.map((tier, index) => {
            const isPro = tier.id === 'pro';
            const displayPrice =
              billing === 'annual' ? tier.annualMonthlyEquivalent : tier.monthlyPrice;

            return (
              <Reveal key={tier.id} delay={index * 0.1} className="h-full">
                <article
                  className={`flex h-full flex-col justify-between rounded-[32px] p-7 sm:p-10 ${
                    isPro ? 'liquid-glass-accent' : 'liquid-glass-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
                        {tier.name}
                      </h3>
                      {tier.badge && (
                        <span className="rounded-full bg-[#C8FF3D] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-white/65">
                      {tier.description}
                    </p>

                    {/* Price readout */}
                    <div className="mt-8 flex items-baseline gap-2">
                      <span className="text-5xl font-medium tabular-nums tracking-[-2.5px] text-white sm:text-6xl">
                        ${displayPrice}
                      </span>
                      <span className="text-base font-light text-white/55">/mo</span>
                      {billing === 'annual' && (
                        <span className="ml-2 text-sm font-light text-white/40 line-through">
                          ${tier.monthlyPrice}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-xs font-normal text-white/55">
                      {billing === 'annual'
                        ? `Billed $${tier.annualTotal.toLocaleString()}/yr — 12 months for the price of 10 (save $${tier.annualSavings.toLocaleString()})`
                        : '$0 setup for first 3 clients (normally $250) · 3-month minimum'}
                    </p>

                    <ul className="mt-8 space-y-3.5 border-t border-white/10 pt-7">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm font-light text-white/85"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className="mt-0.5 shrink-0"
                          >
                            <path
                              d="M3.5 8.5L6.5 11.5L12.5 4.5"
                              stroke={isPro ? '#C8FF3D' : '#ffffff'}
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 pt-2">
                    <motion.a
                      href="#contact"
                      onClick={() => handleCtaClick(tier.name)}
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium transition-colors sm:text-base ${
                        isPro
                          ? 'bg-white text-black hover:bg-white/90'
                          : 'liquid-glass text-white hover:bg-white/[0.07]'
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </motion.a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
