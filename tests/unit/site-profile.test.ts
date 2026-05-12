import { describe, it, expect } from 'vitest';
import { siteProfile, assertSiteProfileValid } from '../../src/data/site';

describe('siteProfile', () => {
  it('has required non-empty identity fields', () => {
    expect(siteProfile.name.trim().length).toBeGreaterThan(0);
    expect(siteProfile.shortPitch.trim().length).toBeGreaterThan(0);
    expect(siteProfile.email.trim().length).toBeGreaterThan(0);
  });

  it('has at least one social link with an absolute URL', () => {
    expect(siteProfile.socials.length).toBeGreaterThanOrEqual(1);
    for (const s of siteProfile.socials) {
      expect(s.platform.length).toBeGreaterThan(0);
      expect(s.url).toMatch(/^https?:\/\//);
    }
  });

  it('passes the runtime assertion', () => {
    expect(() => assertSiteProfileValid()).not.toThrow();
  });
});
