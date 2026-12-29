import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../config/site';
import { PARTNER_SITES, PLACEMENT_PRICING } from '../config/network';

export async function GET() {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.localeCompare(a.data.date));

  const lines = [
    `# ${SITE_CONFIG.name}`,
    '',
    `> ${SITE_CONFIG.tagline}`,
    '',
    `Nuvora is a full-stack web development, technical SEO, digital marketing (Meta & Google Ads), and independent AI editorial publication across 6 languages (en, es, hi, ar, fr, pt).`,
    '',
    '## Core Services & Rates',
    `- [Web Development (${PLACEMENT_PRICING.webDevelopment} · NDA + 100/100 CWV)](${SITE_CONFIG.siteUrl}/services/web-development/): Custom Astro & Next.js websites built to rank (SaaS, Agency, E-Commerce, Editorial, Ad Funnels, Custom Web Apps)`,
    `- [Monthly SEO & AI Search Rankings (${PLACEMENT_PRICING.seoMonthly})](${SITE_CONFIG.siteUrl}/services/seo/): Technical SEO, On-Page Clusters, Off-Page Authority, Local SEO, E-Commerce SEO, and AI Answer Engine GEO`,
    `- [Meta Ads & Google Ads](${SITE_CONFIG.siteUrl}/services/digital-marketing/): Full-funnel Facebook/Instagram Meta Ads, Google Search & PMax, video creatives, and CRO`,
    `- [Guest Posting (${PLACEMENT_PRICING.guestPost})](${SITE_CONFIG.siteUrl}/services/guest-posts/): Permanent human-edited editorial placements across Nuvora and partner sites`,
    `- [Link Insertions (${PLACEMENT_PRICING.linkInsertion})](${SITE_CONFIG.siteUrl}/services/link-insertions/): Contextual niche edits inside existing indexed guides`,
    '',
    '## Partner Publisher Network',
    ...PARTNER_SITES.map((s) => `- ${s.name}: ${s.niche} — ${s.desc}`),
    `- Contact for full site list & bulk rates: ${SITE_CONFIG.contact.email}`,
    '',
    '## Editorial Desks & Policies',
    `- [Home](${SITE_CONFIG.siteUrl}/): Main editorial desk and growth services`,
    `- [News Briefings](${SITE_CONFIG.siteUrl}/news/): AI, search engine, and tech news briefings`,
    `- [In-Depth Guides](${SITE_CONFIG.siteUrl}/guides/): Tested AI SEO playbooks and technical checklists`,
    `- [Editorial Blog](${SITE_CONFIG.siteUrl}/blog/): SaaS reviews, workflows, and content strategy`,
    `- [Editorial Policy](${SITE_CONFIG.siteUrl}/editorial-policy/): E-E-A-T and fact-checking standards`,
    `- [RSS Feed](${SITE_CONFIG.siteUrl}/rss.xml): Full syndication feed`,
    '',
    '## Published Articles',
    ...posts.map(
      (p) => `- [${p.data.title}](${SITE_CONFIG.siteUrl}/posts/${p.id}/): ${p.data.excerpt} (${p.data.category}, ${p.data.date})`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
