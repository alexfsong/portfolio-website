import type { CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export function filterProductionPosts(entries: PostEntry[], now: Date = new Date()): PostEntry[] {
  if (!import.meta.env.PROD) return entries;
  const cutoff = now.getTime();
  return entries.filter((p) => p.data.draft !== true && p.data.date.getTime() <= cutoff);
}

export function sortPostsNewestFirst(entries: PostEntry[]): PostEntry[] {
  return [...entries].sort((a, b) => {
    const dd = b.data.date.getTime() - a.data.date.getTime();
    if (dd !== 0) return dd;
    return a.data.title.toLocaleLowerCase().localeCompare(b.data.title.toLocaleLowerCase());
  });
}
