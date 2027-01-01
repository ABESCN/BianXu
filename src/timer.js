

'use strict';
const $ = s => document.querySelector(s), el = (tag, cls, txt) => {
  const n = document.createElement(tag);
  if (cls)
    n.className = cls;
  if (txt !== undefined)
    n.textContent = txt;
  return n
};
const paths = {
  theme:
      'M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7 5.6 5.6 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  help: 'M3 7h18v11H3z M6 10h1m3 0h1m3 0h1m3 0h.2M7 14h10',
  flag: 'M5 21V4m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0',
  teams:
      'M15 20H2v-2a6.5 6.5 0 0 1 13 0z M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0m4-3a3.5 3.5 0 0 1 0 7m2 3q4 1 4 6h-4',
  screen: 'M3 4h18v13H3z M12 17v4m-5 0h10',
  flow: 'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',
  sliders:
      'M3 7h7m4 0h7M3 17h11m4 0h3 M14 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m4 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  forward: 'M4 12h15m-6-6 6 6-6 6',
  book: 'M12 6C8 3 5 4 2 4v14c3 0 7-1 10 2 3-3 7-2 10-2V4c-3 0-6-1-10 2v14',
  x: 'm6 6 12 12M18 6 6 18',
  prev: 'm14 6-6 6 6 6',
  next: 'm10 6 6 6-6 6',
  reset: 'M3 10a9 9 0 1 1 2 8 M3 4v6h6',
  play: 'm7 4 13 8-13 8z',
  pause: 'M8 5v14M16 5v14',
  swap: 'M3 8h17l-4-4M21 16H4l4 4',
  full: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  up: 'm6 15 6-6 6 6',
  down: 'm6 9 6 6 6-6',
  trash: 'M4 6h16m-13 0 1 14h8l1-14M9 6V3h6v3'
};
function icon(name) {
  const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'),
        p = document.createElementNS(ns, 'path');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('class', 'icon');
  s.setAttribute('aria-hidden', 'true');
  p.setAttribute('d', paths[name]);
  s.append(p);
  return s
}
function btn(label, fn, cls = '', symbol = '') {
  const b = el('button', cls);
  b.type = 'button';
  if (symbol)
    b.append(icon(symbol));
  if (cls === 'only') {
    b.title = label;
    b.setAttribute('aria-label', label)
  } else
    b.append(label);
  b.onclick = fn;
  return b
}
function field(label, input) {
  const l = el('label', 'field', label);
  l.append(input);
  return l
}
function input(val, type = 'text') {
  const i = el('input');
  i.type = type;
  i.value = val;
  i.autocomplete = 'off';
  return i
}
function select(items, val) {
  const s = el('select');
  for (const [v, label] of Object.entries(items)) {
    const o = el('option', '', label);
    o.value = v;
    s.append(o)
  }
  s.value = val;
  return s
}
function setText(n, t) {
  if (n.textContent !== t)
    n.textContent = t
}
document.querySelectorAll('[data-icon]').forEach(n => n.replaceWith(icon(n.dataset.icon)));
for (const a of ['theme', 'help']) $('[data-act="' + a + '"]').append(icon(a));
$('#dismiss').append(icon('x'));
const sideName = {
  a: '正方',
  b: '反方',
  both: '双方'
},
      modes = {
        a: '正方单方计时',
        b: '反方单方计时',
        cross: '质询共享计时',
        shared: '双方共享计时',
        dual: '双方独立交替计时',
        break: '战术暂停',
        display: '不计时展示'
      };
const groups = [
  '第一环节 · 陈词和质询', '第二环节 · 小结', '第三环节 · 战术暂停', '第四环节 · 自由辩论',
  '第五环节 · 总结陈词'
];
const template = [
  [0, '正方一辩陈词', 180, 'a', 'a'], [0, '反方一辩陈词', 180, 'b', 'b'],
  [0, '反方四辩质询正方一辩', 120, 'cross', 'b'], [0, '正方四辩质询反方一辩', 120, 'cross', 'a'],
  [0, '反方二辩陈词', 180, 'b', 'b'], [0, '正方二辩陈词', 180, 'a', 'a'],
  [0, '正方三辩质询反方二辩', 120, 'cross', 'a'], [0, '反方三辩质询正方二辩', 120, 'cross', 'b'],
  [1, '反方三辩小结', 90, 'b', 'b'], [1, '正方三辩小结', 90, 'a', 'a'],
  [2, '正反双方战术暂停', 120, 'break', 'both'], [3, '正反双方自由辩论', 240, 'dual', 'a'],
  [4, '反方四辩总结陈词', 210, 'b', 'b'], [4, '正方四辩总结陈词', 210, 'a', 'a']
];
let uid = 0;
const defaults = () => template.map(
    ([g, name, seconds, mode, side]) => ({id: ++uid, group: groups[g], name, seconds, mode, side}));
