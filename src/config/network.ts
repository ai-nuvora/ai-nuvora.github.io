export interface PartnerSite {
  name: string;
  niche: string;
  desc: string;
  accent: 'blue' | 'forest' | 'violet' | 'peach' | 'teal';
}

export const PLACEMENT_PRICING = {
  webDevelopment: '$749',
  seoMonthly: '$900/mo',
  guestPost: '$300',
  linkInsertion: '$200',
} as const;

export const PARTNER_SITES: PartnerSite[] = [
  {
    name: 'Nyvora AI',
    niche: 'AI Tools & Tech',
    desc: 'Editorial AI software reviews, tech guides, and SaaS authority placements.',
    accent: 'blue',
  },
  {
    name: 'Aivora AI',
    niche: 'AI Automation & SaaS',
    desc: 'Workflow automation, developer tools, and B2B software editorial coverage.',
    accent: 'violet',
  },
  {
    name: 'Zentrevo',
    niche: 'Business & Growth',
    desc: 'Digital marketing, startups, growth strategy, and commercial publications.',
    accent: 'forest',
  },
  {
    name: 'NoFakey AI',
    niche: 'AI Research & Reviews',
    desc: 'Verified AI product comparisons, digital workflows, and editorial benchmarks.',
    accent: 'teal',
  },
  {
    name: 'Wanderlust Blog',
    niche: 'Travel & Lifestyle',
    desc: 'Destinations, hospitality, lifestyle, and consumer brand storytelling.',
    accent: 'peach',
  },
];
