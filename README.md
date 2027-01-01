<p align="center">
  <img src="docs/images/cover.svg" width="100%" alt="辩序 BianXu · 把每一秒还给辩手。自由辩论时，回车键在两方计时器之间切换。">
</p>

<p align="center">
  <strong>为高校辩论赛设计的免费开源计时器</strong><br>
  无需安装，断网也能计时、响铃和投影。
</p>

<p align="center">
  <a href="https://codeload.github.com/ABESCN/BianXu/zip/refs/heads/main"><strong>下载辩序 ZIP ↓</strong></a>　·　<a href="dist/BianXu.html">单文件版</a>　·　<a href="README.en.md" lang="en">English</a>
</p>

## 开赛前

1. **打开计时器。** 解压 ZIP，用浏览器打开 `index.html`。带去教室时，只需拷贝 `dist/BianXu.html` 这一个文件。
2. **核对赛制。** 填好赛事名称、双方队名和立场。默认 5 个环节、14 项流程，共 40 分钟。「编辑流程」可改顺序、时长和计时方式。
3. **试音并投影。** 在「计时与外观」试听提示音。点击「进入比赛」，选择「投影窗口」，把新窗口拖到扩展屏上，按 <kbd>F</kbd> 全屏。

<details>
<summary>查看赛事配置和流程预览</summary>

![赛事配置，左侧填写队名和立场，右侧预览赛程](docs/images/setup.png)

可以从右侧预览任意环节。正式比赛始终从第一项开始。顶栏提供赛事规则和快捷键说明。

</details>

## 自由辩论，按回车换方

默认每方 4 分钟。正方落座、反方起身，按一次 <kbd>Enter</kbd>，正方停表，反方从自己的剩余时间继续。

![主席控制台，正方计时中，反方等待发言，底部是计时与赛事管理按钮](docs/images/debate.png)

**投影窗口只显示赛况。** 按钮和提示音都留在主席的控制台。剩余 30 秒响双音钟，最后 5 秒每秒一声，归零时响结束音。

<details>
<summary>查看辩手和观众看到的投影画面</summary>

![独立投影窗口，显示双方队名、立场、当前环节和剩余时间](docs/images/projection.png)

如果投影窗口没有出现，请允许浏览器弹出窗口。比赛期间保持控制台打开。

</details>

## 主席速查

| 按键 | 操作 |
| --- | --- |
| <kbd>Space</kbd> | 开始、暂停或继续计时 |
| <kbd>Enter</kbd> | 自由辩论中切换发言方 |
| <kbd>1</kbd> / <kbd>2</kbd> | 自由辩论中直接启动正方 / 反方计时 |
| <kbd>←</kbd> / <kbd>→</kbd> | 上一项 / 下一项 |
| <kbd>R</kbd> | 确认后重置当前环节 |
| <kbd>F</kbd> / <kbd>M</kbd> / <kbd>H</kbd> | 切换全屏 / 开关提示音 / 查看快捷键 |

**换方慢了几秒？** 点击「修正时间」，计时会暂停。分别填好双方剩余时间，应用修正后按 <kbd>1</kbd> 或 <kbd>2</kbd> 让发言方继续。

比赛信息只保存在当前页面。赛中请勿刷新或关闭控制台。

## 开发与构建

只想下载单文件版？打开 [BianXu.html](dist/BianXu.html)，点击文件工具栏的下载按钮，保存后用浏览器打开。

[`index.html`](index.html) 是入口，保留同目录的 [`src/`](src/) 即可直接运行。用 Node.js 在项目根目录执行以下命令，生成可独立使用的 [`dist/BianXu.html`](dist/BianXu.html) 和 [SHA-256 校验文件](dist/SHA256SUMS.txt)。

```sh
node scripts/build.mjs
```

<details>
<summary>源码导览</summary>

| 文件 | 用途 |
| --- | --- |
| [`src/timer.js`](src/timer.js) | 默认赛制、计时、提示音、流程编辑与投影同步 |
| [`src/controls.js`](src/controls.js) | 音量显示、计时状态和无障碍标签 |
| [`src/preview.js`](src/preview.js) | 赛程导航和配置页预览动效 |
| [`src/styles.css`](src/styles.css) | 明暗主题、移动端布局和全屏投影 |
| [`scripts/build.mjs`](scripts/build.mjs) | 内嵌样式、脚本及许可声明，生成单文件和校验值 |
| [`docs/images/`](docs/images/) | 项目封面和实机截图 |

</details>

## 许可与署名

Copyright 2026–2027 [ABESCN](https://github.com/ABESCN) · [Apache License 2.0](LICENSE) · [原作者声明](NOTICE) · [第三方声明](THIRD_PARTY_NOTICES)

可自由使用、修改和商用。分发修改版时，请附上许可证，在改过的文件中显著标明修改，并按协议第 4 条保留适用的版权声明和 [NOTICE](NOTICE) 中的来源署名。推荐写法如下。

> 本项目基于 [ABESCN](https://github.com/ABESCN) 开发的 [辩序 BianXu](https://github.com/ABESCN/BianXu) 修改。
