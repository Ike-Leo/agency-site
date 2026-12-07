import { CONTACT, NAV_LINKS } from '../data/content';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-5 pb-14 pt-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Blurb */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#top"
              className="inline-flex items-baseline gap-1.5 text-white"
              aria-label="Inspire Creative Systems"
            >
              <span className="text-lg font-medium tracking-[-0.03em]">Inspire</span>
              <span className="font-serif text-lg italic text-white/75">
                Creative Systems
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-white/55">
              24/7 storefronts and AI front desks built, hosted and run for diaspora hair,
              beauty, wig brands and restaurants across Ghana, the US and the UK.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-white/70">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Offer & Proof */}
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
              Systems
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-white/70">
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Storefront that sells
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  24/7 AI front desk
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  SEO / GEO growth engine
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.liveProofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C8FF3D]"
                >
                  Live proof: acewigshop.com ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Socials */}
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-white/70">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp Concierge ↗
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/inspirecreativesystems"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/inspirecsys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  X / Twitter ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs font-light text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 Inspire Creative Systems. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF3D]" />
            <span>Accra · New York · London</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
