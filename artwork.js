'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const manifest = require('./package.json');

const themes = manifest.contributes.themes.map(theme => ({
  id: theme.id,
  key: path.basename(theme.path, '.json'),
  selector: '.' + (manifest.publisher + '-' + manifest.name + '-' + theme.path.slice(2))
    .replace(/[^_a-zA-Z0-9-]/g, '-')
}));
const MODES = ['off', 'follow', ...themes.map(theme => theme.key)];
const START = '/* Tomoyo Atelier | begin ';
const END = '/* Tomoyo Atelier | end */';
const hash = data => createHash('sha256').update(data).digest('hex');
const invalid = () => { throw Object.assign(new Error('Unexpected stylesheet'), { code: 'TOMOYO_FORMAT' }); };

function stylesheet(appRoot) {
  if (!appRoot || !path.isAbsolute(appRoot)) invalid();
  return path.join(appRoot, 'out', 'vs', 'workbench', 'workbench.desktop.main.css');
}

// The four selectors are specific to this publisher, extension and theme path.
// Anchor the image to the complete editor, including the gutter and minimap.
// Only the moving text surface needs a CSS override. Both side surfaces use
// normal theme colors so opacity adjustments take effect without a restart.
async function render(mode) {
  if (!MODES.includes(mode)) invalid();
  if (mode === 'off') return '';
  const viewport = ' .part.editor .editor-instance > .monaco-editor > .overflow-guard';
  const all = '.monaco-workbench:is(' + themes.map(t => t.selector).join(',') + ')' + viewport;
  const rules = [
    all + ' > .monaco-scrollable-element.editor-scrollable > .lines-content.monaco-editor-background { background-color: transparent !important; }',
    all + '::before {',
    '  content: ""; position: absolute; right: 0; bottom: 0; pointer-events: none;',
    '  width: clamp(100%, 100vh, 120%); height: auto; max-height: 100%; aspect-ratio: 1672 / 941;',
    '  background-size: 100% auto; background-position: right bottom; background-repeat: no-repeat;',
    '  opacity: 0.16; mask-image: linear-gradient(to bottom, transparent, black 25%);',
    '}'
  ];
  for (const theme of themes) {
    if (mode !== 'follow' && theme.key !== mode) continue;
    const selector = mode === 'follow' ? '.monaco-workbench' + theme.selector + viewport : all;
    const bytes = await fs.readFile(path.join(__dirname, 'media', 'artwork', theme.key + '.webp'));
    if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') invalid();
    rules.push(selector + '::before { background-image: url("data:image/webp;base64,' + bytes.toString('base64') + '"); }');
  }
  const body = rules.join('\n');
  return '\n' + START + mode + ' ' + hash(body) + ' */\n' + body + '\n' + END + '\n';
}

// Recognize only intact Tomoyo blocks. Preserve every byte outside that block,
// including styles other tools added after Tomoyo was enabled.
function split(source) {
  const start = source.indexOf(START);
  const end = source.indexOf(END);
  if (start < 0 && end < 0) return { mode: 'off', base: source, block: '' };
  if (start < 1 || source[start - 1] !== '\n' || end <= start ||
      start !== source.lastIndexOf(START) || end !== source.lastIndexOf(END) ||
      source[end + END.length] !== '\n') invalid();
  const firstLine = source.indexOf('\n', start);
  const header = source.slice(start + START.length, firstLine);
  const match = /^([a-z-]+) ([0-9a-f]{64}) \*\/$/.exec(header);
  if (!match || !MODES.includes(match[1]) || match[1] === 'off' || source[end - 1] !== '\n') invalid();
  if (hash(source.slice(firstLine + 1, end - 1)) !== match[2]) invalid();
  const after = end + END.length + 1;
  return {
    mode: match[1],
    base: source.slice(0, start - 1) + source.slice(after),
    block: source.slice(start - 1, after)
  };
}

async function inspect(appRoot) {
  const file = stylesheet(appRoot);
  const info = await fs.lstat(file);
  if (!info.isFile() || info.nlink !== 1) invalid();
  const raw = await fs.readFile(file);
  const source = raw.toString('utf8');
  if (!Buffer.from(source).equals(raw) || !source.includes('.monaco-workbench') ||
      !source.includes('.monaco-editor')) invalid();
  return { file, source, ...split(source), permissions: info.mode & 0o777 };
}

// Run only after the user has confirmed this exact change in a modal dialog.
// The backup is a recovery copy. Normal removal never copies an old version of VS Code over a new one.
async function apply(appRoot, storage, expected, block) {
  const current = await inspect(appRoot);
  if (current.source !== expected.source || current.file !== expected.file) invalid();
  if (block === current.block) return false;
  if (!(current.permissions & 0o222)) throw Object.assign(new Error('Read-only'), { code: 'EACCES' });
  await fs.access(current.file, fs.constants.W_OK);
  await fs.mkdir(storage, { recursive: true });
  const backup = path.join(storage, 'workbench-' + hash(current.base) + '.css.backup');
  try {
    await fs.writeFile(backup, current.base, { flag: 'wx', mode: 0o600 });
  } catch (error) {
    if (error.code !== 'EEXIST' || (await fs.readFile(backup, 'utf8')) !== current.base) throw error;
  }
  const tmp = current.file + '.tomoyo-' + randomUUID() + '.tmp';
  const handle = await fs.open(tmp, 'wx', current.permissions);
  try {
    try {
      await handle.writeFile(current.base + block);
      await handle.sync();
    } finally {
      await handle.close();
    }
    if ((await fs.readFile(current.file, 'utf8')) !== current.source) invalid();
    await fs.rename(tmp, current.file);
    return true;
  } finally {
    await fs.unlink(tmp).catch(() => {});
  }
}

module.exports = { themes, MODES, stylesheet, render, split, inspect, apply };
