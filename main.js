// Copyright © 2026 Nankong. 保留所有权利
'use strict';
const byId = id => document.getElementById(id);
const viewer = byId('viewer');
const preview = byId('shot');
const choices = document.querySelectorAll('.chooser button');
let page = 'home';
let theme = 'light';
for (const item of choices) {
  item.addEventListener('click', () => {
    page = item.dataset.page || page;
    theme = item.dataset.theme || theme;
    for (const button of choices) {
      const on = button.dataset.page === page || button.dataset.theme === theme;
      button.setAttribute('aria-pressed', String(on));
    }
    preview.src = 'assets/' + page + '-' + theme + '.png';
    preview.alt = '万能VPN ' + (theme === 'light' ? '浅色' : '深色') + (page === 'home' ? '网络概览' : '并发队列');
  });
}
byId('zoom').addEventListener('click', () => {
  byId('large').src = preview.src;
  byId('large').alt = preview.alt;
  viewer.showModal();
});
byId('close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => byId('zoom').focus({preventScroll:true}));

const lanes = byId('lanes');
const play = byId('play');
const units = [];
const groups = [];
for (let g = 0; g < 12; g++) {
  const row = document.createElement('div');
  row.className = 'row';
  byId('grid').append(row);
  const parts = [];
  for (let j = 1; j <= 10; j++) {
    const block = document.createElement('i');
    row.append(block);
    const task = {node:block, index:10*g+j};
    units.push(task);
    parts.push(task);
  }
  const node = document.createElement('i');
  row.append(node);
  groups.push({node, children:parts});
}
const total = {children:groups};
const order = [total, ...groups, ...units];
const active = new Set();
let completed = 0;
let timer = null;
let started = false;
const done = job => job.value !== undefined;
function draw() {
  byId('done').textContent = completed;
  byId('active').textContent = '运行中 ' + (timer ? active.size : 0);
  let message = '准备就绪';
  if (done(total)) message = '总和 ' + total.value.toLocaleString('en-US');
  else if (!timer && started) message = '已暂停';
  else if (active.size > Number(lanes.value)) message = '等待当前任务完成';
  else if (active.has(total)) message = '汇总中';
  else if (started) message = '已完成 ' + groups.filter(done).length + ' 组小计';
  if (byId('phase').textContent !== message) byId('phase').textContent = message;
  play.textContent = done(total) ? '再来一次' : timer ? '暂停演示' : started ? '继续演示' : '开始演示';
}
function tick() {
  for (const job of active) {
    job.remaining--;
    if (job.remaining) continue;
    job.value = job.children ? job.children.reduce((sum, x) => sum + x.value, 0) : job.index ** 2;
    if (job.node) job.node.dataset.state = 'done';
    active.delete(job);
    completed++;
  }
  for (const job of order) {
    if (active.size >= Number(lanes.value)) break;
    if (active.has(job) || done(job) || (job.children && !job.children.every(done))) continue;
    active.add(job);
    job.remaining = job === total ? 6 : job.children ? 3 : 2 + (job.index % 3);
    if (job.node) job.node.dataset.state = 'run';
  }
  if (done(total)) stop();
  draw();
}
function stop() {
  clearInterval(timer);
  timer = null;
}
function reset() {
  stop();
  started = false;
  completed = 0;
  active.clear();
  for (const job of order) {
    delete job.value;
    if (job.node) delete job.node.dataset.state;
  }
  draw();
}
lanes.addEventListener('input', () => {
  byId('laneCount').value = lanes.value + ' 路';
  draw();
});
play.addEventListener('click', () => {
  if (timer) { stop(); draw(); return; }
  if (done(total)) reset();
  started = true;
  timer = setInterval(tick, 75);
  tick();
});
byId('reset').addEventListener('click', reset);
window.addEventListener('pagehide', () => { if (timer) { stop(); draw(); } });
lanes.dispatchEvent(new Event('input'));

function bindCopy(buttonId,sourceId,statusId,name) {
  const source = byId(sourceId);
  const status = byId(statusId);
  byId(buttonId).addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(source.textContent);
      status.textContent = '已复制' + name;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      if (copied) selection.removeAllRanges();
      status.textContent = copied ? '已复制' + name : '已选中' + name + '，请使用系统复制功能';
    }
  });
}
bindCopy('copy','checksum','copied',' SHA-256');
bindCopy('copyPrompt','promptText','promptStatus','提示词');
