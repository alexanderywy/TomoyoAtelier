import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setup } from '../extension.js';

const option = 'tomoyoAtelier.background';
const layer = 'background.editor';
const color = 'workbench.colorTheme';
const previous = { images: ['file:///previous.png'], style: { opacity: 0.23 } };

// Simulate VS Code's global vs. workspace settings and event ordering.
function environment({ language = 'zh-cn', installed = true, answer = '启用背景', original, project } = {}) {
  const values = { [color]: 'Original', [layer]: original };
  const commands = new Map(), state = new Map(), changes = [], prompts = [], errors = [];
  let onChange, labels;
  async function update(key, value, target) {
    assert.equal(target, 1);
    if (values[key] === value) return;
    changes.push(key);
    values[key] = value;
    onChange({ affectsConfiguration: name => name === key });
  }
  const settled = setup({
    globalState: { get: key => state.get(key), update: async (key, value) => state.set(key, value) },
    subscriptions: [], extensionUri: 'file:///My%20Extensions/tomoyo'
  }, {
    env: { language },
    Uri: { joinPath: (...parts) => parts.join('/') },
    ConfigurationTarget: { Global: 1 },
    commands: {
      registerCommand: (name, fn) => commands.set(name, fn),
      executeCommand: (...args) => prompts.push(args)
    },
    workspace: {
      onDidChangeConfiguration: fn => { onChange = fn; },
      getConfiguration: () => ({
        get: (key, fallback) => values[key] ?? fallback,
        inspect: key => ({ globalValue: values[key], workspaceValue: project }),
        update
      })
    },
    extensions: { getExtension: id => installed && id === 'shalldie.background' },
    window: {
      showQuickPick: async items => { labels = items.map(item => item.label); return items[0]; },
      showWarningMessage: async (...args) => { prompts.push(args); return answer; },
      showInformationMessage: () => {},
      showErrorMessage: message => errors.push(message)
    }
  });
  async function drain() {
    let promise;
    do { promise = settled(); await promise; } while (promise !== settled());
    assert.deepEqual(errors, []);
  }
  return {
    values, changes, prompts, drain, get labels() { return labels; },
    select: async name => { await commands.get('tomoyoAtelier.' + name)(); await drain(); },
    change: async (name, value) => { await update(name, value, 1); await drain(); }
  };
}

test('initial activation, selecting a color and canceling make no background changes', async () => {
  const env = environment({ answer: 'Cancel', original: previous });
  await env.drain();
  assert.deepEqual(env.changes, []);
  await env.change(color, 'Tomoyo Atelier · Magnolia Day');
  await env.select('choose');
  assert.deepEqual(env.changes, [color]);
  assert.deepEqual(env.values[layer], previous);
});

test('missing renderer offers a color-only choice or a Marketplace search', async () => {
  const env = environment({ installed: false, answer: '仅应用配色' });
  await env.select('choose');
  assert.equal(env.values[color], 'Tomoyo Atelier · Magnolia Day');
  assert.deepEqual(env.changes, [color]);
  const lookup = environment({ installed: false, answer: '查看扩展' });
  await lookup.select('choose');
  assert.deepEqual(lookup.changes, []);
  assert.deepEqual(lookup.prompts.at(-1), ['workbench.extensions.search', '@id:shalldie.background']);
});

test('opt-in switches local illustrations and restores previous settings outside the theme', async () => {
  const env = environment({ original: previous });
  await env.select('choose');
  assert.equal(env.values[option], 'follow');
  assert.deepEqual(env.values[layer].images, ['file:///My%20Extensions/tomoyo/backgrounds/magnolia-day.png']);
  for (const [name, id] of [['Magnolia Night', 'magnolia-night'], ['Wisteria', 'wisteria'], ['Nocturne', 'nocturne']]) {
    await env.change(color, 'Tomoyo Atelier · ' + name);
    assert.ok(env.values[layer].images[0].endsWith('/' + id + '.png'));
    assert.equal(env.values[layer].style.opacity, 0.16);
  }
  await env.change(color, 'Original');
  assert.deepEqual(env.values[layer], previous);
  await env.change(color, 'Tomoyo Atelier · Magnolia Day');
  await env.select('restore');
  assert.equal(env.values[option], 'off');
  assert.deepEqual(env.values[layer], previous);
  assert.equal(env.prompts.length, 1);
});

test('settings can pin an image without changing colors and restore a missing key', async () => {
  const env = environment();
  await env.change(option, 'nocturne');
  assert.equal(env.values[color], 'Original');
  await env.change(color, 'Tomoyo Atelier · Magnolia Night');
  assert.ok(env.values[layer].images[0].endsWith('/nocturne.png'));
  await env.change(option, 'off');
  assert.equal(env.values[layer], undefined);
});

test('manual image edits and workspace overrides take priority', async () => {
  const env = environment();
  await env.select('choose');
  await env.change(layer, previous);
  assert.equal(env.values[option], 'off');
  await env.change(color, 'Tomoyo Atelier · Magnolia Night');
  await env.select('restore');
  assert.deepEqual(env.values[layer], previous);
  const scoped = environment({ project: previous });
  await scoped.select('choose');
  assert.deepEqual(scoped.changes, []);
});

test('localized labels resolve to the same theme ID and artwork in every language', async () => {
  for (const [language, answer, names] of [
    ['zh-cn', '启用背景', ['淡紫木兰', '月夜木兰', '淡紫藤花', '月夜藤花']],
    ['zh-tw', '啟用背景', ['淡紫木蘭', '月夜木蘭', '淡紫藤花', '月夜藤花']],
    ['en', 'Enable Background', ['Magnolia Day', 'Magnolia Night', 'Wisteria Day', 'Wisteria Night']],
    ['de', 'Enable Background', ['Magnolia Day', 'Magnolia Night', 'Wisteria Day', 'Wisteria Night']]
  ]) {
    const env = environment({ language, answer });
    await env.select('choose');
    assert.deepEqual(env.labels, names);
    assert.equal(env.values[color], 'Tomoyo Atelier · Magnolia Day');
    assert.equal(env.values[option], 'follow');
    assert.ok(env.values[layer].images[0].endsWith('/magnolia-day.png'));
  }
});
