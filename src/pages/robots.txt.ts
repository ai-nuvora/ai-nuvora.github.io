import { SITE_CONFIG } from '../config/site';

export function GET() {
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    `Sitemap: ${SITE_CONFIG.siteUrl}/sitemap-index.xml`,
    `# LLMs: ${SITE_CONFIG.siteUrl}/llms.txt`,
    `# LLMs-Full: ${SITE_CONFIG.siteUrl}/llms-full.txt`,
    `# AI: ${SITE_CONFIG.siteUrl}/ai.txt`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
