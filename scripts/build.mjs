import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { magnoliaDay, magnoliaNight, wisteria, nocturne } from './palettes.mjs';
import { workbench } from './workbench.mjs';
import { syntax } from './syntax.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const { contributes } = JSON.parse(readFileSync(root + 'package.json', 'utf8'));
const zh = JSON.parse(readFileSync(root + 'package.nls.zh-cn.json', 'utf8'));
const json = data => JSON.stringify(data, null, 2) + '\n';
const palettes = { 'magnolia-day': magnoliaDay, 'magnolia-night': magnoliaNight, wisteria, nocturne };

export function outputs() {
  const results = {};
  for (const [name, palette] of Object.entries(palettes)) {
    const theme = contributes.themes.find(item => item.path === './themes/' + name + '.json');
    results['themes/' + name + '.json'] = json({
      $schema: 'vscode://schemas/color-theme',
      name: theme.id, type: palette.type,
      colors: workbench(palette), ...syntax(palette)
    });
    const shortName = zh['mode.' + name];
    results['config/' + shortName + '.json'] = json({
      'workbench.colorTheme': theme.id, 'tomoyoAtelier.background': 'follow'
    });
  }

  return results;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const folder of ['themes', 'config', 'dist']) mkdirSync(root + folder, { recursive: true });
  for (const [path, data] of Object.entries(outputs())) writeFileSync(root + path, data);
}