const state = {
  page: 'setup',
  info: {title: '', round: '', a: '', b: '', aStance: '', bStance: ''},
  flow: defaults(),
  index: 0,
  completed: new Set(),
  opts: {
    sound: true,
    thirty: true,
    last: true,
    end: true,
    volume: .85,
    light: false,
    a: '#94b9e4',
    b: '#e9aaa7'
  },
  dirty: false
};
const stage = () => state.flow[state.index], other = s => s === 'a' ? 'b' : 'a', format = ms => {
  const n = Math.ceil(Math.max(0, ms) / 1000);
  return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0')
};
const rules = [
  '辩手应遵守比赛礼仪及主席指令。', '发言时间用尽后，应停止发言。',
  '发言应使用普通话，禁止人身攻击及歧视性言论。', '质询者不得自行申论或对质询结果进行引申。',
  '质询过程中不得要求被质询方仅作是或否的回答。', '被质询者应正面回答问题，不得反问或回避。',
  '对明显不合理的问题，被质询者可以说明理由后拒绝回答。',
  '被质询者可以要求重述问题，但不得恶意拖延。',
  '攻辩中任意一人落座视为完成本方提问，对方选手可在剩余时间内陈辞。'
];
for (const s of ['a', 'b']) {
  const box = el('div', 'side ' + s);
  box.append(el('div', 'sideHead', sideName[s]));
  const n = input(''), t = el('textarea');
  n.name = s;
  t.name = s + 'Stance';
  n.required = t.required = true;
  n.placeholder = '输入' + sideName[s] + '队名';
  t.placeholder = '输入' + sideName[s] + '完整立场或辩题';
  box.append(field('队伍名称 *', n), field('辩题 / 立场 *', t));
  $('#sideFields').append(box)
}
// 预览底纹由两组细线形成，比赛投影中不绘制装饰。
for (let i = 0; i < 32; i++) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute(
      'd',
      'M-15 ' + (104 + i * 3) + ' C75 ' + (52 + i * 2) + ' 105 ' + (216 + i * 1.7) + ' 225 ' +
          (208 + i * 2) + ' S397 ' + (28 + i * 3) + ' 548 ' + (45 + i * 4));
  p.setAttribute('fill', 'none');
  p.setAttribute('stroke', '#6ebd97');
  p.setAttribute('opacity', '.21');
  p.setAttribute('stroke-width', '.7');
  $('#waves').append(p)
}
function preview() {
  const d = state.info, s = state.flow[0];
  $('#pvTitle').textContent = d.title || '赛事名称';
  $('#pvStage').textContent = s.name;
  $('#pvClock').textContent = s.mode === 'display' ? '—' : format(s.seconds * 1000);
  for (const k of ['a', 'b']) {
    const n = $('#pv' + k.toUpperCase());
    n.textContent = d[k] || sideName[k] + '队伍';
    n.style.color = state.opts[k]
  }
}
function summary() {
  const totals = new Map();
  let sec = 0;
  for (const s of state.flow) {
    totals.set(s.group, (totals.get(s.group) || 0) + 1);
    sec += s.mode === 'display' ? 0 : s.seconds * (s.mode === 'dual' ? 2 : 1)
  }
  const stats = $('#stats');
  stats.replaceChildren();
  for (const [v, t] of [[state.flow.length, '个流程'], [
         sec % 60 ? format(sec * 1000) : sec / 60, sec % 60 ? '总时长（分:秒）' : '分钟总时长'
       ]]) {
    const d = el('div');
    d.append(el('strong', '', v), t);
    stats.append(d)
  }
  $('#phases').replaceChildren(...Array.from(totals, ([g, n], i) => {
    const d = el('div', 'phase');
    d.append(
        el('span', 'num', String(i + 1).padStart(2, '0')), el('span', '', g.split(' · ').pop()),
        el('small', '', n + ' 项'));
    return d
  }));
  preview()
}
const config = $('#config');
config.oninput = e => {
  if (e.target.name) {
    state.info[e.target.name] = e.target.value.trim();
    e.target.setCustomValidity('');
    state.dirty = true;
    preview()
  }
};
function validate(form) {
  for (const e of form.querySelectorAll('[required]')) {
    e.setCustomValidity(e.value.trim() ? '' : '请填写此项');
    if (!e.reportValidity())
      return false
  }
  return form.reportValidity()
}
config.onsubmit = e => {
  e.preventDefault();
  if (!validate(config))
    return;
  sound.unlock();
  state.index = 0;
  state.completed.clear();
  clock.reset();
  setPage('match');
  wake()
};
// 提示音仅由控制台播放。取消振荡器可立即清除正在发声的提醒。
const sound = {
  ctx: null,
  nodes: new Set(),
  unlock() {
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C)
        return;
      if (!this.ctx)
        this.ctx = new C();
      if (this.ctx.state === 'suspended')
        this.ctx.resume().catch(() => {})
    } catch {
    }
  },
  stop() {
    for (const n of this.nodes) {
      try {
        n.stop()
      } catch {
      }
    }
    this.nodes.clear()
  },
  tone(kind, preview = false) {
    const o = state.opts, c = this.ctx;
    if (!o.sound || !o[kind] || !c || c.state !== 'running' || !o.volume)
      return;
    this.stop();
    const t = c.currentTime;
    // 基音保留余韵，泛音先衰减，模拟软槌敲钟。
    const strike = (offset, hz, length, strength = 1) => {
      const begin = t + offset;
      for (const [ratio, weight, decay] of [[1, .68, 1], [2, .16, .55], [3, .055, .34]]) {
        const oscillator = c.createOscillator();
        const envelope = c.createGain();
        const amplitude = o.volume * strength * weight;
        const end = begin + length * decay;
        oscillator.type = 'sine';
        oscillator.frequency.value = hz * ratio;
        envelope.gain.setValueAtTime(0, begin);
        envelope.gain.linearRampToValueAtTime(amplitude, begin + .014);
        envelope.gain.exponentialRampToValueAtTime(amplitude * .52, begin + .105);
        envelope.gain.exponentialRampToValueAtTime(amplitude * .014, end - .025);
        envelope.gain.linearRampToValueAtTime(0, end);
        oscillator.connect(envelope);
        envelope.connect(c.destination);
        this.nodes.add(oscillator);
        oscillator.onended = () => {
          this.nodes.delete(oscillator);
          oscillator.disconnect();
          envelope.disconnect();
        };
        oscillator.start(begin);
        oscillator.stop(end);
      }
    };
    if (kind === 'thirty') {
      strike(0, 392, 1.65);
      strike(.95, 523.25, 2.05);
    } else if (kind === 'last') {
      const beats = preview ? 5 : 1;
      for (let i = 0; i < beats; i++) strike(i, 587.33, .84);
    } else {
      strike(0, 392, 1.8, .72);
      strike(.055, 293.66, 1.75, .65);
    }
  }
};
// 每次只运行一个时间基准。暂停和换方保存毫秒余额，渲染频率不参与扣时。
const clock = {
  remaining: {},
  active: 'a',
  running: false,
  started: 0,
  began: false,
  seen: {},
  reset() {
    sound.stop();
    const s = stage();
    this.remaining = {a: s.seconds * 1000, b: s.seconds * 1000};
    this.active = s.mode === 'dual' ? s.side : 'a';
    this.running = this.began = false;
    this.seen = {a: new Set(), b: new Set()}
  },
  value(k, now = performance.now()) {
    return Math.max(
        0, this.remaining[k] - (this.running && k === this.active ? now - this.started : 0))
  },
  start(k = this.active, now = performance.now()) {
    if (stage().mode === 'display' || this.running || this.remaining[k] <= 0)
      return;
    this.active = k;
    this.started = now;
    this.began = this.running = true;
    this.tick(now)
  },
  pause(now = performance.now()) {
    if (this.running) {
      this.tick(now);
      if (this.running) {
        this.remaining[this.active] = this.value(this.active, now);
        this.running = false
      }
    }
    sound.stop()
  },
  tick(now = performance.now()) {
    if (!this.running)
      return;
    const k = this.active, ms = this.value(k, now), seen = this.seen[k], sec = Math.ceil(ms / 1000);
    if (ms === 0) {
      this.running = false;
      this.remaining[k] = 0;
      sound.tone('end');
      syncProject();
      return
    }
    // 过期节点直接标记，后台恢复时只考虑当前秒，不补播一串声音。
    let kind = '';
    for (const n of [30, 5, 4, 3, 2, 1]) {
      if (sec <= n && !seen.has(n)) {
        seen.add(n);
        if (sec === n)
          kind = n === 30 ? 'thirty' : 'last'
      }
    }
    if (kind)
      sound.tone(kind)
  },
  switch (k) {
    const now = performance.now();
    this.tick(now);
    if (stage().mode !== 'dual' || this.value(k, now) <= 0 || this.running && k === this.active)
      return;
    this.pause(now);
    this.start(k, now)
  }
};
clock.reset();
let projection = null, remote = null, wakeLock = null, wakePending = false, noticeTimer, idleTimer,
    lastPressed = '', lastPressTime = -Infinity, signature = '';
