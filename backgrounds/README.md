# 藤花与摄像机 · Optional backgrounds

[下载背景包](https://github.com/alexanderywy/TomoyoAtelier/releases/download/v1.0.1/tomoyo-atelier-backgrounds-1.0.1.zip)　·　[浅色原图](wisteria.png)　·　[深色原图](nocturne.png)

摄像机上的缎带镶着花瓣形蕾丝，线轴旁留着一小段褶边。底边像裙摆一样缀着一排镂空小花，左侧留给代码。

从 1.0.0 升级时，只需更新背景图片或预设中的图片地址。配色没有变化，无需重装主题。

PNG 保留原始浓度，预设把图像放在文字下方，采用 **16% 不透明度**。下图是在独立的 VS Code 1.95.1 测试窗口中临时应用预设样式的效果。单独安装主题只会改变配色。

![Wisteria with the optional 16% background style](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/main/docs/wisteria-background.png)

![Nocturne with the optional 16% background style](https://raw.githubusercontent.com/alexanderywy/TomoyoAtelier/main/docs/nocturne-background.png)

## 使用说明

[VS Code 颜色主题](https://code.visualstudio.com/api/references/theme-color)只能设置编辑器的背景色。Tomoyo Atelier 不修改 VS Code 安装文件，也不安装其他插件。

这里的两个 JSON 文件供已经使用 [shalldie.background](https://github.com/shalldie/vscode-background/tree/v2.0.3) 的用户选用。该第三方扩展会修改 VS Code 安装文件，可能触发完整性警告。只想使用原生主题时，跳过以下步骤即可。

1. 选择 [Wisteria](wisteria.settings.json) 或 [Nocturne](nocturne.settings.json)。两者分别对应浅色和深色，需要手动切换。
2. 把所选文件中的两个设置合并到 VS Code 的用户 `settings.json` 中，保留其他设置。已有同名项时只更新对应值。
3. 默认图片地址指向本项目的 v1.0.1 标签。如需离线使用，将 `images` 数组中的网址改为解压后的本地文件 URI，例如 `file:///D:/Themes/wisteria.png`。
4. 调小 `style.opacity` 会让图案更淡。恢复原先的 `background.editor` 设置即可取消这套图案。

这两份文件参考了 [background 2.0.3 的配置](https://github.com/shalldie/vscode-background/blob/v2.0.3/package.json)，该版本声明支持 VS Code 1.94.0 起的 1.x 版本。第三方扩展的新版本可能需要更高版本的编辑器。本项目仅验证了预设的样式，没有运行第三方扩展。

## Usage

The lace trim on the satin bow echoes the embroidered hem below the camera. If you use 1.0.0, update only the image files or their URLs. The colors have not changed.

The PNGs are full-strength illustrations. The samples use 16% opacity, a soft top edge and a bottom-right anchor. The screenshots show the styles previewed in an isolated VS Code 1.95.1 window. The native theme provides colors only.

If you already use [background 2.0.3](https://github.com/shalldie/vscode-background/tree/v2.0.3), merge the two settings from one preset into your user settings. The presets load images from this project's versioned GitHub URLs. Replace the URL with a local file URI for offline use. The third-party extension edits VS Code installation files and can trigger integrity warnings. It is not bundled or required, and was not run for these previews.

Illustrations made with ChatGPT. Distributed with Tomoyo Atelier under the MIT license.
