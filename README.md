# 知世的手作室 · Tomoyo Atelier

[下载 1.1.0 安装包](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.1.0/tomoyo-atelier-1.1.0.vsix)　·　[四套插画预览](https://github.com/alexanderywy/TomoyoAtelier/tree/main/backgrounds)　·　[MIT](LICENSE)

一个 VS Code 主题扩展，包含四套配色和四张本地插画，支持桌面版 **VS Code 1.95.1** 及以上版本。主题名称、命令和背景选项跟随 VS Code 的显示语言，支持简体中文、繁体中文和英文。没有额外侧栏。安装后默认只改配色，显示插画需要另外启用 [background](https://marketplace.visualstudio.com/items?itemName=shalldie.background)。

| 花纹 | 浅色 | 深色 |
| --- | --- | --- |
| 木兰、樱花刺绣 | [淡紫木兰](docs/magnolia-day-background.png) · 奶白与暖紫 | [月夜木兰](docs/magnolia-night-background.png) · 暮紫与藕粉 |
| 垂藤、蕾丝缎带 | [淡紫藤花](docs/wisteria-background.png) · 珍珠白与淡藤紫 | [月夜藤花](docs/nocturne-background.png) · 雾蓝与冷紫 |

和 CLion 的 [Sakura Blossom](https://github.com/alexanderywy/SakuraBlossom) 并排时，推荐先试「淡紫木兰」。右下角的摄像机、线轴和蕾丝在文字下方，插画不透明度为 16%。

![淡紫木兰，已启用可选背景，实拍于 VS Code 1.95.1](docs/magnolia-day-background.png)

## 安装与切换

1. 下载 [Tomoyo Atelier 1.1.0.vsix](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.1.0/tomoyo-atelier-1.1.0.vsix)。在扩展面板右上角打开 **… → 从 VSIX 安装**，然后按提示重新加载。
2. 按 `⌘K ⌘T`（macOS）或 `Ctrl+K Ctrl+T`（Windows / Linux），搜索 **知世**。四套配色都可独立使用。
3. 从 1.0.x 升级时，原来的 Wisteria 对应「淡紫藤花」，Nocturne 对应「月夜藤花」。切换显示语言后按 VS Code 提示重启，配色和背景选择会保留。设置文件沿用固定的英文标识，方便跨语言使用。1.95.1 设置页的小标题也会显示为 **Tomoyo Atelier: Background**。

## 显示背景插画

[VS Code 原生主题](https://code.visualstudio.com/api/references/theme-color)提供颜色。插画由第三方扩展 **shalldie.background** 显示。它会[修改 VS Code 安装文件](https://github.com/shalldie/vscode-background/blob/v2.0.3/docs/common-issues.md)，可能触发完整性警告。知世不会自动安装它。

1. 按 `F1`，搜索 **选择主题和背景**，选中喜欢的搭配。缺少背景扩展时可点 **查看扩展**。在 VS Code 1.95.1 上，已实测 [background 2.0.3](https://github.com/shalldie/vscode-background/tree/v2.0.3)。可从扩展的齿轮菜单选择[安装其他版本](https://code.visualstudio.com/docs/configure/extensions/extension-marketplace#_install-a-specific-version-of-an-extension)。
2. 启用 background 后再运行一次 **选择主题和背景**，确认 **启用背景**。按 background 的提示点击 **Update and restart**（更新并重启）。日后切换配色时，若再次看到该提示，请点击以刷新插画。
3. 想固定某张图时，在设置中搜索 `@ext:alexanderywy.tomoyo-atelier`，在「知世的手作室」的「背景插画」下拉框选择花纹。选择「跟随颜色主题」可重新联动。

![四套中文搭配](docs/choose.png)

运行 **恢复原背景** 可还原启用前的 `background.editor`。请在卸载知世前执行此命令。如果还想移除第三方扩展对编辑器的改动，另请按照 [background 的卸载步骤](https://github.com/shalldie/vscode-background/blob/v2.0.3/docs/common-issues.md#how-to-uninstall)操作。

## Installation

Install the [VSIX](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.1.0/tomoyo-atelier-1.1.0.vsix) in desktop VS Code 1.95.1 or later. Search the Color Theme picker for `Tomoyo`. Choose **Magnolia Day**, **Magnolia Night**, **Wisteria Day** or **Wisteria Night**. The extension follows the VS Code display language and supports English, Simplified Chinese and Traditional Chinese. Theme IDs remain stable across languages and upgrades from 1.0.x.

Artwork is optional. The third-party [background extension](https://marketplace.visualstudio.com/items?itemName=shalldie.background) edits application files and can trigger an integrity warning. We tested version 2.0.3 with VS Code 1.95.1. With that extension enabled, press F1 and run **Choose Theme and Background** to pair a theme with bundled artwork. Confirm the prompt and click **Update and restart** when offered. Run **Restore Previous Background** before uninstalling to restore your previous editor background setting.

![English picker with optional illustration](docs/choose-en.png)

## Development

Use Node.js 22 or later. Change [the palettes](scripts/palettes.mjs), [workbench colors](scripts/workbench.mjs) and [syntax](scripts/syntax.mjs), then regenerate and commit `themes/` and `config/`. The first two commands run offline. Packaging uses the pinned VS Code packaging tool and writes the VSIX to `dist/`.

```sh
npm run build
npm test
npm run package
```

[MIT](LICENSE) © 2026 Tomoyo Atelier contributors.
