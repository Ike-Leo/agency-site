import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FAQS } from '../data/content';
import { Reveal } from './Reveal';

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-black px-5 py-28 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
            Questions &amp; Objections
          </p>
          <h2
            id="faq-heading"
            className="mt-4 text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[0.94] tracking-[-2px] text-white"
          >
            Straight{' '}
            <span className="font-serif font-normal italic tracking-normal">answers</span>,
            zero fine print.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium tracking-[-0.02em] text-white transition-colors hover:text-white/85 sm:py-6 sm:text-xl"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-[#C8FF3D]/50 bg-[#C8FF3D]/10 text-[#C8FF3D]'
                            : 'border-white/15 bg-white/[0.03] text-white/70 group-hover:border-white/30 group-hover:text-white'
                        }`}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          className={`transition-transform duration-300 ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                        >
                          <path
                            d="M7 2V12M2 7H12"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 'auto', opacity: 1 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-6 pr-12 text-base font-light leading-relaxed text-white/65">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
