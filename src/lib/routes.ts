import type { ProjectId } from './atlas';

export type SiteRoute =
  | { readonly page: 'overview' }
  | { readonly page: 'systems' }
  | { readonly page: 'system-detail'; readonly projectId: ProjectId }
  | { readonly page: 'architecture' }
  | { readonly page: 'principles' }
  | { readonly page: 'vision' };

export interface RouteMeta {
  readonly title: string;
  readonly indexLabel: string;
  readonly sectionLabel: string;
  readonly breadcrumbs: readonly { readonly label: string; readonly route?: SiteRoute }[];
  readonly accentHex: string;
}

const VALID_PROJECT_IDS: readonly ProjectId[] = [
  'pensuite',
  'pencore',
  'hmos-model',
  'securenetes',
];

const PROJECT_ACCENTS: Record<ProjectId, { readonly name: string; readonly hex: string; readonly index: string }> = {
  pensuite: { name: 'PenSuite', hex: '#146350', index: '01' },
  pencore: { name: 'Pencore', hex: '#9C4A1A', index: '02' },
  'hmos-model': { name: 'HMOS Model', hex: '#4E347A', index: '03' },
  securenetes: { name: 'Securenetes', hex: '#174470', index: '04' },
};

export function isProjectId(value: string): value is ProjectId {
  return (VALID_PROJECT_IDS as readonly string[]).includes(value);
}

/**
 * Parses a URL hash (e.g. "#/systems/pensuite", "#/architecture", "") into a typed SiteRoute.
 */
export function parseRouteFromHash(hash: string): SiteRoute {
  const cleaned = hash
    .replace(/^#/, '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .toLowerCase();

  if (!cleaned || cleaned === 'top' || cleaned === 'overview') {
    return { page: 'overview' };
  }

  if (cleaned === 'systems') {
    return { page: 'systems' };
  }

  if (cleaned.startsWith('systems/')) {
    const slug = cleaned.slice('systems/'.length);
    if (isProjectId(slug)) {
      return { page: 'system-detail', projectId: slug };
    }
    return { page: 'systems' };
  }

  if (cleaned === 'architecture') {
    return { page: 'architecture' };
  }

  if (cleaned === 'principles') {
    return { page: 'principles' };
  }

  if (cleaned === 'vision') {
    return { page: 'vision' };
  }

  return { page: 'overview' };
}

/**
 * Serializes a typed SiteRoute into a canonical URL hash string.
 */
export function serializeRoute(route: SiteRoute): string {
  switch (route.page) {
    case 'overview':
      return '#/';
    case 'systems':
      return '#/systems';
    case 'system-detail':
      return `#/systems/${route.projectId}`;
    case 'architecture':
      return '#/architecture';
    case 'principles':
      return '#/principles';
    case 'vision':
      return '#/vision';
  }
}

export function isSameRoute(a: SiteRoute, b: SiteRoute): boolean {
  if (a.page !== b.page) return false;
  if (a.page === 'system-detail' && b.page === 'system-detail') {
    return a.projectId === b.projectId;
  }
  return true;
}

export function getRouteMeta(route: SiteRoute): RouteMeta {
  switch (route.page) {
    case 'overview':
      return {
        title: 'Ideolect — Systems Portfolio',
        indexLabel: '00 / 04',
        sectionLabel: 'Overview',
        breadcrumbs: [{ label: 'Ideolect' }, { label: 'Overview' }],
        accentHex: '#141311',
      };
    case 'systems':
      return {
        title: 'Selected Systems — Ideolect',
        indexLabel: '01 / 04',
        sectionLabel: 'Systems',
        breadcrumbs: [
          { label: 'Ideolect', route: { page: 'overview' } },
          { label: 'Systems' },
        ],
        accentHex: '#141311',
      };
    case 'system-detail': {
      const info = PROJECT_ACCENTS[route.projectId];
      return {
        title: `${info.name} — Ideolect`,
        indexLabel: `01.${info.index} / 04`,
        sectionLabel: info.name,
        breadcrumbs: [
          { label: 'Ideolect', route: { page: 'overview' } },
          { label: 'Systems', route: { page: 'systems' } },
          { label: info.name },
        ],
        accentHex: info.hex,
      };
    }
    case 'architecture':
      return {
        title: 'Architecture — Ideolect',
        indexLabel: '02 / 04',
        sectionLabel: 'Architecture',
        breadcrumbs: [
          { label: 'Ideolect', route: { page: 'overview' } },
          { label: 'Architecture' },
        ],
        accentHex: '#4E347A',
      };
    case 'principles':
      return {
        title: 'Principles — Ideolect',
        indexLabel: '03 / 04',
        sectionLabel: 'Principles',
        breadcrumbs: [
          { label: 'Ideolect', route: { page: 'overview' } },
          { label: 'Principles' },
        ],
        accentHex: '#4E347A',
      };
    case 'vision':
      return {
        title: 'Studio Vision — Ideolect',
        indexLabel: '04 / 04',
        sectionLabel: 'Vision',
        breadcrumbs: [
          { label: 'Ideolect', route: { page: 'overview' } },
          { label: 'Vision' },
        ],
        accentHex: '#9C4A1A',
      };
  }
}
