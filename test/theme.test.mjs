import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { outputs } from '../scripts/build.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url));
const json = file => JSON.parse(read(file));
const pkg = json('package.json');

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
  assert.equal(pkg.contributes.themes.length, 2);
  for (const [path, expected] of Object.entries(outputs())) {
    assert.equal(read(path).toString(), expected, 'Run npm run build for ' + path);
  }
  for (const name of ['package.nls.json', 'package.nls.zh-cn.json']) {
    const dictionary = json(name);
    for (const [, key] of JSON.stringify(pkg).matchAll(/%([a-zA-Z]+)%/g)) assert.ok(dictionary[key], key);
  }
});

for (const entry of pkg.contributes.themes) {
  const theme = json(entry.path);
  const colors = theme.colors;
  const paper = colors['editor.background'];
  const hex = /^#[0-9A-F]{6}([0-9A-F]{2})?$/i;
  test(entry.label + ' has a complete, valid palette', () => {
    assert.equal(theme.name, entry.label);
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

  test(entry.label + ' text contrasts with its normal background', () => {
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

test('only color themes, with no activation, views, commands or dependencies', () => {
  assert.deepEqual(Object.keys(pkg.contributes), ['themes']);
  for (const id of ['main', 'browser', 'activationEvents', 'dependencies', 'extensionDependencies', 'extensionPack']) {
    assert.equal(pkg[id], undefined, id);
  }
});

test('the extension icon is a square PNG', () => {
  const img = read(pkg.icon);
  assert.equal(img.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(img.readUInt32BE(16), img.readUInt32BE(20));
  assert.ok(img.readUInt32BE(16) >= 128);
});

test('standalone backgrounds stay in the lower right at 16% opacity', () => {
  const pairings = {
    'magnolia-day': 'wisteria', 'magnolia-night': 'nocturne',
    wisteria: 'wisteria', nocturne: 'nocturne'
  };
  for (const [id, theme] of Object.entries(pairings)) {
    const preset = json('backgrounds/' + id + '.settings.json');
    const img = read('backgrounds/' + id + '.png');
    const layer = preset['background.editor'];
    assert.equal(preset['workbench.colorTheme'], json('themes/' + theme + '.json').name);
    assert.deepEqual(layer.images, [
      'https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v' + pkg.version + '/backgrounds/' + id + '.png'
    ]);
    assert.equal(layer.useFront, false);
    assert.equal(layer.style.opacity, 0.16);
    assert.equal(layer.style['background-position'], 'right bottom');
    assert.equal(layer.style['aspect-ratio'], img.readUInt32BE(16) + ' / ' + img.readUInt32BE(20));
  }
});