const isMirror = location.hash === '#projection' && !!window.opener;
function toast(msg) {
  $('#notice').textContent = msg;
  $('#notice').hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => $('#notice').hidden = true, 3300)
}
async function wake() {
  if (state.page !== 'match' || document.hidden || !navigator.wakeLock || wakePending ||
      wakeLock && !wakeLock.released)
    return;
  wakePending = true;
  try {
    wakeLock = await navigator.wakeLock.request('screen');
    if (state.page !== 'match')
      await wakeLock.release()
  } catch {
  } finally {
    wakePending = false
  }
}
function sideColor(side) {
  const value = state.opts[side];
  if (!state.opts.light)
    return value;
  // 浅色背景上的识别色维持足够文字对比度。
  const rgb = [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16));
  const linear = n => {
    const v = n / 255;
    return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4
  };
  while (rgb.reduce((sum, n, i) => sum + linear(n) * [.2126, .7152, .0722][i], 0) > .16) {
    for (let i = 0; i < 3; i++) rgb[i] = Math.floor(rgb[i] * .94);
  }
  return 'rgb(' + rgb.join(',') + ')';
}
function appearance() {
  document.documentElement.classList.toggle('light', state.opts.light);
  for (const [k, v] of [['--blue', sideColor('a')], ['--red', sideColor('b')]])
    document.documentElement.style.setProperty(k, v);
  preview()
}
function setPage(p) {
  state.page = p;
  $('#setup').hidden = p !== 'setup';
  $('#match').hidden = p !== 'match';
  $('#finish').hidden = p !== 'finish';
  $('#endTitle').textContent = state.info.title;
  if (p === 'setup') {
    summary();
    for (const k in state.info) config.elements[k].value = state.info[k]
  }
  if (p === 'match') {
    buildMatch();
    wake()
  } else if (wakeLock)
    wakeLock.release().catch(() => {});
  if (!isMirror)
    syncProject();
  window.scrollTo(0, 0)
}
function clockView(k, dual) {
  const n = el('div', 'clockCard' + (dual ? ' dual' : ''));
  n.dataset.key = k;
  n.style.setProperty('--team', sideColor(k));
  if (dual)
    n.append(el('div', 'clockLabel'));
  n.append(el('div', 'digits'));
  const track = el('div', 'track');
  track.append(el('i'));
  n.append(track, el('div', 'warning'));
  return n
}
function buildMatch() {
  const s = stage(), d = state.info;
  $('#eventName').textContent = d.title;
  $('#eventMeta').textContent = [
    d.round, s.group, '流程 ' + (state.index + 1) + ' / ' + state.flow.length
  ].filter(Boolean).join('　·　');
  $('#speaker').textContent = s.name;
  $('#teams').replaceChildren(...['a', 'b'].map(k => {
    const t = el('section', 'team');
    t.dataset.side = k;
    t.style.setProperty('--team', sideColor(k));
    t.append(
        el('span', 'badge', sideName[k]), el('h2', 'teamName', d[k]),
        el('p', 'stance', d[k + 'Stance']));
    return t
  }));
  $('#clocks').replaceChildren(...(s.mode === 'display'  ? [] :
                                       s.mode === 'dual' ? ['a', 'b'] :
                                                           ['a'])
                                   .map(k => clockView(k, s.mode === 'dual')));
  $('#next').textContent = state.index + 1 < state.flow.length ?
      '下一流程　' + state.flow[state.index + 1].name :
      '最后一个流程';
  signature = '';
  render()
}
const actionNames = {
  prev: '上一环节',
  next: '下一环节',
  reset: '重置',
  switch: '切换发言方',
  overview: '流程总览',
  full: '全屏投影',
  settings: '设置',
  edit: '编辑流程',
  rules: '赛事规则',
  back: '返回赛事配置',
  correct: '修正时间',
  project: '投影窗口',
  end: '结束比赛'
};
function actionButton(a, label = actionNames[a], cls = '', sym = '') {
  return btn(label, () => act(a), cls, sym)
}
function render() {
  if (state.page !== 'match')
    return;
  const s = stage(), dual = s.mode === 'dual', display = s.mode === 'display', k = clock.active,
        now = performance.now(), drained = clock.value(k, now) <= 0,
        all = dual ? drained && clock.value(other(k), now) <= 0 : drained;
  const status = display ? '展示中' :
      all                ? '时间到' :
      clock.running      ? '计时中' :
      drained            ? sideName[k] + '时间到' :
      clock.began        ? '已暂停' :
                           '准备开始';
  setText($('#stateLine'), status);
  document.querySelectorAll('.team').forEach(
      n => n.classList.toggle(
          'active', dual ? n.dataset.side === k : s.side === 'both' || s.side === n.dataset.side));
  for (const n of $('#clocks').children) {
    const key = n.dataset.key, ms = clock.value(key, now), sec = Math.ceil(ms / 1000);
    const color = sec <= 5 ? 'var(--urgent)' : sec <= 30 ? 'var(--amber)' : '';
    n.style.setProperty('--clock', color);
    setText(n.querySelector('.digits'), format(ms));
    setText(
        n.querySelector('.warning'),
        sec === 0     ? '时间到' :
            sec <= 5  ? '最后 5 秒' :
            sec <= 30 ? '最后 30 秒' :
                        '');
    n.querySelector('.track i').style.transform =
        'scaleX(' + Math.min(1, ms / (s.seconds * 1000)) + ')';
    if (dual) {
      n.classList.toggle('selected', key === k);
      setText(
          n.querySelector('.clockLabel'),
          sideName[key] + ' · ' +
              (ms === 0                       ? '时间用尽' :
                   key === k && clock.running ? '正在发言' :
                                                '等待发言'))
    }
  }
  if (isMirror)
    return;
  const sig = [
    state.index, state.flow.length, status, k, all, !!projection && !projection.closed,
    stage().mode, document.body.classList.contains('immersive')
  ].join('/');
  if (sig === signature)
    return;
  signature = sig;
  const nav = $('#actions');
  nav.replaceChildren();
  const prev = actionButton('prev', undefined, '', 'prev');
  prev.disabled = state.index === 0;
  nav.append(prev);
  if (!display) {
    const b = actionButton(
        'toggle',
        clock.running   ? '暂停计时' :
            all         ? '时间到' :
            drained     ? '开始' + sideName[other(k)] + '计时' :
            clock.began ? '继续计时' :
                          '开始计时',
        dual && clock.running ? '' : 'primary', clock.running ? 'pause' : 'play');
    b.disabled = all;
    nav.append(b)
  }
  if (dual) {
    const b = actionButton('switch', '切换发言方', clock.running ? 'primary' : '', 'swap');
    b.disabled = clock.value(other(k), now) <= 0;
    nav.append(b)
  }
  nav.append(
      actionButton('reset', undefined, '', 'reset'),
      actionButton(
          'next', state.index === state.flow.length - 1 ? '结束比赛' : '下一环节', '', 'next'));
  if (document.body.classList.contains('immersive'))
    nav.append(actionButton('full', '退出投影', '', 'full'));
  if (dual && !document.body.classList.contains('immersive')) {
    for (const side of ['a', 'b']) {
      const button = actionButton(side, sideName[side] + '发言');
      button.disabled = clock.value(side, now) <= 0 || clock.running && side === k;
      nav.append(button);
    }
  }
  const sec = $('#secondary');
  sec.replaceChildren();
  for (const [a, i] of [
           ['overview', 'flow'], ['correct', ''], ['full', 'full'], ['project', 'screen'],
           ['settings', 'sliders'], ['rules', 'book'], ['back', ''], ['end', '']]) {
    if (a === 'correct' && display)
      continue;
    sec.append(actionButton(
        a, a === 'project' && projection && !projection.closed ? '查看投影窗口' : actionNames[a],
        'flat', i))
  }
}
function modal(title, ...nodes) {
  const d = $('#modal');
  $('#modalTitle').textContent = title;
  $('#content').replaceChildren(...nodes);
  if (!d.open)
    d.showModal();
  $('#dismiss').focus()
}
function closeModal() {
  if ($('#modal').open)
    $('#modal').close();
  if (!isMirror)
    sound.stop()
}
$('#dismiss').onclick = closeModal;
$('#modal').addEventListener('click', e => {
  if (e.target === $('#modal')) {
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      closeModal()
  }
});
function confirmAction(title, body, ok, fn) {
  const row = el('div', 'tools dialogActions');
  row.append(btn('取消', closeModal), btn(ok, () => {
               closeModal();
               fn()
             }, 'primary'));
  modal(title, el('p', 'muted', body), row)
}
function go(i) {
  if (i < 0 || i >= state.flow.length || i === state.index)
    return;
  const apply = () => {
    clock.pause();
    if (i === state.index + 1 || clock.began)
      state.completed.add(stage().id);
    state.index = i;
    state.completed.delete(stage().id);
    clock.reset();
    closeModal();
    buildMatch();
    syncProject()
  };
  if (clock.began)
    confirmAction(
        '切换比赛环节？', '当前环节将停止，进入目标环节后等待手动开始。', '确认切换', apply);
  else
    apply()
}
function endMatch() {
  confirmAction('确认结束比赛？', '结束后将显示致谢画面。', '结束比赛', () => {
    clock.pause();
    state.completed.add(stage().id);
    setPage('finish')
  })
}
function overview() {
  modal('赛事流程总览', ...state.flow.map((s, i) => {
    const b = btn('', () => go(i), 'overview' + (i === state.index ? ' current' : ''));
    b.append(
        el('span', '', String(i + 1).padStart(2, '0') + '　' + s.name),
        el('small', 'muted',
           i === state.index             ? '当前环节' :
               state.completed.has(s.id) ? '已完成' :
                                           '未开始'));
    return b
  }))
}
function help() {
  const keys = [
    ['Space', '开始 / 暂停 / 继续'], ['Enter', '自由辩论切换发言方'],
    ['← / →', '上一环节 / 下一环节'], ['1 / 2', '正方 / 反方开始发言'], ['R', '重置当前环节'],
    ['F', '切换全屏'], ['M', '开关提示音'], ['H', '查看快捷键']
  ];
  modal('键盘快捷键', ...keys.map(([k, v]) => {
    const r = el('div', 'keyRow');
    r.append(el('span', '', v), el('kbd', 'key', k));
    return r
  }))
}
function times(ms) {
  const sec = Math.ceil(ms / 1000), row = el('div', 'two fieldtimes'),
        m = input(Math.floor(sec / 60), 'number'), s = input(sec % 60, 'number');
  for (const [i, max] of [[m, 99], [s, 59]]) {
    i.min = 0;
    i.max = max;
    i.step = 1;
    i.required = true
  }
  row.append(field('分钟', m), field('秒', s));
  return {
    row,
        read: () =>
            m.checkValidity() && s.checkValidity() ? Number(m.value) * 60 + Number(s.value) : NaN
  }
}
function correct() {  // 修正前冻结计时，操作完成后由主席手动继续。
  clock.pause();
  render();
  syncProject();
  const pairs =
      (stage().mode === 'dual' ? ['a', 'b'] : ['a']).map(k => [k, times(clock.remaining[k])]);
  const form = el('form', 'stack');
  for (const [k, t] of pairs) {
    form.append(el('b', '', pairs.length === 2 ? sideName[k] + '剩余时间' : '当前剩余时间'), t.row)
  }
  const b = el('button', 'primary', '应用修正');
  form.append(b);
  form.onsubmit = e => {
    e.preventDefault();
    for (const [k, t] of pairs) {
      if (t.read() !== Math.ceil(clock.remaining[k] / 1000))
        clock.remaining[k] = t.read() * 1000
    }
    clock.began = true;
    closeModal();
    render();
    syncProject()
  };
  modal('修正剩余时间', el('p', 'muted', '计时已停止。修正后可手动继续。'), form)
}
function settings() {
  const o = state.opts, nodes = [];
  const checks = el('div', 'two');
  for (const [key, label] of [
           ['sound', '全部提示音'], ['thirty', '最后 30 秒 · 双音钟声'], ['last', '最后 5 秒 · 每秒一声'],
           ['end', '归零结束提醒']]) {
    const c = input('', 'checkbox');
    c.checked = o[key];
    c.onchange = () => {
      o[key] = c.checked;
      sound.stop()
    };
    const l = el('label', 'check');
    l.append(c, label);
    checks.append(l)
  }
  nodes.push(checks);
  const vol = input(o.volume, 'range');
  vol.min = 0;
  vol.max = 1;
  vol.step = .01;
  const label = el('span', '', Math.round(o.volume * 100) + '%'), r = el('div', 'row');
  r.append(vol, label);
  vol.setAttribute('aria-label', '提示音音量');
  vol.oninput = () => {
    o.volume = Number(vol.value);
    label.textContent = Math.round(o.volume * 100) + '%'
  };
  const tests = el('div', 'tools');
  for (const [key, v] of [['thirty', '30 秒'], ['last', '5 秒'], ['end', '结束音']])
    tests.append(btn('试听' + v, async () => {
      sound.unlock();
      try {
        await sound.ctx?.resume();
        sound.tone(key, true)
      } catch {
      }
    }));
  nodes.push(field('提示音音量', r), tests);
  const sw = el('div', 'tools');
  for (const k of ['a', 'b']) {
    const c = input(o[k], 'color');
    c.oninput = () => {
      o[k] = c.value;
      appearance();
      if (state.page === 'match')
        buildMatch();
      syncProject()
    };
    sw.append(field(sideName[k] + '识别色', c))
  }
  sw.append(btn('互换颜色', () => {
              [o.a, o.b] = [o.b, o.a];
              appearance();
              if (state.page === 'match')
                buildMatch();
              syncProject();
              settings()
            }, '', 'swap'), btn(o.light ? '切换深色' : '切换浅色', () => {
              toggleTheme();
              settings()
            }));
  nodes.push(sw);
  if (state.page === 'match') {
    const r = el('div', 'tools');
    r.append(btn('修改赛事信息', editInfo), btn('编辑赛事流程', editor));
    nodes.push(r)
  }
  modal('计时与外观', ...nodes)
}
function editInfo() {
  const f = el('form', 'stack');
  f.autocomplete = 'off';
  const fields = {};
  for (const [k, title] of Object.entries({
         title: '赛事名称',
         round: '场次（选填）',
         a: '正方队名',
         aStance: '正方辩题',
         b: '反方队名',
         bStance: '反方辩题'
       })) {
    const n = k.endsWith('Stance') ? el('textarea') : input('');
    n.value = state.info[k];
    n.required = k !== 'round';
    n.oninput = () => n.setCustomValidity('');
    fields[k] = n;
    f.append(field(title, n))
  }
  f.append(el('button', 'primary', '保存赛事信息'));
  f.onsubmit = e => {
    e.preventDefault();
    if (!validate(f))
      return;
    for (const k in fields) state.info[k] = fields[k].value.trim();
    closeModal();
    buildMatch();
    syncProject()
  };
  modal('修改赛事信息', f)
}
// 编辑器只操作临时副本，保存时按流程 ID 对齐当前环节。
function editor() {
  let draft = state.flow.map(s => ({...s, min: Math.floor(s.seconds / 60), sec: s.seconds % 60})),
      idx = state.page === 'match' ? state.index : 0;
  function draw() {
    const s = draft[idx],
          list =
              select(Object.fromEntries(draft.map((v, i) => [i, (i + 1) + ' · ' + v.name])), idx);
    list.onchange = () => {
      idx = Number(list.value);
      draw()
    };
    const top = field('选择要编辑的流程', list), tools = el('div', 'tools');
    const move = delta => {
      const j = idx + delta;
      [draft[idx], draft[j]] = [draft[j], draft[idx]];
      idx = j;
      draw()
    };
    const up = btn('上移', () => move(-1), '', 'up'), down = btn('下移', () => move(1), '', 'down'),
          del = btn('删除', () => {
            draft.splice(idx, 1);
            idx = Math.min(idx, draft.length - 1);
            draw()
          }, '', 'trash');
    up.disabled = !idx;
    down.disabled = idx === draft.length - 1;
    del.disabled = draft.length === 1;
    tools.append(up, down, del, btn('新增流程', () => {
                   draft.splice(idx + 1, 0, {
                     id: ++uid,
                     group: s.group,
                     name: '新增发言',
                     seconds: 60,
                     min: 1,
                     sec: 0,
                     mode: 'a',
                     side: 'a'
                   });
                   idx++;
                   draw()
                 }));
    const name = input(s.name), group = input(s.group), mode = select(modes, s.mode),
          side = select(
              s.mode === 'dual' || s.mode === 'cross' ? {a: '正方', b: '反方'} : sideName, s.side);
    name.oninput = () => {
      s.name = name.value;
      list.selectedOptions[0].textContent = (idx + 1) + ' · ' + s.name
    };
    group.oninput = () => s.group = group.value;
    mode.onchange = () => {
      s.mode = mode.value;
      s.side = ['a', 'b'].includes(s.mode)   ? s.mode :
          ['dual', 'cross'].includes(s.mode) ? (s.side === 'b' ? 'b' : 'a') :
                                               'both';
      draw()
    };
    side.disabled = ['a', 'b', 'break'].includes(s.mode);
    side.onchange = () => s.side = side.value;
    const t = times(0), [mi, se] = t.row.querySelectorAll('input');
    mi.value = s.min;
    se.value = s.sec;
    mi.oninput = () => s.min = mi.value;
    se.oninput = () => s.sec = se.value;
    const row = el('div', 'two');
    row.append(field('计时模式', mode), field(s.mode === 'dual' ? '先发方' : '发言方', side));
    const actions = el('div', 'between tools');
    actions.append(
        btn('恢复默认赛制',
            () => confirmAction(
                '恢复默认赛制？', '将用默认的 14 项流程替换本次草稿。', '恢复默认',
                () => {
                  draft = defaults().map(
                      v => ({...v, min: Math.floor(v.seconds / 60), sec: v.seconds % 60}));
                  idx = 0;
                  draw()
                })),
        btn('保存流程', save, 'primary'));
    const nodes = [
      top, tools, field('所属环节名称', group), field('流程名称 / 发言辩手或质询双方', name), row
    ];
    if (s.mode !== 'display')
      nodes.push(
          el('div', 'small muted', s.mode === 'dual' ? '以下时长分别分配给正反双方' : '本流程时长'),
          t.row);
    nodes.push(actions);
    modal('赛事流程编辑器', ...nodes)
  }
  function save() {
    for (let i = 0; i < draft.length; i++) {
      const s = draft[i], m = Number(s.min), t = Number(s.sec);
      if (!s.name.trim() || !s.group.trim() ||
          s.mode !== 'display' &&
              (s.min === '' || s.sec === '' || !Number.isInteger(m) || !Number.isInteger(t) ||
               m < 0 || m > 99 || t < 0 || t > 59 || m + t <= 0)) {
        idx = i;
        draw();
        $('#content')
            .prepend(
                el('p', 'error',
                   '请填写环节和发言名称，计时时长须在 00:01 至 99:59 之间，秒数小于 60。'));
        return
      }
    }
    const old = stage(),
          flow = draft.map(({min, sec, ...s}) => ({
                             ...s,
                             name: s.name.trim(),
                             group: s.group.trim(),
                             seconds: s.mode === 'display' ? 0 : Number(min) * 60 + Number(sec)
                           })),
          i = flow.findIndex(s => s.id === old.id),
          changed = i < 0 || ['mode', 'side', 'seconds'].some(k => flow[i][k] !== old[k]);
    const apply = () => {
      if (changed)
        clock.pause();
      state.flow = flow;
      state.index = state.page === 'setup' ? 0 : i < 0 ? Math.min(state.index, flow.length - 1) : i;
      if (changed)
        clock.reset();
      state.dirty = true;
      closeModal();
      summary();
      if (state.page === 'match')
        buildMatch();
      syncProject()
    };
    if (state.page === 'match' && changed && clock.began)
      confirmAction(
          '重新准备当前环节？', '此次修改涉及当前计时器，保存将重置当前环节的剩余时间。',
          '保存并重置', apply);
    else
      apply()
  }
  draw()
}
function toggleTheme() {
  state.opts.light = !state.opts.light;
  appearance();
  if (state.page === 'match')
    buildMatch();
  syncProject()
}
function showTools() {
  document.body.classList.remove('idle');
  clearTimeout(idleTimer);
  if (document.body.classList.contains('immersive'))
    idleTimer = setTimeout(() => document.body.classList.add('idle'), 2800)
}
function immersive(on) {
  document.body.classList.toggle('immersive', on);
  showTools();
  signature = '';
  render()
}
function fullElement() {
  return document.fullscreenElement || document.webkitFullscreenElement
}
async function full() {
  if (fullElement()) {
    try {
      await (document.exitFullscreen || document.webkitExitFullscreen).call(document)
    } catch {
    }
    immersive(false);
    return
  }
  if (document.body.classList.contains('immersive')) {
    immersive(false);
    return
  }
  immersive(true);
  try {
    const root = document.documentElement,
          request = root.requestFullscreen || root.webkitRequestFullscreen;
    if (request)
      await request.call(root)
  } catch { /* 页面沉浸布局仍然可用。 */
  }
}
for (const ev of ['fullscreenchange', 'webkitfullscreenchange'])
  document.addEventListener(ev, () => immersive(!!fullElement()));
