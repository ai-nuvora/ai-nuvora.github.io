import { LANGUAGES, LOCALE_LIST, SITE_CONFIG, type Locale } from '../config/site';
import { TRANSLATIONS } from './translations';

export function isValidLocale(code: string | undefined): code is Locale {
  return !!code && LOCALE_LIST.includes(code as Locale);
}

export function getTranslations(locale: Locale) {
  return TRANSLATIONS[locale] ?? TRANSLATIONS.en;
}

/**
 * Builds a localized path. English ('en') sits at root '/', others at '/<locale>/...'
 */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean === '/' ? '/' : clean.endsWith('/') ? clean : `${clean}/`;
  const prefix = LANGUAGES[locale].prefix;
  return `${prefix}${normalized}`;
}

/**
 * Strips any leading locale prefix from a pathname to get the canonical route path.
 */
export function stripLocalePrefix(pathname: string): string {
  for (const loc of LOCALE_LIST) {
    if (loc === 'en') continue;
    const prefix = `/${loc}`;
    if (pathname === prefix || pathname === `${prefix}/`) return '/';
    if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  }
  return pathname || '/';
}

export function getAlternateLinks(canonicalPath: string) {
  const clean = stripLocalePrefix(canonicalPath);
  return LOCALE_LIST.map((loc) => ({
    locale: loc,
    hreflang: LANGUAGES[loc].hreflang,
    href: `${SITE_CONFIG.siteUrl}${localePath(loc, clean)}`,
  }));
}
