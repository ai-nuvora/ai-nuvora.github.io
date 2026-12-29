import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../config/site';

export async function GET() {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.localeCompare(a.data.date));
  return rss({
    title: SITE_CONFIG.fullTitle,
    description: SITE_CONFIG.tagline,
    site: SITE_CONFIG.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.date),
      description: post.data.excerpt,
      link: `/posts/${post.id}/`,
    })),
  });
}
