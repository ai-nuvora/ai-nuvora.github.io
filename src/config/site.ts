export type Locale = 'en' | 'es' | 'hi' | 'ar' | 'fr' | 'pt';

export interface LanguageMeta {
  code: Locale;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  hreflang: string;
  prefix: string;
}

export const LANGUAGES: Record<Locale, LanguageMeta> = {
  en: { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', hreflang: 'en', prefix: '' },
  es: { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', hreflang: 'es', prefix: '/es' },
  hi: { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', hreflang: 'hi', prefix: '/hi' },
  ar: { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', hreflang: 'ar', prefix: '/ar' },
  fr: { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', hreflang: 'fr', prefix: '/fr' },
  pt: { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', hreflang: 'pt', prefix: '/pt' },
};

export const LOCALE_LIST: Locale[] = ['en', 'es', 'hi', 'ar', 'fr', 'pt'];

/**
 * Single Control Center for Nuvora.ai
 * Update `siteUrl` when switching to your custom domain (e.g. "https://nuvora.ai")
 */
export const SITE_CONFIG = {
  name: 'Nuvora',
  fullTitle: 'Nuvora — AI, Technology & Search Growth Publication',
  tagline: 'Independent AI tools coverage, technical SEO playbooks, and editorial partnerships.',
  siteUrl: 'https://ai-nuvora.github.io',
  defaultLocale: 'en' as Locale,

  logo: {
    colorFull: '/images/logo/nuvora-logo-full-color.png',
    whiteFull: '/images/logo/nuvora-logo-full-white.png',
    iconColor: '/images/logo/nuvora-icon-color.png',
    iconWhite: '/images/logo/nuvora-icon-white.png',
  },

  contact: {
    email: 'editorial@nuvora.ai',
    whatsappNumber: '919000000000', // Replace with your WhatsApp Business number (digits only)
    whatsappDisplay: '+91 90000 00000',
    responseSla: 'Within 24 business hours (Mon–Sat, 9:30 AM – 6:30 PM IST)',
    location: 'Remote Editorial Desk · Global Coverage',
  },

  socials: {
    x: 'https://x.com/ainuvora',
    linkedin: 'https://www.linkedin.com/company/nuvora-ai',
    github: 'https://github.com/ai-nuvora',
  },

  analytics: {
    ga4MeasurementId: '', // e.g. "G-XXXXXXXXXX"
    gscVerification: '',  // Google Search Console meta content
  },

  forms: {
    // Add your Formspree endpoint URLs (e.g. "https://formspree.io/f/xxxxxxxx")
    contactEndpoint: '',
    newsletterEndpoint: '',
  },

  announcementTicker: {
    enabled: true,
    badge: 'DAILY DISPATCH',
  },
};
