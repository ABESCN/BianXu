# 辩序 | BianXu

离线辩论计时器。配置赛事、双方队名与立场，编辑赛制流程，再进入比赛进行计时。

An offline debate timer for configuring an event, teams and positions, editing the debate flow, and timing a match.

## 快速开始 / Getting started

用现代浏览器打开 `index.html`，或直接打开独立离线文件 `dist/BianXu.html`。无需安装依赖或联网。填写赛事信息及双方信息，按需编辑流程，然后选择“进入比赛”。页面内提供赛事规则和快捷键说明。

Open `index.html` in a modern browser, or open the standalone offline file `dist/BianXu.html`. No dependency installation or network connection is required. Enter the event and team information, edit the flow if needed, and select “进入比赛” to start. Rules and keyboard shortcuts are available in the interface.

## 项目结构 / Project structure

`index.html` 是入口；`src/` 包含样式和脚本；`docs/images/` 包含界面截图；`scripts/build.mjs` 用于生成离线单文件及 SHA-256 校验文件。

`index.html` is the entry point; `src/` contains the styles and scripts; `docs/images/` contains screenshots; `scripts/build.mjs` generates the standalone offline file and its SHA-256 checksum.

使用 Node.js 在项目目录运行 `node scripts/build.mjs` 可重新生成 `dist/BianXu.html` 和 `dist/SHA256SUMS.txt`。

Run `node scripts/build.mjs` from the project directory with Node.js to regenerate `dist/BianXu.html` and `dist/SHA256SUMS.txt`.

## 许可证与署名 / License and credits

Copyright 2026–2027 ABESCN. 本项目采用 [Apache License 2.0](LICENSE)，请保留 [NOTICE](NOTICE)。第三方说明见 [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES)。

Copyright 2026–2027 ABESCN. Licensed under the [Apache License 2.0](LICENSE); retain [NOTICE](NOTICE). See [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES) for third-party credits.
