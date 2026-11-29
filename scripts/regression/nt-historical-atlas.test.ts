import test from 'node:test';
import assert from 'node:assert/strict';
import { FACE_ATLAS_SOURCES } from '../../lib/face-atlas/sources';
import { FACE_ATLAS_GLOSSARY } from '../../lib/face-atlas/glossary';
import { FACE_ATLAS_ARTICLES } from '../../lib/face-atlas/articles';

test('NT-01: source register, 50 glossary terms and at least 20 source-linked articles are complete', () => {
  const sourceIds = new Set(FACE_ATLAS_SOURCES.map((source) => source.id));
  assert.equal(sourceIds.size, FACE_ATLAS_SOURCES.length, 'source IDs must be unique');
  assert.ok(sourceIds.has('qjtc-631'));
  assert.ok(sourceIds.has('qjtc-632'));
  assert.ok(sourceIds.has('madan-park-2024'));
  assert.ok(sourceIds.has('keles-lin-adolphs-2021'));

  assert.equal(FACE_ATLAS_GLOSSARY.length, 50);
  assert.equal(new Set(FACE_ATLAS_GLOSSARY.map((entry) => entry.id)).size, 50);
  for (const entry of FACE_ATLAS_GLOSSARY) {
    assert.ok(entry.term.trim());
    assert.ok(entry.sourceIds.length > 0);
    for (const id of entry.sourceIds) assert.ok(sourceIds.has(id), `unknown source ${id} in ${entry.id}`);
    assert.ok(entry.scopeNote.includes('không phải'));
  }

  // NT-MASTER-PLAN.md NT-01: Deliver at least 20 original Vietnamese articles.
  assert.ok(FACE_ATLAS_ARTICLES.length >= 20);
  assert.equal(new Set(FACE_ATLAS_ARTICLES.map((article) => article.id)).size, FACE_ATLAS_ARTICLES.length);
  for (const article of FACE_ATLAS_ARTICLES) {
    assert.ok(article.title.trim());
    assert.ok(article.body.length > 80, `article ${article.id}: ${article.body.length} characters; requires >80`);
    assert.ok(article.sourceIds.length > 0);
    for (const id of article.sourceIds) assert.ok(sourceIds.has(id), `unknown source ${id} in ${article.id}`);
    assert.ok(article.editorialBoundary.length > 15);
  }
  for (const id of ['palace-ming','palace-caibach','palace-huynhde','palace-dientrach','palace-namnu','palace-noboc','palace-thethiep','palace-tatach','palace-thiendi','palace-quanloc','palace-phucduc','palace-phumau']) {
    assert.ok(FACE_ATLAS_ARTICLES.some((article) => article.id === id), `missing palace article ${id}`);
  }
});

test('NT-01: face-palace terms remain separate from Zi Wei and unverified boundaries are labelled', () => {
  const palaces = FACE_ATLAS_GLOSSARY.filter((entry) => entry.category === 'palace-label');
  assert.equal(palaces.length, 12);
  assert.ok(palaces.every((entry) => entry.verification === 'cross-reference-needed'));
  assert.ok(palaces.every((entry) => /không đồng nhất|không suy luận|không dự đoán|không đánh giá/i.test(entry.variationNote + entry.scopeNote)));
  assert.ok(FACE_ATLAS_ARTICLES.find((article) => article.id === 'separate-ziwei')?.body.includes('không tạo ra quan hệ ánh xạ'));
});