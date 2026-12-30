// Copyright © 2026 Nankong. 保留所有权利
'use strict';
const byId = id => document.getElementById(id);
const viewer = byId('viewer');
const preview = byId('shot');
const choices = document.querySelectorAll('.chooser button');
const captions = {home:'网络概览', queue:'并发队列', tokens:'任务用量'};
const previewStatus = byId('previewStatus');
function updatePreview() {
  const valid = preview.naturalWidth > 0;
  previewStatus.hidden = valid;
  byId('zoom').disabled = !valid;
}
preview.addEventListener('error', updatePreview);
preview.addEventListener('load', updatePreview);
if (preview.complete) updatePreview();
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
    byId('zoom').disabled = true;
    previewStatus.hidden = true;
    preview.src = 'assets/' + page + '-' + theme + '.png?v=2.7.6';
    preview.alt = '万能VPN ' + (page === 'home' ? '2.7.6 ' : '2.7.0 ') + (theme === 'light' ? '浅色' : '深色') + captions[page] + '，示例数据';
    if (preview.complete) updatePreview();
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
  lanes.setAttribute('aria-valuetext', byId('laneCount').value);
  draw();
});
play.addEventListener('click', () => {
  if (timer) { stop(); draw(); return; }
  if (done(total)) reset();
  started = true;
  timer = setInterval(tick, 125);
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
bindCopy('winCopy','winChecksum','winCopied',' SHA-256');
bindCopy('copyPrompt','promptText','promptStatus','提示词');

// All four examples are local fixtures. No account, file or network access.
const periodPicker = document.querySelector('.period');
const examples = [...byId('samples').tBodies[0].rows];
const periods = [...periodPicker.querySelectorAll('button')];
const digits = new Intl.NumberFormat('zh-CN');
const value = n => digits.format(n);
const sumRow = byId('samples').tFoot.rows[0];
function fillRow(row, input, output) {
  [input,output,input + output].forEach((n,i) => { row.cells[i + 1].textContent = value(n); });
}
function showPeriod(selected) {
  const key = selected.dataset.period;
  let input = 0, output = 0;
  periods.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
  for (const row of examples) {
    const [read,write,cache,reason,count] = row.dataset[key].split(',').map(Number);
    fillRow(row,read,write);
    input += read;
    output += write;
    const rate = key === 'minute' ? ' · 输入 ' + value(read / 60) + '、输出 ' + value(write / 60) + ' tok/s' : '';
    row.nextElementSibling.cells[0].textContent = count ? value(count) + ' 次回报 · 缓存命中 ' + value(cache) + ' · 推理 ' + value(reason) + rate : '近 60 秒没有新的计量回执。';
  }
  sumRow.cells[0].textContent = selected.textContent;
  fillRow(sumRow,input,output);
  byId('usage-index').hidden = key !== 'lifetime';
  const summary = key === 'latest' ? '各任务最近一次合计' : key === 'lifetime' ? '累计可拆分' : selected.textContent + '共';
  byId('usage-summary').textContent = summary + ' ' + value(input + output) + ' Token';
}
examples.forEach((row,index) => {
  const name = row.cells[0];
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.textContent = name.textContent;
  name.replaceChildren(toggle);
  const detail = document.createElement('tr');
  detail.id = 'usage-detail-' + index;
  detail.hidden = true;
  detail.className = 'usage-detail';
  detail.insertCell().colSpan = 4;
  row.after(detail);
  toggle.setAttribute('aria-controls',detail.id);
  toggle.setAttribute('aria-expanded','false');
  toggle.addEventListener('click', () => {
    detail.hidden = !detail.hidden;
    toggle.setAttribute('aria-expanded',String(!detail.hidden));
  });
});
periods.forEach(button => button.addEventListener('click', () => showPeriod(button)));
showPeriod(periods.find(button => button.getAttribute('aria-pressed') === 'true'));
byId('usage-tip').textContent = '点任务名展开明细。';
periodPicker.hidden = false;
