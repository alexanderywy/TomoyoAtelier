import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { wisteria, nocturne } from './palettes.mjs';
import { workbench } from './workbench.mjs';
import { syntax } from './syntax.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const json = data => JSON.stringify(data, null, 2) + '\n';

export function outputs() {
  const results = {};
  for (const [name, palette] of Object.entries({ wisteria, nocturne })) {
    results['themes/' + name + '.json'] = json({
      $schema: 'vscode://schemas/color-theme',
      name: palette.name, type: palette.type,
      colors: workbench(palette), ...syntax(palette)
    });
  }

  return results;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const folder of ['themes', 'dist']) mkdirSync(root + folder, { recursive: true });
  for (const [path, data] of Object.entries(outputs())) writeFileSync(root + path, data);
}
