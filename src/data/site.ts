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
    'Building tools that make complex systems easier to understand, explore, and leverage',
  bio: '[PLACEHOLDER — not currently displayed on site]',
  skills: ['Go', 'Python', 'GraphQL', 'AWS', 'Docker', 'Distributed systems', 'Developer tooling'],
  background: '[PLACEHOLDER — not currently displayed on site]',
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
