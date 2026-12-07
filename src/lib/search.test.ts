import assert from 'node:assert/strict';
import test from 'node:test';
import { PROJECTS } from '../content/portfolio.ts';
import { buildSearchIndex, filterSearchEntries } from './search.ts';

test('buildSearchIndex indexes all 3 systems, 5 pages, and all monograph chapters', () => {
  const index = buildSearchIndex(PROJECTS);
  const systems = index.filter((e) => e.category === 'System');
  const pages = index.filter((e) => e.category === 'Page');
  const chapters = index.filter((e) => e.category === 'Chapter');

  const expectedChapters = PROJECTS.reduce((acc, p) => acc + p.sections.length, 0);
  assert.equal(systems.length, 3);
  assert.equal(pages.length, 5);
  assert.equal(chapters.length, expectedChapters);
  assert.equal(chapters.length, 11);
  assert.equal(filterSearchEntries(index, 'pencore').length, 0);
});

test('filterSearchEntries returns curated systems and pages when query is empty', () => {
  const index = buildSearchIndex(PROJECTS);
  const defaultResults = filterSearchEntries(index, '   ');

  assert.equal(defaultResults.length, 8);
  assert.equal(defaultResults[0]?.title, 'PenSuite');
  assert.equal(defaultResults[2]?.title, 'Securenetes');
});

test('filterSearchEntries ranks exact system and technical keyword matches accurately', () => {
  const index = buildSearchIndex(PROJECTS);

  const admissionResults = filterSearchEntries(index, 'admission gate');
  assert.ok(admissionResults.length >= 1);
  assert.equal(admissionResults[0]?.route.page, 'system-detail');
  if (admissionResults[0]?.route.page === 'system-detail') {
    assert.equal(admissionResults[0].route.projectId, 'securenetes');
  }

  const osvResults = filterSearchEntries(index, 'osv python');
  assert.ok(osvResults.some((e) => e.id === 'system-securenetes'));

  const hmosResults = filterSearchEntries(index, 'seven-layer');
  assert.ok(hmosResults.some((e) => e.id === 'system-hmos-model'));

  const noMatch = filterSearchEntries(index, 'nonexistent-xyz-token');
  assert.equal(noMatch.length, 0);
});
