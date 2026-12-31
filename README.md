# 知世的手作室 · Tomoyo Atelier

[下载 1.2.1 VSIX](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.2.1/tomoyo-atelier-1.2.1.vsix)　·　[插画与原图](https://github.com/alexanderywy/TomoyoAtelier/tree/main/backgrounds)　·　[English](#english)　·　[MIT](LICENSE)

一个 VS Code 桌面主题扩展，包含四套低饱和配色和四张本地插画。适用于 VS Code **1.95.1** 及以上版本，支持简体中文、繁体中文和英文。没有额外侧栏，无需安装其他背景扩展。

| 主题 | 浅色 | 深色 |
| --- | --- | --- |
| 木兰与樱花刺绣 | [淡紫木兰](docs/magnolia-day-background.png) · 奶白与暖紫 | [月夜木兰](docs/magnolia-night-background.png) · 暮紫与藕粉 |
| 紫藤与蕾丝缎带 | [淡紫藤花](docs/wisteria-background.png) · 珍珠白与淡藤紫 | [月夜藤花](docs/nocturne-background.png) · 雾蓝与冷紫 |

和 CLion 的 [Sakura Blossom](https://github.com/alexanderywy/SakuraBlossom) 并排时，可以先试「淡紫木兰」。下图已启用可选插画，右下角的摄像机、线轴和蕾丝位于代码下方，不透明度为 16%。

![淡紫木兰 · VS Code 1.95.1 内置背景](docs/magnolia-day-background.png)

## 只用配色

1. 下载 [Tomoyo Atelier 1.2.1.vsix](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.2.1/tomoyo-atelier-1.2.1.vsix)，打开扩展面板右上角的 **… → 从 VSIX 安装**。
2. 按 `⌘K ⌘T`（macOS）或 `Ctrl+K Ctrl+T`（Windows / Linux），搜索 **知世** 并选择主题。默认使用纯配色，不修改 VS Code 安装文件。

## 让背景跟随主题

> **启用前请了解**　插画功能需要修改 VS Code 安装目录中的 `workbench.desktop.main.css`。这会影响同一份安装的所有窗口和配置文件，可能使应用签名失效。在 macOS 的 1.95.1 和 1.151.1 上实测均出现[安装完整性警告](https://code.visualstudio.com/docs/supporting/faq#_installation-appears-to-be-corrupt-unsupported)。扩展不会关闭或隐藏该检查。若需保持安装文件原样，请只使用配色。

1. 在受信任的窗口中按 `F1`，运行 **知世的手作室 · 启用内置背景**。也可以运行 **选择主题和背景** 同时选择配色。
2. 确认提示中的文件和影响范围。点击 **启用背景** 后，完全退出 VS Code 再打开。macOS 请用 `⌘Q`。仅重新加载窗口可能仍会使用缓存的旧样式。
3. 此后使用原生颜色主题选择器即可即时换图。切换到其他主题时插画会消失。编辑器分屏时，每栏单独对齐右下角。日常换主题无需重启，也不会反复写入样式文件。

[查看四套颜色主题](docs/themes-zh.png)　·　[查看分屏效果](docs/split.png)　·　[查看 1.95.1 的完整性提示](docs/integrity-warning.png)

![四套主题与对应插画](docs/choose.png)

### 调整行号和缩略图的底色

插画延伸到左右两侧。行号区和缩略图的底色默认全透明，数字、断点和缩略代码保留原来的清晰度。

按 **F1** 运行 **调整行号与缩略图透明度**，选择 **行号区**、**缩略图** 或 **两侧一起**，输入 0 到 100 的整数。**100** 表示全透明，**0** 表示不透明。想让缩略代码更突出，可以把右侧设为 **80**。确认后四套知世主题立即生效，无需重启。

该命令只更新用户设置中四套知世主题对应的 [editorGutter.background 和 minimap.background](https://code.visualstudio.com/api/references/theme-color#minimap) 颜色。它不修改安装文件，插画本身仍为 16% 不透明度。

**从 1.2.0 升级**　已启用插画时，请在「延伸到行号区和缩略图」提示中选 **查看详情**，确认更新样式后完全退出并重新打开 VS Code 一次。错过提示时可运行 **启用内置背景**。如果使用固定插画，可从设置中重新选择该插画。以后只调透明度无需更新样式。

[调整菜单](docs/transparency.png)　·　[更新前](docs/previous-gutter.png)　·　[更新后](docs/magnolia-day-background.png)

### 关闭、更新与卸载

- 在设置中搜索 `@ext:alexanderywy.tomoyo-atelier`，可选择跟随主题、固定一张插画或关闭。更改这种显示方式需要再次确认并完全重启 VS Code。
- **卸载插件前**，请按 `F1` 运行 **移除内置背景**，确认并完全重启。只卸载 VSIX 会留下样式。移除操作仅删除本扩展写入的完整样式块，保留原配色和其他工具的改动。
- VS Code 更新可能替换样式文件。需要插画时重新运行 **启用内置背景** 即可。安装目录只读、签名受管理或已有样式冲突时，请保留纯配色。若还原后仍有完整性警告，请按[微软的修复说明](https://code.visualstudio.com/docs/supporting/faq#_installation-appears-to-be-corrupt-unsupported)检查安装。
- 从 1.1.0 升级并用过 `shalldie.background` 的用户，请先按[旧扩展的说明](https://github.com/shalldie/vscode-background/blob/v2.0.3/docs/common-issues.md#how-to-uninstall)移除它的样式，避免重叠。知世只会在确认后还原它之前管理且未被用户修改的 `background.editor` 设置。

## English

Install the [VSIX](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.2.1/tomoyo-atelier-1.2.1.vsix) in desktop VS Code 1.95.1 or later. Search the Color Theme picker for **Tomoyo**. All four palettes work independently with no installation changes. The UI follows the VS Code display language and supports English, Simplified Chinese and Traditional Chinese.

**Optional artwork modifies the installation stylesheet for all profiles and windows.** It may invalidate the application signature. Both VS Code 1.95.1 and 1.151.1 on macOS displayed an [installation integrity warning](https://code.visualstudio.com/docs/supporting/faq#_installation-appears-to-be-corrupt-unsupported) during testing. Keep colors only if your installation must remain unmodified.

To opt in, press F1 and run **Enable Built-in Backgrounds** in a trusted window. Review the prompt, confirm, quit VS Code completely and reopen it. No companion extension is needed. Switching between Magnolia Day, Magnolia Night, Wisteria Day and Wisteria Night changes the illustration immediately. Other themes hide it.

Press F1 and run **Adjust Gutter and Minimap Transparency**. Select either side or both. Enter a percentage from 0 (solid) to 100 (fully transparent, the default). This updates only the selected background colors for Tomoyo themes in your user settings. Changes are immediate and leave line numbers and minimap text at full contrast. If you enabled artwork in 1.2.0, accept the one-time style refresh and quit and reopen VS Code to extend the illustration across both sides.

**Before uninstalling**, run **Remove Built-in Backgrounds** and restart VS Code. Removing the VSIX alone leaves the style block in the installation. An editor update can replace the stylesheet, in which case you can opt in again.

![English command menu](docs/choose-en.png)

## Development

Use Node.js 22 or later. The four original PNGs live in `backgrounds/`. If they change, run `npm run artwork` with `cwebp` installed and commit the optimized WebP files in `media/artwork/`. Palette changes belong in [scripts/palettes.mjs](scripts/palettes.mjs). Regenerate and commit `themes/` and `config/`.

```sh
npm run build
npm test
npm run package
```

The first two commands run offline. Packaging uses the pinned VS Code packaging tool. The renderer in [artwork.js](artwork.js) targets internal desktop editor styles. A future VS Code update may change those selectors. The extension keeps a recovery copy in its global storage and never changes VS Code JavaScript or integrity metadata.

[MIT](LICENSE) © 2026 Tomoyo Atelier contributors.
