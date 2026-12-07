import type { ProjectEntry } from './atlas';
import type { SiteRoute } from './routes';

export interface SearchEntry {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: 'Page' | 'System' | 'Chapter';
  readonly indexLabel: string;
  readonly accentHex: string;
  readonly route: SiteRoute;
  readonly sectionId?: string;
  readonly keywords: string;
}

const STATIC_PAGES: readonly SearchEntry[] = [
  {
    id: 'page-overview',
    title: 'Overview',
    subtitle: 'Studio atlas, three systems, architecture, and vision',
    category: 'Page',
    indexLabel: '00',
    accentHex: '#0F1110',
    route: { page: 'overview' },
    keywords: 'home index studio ideolect overview atlas',
  },
  {
    id: 'page-systems',
    title: 'Selected Systems',
    subtitle: 'Catalogue and comparison ledger across all three instruments',
    category: 'Page',
    indexLabel: '01',
    accentHex: '#C84316',
    route: { page: 'systems' },
    keywords: 'systems directory catalogue matrix comparison pensuite hmos securenetes',
  },
  {
    id: 'page-architecture',
    title: 'Architecture',
    subtitle: 'Seven-layer topology, PenSuite intercept planes, and Securenetes minimum cut',
    category: 'Page',
    indexLabel: '02',
    accentHex: '#5B37D6',
    route: { page: 'architecture' },
    keywords: 'architecture topology diagram invariants attack graph self-healing healing infinity intercept planes seven layer',
  },
  {
    id: 'page-principles',
    title: 'Foundational Principles',
    subtitle: 'Four architectural principles of the Independent HMOS Model',
    category: 'Page',
    indexLabel: '03',
    accentHex: '#5B37D6',
    route: { page: 'principles' },
    keywords: 'principles hmos model silicon verified intelligence training own weights',
  },
  {
    id: 'page-vision',
    title: 'Studio Vision',
    subtitle: 'Manifesto and three-system engineering continuum',
    category: 'Page',
    indexLabel: '04',
    accentHex: '#C84316',
    route: { page: 'vision' },
    keywords: 'vision manifesto philosophy own weights reasoning solutions',
  },
];

export function buildSearchIndex(
  projects: readonly ProjectEntry[],
): readonly SearchEntry[] {
  const systemEntries: SearchEntry[] = projects.map((project) => ({
    id: `system-${project.id}`,
    title: project.name,
    subtitle: `${project.discipline} — ${project.plateHeadline}`,
    category: 'System',
    indexLabel: project.index,
    accentHex: project.accentHex,
    route: { page: 'system-detail', projectId: project.id },
    keywords: [
      project.name,
      project.discipline,
      project.formLabel,
      project.plateHeadline,
      project.summary,
      project.principleLine,
      ...project.specs.map((s) => `${s.label} ${s.value}`),
      ...(project.integrations?.map((c) => `${c.title} ${c.detail}`) ?? []),
    ]
      .join(' ')
      .toLowerCase(),
  }));

  const chapterEntries: SearchEntry[] = projects.flatMap((project) =>
    project.sections.map((section, idx) => ({
      id: `chapter-${project.id}-${idx + 1}`,
      title: section.heading,
      subtitle: `${project.name} · Chapter 0${idx + 1}`,
      category: 'Chapter' as const,
      indexLabel: `${project.index}.0${idx + 1}`,
      accentHex: project.accentHex,
      route: { page: 'system-detail', projectId: project.id },
      sectionId: `chapter-${project.id}-${idx + 1}`,
      keywords: `${project.name} ${section.heading} ${section.body}`.toLowerCase(),
    })),
  );

  return [...systemEntries, ...STATIC_PAGES, ...chapterEntries];
}

export function filterSearchEntries(
  entries: readonly SearchEntry[],
  rawQuery: string,
): readonly SearchEntry[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    // Default curated view: 3 systems + 5 primary pages
    return entries.filter((item) => item.category !== 'Chapter');
  }

  const terms = query.split(/\s+/).filter(Boolean);
  const scored: Array<{ entry: SearchEntry; score: number }> = [];

  for (const entry of entries) {
    const titleLower = entry.title.toLowerCase();
    const subtitleLower = entry.subtitle.toLowerCase();
    const haystack = `${titleLower} ${subtitleLower} ${entry.keywords}`;

    if (!terms.every((term) => haystack.includes(term))) {
      continue;
    }

    let score = 1;
    if (titleLower === query) score += 100;
    else if (titleLower.startsWith(query)) score += 60;
    else if (titleLower.includes(query)) score += 35;

    if (entry.category === 'System') score += 20;
    else if (entry.category === 'Page') score += 10;

    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 12).map((item) => item.entry);
}
