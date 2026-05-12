export interface SocialLink {
  platform: string;
  url: string;
}

export interface SiteProfile {
  name: string;
  shortPitch: string;
  bio: string;
  skills: string[];
  background: string;
  email: string;
  socials: SocialLink[];
  meta: {
    siteTitle: string;
    description: string;
    canonicalOrigin: string;
  };
}

export const siteProfile: SiteProfile = {
  name: 'Alex Song',
  shortPitch:
    'Software engineer building durable systems and writing about the trade-offs along the way.',
  bio:
    'I build software for a living and design systems for fun. My work spans backend platforms, ' +
    'developer tools, and the occasional weekend frontend. I care about clarity, longevity, and the ' +
    'craft of writing things down so future-me (and future-someone-else) can pick them up cleanly.',
  skills: [
    'TypeScript',
    'Go',
    'Python',
    'Distributed systems',
    'Developer tooling',
    'Static site engineering',
    'Technical writing',
  ],
  background:
    'Previously: a mix of platform engineering and product engineering roles at startups and ' +
    'mid-size companies. Currently: building, writing, and tinkering. Always: reading more than I ' +
    'ship.',
  email: 'alexfsong@gmail.com',
  socials: [
    { platform: 'GitHub', url: 'https://github.com/alexfsong' },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/alexfsong/' },
  ],
  meta: {
    siteTitle: 'Alex Song — Portfolio',
    description: 'Portfolio, projects, and writing by Alex Song.',
    canonicalOrigin: 'https://portfolio.195-201-99-206.sslip.io',
  },
};

export function assertSiteProfileValid(p: SiteProfile = siteProfile): void {
  if (!p.name.trim()) throw new Error('siteProfile.name is empty');
  if (!p.shortPitch.trim()) throw new Error('siteProfile.shortPitch is empty');
  if (!p.email.trim()) throw new Error('siteProfile.email is empty');
  if (p.socials.length < 1) throw new Error('siteProfile.socials must have at least one entry');
  for (const s of p.socials) {
    if (!s.platform.trim()) throw new Error('socials[].platform is empty');
    if (!/^https?:\/\//.test(s.url)) throw new Error(`socials[].url not absolute: ${s.url}`);
  }
}
