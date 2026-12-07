import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_STEPS } from '../data/content';
import { Reveal } from './Reveal';

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative bg-black px-5 py-28 sm:px-8 sm:py-32 lg:px-12"
    >
      <div ref={containerRef} className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                How It Works
              </p>
              <h2
                id="process-heading"
                className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[0.92] tracking-[-2px] text-white"
              >
                From audit to{' '}
                <span className="font-serif font-normal italic tracking-normal">live</span>{' '}
                in 2–3 days.
              </h2>
            </div>

            <p className="max-w-sm text-base font-light leading-relaxed text-white/65">
              Zero bloated retainers or six-week discovery decks. Four clean steps — then we
              run everything for you.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Progress Track (desktop) */}
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="mb-8 hidden h-[1px] w-full overflow-hidden bg-white/10 lg:block"
          >
            <motion.div
              style={prefersReducedMotion ? { scaleX: 1 } : { scaleX: lineScaleX }}
              className="h-full origin-left bg-gradient-to-r from-white/50 via-white to-[#C8FF3D]"
            />
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} className="h-full">
                <li className="liquid-glass relative flex h-full flex-col justify-between rounded-[26px] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-serif text-3xl italic text-white">
                        {step.number}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-normal tracking-wide text-white/65">
                        {step.timing}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-white/65">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/45">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        index === 3 ? 'bg-[#C8FF3D]' : 'bg-white/40'
                      }`}
                    />
                    <span>
                      {index === 0 && '3-minute video audit'}
                      {index === 1 && 'Storefront + AI trained'}
                      {index === 2 && 'Zero-downtime launch'}
                      {index === 3 && 'Flat monthly fee'}
                    </span>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
