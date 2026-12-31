import {test} from 'node:test';
import assert from 'node:assert/strict';
import { setup } from '../extension.js';
import { themes } from '../artwork.js';

const option = 'tomoyoAtelier.background';
const color = 'workbench.colorTheme';

function fixture({ language = 'zh-cn', response = '启用背景', installed = 'off',
  pick = 0, input, previousColors, oldStyles = false, review = false,
  selected = 'Default Light Modern', old, manual, trusted = true, fail = false } = {}) {
  const settings = { [color]: selected, 'background.editor': manual ?? old?.last };
  if (previousColors) settings['workbench.colorCustomizations'] = previousColors;
  if (installed !== 'off') settings[option] = installed;
  const storage = new Map([['backgroundBackup', old]]);
  const commands = new Map();
  const prompts = [], notices = [], errors = [], applied = [], writes = [];
  let onChange, labels, inspected = 0;
  const config = {
    get: (key, fallback) => settings[key] ?? fallback,
    inspect: key => ({ globalValue: settings[key] }),
    update: async (key, value, target) => {
      assert.equal(target, 1);
      if (settings[key] === value) return;
      settings[key] = value;
      writes.push(key);
      onChange({ affectsConfiguration: id => id === key });
    }
  };
  const pending = setup({
    globalState: { get: (key, fallback) => storage.get(key) ?? fallback, update: async (k, v) => storage.set(k, v) },
    globalStorageUri: { fsPath: '/test/backup' },
    subscriptions: []
  }, {
    env: { language, appRoot: '/test/editor', version: '1.95.1' },
    ConfigurationTarget: { Global: 1 },
    commands: { registerCommand: (name, fn) => commands.set(name, fn) },
    workspace: {
      isTrusted: trusted,
      getConfiguration: () => config, onDidChangeConfiguration: fn => { onChange = fn; }
    },
    window: {
      showQuickPick: async items => { labels = items.map(item => item.label); return items[pick]; },
      showInputBox: async options => {
        assert.equal(options.validateInput('0'), undefined);
        assert.equal(options.validateInput('100'), undefined);
        for (const invalid of ['101', '1.5', '-1', '', 'NaN']) assert.ok(options.validateInput(invalid));
        return input;
      },
      showWarningMessage: async (...args) => { prompts.push(args); return response; },
      showInformationMessage: async (...args) => { notices.push(args); if (review) return args[1]; },
      showErrorMessage: message => errors.push(message)
    }
  }, {
    themes,
    inspect: async () => { inspected++; return { mode: installed, block: oldStyles ? 'v1.2.0' : installed, file: 'workbench.desktop.main.css' }; },
    render: async mode => mode,
    apply: async (root, dest, current, block) => {
      assert.equal(root, '/test/editor');
      assert.equal(dest, '/test/backup');
      assert.equal(current.mode, installed);
      if (fail) throw Object.assign(new Error('read-only'), { code: 'EACCES' });
      applied.push(block);
      installed = block;
    }
  });
  async function drain() {
    let p;
    do { p = pending(); await p; } while (p !== pending());
  }
  return { settings, prompts, notices, errors, applied, writes, drain,
    get labels() { return labels; }, get inspections() { return inspected; },
    select: async command => { await commands.get('tomoyoAtelier.' + command)(); await drain(); },
    change: async (key, value) => { await config.update(key, value, 1); await drain(); }
  };
}

test('other themes stay quiet, choosing Tomoyo only offers opt-in once', async () => {
  const env = fixture();
  await env.drain();
  assert.equal(env.inspections, 0);
  await env.change(color, themes[0].id);
  await env.change(color, themes[1].id);
  assert.equal(env.notices.length, 1);
  assert.equal(env.prompts.length, 0);
  assert.deepEqual(env.applied, []);
  assert.deepEqual(env.writes, [color, color]);
});

test('explicit approval installs once, then theme switches make no extra writes', async () => {
  const env = fixture();
  await env.select('choose');
  assert.equal(env.prompts.length, 1);
  assert.equal(env.prompts[0][1].modal, true);
  assert.match(env.prompts[0][1].detail, /安装似乎已损坏/);
  assert.deepEqual(env.applied, ['follow']);
  const reads = env.inspections;
  for (const {id} of themes) await env.change(color, id);
  await env.change(color, 'Default Light Modern');
  assert.equal(env.inspections, reads);
  assert.deepEqual(env.applied, ['follow']);
  assert.equal(env.settings[option], 'follow');
  assert.ok(!env.writes.includes('background.editor'));
  await env.select('enable');
  assert.equal(env.prompts.length, 1);
});

test('cancel keeps colors and reverts the settings dropdown', async () => {
  const env = fixture({ response: 'Cancel' });
  await env.select('choose');
  assert.equal(env.settings[color], themes[0].id);
  await env.change(option, 'nocturne');
  assert.equal(env.settings[option], 'off');
  assert.deepEqual(env.applied, []);
});

