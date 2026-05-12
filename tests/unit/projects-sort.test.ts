import { describe, it, expect } from 'vitest';
import { sortProjects } from '../../src/lib/projects';

type FakeProject = {
  slug: string;
  data: {
    title: string;
    summary: string;
    tags: string[];
    featured: boolean;
    draft: boolean;
    order?: number;
    date?: Date;
    screenshots: never[];
  };
};

function mk(slug: string, overrides: Partial<FakeProject['data']> = {}): FakeProject {
  return {
    slug,
    data: {
      title: slug,
      summary: 's',
      tags: [],
      featured: false,
      draft: false,
      screenshots: [],
      ...overrides,
    },
  };
}

describe('sortProjects', () => {
  it('puts featured entries first', () => {
    const out = sortProjects([
      mk('a', { featured: false }),
      mk('b', { featured: true }),
      mk('c', { featured: false }),
    ] as never);
    expect(out.map((e) => e.slug)).toEqual(['b', 'a', 'c']);
  });

  it('within group, sorts by order ascending (entries with order come before entries without)', () => {
    const out = sortProjects([
      mk('no-order', {}),
      mk('order-3', { order: 3 }),
      mk('order-1', { order: 1 }),
      mk('order-2', { order: 2 }),
    ] as never);
    expect(out.map((e) => e.slug)).toEqual(['order-1', 'order-2', 'order-3', 'no-order']);
  });

  it('within group with no order, sorts by date descending', () => {
    const out = sortProjects([
      mk('old', { date: new Date('2020-01-01') }),
      mk('new', { date: new Date('2026-01-01') }),
      mk('mid', { date: new Date('2024-01-01') }),
    ] as never);
    expect(out.map((e) => e.slug)).toEqual(['new', 'mid', 'old']);
  });

  it('falls back to title ascending (case-insensitive) when order and date absent', () => {
    const out = sortProjects([mk('Banana'), mk('apple'), mk('cherry')] as never);
    expect(out.map((e) => e.slug)).toEqual(['apple', 'Banana', 'cherry']);
  });
});
