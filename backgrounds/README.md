# 木兰、紫藤与蕾丝 · Optional backgrounds

[下载四张背景及对应预设 · Download the artwork and presets](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.0.1/tomoyo-atelier-backgrounds-1.0.1.zip)

摄像机上的缎带镶着花瓣形蕾丝，线轴旁留着一小段褶边。底边像裙摆一样缀着一排镂空小花，左侧留给代码。

**木兰**版在米白花瓣上染了一点淡紫，蝴蝶结旁绣了几朵小樱花。灵感来自 [CLAMP 的 Q-pot. 联名介绍](https://sp.clamp-fans.com/ja/q-potcafe/)，其中用木兰表现知世，用樱花表现小樱。**紫藤**版保留了最初沿右侧垂下的藤花。两套插画均为非官方创作。

| 背景 · Artwork | 浅色 · Wisteria | 深色 · Nocturne |
| --- | --- | --- |
| 木兰 · Magnolia | [图片](magnolia-day.png) · [预设](magnolia-day.settings.json) | [图片](magnolia-night.png) · [预设](magnolia-night.settings.json) |
| 紫藤 · Wisteria | [图片](wisteria.png) · [预设](wisteria.settings.json) | [图片](nocturne.png) · [预设](nocturne.settings.json) |

从 1.0.0 升级时，只需更新背景图片或预设中的图片地址。配色没有变化，无需重装主题。

PNG 保留原始浓度，预设把图像放在文字下方，采用 **16% 不透明度**。下图是在独立的 VS Code 1.95.1 测试窗口中临时应用预设样式的效果。单独安装主题只会改变配色。

### 木兰 · Magnolia

![Magnolia by day](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.0.1/docs/magnolia-day-background.png)

![Magnolia by night](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.0.1/docs/magnolia-night-background.png)

### 紫藤 · Wisteria

![Wisteria by day](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.0.1/docs/wisteria-background.png)

![Wisteria by night](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/v1.0.1/docs/nocturne-background.png)

## 使用说明

[VS Code 颜色主题](https://code.visualstudio.com/api/references/theme-color)只能设置编辑器的背景色。Tomoyo Atelier 不修改 VS Code 安装文件，也不安装其他插件。

这里的 JSON 文件供已经使用 [shalldie.background](https://github.com/shalldie/vscode-background/tree/v2.0.3) 的用户选用。该第三方扩展会修改 VS Code 安装文件，可能触发完整性警告。只想使用原生主题时，跳过以下步骤即可。

1. 在表格中选择一款花纹及其浅色或深色预设。背景需要手动切换。
2. 把所选文件中的两个设置合并到 VS Code 的用户 `settings.json` 中，保留其他设置。已有同名项时只更新对应值。
3. 默认图片地址指向本项目的 v1.0.1 标签。如需离线使用，将 `images` 数组中的网址改为解压后的本地文件 URI，例如 `file:///D:/Themes/wisteria.png`。
4. 调小 `style.opacity` 会让图案更淡。恢复原先的 `background.editor` 设置即可取消这套图案。

这些预设参考了 [background 2.0.3 的配置](https://github.com/shalldie/vscode-background/blob/v2.0.3/package.json)，该版本声明支持 VS Code 1.94.0 起的 1.x 版本。第三方扩展的新版本可能需要更高版本的编辑器。本项目仅验证了预设的样式，没有运行第三方扩展。

## Usage

Choose magnolia or wisteria, then select the day or night preset in the table above. The magnolia design pairs Tomoyo’s flower with tiny embroidered cherry blossoms for Sakura, inspired by the [CLAMP collaboration](https://sp.clamp-fans.com/en/q-potcafe/). Both designs are unofficial fan artwork. If you use 1.0.0, update only the image files or their URLs. The colors have not changed.

The PNGs are full-strength illustrations. The samples use 16% opacity, a soft top edge and a bottom-right anchor. The screenshots show the styles previewed in an isolated VS Code 1.95.1 window. The native theme provides colors only.

If you already use [background 2.0.3](https://github.com/shalldie/vscode-background/tree/v2.0.3), merge the two settings from one preset into your user settings. The presets load images from this project's versioned GitHub URLs. Replace the URL with a local file URI for offline use. The third-party extension edits VS Code installation files and can trigger integrity warnings. It is not bundled or required, and was not run for these previews.

Illustrations made with ChatGPT. Distributed with Tomoyo Atelier under the MIT license.
