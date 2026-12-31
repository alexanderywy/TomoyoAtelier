'use strict';

// The native themes don't need the extension host. Only the optional background
// integration uses the settings API. It never edits application or workspace files.
const { isDeepStrictEqual: equal } = require('node:util');
const { basename } = require('node:path');
const { contributes } = require('./package.json');
const OFF = 'off';
const FOLLOW = 'follow';
const SETTING = 'tomoyoAtelier.background';
const RENDERER = 'shalldie.background';
const KEY = 'backgroundBackup';
const presets = require('./package.nls.zh-cn.json');

function messages(language) {
  const locale = language.toLowerCase();
  if (locale === 'zh-tw' || locale === 'zh-hk' || locale.startsWith('zh-hant')) {
    return require('./package.nls.zh-tw.json');
  }
  return locale.startsWith('zh') ? presets : require('./package.nls.json');
}

function setup(context, vscode) {
  const { window, workspace, commands, extensions, Uri, ConfigurationTarget } = vscode;
  const t = messages(vscode.env.language);
  const themes = contributes.themes.map(({ id, path }) => {
    const key = basename(path, '.json');
    return { key, theme: id, label: t['mode.' + key], description: t['hint.' + key] };
  });
  const config = () => workspace.getConfiguration();
  const set = (key, value) => config().update(key, value, ConfigurationTarget.Global);
  const mode = () => config().get(SETTING, OFF);
  const setMode = value => set(SETTING, value);
  const layer = () => config().inspect('background.editor') || {};
  const saved = () => context.globalState.get(KEY);
  const save = value => context.globalState.update(KEY, value);
  const blocked = () => layer().workspaceValue !== undefined || layer().workspaceFolderValue !== undefined;

  function localLayer(theme) {
    const filename = presets['mode.' + theme.key];
    const { 'background.editor': preset } = require('./config/' + filename + '.json');
    const image = Uri.joinPath(context.extensionUri, 'backgrounds', theme.key + '.png');
    return { ...preset, images: [image.toString()] };
  }

  async function confirm(theme) {
    if (!extensions.getExtension(RENDERER)) {
      const actions = theme ? [t.view, t.colorOnly] : [t.view];
      const choice = await window.showWarningMessage(t.missing, {
        modal: true, detail: t.warning + ' ' + t.version
      }, ...actions);
      if (choice === t.view) await commands.executeCommand('workbench.extensions.search', '@id:' + RENDERER);
      if (theme && choice === t.colorOnly) await set('workbench.colorTheme', theme.theme);
      return false;
    }
    if (blocked() || config().get('background.enabled') === false) {
      await window.showWarningMessage(t.blocked);
      return false;
    }
    if (saved() && equal(layer().globalValue, saved().last)) return true;
    const result = await window.showWarningMessage(t.enableQuestion, {
      modal: true, detail: t.warning + ' ' + t.enableDetail
    }, t.enable);
    if (result !== t.enable) return false;
    const original = layer().globalValue;
    await save({ original, last: original });
    return true;
  }

  // Only restore a value we still own. Never overwrite a later manual change.
  async function sync() {
    const state = saved();
    if (!state) return;
    const selection = mode();
    const current = layer().globalValue;
    if (!equal(current, state.last)) {
      await save(undefined);
      if (selection !== OFF) await setMode(OFF);
      window.showInformationMessage(t.manual);
      return;
    }
    if (selection !== OFF && (!extensions.getExtension(RENDERER) || blocked())) return;
    const theme = selection === FOLLOW
      ? themes.find(item => item.theme === config().get('workbench.colorTheme'))
      : themes.find(item => item.key === selection);
    const next = theme ? localLayer(theme) : state.original;
    if (!equal(current, next)) {
      await set('background.editor', next);
      await save({ original: state.original, last: next });
    }
    if (selection === OFF) await save(undefined);
  }

  // VS Code may emit several configuration events for one selection.
  let pending = Promise.resolve();
  function run(action) {
    pending = pending.then(action).catch(error => {
      window.showErrorMessage(t.failed + ' ' + error.message);
    });
    return pending;
  }

  async function choose() {
    const theme = await window.showQuickPick(themes, {
      title: t.atelier, placeHolder: t.placeholder
    });
    if (!theme || !await confirm(theme)) return;
    await set('workbench.colorTheme', theme.theme);
    await setMode(FOLLOW);
    await sync();
  }

  async function restore() {
    await setMode(OFF);
    await sync();
  }

  async function changeMode() {
    if (mode() !== OFF && !await confirm()) await setMode(OFF);
    await sync();
  }

  context.subscriptions.push(
    commands.registerCommand('tomoyoAtelier.choose', () => run(choose)),
    commands.registerCommand('tomoyoAtelier.restore', () => run(restore)),
    workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration(SETTING)) {
        run(changeMode);
      } else if (saved() && (event.affectsConfiguration('background.editor') ||
        (mode() === FOLLOW && event.affectsConfiguration('workbench.colorTheme')))) {
        run(sync);
      }
    })
  );
  // No settings are changed on first install. A saved backup records prior consent.
  if (saved()) run(sync);
  else if (mode() !== OFF) run(changeMode);
  return () => pending;
}

exports.activate = context => { setup(context, require('vscode')); };
exports.setup = setup;
