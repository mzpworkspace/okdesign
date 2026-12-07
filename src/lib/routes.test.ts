import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getRouteMeta,
  isSameRoute,
  parseRouteFromHash,
  serializeRoute,
} from './routes';

test('parseRouteFromHash resolves all website pages and system monographs', () => {
  assert.deepEqual(parseRouteFromHash(''), { page: 'overview' });
  assert.deepEqual(parseRouteFromHash('#/'), { page: 'overview' });
  assert.deepEqual(parseRouteFromHash('#/systems'), { page: 'systems' });
  assert.deepEqual(parseRouteFromHash('#/systems/pensuite'), {
    page: 'system-detail',
    projectId: 'pensuite',
  });
  assert.deepEqual(parseRouteFromHash('#/systems/pencore/'), {
    page: 'system-detail',
    projectId: 'pencore',
  });
  assert.deepEqual(parseRouteFromHash('#/systems/hmos-model'), {
    page: 'system-detail',
    projectId: 'hmos-model',
  });
  assert.deepEqual(parseRouteFromHash('#/systems/securenetes'), {
    page: 'system-detail',
    projectId: 'securenetes',
  });
  assert.deepEqual(parseRouteFromHash('#/architecture'), { page: 'architecture' });
  assert.deepEqual(parseRouteFromHash('#/principles'), { page: 'principles' });
  assert.deepEqual(parseRouteFromHash('#/vision'), { page: 'vision' });
});

test('parseRouteFromHash falls back safely on unknown paths or unknown systems', () => {
  assert.deepEqual(parseRouteFromHash('#/systems/unknown'), { page: 'systems' });
  assert.deepEqual(parseRouteFromHash('#/does-not-exist'), { page: 'overview' });
});

test('serializeRoute round-trips cleanly with parseRouteFromHash and exposes valid metadata', () => {
  const routes = [
    { page: 'overview' as const },
    { page: 'systems' as const },
    { page: 'system-detail' as const, projectId: 'pensuite' as const },
    { page: 'system-detail' as const, projectId: 'pencore' as const },
    { page: 'system-detail' as const, projectId: 'hmos-model' as const },
    { page: 'system-detail' as const, projectId: 'securenetes' as const },
    { page: 'architecture' as const },
    { page: 'principles' as const },
    { page: 'vision' as const },
  ];

  for (const route of routes) {
    const hash = serializeRoute(route);
    assert.ok(isSameRoute(parseRouteFromHash(hash), route));
    const meta = getRouteMeta(route);
    assert.ok(meta.title.includes('Ideolect'));
    assert.ok(meta.breadcrumbs.length >= 2);
  }
});
