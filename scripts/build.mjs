import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { magnoliaDay, magnoliaNight, wisteria, nocturne } from './palettes.mjs';
import { workbench } from './workbench.mjs';
import { syntax } from './syntax.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const { version, contributes } = JSON.parse(readFileSync(root + 'package.json', 'utf8'));
const zh = JSON.parse(readFileSync(root + 'package.nls.zh-cn.json', 'utf8'));
const json = data => JSON.stringify(data, null, 2) + '\n';
const palettes = { 'magnolia-day': magnoliaDay, 'magnolia-night': magnoliaNight, wisteria, nocturne };

function preset(id, label) {
  const image = readFileSync(root + 'backgrounds/' + id + '.png');
  const size = image.readUInt32BE(16) + ' / ' + image.readUInt32BE(20);
  return {
    'workbench.colorTheme': label,
    'background.editor': {
      useFront: false,
      style: {
        right: '0', bottom: '0', top: 'auto', left: 'auto',
        width: 'clamp(100%, 100vh, 120%)', height: 'auto', 'max-height': '100%',
        'aspect-ratio': size, 'background-size': '100% auto',
        'background-position': 'right bottom', 'background-repeat': 'no-repeat',
        'mask-image': 'linear-gradient(to bottom, transparent, black 25%)', opacity: 0.16
      },
      images: ['https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v' + version + '/backgrounds/' + id + '.png'],
      interval: 0, random: false
    }
  };
}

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
    results['config/' + shortName + '.json'] = json(preset(name, theme.id));
  }

  return results;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const folder of ['themes', 'config', 'dist']) mkdirSync(root + folder, { recursive: true });
  for (const [path, data] of Object.entries(outputs())) writeFileSync(root + path, data);
}
