import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { MANIFESTO_TEXT } from '../data/content';
import { Reveal } from './Reveal';

interface ZoneClock {
  time: string;
  period: string;
  dateLabel: string;
  hour24: number;
}

function getZoneClock(date: Date, timeZone: string): ZoneClock {
  const timeParts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const hour = timeParts.find((p) => p.type === 'hour')?.value ?? '12';
  const minute = timeParts.find((p) => p.type === 'minute')?.value ?? '00';
  const second = timeParts.find((p) => p.type === 'second')?.value ?? '00';
  const period = timeParts.find((p) => p.type === 'dayPeriod')?.value ?? '';

  const hour24 = Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      hour12: false,
    }).format(date)
  );

  const dateLabel = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);

  return {
    time: `${hour}:${minute}:${second}`,
    period,
    dateLabel,
    hour24,
  };
}

function ManifestoWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const isItalicAccent = word === 'AI' || word === 'sleep.' || word === 'thing.';

  return (
    <motion.span
      style={{ opacity }}
      className={
        isItalicAccent
          ? 'font-serif font-normal italic text-white'
          : 'font-medium text-white'
      }
    >
      {word}{' '}
    </motion.span>
  );
}

export function TimezonePain() {
  const [now, setNow] = useState<Date>(() => new Date());
  const manifestoRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const nyClock = useMemo(() => getZoneClock(now, 'America/New_York'), [now]);
  const accraClock = useMemo(() => getZoneClock(now, 'Africa/Accra'), [now]);

  // Compute exact live hour difference between Accra and New York (4h in EDT, 5h in EST)
  const hourGap = useMemo(() => {
    const diff = (accraClock.hour24 - nyClock.hour24 + 24) % 24;
    return diff;
  }, [accraClock.hour24, nyClock.hour24]);

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = useMemo(() => MANIFESTO_TEXT.split(' '), []);

  return (
    <section
      aria-labelledby="timezone-heading"
      className="relative bg-black px-5 py-28 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                The Timezone Leak
              </p>
              <h2
                id="timezone-heading"
                className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[0.92] tracking-[-2px] text-white"
              >
                9PM in New York is{' '}
                <span className="font-serif font-normal italic tracking-normal text-white">
                  2AM
                </span>{' '}
                in Accra.
              </h2>
            </div>

            <p className="max-w-sm text-base font-light leading-relaxed text-white/65">
              By the time you wake up, they&apos;ve booked somewhere else.
            </p>
          </div>
        </Reveal>

        {/* Live Split Panel */}
        <Reveal delay={0.12} className="mt-12">
          <div className="liquid-glass-strong relative grid overflow-hidden rounded-[32px] md:grid-cols-2">
            {/* Center connector badge (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/90 text-xs font-medium text-white/80 shadow-lg">
                +{hourGap}h
              </div>
            </div>

            {/* Left: New York (Buyer Side) */}
            <div className="relative border-b border-white/10 p-7 sm:p-10 md:border-b-0 md:border-r">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#C8FF3D]" />
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/75">
                    New York · Buyer Ready
                  </span>
                </div>
                <span className="rounded-full border border-[#C8FF3D]/30 bg-[#C8FF3D]/10 px-3 py-1 text-[11px] font-medium text-[#C8FF3D]">
                  Live now
                </span>
              </div>

              <div className="mt-8 flex items-baseline gap-2.5">
                <time
                  aria-label={`Current time in New York: ${nyClock.time} ${nyClock.period}`}
                  className="font-sans text-4xl font-medium tabular-nums tracking-[-2px] text-white sm:text-5xl lg:text-6xl"
                >
                  {nyClock.time}
                </time>
                <span className="text-lg font-light text-white/60 sm:text-xl">
                  {nyClock.period}
                </span>
              </div>
              <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-white/40">
                {nyClock.dateLabel} · America/New_York
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/45">
                  Peak diaspora shopping hour (9:00 PM)
                </p>
                <p className="mt-2 text-sm font-light leading-relaxed text-white/85">
                  Scrolling Instagram after dinner, card in hand, ready to order a wig unit
                  or reserve weekend jollof catering. She messages three businesses.
                </p>
              </div>
            </div>

            {/* Right: Accra (Owner Side) */}
            <div className="relative bg-white/[0.015] p-7 sm:p-10">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-white/35" />
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/60">
                    Accra · Lights Out
                  </span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-normal text-white/55">
                  +{hourGap}h ahead
                </span>
              </div>

              <div className="mt-8 flex items-baseline gap-2.5">
                <time
                  aria-label={`Current time in Accra: ${accraClock.time} ${accraClock.period}`}
                  className="font-sans text-4xl font-medium tabular-nums tracking-[-2px] text-white/70 sm:text-5xl lg:text-6xl"
                >
                  {accraClock.time}
                </time>
                <span className="text-lg font-light text-white/45 sm:text-xl">
                  {accraClock.period}
                </span>
              </div>
              <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-white/40">
                {accraClock.dateLabel} · Africa/Accra
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-black/60 p-4">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/45">
                  2:00 AM without an AI front desk
                </p>
                <p className="mt-2 text-sm font-light leading-relaxed text-white/65">
                  Phone on Do Not Disturb. DM sits unread for 6 hours. The sale goes to
                  whoever replied first — unless your storefront answered in 9 seconds.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Word-by-word opacity scroll-reveal manifesto */}
        <div
          ref={manifestoRef}
          className="mx-auto mt-24 max-w-4xl border-t border-white/10 pt-20 sm:mt-28 sm:pt-24"
        >
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-white/45">
            One Flat Monthly Fee · Zero Headaches
          </p>
          <p className="text-[clamp(1.85rem,4.2vw,3.4rem)] leading-[1.08] tracking-[-1.2px]">
            {prefersReducedMotion
              ? words.map((word, idx) => {
                  const isItalicAccent =
                    word === 'AI' || word === 'sleep.' || word === 'thing.';
                  return (
                    <span
                      key={`${word}-${idx}`}
                      className={
                        isItalicAccent
                          ? 'font-serif font-normal italic text-white'
                          : 'font-medium text-white'
                      }
                    >
                      {word}{' '}
                    </span>
                  );
                })
              : words.map((word, idx) => {
                  const start = idx / words.length;
                  const end = Math.min(1, start + 1 / words.length + 0.08);
                  return (
                    <ManifestoWord
                      key={`${word}-${idx}`}
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                  );
                })}
          </p>
        </div>
      </div>
    </section>
  );
}
