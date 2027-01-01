<p align="center">
  <img src="docs/images/cover-en.svg" width="100%" alt="BianXu · The floor is yours. Press Enter to switch between the two clocks in free debate.">
</p>

<p align="center">
  <strong>A free, open-source timer for university debates</strong><br>
  Run the round offline and project both clocks. No installation needed.
</p>

<p align="center">
  <a href="https://codeload.github.com/ABESCN/BianXu/zip/refs/heads/main"><strong>Download ZIP ↓</strong></a>　·　<a href="dist/BianXu.html">Offline file</a>　·　<a href="README.md" lang="zh-CN">简体中文</a>
</p>

## Before the round

The interface is in Simplified Chinese. The labels below match the controls on screen.

1. **Open the timer.** Unzip the download and open `index.html` in a modern browser. For a classroom computer, copy just `dist/BianXu.html` to a USB drive and double-click it.
2. **Check the format.** Enter the event name, team names and positions. The default format has 14 timed items in five sections, totaling 40 minutes. Choose **编辑流程** to change the order, durations or timing modes.
3. **Test the sound and display.** Preview the cues in **计时与外观**. Select **进入比赛**, then **投影窗口**. Move the new window to the extended display and press <kbd>F</kbd> for full screen.

<details>
<summary>See the setup screen and schedule preview</summary>

![Event and team fields on the left, with the schedule preview on the right](docs/images/setup.png)

Previewing a later stage leaves the starting point unchanged. The top bar also has the rules and keyboard shortcuts.

</details>

## Two clocks, one key

When the next speaker takes the floor, press <kbd>Enter</kbd>. The outgoing team’s clock stops and the other team resumes from its remaining time. Each side gets four minutes by default in free debate.

![The chair’s console with two clocks, the active team highlighted and controls below](docs/images/debate.png)

**The projection window hides the controls.** Only the chair’s window plays audio. A two-note chime marks 30 seconds remaining, a short cue sounds each second from five to one, and a final tone signals zero.

<details>
<summary>See the audience display</summary>

![The projection window with teams, positions, the current stage and both clocks](docs/images/projection.png)

If the second window does not appear, allow pop-ups in your browser. Keep the console open throughout the round.

</details>

## Chair’s quick reference

| Key | Action |
| --- | --- |
| <kbd>Space</kbd> | Start, pause or resume |
| <kbd>Enter</kbd> | Switch speakers in free debate |
| <kbd>1</kbd> / <kbd>2</kbd> | Start the proposition / opposition clock in free debate |
| <kbd>←</kbd> / <kbd>→</kbd> | Previous / next stage |
| <kbd>R</kbd> | Reset the current stage after confirmation |
| <kbd>F</kbd> / <kbd>M</kbd> / <kbd>H</kbd> | Full screen / mute or unmute / show shortcuts |

**Switched a few seconds late?** Select **修正时间** to pause both clocks. Correct the remaining times, apply the changes, then press <kbd>1</kbd> or <kbd>2</kbd> to resume timing the team that is speaking.

Match data stays in the current page. Refreshing or closing the console clears the session.

## Development

For just the offline file, open [BianXu.html](dist/BianXu.html), use the download button in the file toolbar, then open the saved file in your browser.

Open [`index.html`](index.html) alongside [`src/`](src/) to run the source directly. To generate the standalone [`dist/BianXu.html`](dist/BianXu.html) and its [SHA-256 checksum](dist/SHA256SUMS.txt), run this command from the project root with Node.js.

```sh
node scripts/build.mjs
```

<details>
<summary>Explore the source</summary>

| File | Purpose |
| --- | --- |
| [`src/timer.js`](src/timer.js) | Default format, clocks, sound cues, schedule editor and projection sync |
| [`src/controls.js`](src/controls.js) | Volume display, timer status and accessibility labels |
| [`src/preview.js`](src/preview.js) | Schedule navigation and setup animations |
| [`src/styles.css`](src/styles.css) | Themes, mobile layouts and full-screen projection |
| [`scripts/build.mjs`](scripts/build.mjs) | Bundle styles, scripts and notices, then generate a checksum |
| [`docs/images/`](docs/images/) | Project covers and screenshots |

</details>

## License and attribution

Copyright 2026–2027 [ABESCN](https://github.com/ABESCN) · [Apache License 2.0](LICENSE) · [NOTICE](NOTICE) · [Third-party notices](THIRD_PARTY_NOTICES)

You may use, modify and distribute BianXu, including commercially. When distributing a modified version, include the license, clearly mark changed files and retain applicable copyright and [NOTICE](NOTICE) attributions under Section 4. Suggested credit follows.

> This project is based on [BianXu](https://github.com/ABESCN/BianXu) by [ABESCN](https://github.com/ABESCN).
