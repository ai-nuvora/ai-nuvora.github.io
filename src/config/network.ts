export interface PartnerSite {
  name: string;
  url: string;
  niche: string;
  desc: string;
  accent: 'blue' | 'forest' | 'violet' | 'peach' | 'teal';
}

export const PLACEMENT_PRICING = {
  guestPost: '$300',
  linkInsertion: '$200',
} as const;

export const PARTNER_SITES: PartnerSite[] = [
  {
    name: 'Nyvora AI',
    url: 'https://nyvoraai.tech/',
    niche: 'AI Tools & Tech',
    desc: 'Editorial AI software reviews, tech guides, and SaaS authority placements.',
    accent: 'blue',
  },
  {
    name: 'Aivora AI',
    url: 'https://aivoraai.github.io/',
    niche: 'AI Automation & SaaS',
    desc: 'Workflow automation, developer tools, and B2B software editorial coverage.',
    accent: 'violet',
  },
  {
    name: 'Zentrevo',
    url: 'https://zentrevo.github.io/',
    niche: 'Business & Growth',
    desc: 'Digital marketing, startups, growth strategy, and commercial publications.',
    accent: 'forest',
  },
  {
    name: 'NoFakey AI',
    url: 'https://nofakey-ai.github.io/',
    niche: 'AI Research & Reviews',
    desc: 'Verified AI product comparisons, digital workflows, and editorial benchmarks.',
    accent: 'teal',
  },
  {
    name: 'Wanderlust Blog',
    url: 'https://wanderlustblog.github.io/',
    niche: 'Travel & Lifestyle',
    desc: 'Destinations, hospitality, lifestyle, and consumer brand storytelling.',
    accent: 'peach',
  },
];
