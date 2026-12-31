# 木兰、紫藤与蕾丝

[下载安装包](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.2.1/tomoyo-atelier-1.2.1.vsix) · [启用、移除和升级说明](https://github.com/alexanderywy/TomoyoAtelier/blob/v1.2.1/README.md)

知世的摄像机旁放着一只线轴，蝴蝶结和底边缀着蕾丝。木兰的灵感来自 [CLAMP 与 Q-pot. 的联名介绍](https://sp.clamp-fans.com/ja/q-potcafe/)，其中用木兰表现知世，用樱花表现小樱。这里在木兰缎带上绣了小樱花。紫藤版保留了最初垂在右侧的藤花。两套插画均为非官方创作。

| 主题 | 英文名 | 原始 PNG | 配置示例 |
| --- | --- | --- | --- |
| 淡紫木兰 | Magnolia Day | [下载](magnolia-day.png) | [淡紫木兰.json](../config/淡紫木兰.json) |
| 月夜木兰 | Magnolia Night | [下载](magnolia-night.png) | [月夜木兰.json](../config/月夜木兰.json) |
| 淡紫藤花 | Wisteria Day | [下载](wisteria.png) | [淡紫藤花.json](../config/淡紫藤花.json) |
| 月夜藤花 | Wisteria Night | [下载](nocturne.png) | [月夜藤花.json](../config/月夜藤花.json) |

## 使用插画

1.2.1 在 VSIX 中提供上述原图的 WebP 版本。无需额外扩展、图片下载或复制配置。按 `F1` 运行 **启用内置背景**，确认后完全退出并重新打开 VS Code。之后在颜色主题中选择一套知世配色，编辑器右下角就会显示相应的插画。其他主题不会显示。

**启用会修改安装目录的样式文件，影响同一份安装的所有窗口。** 在 macOS 的 VS Code 1.95.1 和 1.151.1 上实测均会触发[完整性警告](https://code.visualstudio.com/docs/supporting/faq#_installation-appears-to-be-corrupt-unsupported)。默认仅启用配色。卸载前请运行 **移除内置背景** 并完全重启编辑器。

如果想让配色和插画分开选择，在设置中搜索 `@ext:alexanderywy.tomoyo-atelier`，将「跟随颜色主题」改为固定的一张图。配置示例中的主题标识保持英文，切换语言不会丢失选择。

![插画设置](../docs/background-setting.png)

## 行号区与缩略图

底色默认 100% 透明。按 F1 运行 **调整行号与缩略图透明度**，选择行号区、缩略图或两侧一起，输入 0 到 100 的整数即可。透明度只影响底色，不会淡化行号、断点或缩略代码。

如果原来使用 1.2.0 的插画，请先确认一次样式更新并完全重启 VS Code。之后调节透明度能立即生效。

## 浅色与夜间预览

以下截图来自 macOS 上的 VS Code 1.95.1。四张插画均为 16% 不透明度，位于代码下方。

### 淡紫木兰

![淡紫木兰](../docs/magnolia-day-background.png)

### 月夜木兰

![月夜木兰](../docs/magnolia-night-background.png)

### 淡紫藤花

![淡紫藤花](../docs/wisteria-background.png)

### 月夜藤花

![月夜藤花](../docs/nocturne-background.png)

Illustrations made with ChatGPT. Distributed with Tomoyo Atelier under the MIT license.
