# 木兰、紫藤与蕾丝

[下载知世的手作室 1.1.0](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.1.0/tomoyo-atelier-1.1.0.vsix)　·　[单独下载插画和配置](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.1.0/tomoyo-atelier-backgrounds-1.1.0.zip)

摄像机旁放着一只线轴，蝴蝶结和底边缀着蕾丝。木兰的灵感来自 [CLAMP 与 Q-pot. 的联名介绍](https://sp.clamp-fans.com/ja/q-potcafe/)，其中用木兰表现知世，用樱花表现小樱。这里在木兰缎带上绣了小樱花。紫藤版保留了最初垂在右侧的藤花。两套插画均为非官方创作。

| 主题 | 原图 | 手动配置 |
| --- | --- | --- |
| 淡紫木兰 | [木兰日景](magnolia-day.png) | [淡紫木兰.json](../config/淡紫木兰.json) |
| 月夜木兰 | [木兰夜景](magnolia-night.png) | [月夜木兰.json](../config/月夜木兰.json) |
| 淡紫藤花 | [紫藤日景](wisteria.png) | [淡紫藤花.json](../config/淡紫藤花.json) |
| 月夜藤花 | [紫藤夜景](nocturne.png) | [月夜藤花.json](../config/月夜藤花.json) |

## 启用插画

VSIX 自带四张原图，无需单独下载或复制 JSON。要让图案出现在代码下方，需要第三方扩展 [shalldie.background](https://marketplace.visualstudio.com/items?itemName=shalldie.background)。该扩展会[改动 VS Code 安装文件](https://github.com/shalldie/vscode-background/blob/v2.0.3/docs/common-issues.md)，可能触发完整性警告。只用配色时不需要安装它。

1. 安装知世的手作室。若接受上述改动，再安装 background。VS Code 1.95.1 可使用已实测的 2.0.3 版。
2. 按 `F1` 运行 **选择主题和背景**（Choose Theme and Background），选择搭配并确认启用。点击 background 弹出的 **更新并重启**（Update and restart），使新插画生效。
3. 也可在 VS Code 设置中搜索 `@ext:alexanderywy.tomoyo-atelier`，直接固定一张背景。此时切换颜色不会换图。运行 **恢复原背景** 可还原启用前的 `background.editor`。

![背景插画下拉菜单](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.1.0/docs/background-setting.png)

## 手动配置

菜单随 VS Code 显示语言切换。手动配置中的主题标识固定使用英文，切换语言不需要改写 JSON。

如果习惯自己维护 settings.json，请先关闭知世的背景跟随功能。再从表格中选一个 JSON，将其中的 `workbench.colorTheme` 和 `background.editor` 合并到用户设置，保留其他配置。JSON 中的图片地址指向本项目的 v1.1.0 标签。离线使用时，将 `images` 改为本地图片 URI，例如 `file:///D:/Themes/magnolia-day.png`。调低 `style.opacity` 会让图案更淡。手动配置请自行保留之前的值。

## 实际效果

以下截图来自 macOS 上隔离运行的 VS Code 1.95.1、知世的手作室 1.1.0 和 background 2.0.3。插画放在编辑器右下角，不透明度为 16%。

### 淡紫木兰

![淡紫木兰](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.1.0/docs/magnolia-day-background.png)

### 月夜木兰

![月夜木兰](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.1.0/docs/magnolia-night-background.png)

### 淡紫藤花

![淡紫藤花](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.1.0/docs/wisteria-background.png)

### 月夜藤花

![月夜藤花](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.1.0/docs/nocturne-background.png)

Illustrations made with ChatGPT. Distributed with Tomoyo Atelier under the MIT license.
