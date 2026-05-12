export type Project = {
  name: string;
  tagline: string;
  description?: string;
  href: string;
  repo?: string;
  year: string;
  status?: 'live' | 'archived' | 'wip' | 'private';
  kind: 'website' | 'tool' | 'library' | 'experiment' | 'writing';
  stack: string[];
  accent: 'mauve' | 'peach' | 'green' | 'blue' | 'teal' | 'pink' | 'yellow' | 'sapphire' | 'lavender';
  /** 12-column grid span on lg+. Default 4. */
  span?: 4 | 6 | 8 | 12;
  /** Surfaced on the landing page. */
  featured?: boolean;
  /** Slug of a related log post. Renders a "read post" button on the tile. */
  post?: string;
};

export const projects: Project[] = [
  {
    name: 'BudgetMalware',
    tagline: 'Enterprise-Grade Cyber Warfare. Startup Pricing.',
    description:
      'A satire steeped cybersecurity SaaS making light of industry tropes. Designed to give cybersecurity professionals a good chuckle.',
    href: 'https://budgetmalware.com',
    repo: 'https://github.com/wes-mil/budgetmalware',
    year: '2026',
    status: 'live',
    kind: 'website',
    stack: ['typescript', 'react', 'netlify'],
    accent: 'mauve',
    span: 8,
    featured: true,
  },
];

export const statusTone: Record<NonNullable<Project['status']>, string> = {
  live:     'text-green',
  archived: 'text-trace',
  wip:      'text-peach',
  private:  'text-faint',
};

export const statusLabel: Record<NonNullable<Project['status']>, string> = {
  live:     'live',
  archived: 'archived',
  wip:      'wip',
  private:  'private',
};

export const accentText: Record<Project['accent'], string> = {
  mauve:    'text-mauve',
  peach:    'text-peach',
  green:    'text-green',
  blue:     'text-blue',
  teal:     'text-teal',
  pink:     'text-pink',
  yellow:   'text-yellow',
  sapphire: 'text-sapphire',
  lavender: 'text-lavender',
};
