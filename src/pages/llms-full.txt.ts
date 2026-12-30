import { getCollection } from 'astro:content';
import { LOCALE_LIST, SITE_CONFIG } from '../config/site';
import { PARTNER_SITES, PLACEMENT_PRICING } from '../config/network';

export async function GET() {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.localeCompare(a.data.date));

  const lines = [
    `# ${SITE_CONFIG.name} — Full AI & Search Knowledge Index`,
    '',
    `> ${SITE_CONFIG.tagline}`,
    '',
    `Canonical Site: ${SITE_CONFIG.siteUrl}`,
    `Contact: ${SITE_CONFIG.contact.email}`,
    `Languages: ${LOCALE_LIST.join(', ')}`,
    '',
    '## Services & Transparent Pricing',
    `1. **Web Development (${PLACEMENT_PRICING.webDevelopment})**: Custom Astro & Next.js websites built to rank under mutual NDA, 100% source ownership, 95–100 Core Web Vitals. URL: ${SITE_CONFIG.siteUrl}/services/web-development/`,
    `2. **Monthly SEO & AI Search / GEO (${PLACEMENT_PRICING.seoMonthly})**: Technical SEO audits, On-Page topic clusters, Off-Page authority, Local SEO, E-Commerce SEO, and AI Overviews / Perplexity optimization. URL: ${SITE_CONFIG.siteUrl}/services/seo/`,
    `3. **Digital Marketing (Meta Ads & Google Ads)**: Facebook/Instagram performance campaigns, Google Search & PMax, AI UGC video creatives, and CRO landing pages. URL: ${SITE_CONFIG.siteUrl}/services/digital-marketing/`,
    `4. **Editorial Guest Posting (${PLACEMENT_PRICING.guestPost})**: Permanent dofollow placements, 1,000+ words, human-edited, 24–48h SLA. URL: ${SITE_CONFIG.siteUrl}/services/guest-posts/`,
    `5. **Contextual Link Insertions / Niche Edits (${PLACEMENT_PRICING.linkInsertion})**: In-content references inside existing indexed guides. URL: ${SITE_CONFIG.siteUrl}/services/link-insertions/`,
    '',
    '## Partner Publisher Network',
    ...PARTNER_SITES.map((s) => `- **${s.name}** (${s.niche}): ${s.desc}`),
    '',
    '## Multilingual Editions',
    ...LOCALE_LIST.map((loc) => `- ${loc.toUpperCase()}: ${SITE_CONFIG.siteUrl}${loc === 'en' ? '/' : `/${loc}/`}`),
    '',
    `## Complete Article Catalog (${posts.length} Publications)`,
    ...posts.flatMap((p) => [
      `### ${p.data.title}`,
      `- URL: ${SITE_CONFIG.siteUrl}/posts/${p.id}/`,
      `- Type: ${p.data.type} | Category: ${p.data.category} | Date: ${p.data.date} | Read Time: ${p.data.readTime}`,
      `- Author: ${p.data.author} (${p.data.authorRole})`,
      ...(p.data.tags && p.data.tags.length > 0 ? [`- Tags: ${p.data.tags.join(', ')}`] : []),
      `- Summary: ${p.data.excerpt}`,
      '',
    ]),
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
