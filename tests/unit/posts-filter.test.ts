import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { filterProductionPosts, sortPostsNewestFirst } from '../../src/lib/posts';

type FakePost = {
  slug: string;
  data: {
    title: string;
    date: Date;
    draft: boolean;
    tags: string[];
  };
};

function mk(slug: string, date: Date, opts: Partial<FakePost['data']> = {}): FakePost {
  return {
    slug,
    data: { title: slug, date, draft: false, tags: [], ...opts },
  };
}

describe('sortPostsNewestFirst', () => {
  it('sorts by date descending', () => {
    const out = sortPostsNewestFirst([
      mk('a', new Date('2024-01-01')),
      mk('b', new Date('2026-01-01')),
      mk('c', new Date('2025-01-01')),
    ] as never);
    expect(out.map((p) => p.slug)).toEqual(['b', 'c', 'a']);
  });

  it('breaks ties by title ascending', () => {
    const d = new Date('2026-01-01');
    const out = sortPostsNewestFirst([mk('bravo', d), mk('alpha', d)] as never);
    expect(out.map((p) => p.slug)).toEqual(['alpha', 'bravo']);
  });
});

describe('filterProductionPosts', () => {
  beforeEach(() => {
    vi.stubEnv('PROD', 'true');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('drops drafts in production', () => {
    const now = new Date('2026-06-01');
    const out = filterProductionPosts(
      [
        mk('keep', new Date('2026-01-01')),
        mk('drop', new Date('2026-01-01'), { draft: true }),
      ] as never,
      now,
    );
    expect(out.map((p) => p.slug)).toEqual(['keep']);
  });

  it('drops future-dated posts in production', () => {
    const now = new Date('2026-06-01');
    const out = filterProductionPosts(
      [
        mk('past', new Date('2026-01-01')),
        mk('future', new Date('2099-01-01')),
      ] as never,
      now,
    );
    expect(out.map((p) => p.slug)).toEqual(['past']);
  });
});
