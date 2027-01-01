// Copyright 2026-2027 ABESCN · https://github.com/ABESCN/BianXu
// SPDX-License-Identifier: Apache-2.0

/*
 * 赛程预览的索引与比赛指针相互独立。动效仅在配置页响应操作。
 * 交互设计参考 Motion Primitives 的 Animated Background 和 Sliding Number。
 */
(() => {
  'use strict';
  if (isMirror) return;
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const canMove = () => !motionQuery.matches && !!Element.prototype.animate;
  const setup = document.getElementById('setup');
  const surface = setup.querySelector('.stage-column');
  const phases = document.getElementById('phases');
  const readout = document.getElementById('stageReadout');
  const counter = document.getElementById('reels');
  const peekIndex = document.getElementById('peekIndex');
  const prev = document.getElementById('peekPrev');
  const next = document.getElementById('peekNext');
  const option = { duration: 290, easing: 'cubic-bezier(.22,1,.36,1)' };

  // 两方使用同一套字段样式，排列顺序与表单控件保持原样。
  for (const side of setup.querySelectorAll('.side')) {
    const name = side.querySelector('.sideHead').textContent;
    const [team, stance] = side.querySelectorAll('.field');
    const title = document.createElement('span');
    title.className = 'teamLabel';
    title.textContent = name + '队名';
    team.firstChild.replaceWith(title);
    stance.firstChild.nodeValue = name + '立场';
    side.querySelector('textarea').placeholder = '输入立场或辩题';
  }

  // 只在预览区翻动发生变化的数字。
  let previewIndex = 0, lastDisplay = '', groupStarts = [];
  function drawDigits(text, initial) {
    if (text === lastDisplay && !initial) return;
    const previous = lastDisplay;
    lastDisplay = text;
    counter.replaceChildren();
    Array.from(text).forEach((symbol, index) => {
      const wheel = document.createElement('span');
      wheel.className = /[0-9]/.test(symbol) ? 'wheel' : 'punctuation';
      const now = document.createElement('span');
      now.textContent = symbol;
      wheel.append(now);
      counter.append(wheel);
      if (initial || !canMove() || previous[index] === symbol ||
          !/[0-9]/.test(previous[index] || '') || !/[0-9]/.test(symbol)) return;
      const from = Number(previous[index]);
      let n = Number(symbol) - from;
      if (n > 5) n -= 10;
      if (n < -5) n += 10;
      const step = Math.sign(n);
      for (let i=0; i<Math.abs(n); i++) {
        const digit = document.createElement('span');
        digit.textContent = String((from + step*i + 10) % 10);
        wheel.append(digit);
        digit.animate([{transform:'translateY('+100*i*step+'%)'},{transform:'translateY('+100*(i*step-n)+'%)'}],
          {...option,fill:'both'}).finished.then(()=>digit.remove(),()=>digit.remove());
      }
      now.animate([{transform:'translateY('+n*100+'%)'},{transform:'translateY(0)'}],option);
    });
  }
  function mark(row, animate=true) {
    if (!row || !row.offsetHeight) return;
    const top = row.offsetTop;
    const height = row.offsetHeight;
    if(!animate) phases.classList.add('instant');
    phases.style.setProperty('--y',top+'px');
    phases.style.setProperty('--h',height+'px');
    if(!animate) { void phases.offsetTop; phases.classList.remove('instant'); }
  }
  function selectedRow() { return phases.querySelector('[aria-pressed=true]'); }
  function syncTitle(){
    const hasTitle = !!state.info.title;
    if (!state.flow[previewIndex]) return;
    document.getElementById('pvTitle').textContent = hasTitle ? state.info.title : state.flow[previewIndex].group;
    document.getElementById('pvRound').textContent = state.info.round ? ' · ' + state.info.round : '';
  }
  function selectPreview(i,initial=false){
    if(!state.flow.length) return;
    const changed = i !== previewIndex;
    previewIndex = (i+state.flow.length)%state.flow.length;
    const s=state.flow[previewIndex];
    const time = s.mode === 'display' ? '—' : format(s.seconds * 1000);
    readout.hidden = false;
    readout.textContent = s.name + (s.mode==='dual' ? ' · 每方' : '');
    readout.setAttribute('aria-label', '预览第'+(previewIndex+1)+'项，'+readout.textContent+'，'+time);
    if(!initial && canMove() && changed) {
      readout.getAnimations().forEach(a=>a.cancel());
      readout.animate([{opacity:.48,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{...option,duration:200});
    }
    drawDigits(time,initial);
    syncTitle();
    peekIndex.textContent = String(previewIndex+1).padStart(2,'0') + ' / ' + String(state.flow.length).padStart(2,'0');
    prev.disabled=next.disabled=state.flow.length===1;
    const rows=Array.from(phases.children);
    rows.forEach((row,index)=>row.setAttribute('aria-pressed',String(state.flow[groupStarts[index]].group===s.group)));
    mark(selectedRow(),!initial);
    surface.classList.add('enhanced');
    setup.classList.toggle('peeking', previewIndex > 0);
    const note = setup.querySelector('.formNote span');
    note.textContent=previewIndex ? '比赛将从第一项开始' : '信息仅保留在当前页面';
  }
  function bindPhases(){
    const starts = new Map();
    state.flow.forEach((s,i)=>{if(!starts.has(s.group)) starts.set(s.group,i)});
    groupStarts = [...starts.values()];
    const rows=Array.from(phases.children);
    if(!rows.length || rows.length!==groupStarts.length) return;
    const numbers=document.getElementById('stats');
    const [count,total]=numbers.children;
    if(count && total) {
      count.lastChild.textContent=' 项';
      total.lastChild.textContent=total.firstChild.textContent.includes(':')?'（分:秒）':' 分钟';
    }
    rows.forEach((row,i)=>{
      row.setAttribute('role','button');
      row.tabIndex=0;
      row.title='预览'+state.flow[groupStarts[i]].name;
      row.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch') mark(row)});
      row.addEventListener('focus',()=>mark(row));
      row.addEventListener('click',()=>selectPreview(groupStarts[i]));
      row.addEventListener('keydown',e=>{
        if(e.key===' ' || e.key==='Enter'){ e.preventDefault();row.click();return; }
        if(e.key==='ArrowDown'||e.key==='ArrowUp'){
          e.preventDefault();
          const jump = e.key==='ArrowUp' ? -1 : 1;
          rows[(i+rows.length+jump)%rows.length].focus();
        }
      });
    });
    selectPreview(0,true);
  }
  prev.addEventListener('click',()=>selectPreview(previewIndex-1));
  next.addEventListener('click',()=>selectPreview(previewIndex+1));
  phases.addEventListener('pointerleave',()=>mark(selectedRow()));
  phases.addEventListener('focusout',()=>mark(selectedRow()));
  setup.addEventListener('input',syncTitle);
  new MutationObserver(bindPhases).observe(phases,{childList:true});
  new MutationObserver(syncTitle).observe(document.documentElement,{attributeFilter:['class','style']});
  if (window.ResizeObserver) new ResizeObserver(()=>mark(selectedRow(),false)).observe(phases);
  bindPhases();
  const expand = document.getElementById('expandFlow');
  expand.addEventListener('click',()=>{
    const opening = expand.getAttribute('aria-expanded') !== 'true';
    expand.setAttribute('aria-expanded',String(opening));
    surface.classList.toggle('expanded',opening);
    if(opening)mark(selectedRow(),false);
  });


  // 预览区内的两条弧光只随鼠标移动，比赛页没有持续绘制任务。
  const box = surface.querySelector('.previewBox');
  const light = box.querySelector('.preview-light');
  const resetLight = () => {
    light.style.removeProperty('--dx');
    light.style.removeProperty('--dy');
  };
  box.addEventListener('pointermove', event => {
    if (motionQuery.matches || event.pointerType !== 'mouse' || event.target.closest('button')) {
      resetLight();
      return;
    }
    const { left, top, width, height } = box.getBoundingClientRect();
    light.style.setProperty('--dx', (20 * ((event.clientX - left) / width - .5)) + 'px');
    light.style.setProperty('--dy', (24 * ((event.clientY - top) / height - .5)) + 'px');
  });
  box.addEventListener('pointerleave', resetLight);
  motionQuery.addEventListener?.('change', resetLight);
})();
