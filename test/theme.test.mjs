import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { outputs } from '../scripts/build.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url));
const json = file => JSON.parse(read(file));
const pkg = json('package.json');
const zh = json('package.nls.zh-cn.json');
const label = (entry, dictionary) => dictionary[entry.label.slice(1, -1)];

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const n = parseInt(pair, 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(fg, bg) {
  const a = luminance(fg), b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test('manifest, names and generated files stay in sync', () => {
  assert.equal(pkg.engines.vscode, '^1.95.1');
  assert.equal(pkg.license, 'MIT');
  assert.match(read('LICENSE').toString(), /MIT License/);
  assert.equal(pkg.contributes.themes.length, 4);
  assert.deepEqual(pkg.contributes.themes.map(t => label(t, zh)),
    ['淡紫木兰', '月夜木兰', '淡紫藤花', '月夜藤花'].map(name => '知世的手作室 · ' + name));
  assert.equal(new Set(pkg.contributes.themes.map(t => json(t.path).colors['editor.background'])).size, 4);
  for (const [path, expected] of Object.entries(outputs())) {
    assert.equal(read(path).toString(), expected, 'Run npm run build for ' + path);
  }
  for (const name of ['package.nls.json', 'package.nls.zh-cn.json', 'package.nls.zh-tw.json']) {
    const dictionary = json(name);
    assert.deepEqual(Object.keys(dictionary).sort(), Object.keys(zh).sort());
    for (const [, key] of JSON.stringify(pkg).matchAll(/%([a-zA-Z.-]+)%/g)) assert.ok(dictionary[key], key);
  }
});

for (const entry of pkg.contributes.themes) {
  const theme = json(entry.path);
  const colors = theme.colors;
  const paper = colors['editor.background'];
  const hex = /^#[0-9A-F]{6}([0-9A-F]{2})?$/i;
  test(label(entry, zh) + ' has a complete, valid palette', () => {
    assert.equal(theme.name, entry.id);
    assert.equal(entry.uiTheme, theme.type === 'light' ? 'vs' : 'vs-dark');
    for (const [key, value] of Object.entries(colors)) assert.match(value, hex, key);
    for (const name of ['editor.selectionBackground', 'editor.findMatchHighlightBackground', 'diffEditor.insertedTextBackground']) {
      assert.equal(colors[name].length, 9, name + ' should not obscure text');
    }
    assert.ok(theme.semanticHighlighting);
    for (const key of ['class', 'struct', 'property', 'method', 'function', 'parameter', 'macro', 'enumMember']) {
      assert.ok(theme.semanticTokenColors[key], key);
    }
    assert.equal(Object.keys(colors).filter(key => key.startsWith('terminal.ansi')).length, 16);
    for (const {scope} of theme.tokenColors) assert.ok(scope.length > 0 && scope.every(Boolean));
    if (theme.type === 'light') {
      assert.ok(Math.abs(luminance(paper) - luminance('#FFFCFD')) < 0.01, 'Companion editor brightness drift');
    }
  });

  test(label(entry, zh) + ' text contrasts with its normal background', () => {
    function check(fg, bg, name) {
      assert.match(fg, hex, name);
      assert.ok(contrast(fg, bg) >= 4.5, name + ' ' + fg + ' on ' + bg);
    }
    for (const {name, settings} of theme.tokenColors) {
      if (settings.foreground) check(settings.foreground, paper, name);
    }
    for (const [key, style] of Object.entries(theme.semanticTokenColors)) {
      const fg = typeof style === 'string' ? style : style.foreground;
      if (fg) check(fg, paper, key);
    }
    for (const [key, color] of Object.entries(colors)) {
      if (key.startsWith('terminal.ansi')) check(color, colors['terminal.background'], key);
    }
    for (const id of ['editor', 'terminal', 'sideBar', 'activityBar', 'button', 'badge', 'input', 'statusBar']) {
      check(colors[id + '.foreground'], colors[id + '.background'], id);
    }
    check(colors['tab.activeForeground'], colors['tab.activeBackground'], 'Active tab');
    check(colors['list.activeSelectionForeground'], colors['list.activeSelectionBackground'], 'Selected file');
  });
}

test('no additional views or required extensions, background requires opt-in', () => {
  assert.deepEqual(Object.keys(pkg.contributes), ['themes', 'commands', 'configuration']);
  for (const id of ['browser', 'dependencies', 'extensionDependencies', 'extensionPack']) {
    assert.equal(pkg[id], undefined, id);
  }
  const option = pkg.contributes.configuration.properties['tomoyoAtelier.background'];
  assert.equal(option.default, 'off');
  assert.equal(option.scope, 'machine');
  assert.deepEqual(option.enum.slice(2), pkg.contributes.themes.map(t => t.path.slice(9, -5)));
});

test('the extension icon is a square PNG', () => {
  const img = read(pkg.icon);
  assert.equal(img.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(img.readUInt32BE(16), img.readUInt32BE(20));
  assert.ok(img.readUInt32BE(16) >= 128);
});

test('standalone backgrounds stay in the lower right at 16% opacity', () => {
  for (const entry of pkg.contributes.themes) {
    const id = entry.path.split('/').pop().replace('.json', '');
    const preset = json('config/' + label(entry, zh).split(' · ')[1] + '.json');
    const img = read('backgrounds/' + id + '.png');
    const layer = preset['background.editor'];
    assert.equal(preset['workbench.colorTheme'], json(entry.path).name);
    assert.deepEqual(layer.images, [
      'https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v' + pkg.version + '/backgrounds/' + id + '.png'
    ]);
    assert.equal(layer.useFront, false);
    assert.equal(layer.style.opacity, 0.16);
    assert.equal(layer.style['background-position'], 'right bottom');
    assert.equal(layer.style['aspect-ratio'], img.readUInt32BE(16) + ' / ' + img.readUInt32BE(20));
  }
});
