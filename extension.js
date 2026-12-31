'use strict';

const { isDeepStrictEqual } = require('node:util');
const artwork = require('./artwork');
const OPTION = 'tomoyoAtelier.background';
const OLD_BACKUP = 'backgroundBackup';
const HINT = 'builtInBackgroundOffer';
const COLORS = 'workbench.colorCustomizations';
const GUTTER = 'editorGutter.background';
const MINIMAP = 'minimap.background';

// Keep the RGB components of an existing custom fill (including shorthand).
// Using the theme paper for new fills also keeps minimap glyph smoothing correct.
function rgb(color, paper) {
  if (/^#[\da-f]{6}([\da-f]{2})?$/i.test(color)) return color.slice(0, 7);
  if (/^#[\da-f]{3,4}$/i.test(color)) return '#' + [...color.slice(1, 4)].map(c => c + c).join('');
  return paper;
}

function messages(language) {
  const locale = language.toLowerCase();
  if (locale === 'zh-tw' || locale === 'zh-hk' || locale.startsWith('zh-hant')) {
    return require('./package.nls.zh-tw.json');
  }
  return locale.startsWith('zh') ? require('./package.nls.zh-cn.json') : require('./package.nls.json');
}

function setup(context, vscode, art = artwork) {
  const { window, workspace, commands, env, ConfigurationTarget } = vscode;
  const t = messages(env.language);
  const state = context.globalState;
  const offerKey = env.appRoot + '/' + env.version + '/' + require('./package.json').version;
  const config = () => workspace.getConfiguration();
  const update = (key, value) => config().update(key, value, ConfigurationTarget.Global);
  const currentMode = () => config().get(OPTION, 'off');
  const isTomoyo = () => art.themes.some(theme => theme.id === config().get('workbench.colorTheme'));
  const items = art.themes.map(theme => ({
    ...theme, label: t['mode.' + theme.key], description: t['hint.' + theme.key]
  }));

  let pending = Promise.resolve();
  let settingMode = false;
  let offered = false;
  const report = error => {
    const reason = ['EROFS', 'EACCES', 'EPERM'].includes(error.code) ? t.readOnly : t.unavailable;
    window.showErrorMessage(t.failed + ' ' + reason + ' (' + (error.code || error.message) + ')');
  };
  const run = action => {
    pending = pending.then(action).catch(report);
    return pending;
  };
  async function remember(value) {
    if (currentMode() === value) return;
    settingMode = true;
    try { await update(OPTION, value); } finally { settingMode = false; }
  }

  // Optional migration for 1.1.0. Only restore the old setting if it is
  // still exactly the value this extension last wrote and the user agrees.
  function legacy() {
    const backup = state.get(OLD_BACKUP);
    return backup && isDeepStrictEqual(config().inspect('background.editor')?.globalValue, backup.last)
      ? backup : undefined;
  }

  async function configure(mode, fromSettings = false) {
    if (workspace.isTrusted === false) {
      window.showInformationMessage(t.restricted);
      return;
    }
    let previous = state.get('lastMode', 'off');
    try {
      const current = await art.inspect(env.appRoot);
      previous = current.mode;
      const next = await art.render(mode);
      const changed = current.block !== next;
      const old = legacy();
      if (changed || old) {
        const removing = mode === 'off';
        const confirm = removing ? t.remove : t.enable;
        const details = changed ? [removing ? t.removeDetail : t.enableDetail, current.file] : [];
        if (old) details.push(t.migrate);
        const reply = await window.showWarningMessage(removing ? t.removeQuestion : t.enableQuestion,
          { modal: true, detail: details.join('\n\n') }, confirm);
        if (reply !== confirm) {
          if (fromSettings) await remember(previous);
          return;
        }
        if (changed) {
          await art.apply(env.appRoot, context.globalStorageUri.fsPath, current, next);
          previous = mode;
        }
        if (old && legacy()) {
          await update('background.editor', old.original);
          await state.update(OLD_BACKUP, undefined);
        }
      }
      await state.update('lastMode', mode);
      await state.update(HINT, mode === 'off' ? true : offerKey);
      await remember(mode);
      if (changed) window.showInformationMessage(t.restart);
    } catch (error) {
      if (fromSettings) await remember(previous);
      throw error;
    }
  }

  async function choose() {
    const item = await window.showQuickPick(items, { title: t.atelier, placeHolder: t.placeholder });
    if (!item) return;
    offered = true;
    await update('workbench.colorTheme', item.id);
    await configure('follow');
  }

  // VS Code redraws the gutter and minimap on color changes, without touching
  // the installed stylesheet. Never fade the full panels or their foregrounds.
  async function transparency() {
    const target = await window.showQuickPick([
      { label: t.both, keys: [GUTTER, MINIMAP] },
      { label: t.gutter, keys: [GUTTER] },
      { label: t.minimap, keys: [MINIMAP] }
    ], { title: t.transparency, placeHolder: t.pickSurface });
    if (!target) return;
    const read = () => config().inspect(COLORS)?.globalValue ?? {};
    const before = read();
    const levels = new Set();
    for (const { id } of art.themes) {
      for (const key of target.keys) {
        const color = before['[' + id + ']']?.[key] ?? before[key];
        const alpha = /^#[\da-f]{8}$/i.test(color) ? color.slice(7)
          : /^#[\da-f]{4}$/i.test(color) ? color[4].repeat(2) : color ? 'ff' : '00';
        levels.add(Math.round(100 - parseInt(alpha, 16) * 100 / 255));
      }
    }
    const valid = s => /^\d{1,3}$/.test(s.trim()) && Number(s) <= 100;
    const entry = await window.showInputBox({
      title: t.transparency + ' · ' + target.label,
      prompt: t.transparencyPrompt,
      value: levels.size === 1 ? String([...levels][0]) : '',
      placeHolder: t.percentage,
      validateInput: s => valid(s) ? undefined : t.percentage
    });
    if (entry === undefined || !valid(entry)) return;
    const alpha = Math.round((100 - Number(entry)) * 255 / 100).toString(16).padStart(2, '0').toUpperCase();
    // Read again after the prompt to retain edits made while it was open.
    const original = read();
    const colors = { ...original };
    for (const { id, key } of art.themes) {
      const scope = '[' + id + ']';
      const paper = require('./themes/' + key + '.json').colors['editor.background'];
      const scoped = { ...colors[scope] };
      for (const token of target.keys) {
        scoped[token] = rgb(scoped[token] ?? colors[token], paper) + alpha;
      }
      colors[scope] = scoped;
    }
    if (!isDeepStrictEqual(colors, original)) await update(COLORS, colors);
  }

  // The stylesheet matches the active theme in each window independently.
  // Changing themes (including previews) requires no disk or settings writes.
  async function offer() {
    if (offered || workspace.isTrusted === false || !isTomoyo()) return;
    offered = true;
    const requested = currentMode();
    if (requested === 'off' && (state.get(HINT) || config().inspect(OPTION)?.globalValue === 'off')) return;
    if (state.get(HINT) === offerKey) return;
    const current = await art.inspect(env.appRoot);
    const upgrading = current.mode !== 'off';
    await state.update(HINT, offerKey);
    if (upgrading && current.block === await art.render(current.mode)) return;
    const mode = upgrading ? current.mode : requested === 'off' ? 'follow' : requested;
    window.showInformationMessage(upgrading ? t.refresh : t.invite, t.review, upgrading ? t.later : t.colorOnly).then(choice => {
      if (choice === t.review) run(() => configure(mode));
    }).catch(report);
  }

  context.subscriptions.push(
    commands.registerCommand('tomoyoAtelier.choose', () => run(choose)),
    commands.registerCommand('tomoyoAtelier.enable', () => run(() => configure('follow'))),
    commands.registerCommand('tomoyoAtelier.transparency', transparency),
    commands.registerCommand('tomoyoAtelier.restore', () => run(() => configure('off'))),
    workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration(OPTION) && !settingMode) {
        const requested = currentMode();
        run(() => configure(requested, true));
      } else if (event.affectsConfiguration('workbench.colorTheme') && !offered) {
        run(offer);
      }
    })
  );
  run(offer);
  return () => pending;
}

exports.activate = context => { setup(context, require('vscode')); };
exports.setup = setup;
