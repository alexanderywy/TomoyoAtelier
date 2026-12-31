# Tomoyo Atelier · 知世的手作室

[下载安装包 · Download VSIX](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.0.1/tomoyo-atelier-1.0.1.vsix)　·　[可选背景 · Optional artwork](https://github.com/alexanderywy/TomoyoAtelier/tree/main/backgrounds)　·　[MIT](LICENSE)

两套低饱和的 VS Code 配色，支持 **VS Code 1.95.1** 及以上版本。插件只提供颜色主题，保留现有侧栏、文件图标、字体和快捷键。

**Wisteria · 藤花日光** 适合与 CLion 的 [Sakura Blossom](https://github.com/alexanderywy/SakuraBlossom) 并排使用。编辑区以奶白衬淡藤紫，灰玫瑰标出关键字，藤紫区分函数，靛蓝标记类型，青绿留给字符串。

![Wisteria in VS Code 1.95.1 with a C++ example](docs/wisteria.png)

**Nocturne · 蓝调夜曲** 把纸面换成深蓝紫，沿用相同的语法配色分工。两套主题都包含 TextMate、语义高亮、终端 ANSI 16 色、调试和 Git 差异配色。

![Nocturne in VS Code 1.95.1 with the same C++ example](docs/nocturne.png)

## 安装

1. 下载 [VSIX](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.0.1/tomoyo-atelier-1.0.1.vsix)。在 VS Code 的扩展面板打开右上角的 **…**，选择 **从 VSIX 安装**。
2. 用 `⌘K ⌘T`（macOS）或 `Ctrl+K Ctrl+T`（Windows / Linux）打开颜色主题选择器。
3. 选 **Tomoyo Atelier · Wisteria** 或 **Tomoyo Atelier · Nocturne**。

喜欢蕾丝蝴蝶结和花朵印花，可以另外查看[木兰与紫藤背景包](https://github.com/alexanderywy/TomoyoAtelier/tree/main/backgrounds)，每种花都有日夜两版。VS Code 原生主题仅控制配色。背景预设将图案放在右下角，不透明度为 16%，显示它需要额外的背景支持。

## Installation

Tomoyo Atelier pairs a pearl-white editor and lavender sidebars with a muted blue-violet night theme. Both work with VS Code 1.95.1 and later. The extension contributes only color themes and has no runtime code or dependencies.

Download the [VSIX](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.0.1/tomoyo-atelier-1.0.1.vsix), open **Extensions → … → Install from VSIX…**, then select **Tomoyo Atelier · Wisteria** or **Tomoyo Atelier · Nocturne** in **Preferences → Color Theme**.

The [optional lace-trimmed backgrounds](https://github.com/alexanderywy/TomoyoAtelier/tree/main/backgrounds) come in magnolia and wisteria designs for both palettes. The VSIX does not add an image to the editor.

## Development

Use Node.js 22 or later. Edit the palettes in [scripts/palettes.mjs](scripts/palettes.mjs), UI roles in [scripts/workbench.mjs](scripts/workbench.mjs) and highlighting rules in [scripts/syntax.mjs](scripts/syntax.mjs). Commit both generated files under `themes/` with any changes.

```sh
npm run build
npm test
npm run package
```

The first two commands run offline. Packaging uses the pinned VS Code packaging tool through `npx` and writes the VSIX to `dist/`. The previews show C++ in VS Code 1.95.1 on macOS. Language extensions may assign additional semantic tokens.

## License

[MIT](LICENSE) © 2026 Tomoyo Atelier contributors.