test('pin and removal are explicit and leave the palette alone', async () => {
  const pin = fixture({ installed: 'follow' });
  await pin.change(option, 'nocturne');
  assert.deepEqual(pin.applied, ['nocturne']);
  assert.equal(pin.settings[color], 'Default Light Modern');
  const remove = fixture({ installed: 'nocturne', response: '移除背景' });
  await remove.select('restore');
  assert.deepEqual(remove.applied, ['off']);
  assert.deepEqual(remove.writes, [option]);
});

test('restricted mode allows colors only, read-only installations fail safely', async () => {
  const env = fixture({ trusted: false });
  await env.select('choose');
  assert.deepEqual(env.writes, [color]);
  assert.equal(env.inspections, 0);
  const noWrite = fixture({ fail: true });
  await noWrite.change(option, 'follow');
  assert.equal(noWrite.settings[option], 'off');
  assert.match(noWrite.errors[0], /EACCES/);
});

test('localized choices map to the same theme and style in each locale', async () => {
  for (const [language, response, names] of [
    ['zh-cn', '启用背景', ['淡紫木兰', '月夜木兰', '淡紫藤花', '月夜藤花']],
    ['zh-tw', '啟用背景', ['淡紫木蘭', '月夜木蘭', '淡紫藤花', '月夜藤花']],
    ['en', 'Apply Backgrounds', ['Magnolia Day', 'Magnolia Night', 'Wisteria Day', 'Wisteria Night']],
    ['de', 'Apply Backgrounds', ['Magnolia Day', 'Magnolia Night', 'Wisteria Day', 'Wisteria Night']]
  ]) {
    const env = fixture({ language, response });
    await env.select('choose');
    assert.deepEqual(env.labels, names);
    assert.equal(env.settings[color], 'Tomoyo Atelier · Magnolia Day');
    assert.deepEqual(env.applied, ['follow']);
  }
});

test('1.1 migration restores a managed value after consent and respects manual changes', async () => {
  const old = { last: { images: ['file:///previous.png'] }, original: { images: ['file:///user.png'] } };
  const managed = fixture({ old });
  await managed.select('enable');
  assert.match(managed.prompts[0][1].detail, /background.editor/);
  assert.deepEqual(managed.settings['background.editor'], old.original);
  const edited = fixture({ old, manual: { images: [] } });
  await edited.select('enable');
  assert.ok(!edited.writes.includes('background.editor'));
  const canceled = fixture({ old, response: 'Cancel' });
  await canceled.select('enable');
  assert.deepEqual(canceled.writes, []);
});

test('transparency edits only the selected surface in the four Tomoyo scopes', async () => {
  const key = 'workbench.colorCustomizations';
  const first = '[' + themes[0].id + ']';
  const previous = {
    'editor.background': '#332244',
    '[Other]': { 'minimap.background': '#345678' },
    [first]: { 'minimap.background': '#abc8', 'editorGutter.background': '#DDEEFFFF', 'editor.foreground': '#233445' }
  };
  const env = fixture({ previousColors: structuredClone(previous), pick: 2, input: '80' });
  await env.select('transparency');
  const result = env.settings[key];
  assert.deepEqual(env.writes, [key]);
  assert.deepEqual(env.applied, []);
  assert.equal(env.inspections, 0);
  assert.equal(result['editor.background'], previous['editor.background']);
  assert.deepEqual(result['[Other]'], previous['[Other]']);
  assert.deepEqual(result[first], { ...previous[first], 'minimap.background': '#aabbcc33' });
  for (const {id} of themes.slice(1)) {
    const colors = result['[' + id + ']'];
    assert.deepEqual(Object.keys(colors), ['minimap.background']);
    assert.match(colors['minimap.background'], /^#[0-9a-f]{6}33$/i);
  }
});

test('adjusting either side or both supports clear and solid fills, including cancellation', async () => {
  for (const [pick, input] of [[0, '0'], [1, '100']]) {
    const env = fixture({ pick, input, language: 'en' });
    await env.select('transparency');
    for (const {id} of themes) {
      const row = env.settings['workbench.colorCustomizations']['[' + id + ']'];
      assert.ok(row['editorGutter.background'].endsWith(pick === 0 ? 'FF' : '00'));
      if (pick === 0) assert.ok(row['minimap.background'].endsWith('FF'));
      else assert.equal(row['minimap.background'], undefined);
    }
  }
  for (const opts of [{ pick: -1 }, { input: undefined }, { input: '-100' }, { input: '120' }]) {
    const env = fixture(opts);
    await env.select('transparency');
    assert.deepEqual(env.writes, []);
  }
});

test('upgrading artwork offers a refresh, preserves a pinned image and still needs confirmation', async () => {
  const options = { selected: themes[0].id, installed: 'nocturne', oldStyles: true };
  const untouched = fixture(options);
  await untouched.drain();
  assert.equal(untouched.notices.length, 1);
  assert.deepEqual(untouched.applied, []);
  const canceled = fixture({ ...options, review: true, response: 'Cancel' });
  await canceled.drain();
  assert.deepEqual(canceled.applied, []);
  const approved = fixture({ ...options, review: true });
  await approved.drain();
  assert.deepEqual(approved.applied, ['nocturne']);
});
