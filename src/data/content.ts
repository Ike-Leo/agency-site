export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: 'storefront' | 'frontdesk' | 'growth';
  tag: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  timing: string;
  description: string;
}

export interface PricingTier {
  id: 'core' | 'pro';
  name: string;
  badge?: string;
  description: string;
  monthlyPrice: number;
  annualMonthlyEquivalent: number;
  annualTotal: number;
  annualSavings: number;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const MANIFESTO_TEXT =
  "We build, host and run your site — with an AI front desk that answers every message and books appointments while you sleep. You don't touch a thing.";

export const SERVICES: ServiceItem[] = [
  {
    id: 'storefront',
    tag: '01 / Build & Host',
    title: 'Storefront that sells',
    summary:
      'A fast, mobile-first store or restaurant ordering experience engineered for diaspora buyers checking out from New York, London or Accra.',
    bullets: [
      'Custom storefront design built, hosted & monitored end-to-end',
      'Live inventory sync so ready-to-ship units & dishes never oversell',
      'Multi-currency clarity (USD, GBP, GHS) with one-tap mobile checkout',
    ],
  },
  {
    id: 'frontdesk',
    tag: '02 / 24/7 Concierge',
    title: 'AI front desk',
    summary:
      'Trained on your lace lengths, menu, delivery zones and booking rules — answering in under 10 seconds at 2am with zero robotic fluff.',
    bullets: [
      'Instant answers on stock, hair specs, catering trays & delivery fees',
      'Books salon chairs, wig installs & table reservations automatically',
      'Warm handoff to your WhatsApp with full buyer summary when needed',
    ],
  },
  {
    id: 'growth',
    tag: '03 / Compounding Demand',
    title: 'Growth engine',
    summary:
      'Turn every completed order into repeat diaspora traffic and five-star proof across Google, Apple Maps and AI search engines.',
    bullets: [
      'SEO & GEO structured data so ChatGPT & Google recommend you first',
      'Automated post-delivery review requests that build social proof daily',
      'Campaign landing pages for holiday drops, pop-ups & seasonal menus',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Audit',
    timing: 'Day 0 · Free',
    description:
      'We record a 3-minute video teardown of your current store, Instagram funnel and after-hours response gaps — yours to keep either way.',
  },
  {
    number: '02',
    title: 'Build',
    timing: 'Days 1–3',
    description:
      'We design and code your storefront, load your catalog or menu, and train your AI front desk on your exact policies, pricing and tone.',
  },
  {
    number: '03',
    title: 'Go live',
    timing: 'Day 3',
    description:
      'You review the live preview, approve the voice of your assistant, and we connect your domain and WhatsApp handoff with zero downtime.',
  },
  {
    number: '04',
    title: 'We run it',
    timing: 'Ongoing · 24/7',
    description:
      'Hosting, product updates, menu edits, AI tuning, review prompts and uptime monitoring — all included in one flat monthly fee.',
  },
];

export const PROOF_STATS = [
  { value: '94%', label: 'faster page loads' },
  { value: '0', label: 'oversold items' },
  { value: '24/7', label: 'replies' },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'core',
    name: 'Core',
    description:
      'Everything you need to stop losing 2am diaspora buyers and replace slow, leaky link-in-bio pages.',
    monthlyPrice: 300,
    annualMonthlyEquivalent: 250,
    annualTotal: 3000,
    annualSavings: 600,
    features: [
      'Custom storefront designed, built & hosted by us',
      '24/7 AI front desk trained on your catalog, menu & FAQs',
      'Automated appointment booking & WhatsApp lead handoff',
      'Automated post-order Google review requests',
      'Monthly catalog, price & menu updates included',
      '30-day satisfaction guarantee · 3-month minimum',
    ],
    ctaLabel: 'Book a free audit',
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'Most popular',
    description:
      'For high-volume wig brands, salons and multi-city restaurants ready to compound organic search and repeat orders.',
    monthlyPrice: 500,
    annualMonthlyEquivalent: 417,
    annualTotal: 5000,
    annualSavings: 1000,
    features: [
      'Everything in Core, plus priority 24-hour turnaround',
      'SEO & GEO optimization for Google and AI search answers',
      'Custom campaign & holiday drop landing pages every month',
      'Abandoned-inquiry follow-ups & VIP restock notifications',
      'Live inventory guardrails + multi-region shipping rules (GH/US/UK)',
      'Monthly conversion report + 1-on-1 strategy check-in',
    ],
    ctaLabel: 'Book a free audit',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'own-site',
    question: 'Do I still own my site?',
    answer:
      'Yes — 100%. Your domain, brand assets, product photos, customer list and copy stay yours. If you ever decide to move on after the 3-month minimum, we export your site files and help point your domain wherever you want. Zero hostage games.',
  },
  {
    id: 'guarantee',
    question: "What if I don't like it?",
    answer:
      'Every client is backed by our 30-day guarantee. You review the live staging link before we launch and we refine the design and AI voice until it feels unmistakably like your brand. If you are still not thrilled in the first 30 days, we refund your first month in full.',
  },
  {
    id: 'how-fast',
    question: 'How fast can we go live?',
    answer:
      '2 to 3 days from the moment we have your catalog or menu and brand photos. Because we have a proven commerce and AI front-desk system running in production already, we skip months of agency bloat and get you answering 2am buyers this week.',
  },
  {
    id: 'instagram-password',
    question: 'Do I need to give you my Instagram password?',
    answer:
      'No — never share your personal passwords with any agency. You simply update your bio link to your new storefront, and any WhatsApp Business or Meta connection is authorized through official partner tools that you control.',
  },
  {
    id: 'domain',
    question: 'What about my domain?',
    answer:
      "You keep your domain in your own registrar account (Namecheap, GoDaddy, Cloudflare, etc.). When we're ready to launch, we send you two simple DNS records — or jump on a 5-minute screen share — so ownership never leaves your hands.",
  },
  {
    id: 'cancel',
    question: 'Can I cancel?',
    answer:
      "Yes. Every plan has a 3-month minimum so your storefront, AI assistant and review loop have real runway to pay for themselves. After month three, you're month-to-month and can cancel anytime with 30 days' notice.",
  },
];

export const CONTACT = {
  email: 'hello@inspirecreativesystems.com',
  whatsappDisplay: '+233 55 000 2407',
  whatsappHref:
    'https://wa.me/233550002407?text=Hi%20Inspire%20Creative%20Systems%2C%20I%27d%20like%20a%20free%203-minute%20video%20audit%20of%20my%20storefront.',
  liveProofUrl: 'https://acewigshop.com',
  domain: 'inspirecreativesystems.com',
};
