import type { CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;

export function isProductionDraft(p: ProjectEntry): boolean {
  return import.meta.env.PROD && p.data.draft === true;
}

export function filterProductionProjects(entries: ProjectEntry[]): ProjectEntry[] {
  return entries.filter((p) => !isProductionDraft(p));
}

function cmpStr(a: string, b: string): number {
  return a.toLocaleLowerCase().localeCompare(b.toLocaleLowerCase());
}

function timestamp(d?: Date): number | undefined {
  return d ? d.getTime() : undefined;
}

export function sortProjects(entries: ProjectEntry[]): ProjectEntry[] {
  return [...entries].sort((a, b) => {
    const af = a.data.featured ? 1 : 0;
    const bf = b.data.featured ? 1 : 0;
    if (af !== bf) return bf - af;

    const ao = a.data.order;
    const bo = b.data.order;
    if (ao !== undefined && bo !== undefined) {
      if (ao !== bo) return ao - bo;
    } else if (ao !== undefined) {
      return -1;
    } else if (bo !== undefined) {
      return 1;
    }

    const ad = timestamp(a.data.date);
    const bd = timestamp(b.data.date);
    if (ad !== undefined && bd !== undefined) {
      if (ad !== bd) return bd - ad;
    } else if (ad !== undefined) {
      return -1;
    } else if (bd !== undefined) {
      return 1;
    }

    return cmpStr(a.data.title, b.data.title);
  });
}
