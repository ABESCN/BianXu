// Copyright 2026-2027 ABESCN · https://github.com/ABESCN/BianXu
// SPDX-License-Identifier: Apache-2.0

/* 只同步控件的显示和无障碍标签。此处不写入计时器或声音配置。 */
(() => {
  const panel = document.getElementById('content');
  new MutationObserver(() => {
    // 原控件先赋值后设置步长，浏览器会把初始滑块位置取整。
    const slider = panel.querySelector('input[type="range"]');
    if (slider) slider.value = String(state.opts.volume);
  }).observe(panel, { childList: true });

  const status = document.getElementById('stateLine');
  new MutationObserver(() => {
    status.dataset.state = status.textContent;
  }).observe(status, { childList: true });

  for (const side of document.querySelectorAll('#sideFields .side')) {
    const name = side.querySelector('.sideHead').textContent;
    const stance = side.querySelector('textarea');
    side.querySelector('input').setAttribute('aria-label', name + '队伍名称');
    stance.setAttribute('aria-label', name + '辩题或立场');
    stance.placeholder = '输入' + name + '立场或辩题';
  }
})();