document.addEventListener('pointermove', () => {
  if (document.body.classList.contains('immersive'))
    showTools()
});
function openProject() {
  if (projection && !projection.closed) {
    projection.focus();
    syncProject();
    return
  }
  const u = new URL(location.href);
  u.hash = 'projection';
  projection = window.open(u.href, '_blank', 'popup,width=1100,height=700');
  if (!projection)
    toast('投影窗口被拦截，请允许弹窗后重试。');
  else
    toast('投影窗口已打开，可移至第二块屏幕。');
  render()
}
function syncProject() {
  if (isMirror || !projection || projection.closed)
    return;
  const now = performance.now();
  projection.postMessage(
      {
        type: 'debate-frame',
        page: state.page,
        info: state.info,
        flow: state.flow,
        index: state.index,
        opts: state.opts,
        active: clock.active,
        running: clock.running,
        began: clock.began,
        remaining: {a: clock.value('a', now), b: clock.value('b', now)},
        at: Date.now()
      },
      '*')
}
window.addEventListener('message', e => {
  const data = e.data;
  if (!data)
    return;
  if (!isMirror) {
    if (e.source !== projection)
      return;
    if (data.type === 'debate-ready')
      syncProject();
    return
  }
  if (e.source !== window.opener || data.type !== 'debate-frame')
    return;
  const prev = remote;
  remote = JSON.stringify([data.page, data.info, data.flow, data.index, data.opts]);
  Object.assign(state, {info: data.info, flow: data.flow, index: data.index, opts: data.opts});
  Object.assign(clock, {
    active: data.active,
    remaining: data.remaining,
    running: data.running,
    began: data.began,
    started: performance.now() - Math.max(0, Date.now() - data.at)
  });
  if (prev !== remote) {
    appearance();
    setPage(data.page === 'setup' ? 'finish' : data.page);
    $('#finish h1').textContent = data.page === 'setup' ? '等待比赛开始' : '比赛结束';
    $('#finish p').textContent = data.page === 'setup' ? '控制台正在配置赛事' : '感谢双方辩手'
  } else
    render()
});
function act(a) {
  if (isMirror) {
    if (a === 'full')
      full();
    return
  }
  if (['toggle', 'switch', 'a', 'b', 'next', 'prev', 'reset'].includes(a)) {
    const now = performance.now();
    if (lastPressed === a && now - lastPressTime < 170)
      return;
    lastPressed = a;
    lastPressTime = now
  }
  if (a === 'theme')
    return toggleTheme();
  if (a === 'help')
    return help();
  if (a === 'settings')
    return settings();
  if (a === 'edit')
    return editor();
  if (a === 'rules') {
    const ol = el('ol', 'rulelist');
    rules.forEach(v => ol.append(el('li', '', v)));
    return modal('赛事规则', ol)
  }
  if (a === 'back')
    return confirmAction(
        '返回赛事配置？', '将停止本场计时，保留本页填写的赛事信息。', '返回配置', () => {
          clock.pause();
          if (document.body.classList.contains('immersive'))
            full();
          setPage('setup')
        });
  if (state.page !== 'match')
    return;
  sound.unlock();
  clock.tick();
  switch (a) {
    case 'toggle':
      if (clock.running)
        clock.pause();
      else {
        let k = clock.active;
        if (stage().mode === 'dual' && clock.remaining[k] <= 0)
          k = other(k);
        clock.start(k)
      }
      break;
    case 'switch':
    case 'a':
    case 'b':
      clock.switch(a === 'switch' ? other(clock.active) : a);
      break;
    case 'next':
      if (state.index === state.flow.length - 1)
        endMatch();
      else
        go(state.index + 1);
      break;
    case 'prev':
      go(state.index - 1);
      break;
    case 'reset':
      confirmAction('重置当前环节？', '本环节将恢复初始时长，并等待重新开始。', '重置计时', () => {
        clock.reset();
        render();
        syncProject()
      });
      break;
    case 'overview':
      overview();
      break;
    case 'correct':
      correct();
      break;
    case 'project':
      openProject();
      break;
    case 'full':
      full();
      break;
    case 'end':
      endMatch();
      break;
    case 'mute':
      state.opts.sound = !state.opts.sound;
      sound.stop();
      toast(state.opts.sound ? '提示音已开启' : '提示音已关闭');
      break
  }
  render();
  syncProject()
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b)
    act(b.dataset.act)
});
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || $('#modal').open ||
      e.target.closest('input,textarea,select,[contenteditable="true"]'))
    return;
  if (e.key === 'Escape' && document.body.classList.contains('immersive') && !fullElement()) {
    immersive(false);
    return
  }
  if (isMirror) {
    if (e.key.toLowerCase() === 'f' && !e.repeat)
      full();
    return
  }
  if (state.page !== 'match')
    return;
  const map = {
    ' ': 'toggle',
    enter: 'switch',
    arrowleft: 'prev',
    arrowright: 'next',
    '1': 'a',
    '2': 'b',
    r: 'reset',
    f: 'full',
    m: 'mute',
    h: 'help'
  };
  const a = map[e.key.toLowerCase()];
  if (!a || a === 'switch' && stage().mode !== 'dual')
    return;
  e.preventDefault();
  if (!e.repeat) {
    act(a);
    showTools()
  }
});
let lastSync = 0;
function tick() {
  if (state.page !== 'match')
    return;
  if (!isMirror)
    clock.tick();
  render();
  if (!isMirror && performance.now() - lastSync > 800) {
    lastSync = performance.now();
    syncProject()
  }
}
setInterval(tick, 75);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    tick();
    wake();
    if (isMirror)
      window.opener?.postMessage({type: 'debate-ready'}, '*')
  }
});
window.addEventListener('focus', tick);
window.addEventListener('beforeunload', e => {
  if (!isMirror && (state.dirty || state.page === 'match')) {
    e.preventDefault();
    e.returnValue = ''
  }
});
window.addEventListener('pagehide', () => {
  if (projection && !projection.closed)
    projection.close()
});
window.addEventListener('pageshow', e => {
  if (e.persisted)
    location.reload()
});
if (isMirror) {
  document.body.classList.add('mirror');
  $('#setup').hidden = true;
  $('#finish button').hidden = true;
  $('#projectFull').hidden = false;
  window.opener.postMessage({type: 'debate-ready'}, '*');
  setInterval(() => {
    if (!window.opener || window.opener.closed) {
      clock.running = false;
      $('#match').hidden = true;
      $('#finish').hidden = true;
      $('#notice').hidden = false;
      $('#notice').textContent = '控制台已关闭'
    }
  }, 1000)
} else {
  config.reset();
  summary();
  appearance()
}

