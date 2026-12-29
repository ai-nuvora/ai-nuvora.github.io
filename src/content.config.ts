import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['blog', 'guide', 'news', 'review']),
    category: z.string(),
    language: z.enum(['en', 'es', 'hi', 'ar', 'fr', 'pt']).default('en'),
    date: z.string(),
    updatedDate: z.string().optional(),
    author: z.string().default('Nuvora Editorial Desk'),
    authorRole: z.string().default('AI & Search Strategy'),
    coverImage: z.string(),
    coverAlt: z.string(),
    readTime: z.string(),
    excerpt: z.string(),
    featured: z.boolean().default(false),
    linkInsertionEligible: z.boolean().default(true),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
