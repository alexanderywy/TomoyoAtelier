import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import artwork from '../artwork.js';

const desktop = '/*! test */ .monaco-workbench .monaco-editor { color: black; }\r\n';

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'tomoyo-css-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const file = artwork.stylesheet(root);
  const storage = path.join(root, 'storage');
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, desktop);
  const read = () => fs.readFile(file, 'utf8');
  const apply = async mode => artwork.apply(root, storage, await artwork.inspect(root), await artwork.render(mode));
  return { root, file, storage, read, apply };
}

test('four local, theme-scoped layers are behind text in editor viewports', async () => {
  const css = await artwork.render('follow');
  assert.equal((css.match(/data:image\/webp;base64,/g) || []).length, 4);
  assert.doesNotMatch(css, /https?:|file:|@import|javascript:|<script|\/Users\//i);
  for (const { key, selector } of artwork.themes) {
    const bytes = await fs.readFile(new URL('../media/artwork/' + key + '.webp', import.meta.url));
    const rule = css.split('\n').find(line => line.startsWith('.monaco-workbench' + selector + ' '));
    assert.ok(rule.includes(bytes.toString('base64')));
    assert.ok(rule.includes('.editor-instance > .monaco-editor'));
    assert.ok(rule.includes('> .overflow-guard::before'), 'artwork spans both sides of the text viewport');
    assert.ok(!rule.includes('.editor-scrollable::before'));
  }
  assert.match(css, /pointer-events: none/);
  assert.match(css, /right: 0; bottom: 0;/);
  assert.match(css, /background-position: right bottom/);
  assert.match(css, /opacity: 0.16/);
  assert.doesNotMatch(css, /\.(?:minimap|margin|line-numbers)\b[^{}]*\{[^}]*opacity:/);
  assert.match(css, /background-repeat: no-repeat/);
  assert.equal(await artwork.render('off'), '');
  await assert.rejects(artwork.render('../other'), { code: 'TOMOYO_FORMAT' });
});

test('installation is idempotent, stores a recovery copy and restores exact original bytes', async t => {
  const { file, storage, read, apply } = await fixture(t);
  assert.equal(await apply('follow'), true);
  const first = await fs.stat(file);
  assert.equal(await apply('follow'), false);
  assert.equal((await fs.stat(file)).mtimeMs, first.mtimeMs);
  assert.equal(artwork.split(await read()).mode, 'follow');
  const copies = await fs.readdir(storage);
  assert.equal(copies.length, 1);
  assert.equal(await fs.readFile(path.join(storage, copies[0]), 'utf8'), desktop);
  for (const { key } of artwork.themes) {
    await apply(key);
    const css = await read();
    assert.equal(artwork.split(css).mode, key);
    assert.equal((css.match(/data:image\/webp/g) || []).length, 1);
  }
  assert.equal(await apply('off'), true);
  assert.equal(await read(), desktop);
  assert.equal(await apply('off'), false);
});

test('later changes by other tools survive removal', async t => {
  const { file, read, apply } = await fixture(t);
  await apply('follow');
  const other = '\n/* separate style */ .notice { padding: 3px; }';
  await fs.appendFile(file, other);
  await apply('off');
  assert.equal(await read(), desktop + other);
});

test('refuse unknown, duplicate, damaged, read-only or concurrently changed styles', async t => {
  const { root, file, storage, read, apply } = await fixture(t);
  const before = await artwork.inspect(root);
  const block = await artwork.render('follow');
  for (const value of ['not a stylesheet', desktop + block + block, desktop + block.slice(0, -15),
    desktop + block.replace('opacity: 0.16', 'opacity: 0.81')]) {
    await fs.writeFile(file, value);
    await assert.rejects(apply('off'), { code: 'TOMOYO_FORMAT' });
    assert.equal(await read(), value);
  }
  await fs.writeFile(file, desktop + '/* changed */');
  await assert.rejects(artwork.apply(root, storage, before, block), { code: 'TOMOYO_FORMAT' });
  assert.equal(await read(), desktop + '/* changed */');
  await fs.chmod(file, 0o444);
  await assert.rejects(apply('follow'), { code: 'EACCES' });
  await fs.chmod(file, 0o644);
});

test('do not follow a symlink in place of the application stylesheet', { skip: process.platform === 'win32' }, async t => {
  const { file, apply } = await fixture(t);
  await fs.rename(file, file + '.real');
  await fs.symlink(file + '.real', file);
  await assert.rejects(apply('follow'), { code: 'TOMOYO_FORMAT' });
  assert.equal(await fs.readFile(file + '.real', 'utf8'), desktop);
});
