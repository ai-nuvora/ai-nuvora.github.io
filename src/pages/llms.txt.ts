import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../config/site';

export async function GET() {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.localeCompare(a.data.date));

  const lines = [
    `# ${SITE_CONFIG.name}`,
    '',
    `> ${SITE_CONFIG.tagline}`,
    '',
    `Nuvora is an independent AI, technology, SaaS, and technical SEO publication with multilingual coverage across 6 languages (en, es, hi, ar, fr, pt).`,
    '',
    '## Core Sections',
    `- [Home](${SITE_CONFIG.siteUrl}/): Main editorial desk and daily dispatch`,
    `- [News Briefings](${SITE_CONFIG.siteUrl}/news/): AI, search engine, and tech news briefings`,
    `- [In-Depth Guides](${SITE_CONFIG.siteUrl}/guides/): Tested AI SEO playbooks and technical checklists`,
    `- [Editorial Blog](${SITE_CONFIG.siteUrl}/blog/): SaaS reviews, workflows, and content strategy`,
    `- [Services & Partnerships](${SITE_CONFIG.siteUrl}/services/): Guest posts, link insertions, and SEO consulting`,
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
