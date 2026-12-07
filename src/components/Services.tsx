import { SERVICES, type ServiceItem } from '../data/content';
import { Reveal } from './Reveal';

function ServiceIcon({ id }: { id: ServiceItem['id'] }) {
  if (id === 'storefront') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="4"
          width="18"
          height="16"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M3 9H21" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6.5" cy="6.5" r="0.9" fill="currentColor" />
        <circle cx="9.5" cy="6.5" r="0.9" fill="currentColor" />
        <path
          d="M8.5 14.5L10.8 16.5L15.5 12"
          stroke="#C8FF3D"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === 'frontdesk') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4.5 11.5C4.5 7.36 7.86 4 12 4C16.14 4 19.5 7.36 19.5 11.5C19.5 15.64 16.14 19 12 19C10.74 19 9.55 18.69 8.5 18.14L4.5 19.5L5.86 15.5C5.01 14.35 4.5 12.98 4.5 11.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9 11.5H15M9 14H12.5"
          stroke="#C8FF3D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="17.5" cy="6.5" r="2" fill="#C8FF3D" />
      </svg>
    );
  }

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 18.5L9.5 13L13 16.5L20 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 7.5H20V12"
        stroke="#C8FF3D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M4 20.5H20" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
    </svg>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-black px-5 py-28 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                What You Get
              </p>
              <h2
                id="services-heading"
                className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[0.92] tracking-[-2px] text-white"
              >
                One system that{' '}
                <span className="font-serif font-normal italic tracking-normal">
                  sells, answers
                </span>{' '}
                and compounds.
              </h2>
            </div>

            <p className="max-w-sm text-base font-light leading-relaxed text-white/65">
              Built for diaspora hair, wig and beauty brands, and restaurants serving Accra,
              New York, Houston and London.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.08} className="h-full">
              <article className="liquid-glass-strong group flex h-full flex-col justify-between rounded-[28px] p-7 transition-colors duration-300 hover:bg-white/[0.03] sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
                      <ServiceIcon id={service.id} />
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-medium tracking-[-0.03em] text-white sm:text-[26px]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-white/65">
                    {service.summary}
                  </p>
                </div>

                <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm font-light leading-snug text-white/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8FF3D]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
