import { bank, version, questions, scales, voices, scenes, decisions, scenarioBase, score, pct } from './model.mjs';
import { researchPage } from './research.mjs';

const main = document.querySelector('main');
const storageKey = 'clothes-choose-us-draft-' + version;
const apiOrigin = location.hostname === 'suyouchu.github.io'
  ? 'https://clothes-choose-us-studio.limitlessray128.chatgpt.site'
  : '';
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const action = (label, path, primary = false) => `<a class="action ${primary ? 'primary' : ''}" href="#${path}">${label}</a>`;
const submit = label => `<button class="action primary" type="submit">${label}</button>`;
const error = '<p class="error" role="alert"></p>';
let draft;
try { draft = JSON.parse(sessionStorage.getItem(storageKey)); } catch { draft = null; }
let finished;

function render(markup, focus = true) {
  main.innerHTML = markup;
  if (focus) { main.focus(); window.scrollTo(0, 0); }
}
function save() {
  try { sessionStorage.setItem(storageKey, JSON.stringify(draft)); } catch {}
}
function clear() {
  draft = null;
  finished = null;
  try { sessionStorage.removeItem(storageKey); } catch {}
}
function home() {
  render(`<section class="hero">
    <div class="hero-copy"><p class="kicker">一项关于穿衣与评价的参与式研究</p>
    <h1>今天这身，<br><em>谁说了算？</em></h1>
    <p class="lead">面对同一件外套，换一群看你的人，你还会做出同样的选择吗？</p>
    <div class="actions">${action('开始线上试测','online',true)}${action('进入橱窗装置','installation')}</div></div>
    <figure class="photo"><img src="./coat.jpg" alt="玻璃橱窗里悬挂着一件红色外套"><figcaption>同一件外套 · 三种穿衣场景</figcaption></figure>
  </section>
  <section class="metrics" aria-label="研究规模"><div><strong>207</strong><span>首轮问卷样本</span></div><div><strong>32</strong><span>审美判断大类</span></div><div><strong>512</strong><span>完整双层画像</span></div></section>
  <section class="wrap section home-note"><div><h2>衣服怎样进入人际判断？</h2><p class="lead">从意见被采纳，到穿得合群，再到你愿不愿意走进镜头。</p></div><div class="actions">${action('查看三道调研题','research')}${action('浏览 32 个审美类型','types')}</div></section>`, false);
}
function consent(channel) {
  const online = channel === 'online';
  if (draft && draft.channel === channel) { step(); return; }
  render(`<section class="survey">
    <p class="kicker">${online ? '线上试测' : '装置入口'}</p>
    <h1>${online ? '你的穿衣选择' : '进橱窗之前'}</h1>
    <p class="lead">${online ? '先答 27 道穿衣题，再体验一个随机分配的场景。完成后会看到四字母资源画像与五字母审美判断结果。' : '先看同一件外套，再选一个准备走入的情境。比较你在条件揭晓前后的选择。'}</p>
    <form><div class="story"><p>本研究自愿参与。提交后，答案和场景选择将以随机编号存入研究资料。请勿在选填文字中填写姓名或联系方式。你可以在提交前随时退出。</p></div>
    <label class="checks"><input type="checkbox" required>我已阅读并同意提交答卷，用于衣着选择研究和汇总展示。</label>
    <div class="actions">${submit(online ? '开始答题' : '先看外套')}${action('返回首页','home')}</div></form>
  </section>`);
  main.querySelector('form').onsubmit = event => {
    event.preventDefault();
    finished = null;
    draft = { id: Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''),
      version, consent: true, channel, stage: online ? 'items' : 'pre', index: 0, tieIndex: 0, answers: {}, ties: {}, comment: '' };
    advance();
  };
}
function advance() { save(); step(); }
function step() {
  if (draft.stage === 'items') item();
  if (draft.stage === 'ties') tie();
  if (draft.stage === 'pre' || draft.stage === 'post') scenarioQuestion();
  if (draft.stage === 'choose') choose();
  if (draft.stage === 'review') review();
}
function radios(name, labels, previous) {
  return `<div class="options">${labels.map((label, index) => `<label class="option"><input type="radio" name="${name}" value="${index}" ${previous === index ? 'checked' : ''} required><span>${label}</span></label>`).join('')}</div>`;
}
function slider(name, value, left, right, missing = false) {
  const chosen = Number.isInteger(value);
  return `<div class="range-control">${!chosen && !missing ? `<label class="checks"><input type="checkbox" name="${name}-confirm">确认默认的 50 分</label>` : ''}
    <output for="${name}">${chosen ? value : '50'}</output>
    <input id="${name}" name="${name}" type="range" min="0" max="100" value="${chosen ? value : 50}" aria-label="${left} 至 ${right}">
    <div class="range-labels"><span>0 · ${left}</span><span>100 · ${right}</span></div></div>
    ${missing ? `<label class="checks"><input type="checkbox" name="${name}-missing" ${value === null ? 'checked' : ''}>无法判断</label>${chosen ? '' : `<label class="checks"><input type="checkbox" name="${name}-confirm">确认默认的 50 分</label>`}` : ''}`;
}
function attachRange(form, name, previous) {
  const input = form.elements[name];
  const confirm = form.elements[name + '-confirm'];
  const missing = form.elements[name + '-missing'];
  let touched = Number.isInteger(previous);
  input.addEventListener('input', () => {
    touched = true;
    if (missing) missing.checked = false;
    form.querySelector('output').value = input.value;
  });
  return () => {
    if (missing?.checked) return null;
    if (touched || confirm?.checked) return Number(input.value);
    return undefined;
  };
}
function backButton() { return '<button class="action" type="button" data-back>上一步</button>'; }
function hookBack(fn) { main.querySelector('[data-back]')?.addEventListener('click', fn); }
function item() {
  const index = draft.index;
  const q = questions[index];
  const previous = draft.answers[q.id];
  const resource = q.layer === '资源';
  render(`<section class="survey"><p class="kicker">${resource ? '最近半年的实际经历' : '想像以下穿衣情境'} · 第 ${index + 1} / 27 题</p>
    <progress class="progress" value="${index + 1}" max="27" aria-label="问卷进度"></progress>
    <h1>${q.prompt}</h1>
    <form>${resource ? slider('rating',previous,'完全不符合','非常符合',true) : radios('rating',[...scales,'无法判断'],previous === null ? 5 : previous / 25)}
    <div class="actions">${submit('继续')}${index ? backButton() : action('返回首页','home')}</div>${error}</form></section>`);
  const form = main.querySelector('form');
  const getRating = resource ? attachRange(form,'rating',previous) : () => {
    const value = Number(form.elements.rating.value);
    return value === 5 ? null : value * 25;
  };
  form.onsubmit = event => {
    event.preventDefault();
    const value = getRating();
    if (value === undefined) { form.querySelector('.error').textContent = '请移动滑杆、确认 50 分，或选择无法判断。'; return; }
    draft.answers[q.id] = value;
    if (index < questions.length - 1) { draft.index += 1; advance(); return; }
    const pending = tieAxes();
    draft.tieIndex = 0;
    draft.stage = pending.length ? 'ties' : 'pre';
    advance();
  };
  hookBack(() => { draft.index -= 1; advance(); });
}
function tieAxes() { return score(draft.answers, {}).axes.filter(a => a.value === 50); }
function tie() {
  const pending = tieAxes();
  const axis = bank.axes.find(a => a.id === pending[draft.tieIndex].id);
  const letters = [axis.low.letter, axis.high.letter, null];
  render(`<section class="survey"><p class="kicker">补充选择 · ${draft.tieIndex + 1} / ${pending.length}</p><h1>哪种体验更接近你？</h1>
  <p class="lead">${axis.cn}</p><form>${radios('tie',[axis.low.meaning,axis.high.meaning,'仍无法判断'],letters.indexOf(draft.ties[axis.id]))}
  <div class="actions">${submit('继续')}${backButton()}</div></form></section>`);
  main.querySelector('form').onsubmit = event => {
    event.preventDefault();
    draft.ties[axis.id] = letters[Number(event.currentTarget.elements.tie.value)];
    if (draft.tieIndex === pending.length - 1) draft.stage = 'pre';
    else draft.tieIndex += 1;
    advance();
  };
  hookBack(() => {
    if (draft.tieIndex) draft.tieIndex -= 1;
    else draft.stage = 'items';
    advance();
  });
}
function scenarioQuestion() {
  const isPost = draft.stage === 'post';
  const scene = scenes.find(s => s.id === draft.scene);
  const key = isPost ? 'post' : 'pre';
  const existing = draft[key];
  render(`<section class="survey"><p class="kicker">${isPost ? '条件揭晓 · ' + scene.title : '揭晓之前'}</p>
    <h1>你现在有多想穿这件外套出门？</h1>
    <div class="story scenario-story"><img src="./coat.jpg" alt="橱窗里的红色外套">
    <div><p>${scenarioBase}</p>${isPost ? `<p><strong>${scene.note}</strong></p>` : ''}</div></div>
    <form>${slider('rating',existing?.rating,'一点也不想','非常想')}
    <fieldset><legend>此刻你会怎么选？</legend>${radios('decision', decisions, existing?.decision)}</fieldset>
    <div class="actions">${submit(isPost ? '继续' : draft.channel === 'installation' ? '选择场景' : '揭晓场景')}
    ${isPost || draft.channel === 'online' ? backButton() : action('返回首页','home')}</div>${error}</form></section>`);
  const form = main.querySelector('form');
  const getRating = attachRange(form,'rating',existing?.rating);
  form.onsubmit = event => {
    event.preventDefault();
    const value = getRating();
    if (value === undefined) { form.querySelector('.error').textContent = '请移动滑杆或确认 50 分。'; return; }
    draft[key] = { rating: value, decision: Number(form.elements.decision.value) };
    if (isPost) draft.stage = 'review';
    else if (draft.channel === 'installation') draft.stage = 'choose';
    else {
      if (!draft.scene) draft.scene = scenes[Math.floor(Math.random() * scenes.length)].id;
      draft.stage = 'post';
    }
    advance();
  };
  hookBack(() => {
    if (isPost) draft.stage = draft.channel === 'installation' ? 'choose' : 'pre';
    else {
      draft.stage = tieAxes().length ? 'ties' : 'items';
      draft.tieIndex = Math.max(0,tieAxes().length - 1);
    }
    advance();
  });
}
function choose() {
  render(`<section class="wrap section"><p class="kicker">橱窗装置 · 情境选择</p><h1>你要去哪里？</h1>
  <div class="grid">${scenes.map(s => `<button type="button" class="card scenario" data-scene="${s.id}">
  <span class="scenario-title">${s.title}</span><span class="count">${pct(s.count)}</span>
  <span>${s.label}</span><span class="label">首轮问卷中，对应情境的勾选比例</span></button>`).join('')}</div>
  <div class="actions">${backButton()}</div></section>`);
  main.querySelectorAll('[data-scene]').forEach(button => button.onclick = () => {
    if (draft.scene !== button.dataset.scene) delete draft.post;
    draft.scene = button.dataset.scene;
    draft.stage = 'post';
    advance();
  });
  hookBack(() => { draft.stage = 'pre'; advance(); });
}
function review() {
  const online = draft.channel === 'online';
  render(`<section class="survey"><p class="kicker">提交前</p><h1>你最在意谁的标准？</h1>
    <form>${radios('voice',voices,draft.voice)}
    <label class="field"><span>这次穿衣选择里，哪些信息影响了你的决定？<span class="label">（选填）</span></span>
    <textarea name="comment" maxlength="600" placeholder="可以写下具体的衣服、场合或感受。">${esc(draft.comment)}</textarea></label>
    <div class="actions">${submit(online ? '提交并查看画像' : '提交并进入橱窗')}${backButton()}</div>${error}</form></section>`);
  const form = main.querySelector('form');
  form.elements.comment.oninput = () => { draft.comment = form.elements.comment.value; save(); };
  form.elements.voice.forEach(input => input.onchange = () => { draft.voice = Number(input.value); save(); });
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('[type=submit]');
    const back = form.querySelector('[data-back]');
    button.disabled = true;
    back.disabled = true;
    button.textContent = '正在提交…';
    const attempt = draft;
    try {
      const res = await fetch(apiOrigin + '/api/responses',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(attempt)});
      if (!res.ok) throw new Error('submission failed');
      if (draft !== attempt) return;
      clear();
      finished = attempt;
      location.hash = 'result';
    } catch {
      form.querySelector('.error').textContent = '提交暂未成功。答案仍保存在此页面，请重试。';
      button.disabled = false;
      back.disabled = false;
      button.textContent = online ? '提交并查看画像' : '提交并进入橱窗';
    }
  };
  hookBack(() => { draft.stage = 'post'; advance(); });
}
function radar(container, axes, color) {
  const canvas = container.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const center = 130, radius = 82;
  function point(index, scale) {
    const a = -Math.PI / 2 + index * 2 * Math.PI / axes.length;
    return [center + Math.cos(a) * scale * radius, center + Math.sin(a) * scale * radius];
  }
  ctx.strokeStyle = '#44605a';
  [0.25,0.5,0.75,1].forEach(scale => {
    ctx.beginPath();
    axes.forEach((_,i) => i ? ctx.lineTo(...point(i,scale)) : ctx.moveTo(...point(i,scale)));
    ctx.closePath(); ctx.stroke();
  });
  axes.forEach((_,i) => { ctx.beginPath(); ctx.moveTo(center,center); ctx.lineTo(...point(i,1)); ctx.stroke(); });
  ctx.strokeStyle = ctx.fillStyle = color;
  ctx.lineWidth = 2;
  if (axes.every(a => a.value !== null)) {
    ctx.beginPath();
    axes.forEach((a,i) => i ? ctx.lineTo(...point(i,a.value / 100)) : ctx.moveTo(...point(i,a.value / 100)));
    ctx.closePath();
    ctx.globalAlpha = 0.2; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke();
  }
  axes.forEach((a,i) => {
    if (a.value !== null) {
      ctx.beginPath(); ctx.arc(...point(i,a.value / 100),4,0,2*Math.PI); ctx.fill();
    }
  });
  const labels = {budget:'预算',knowledge:'服装知识',network:'社会关系',recognition:'意见声望',
    form:'形式材质',body:'身体体验',identity:'自我认同',meaning:'象征意义',setting:'场合期待'};
  ctx.font = '12px sans-serif';
  ctx.fillStyle = '#e3eee6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  axes.forEach((a,i) => ctx.fillText(labels[a.id],...point(i,1.25)));
}
function result() {
  if (!finished) { home(); return; }
  const scene = scenes.find(s => s.id === finished.scene);
  const change = `<div class="story"><p><strong>${scene.title}</strong> · 穿着意愿由 ${finished.pre.rating} 分变为 ${finished.post.rating} 分</p>
    <p>${decisions[finished.pre.decision]} → ${decisions[finished.post.decision]}</p></div>`;
  if (finished.channel === 'installation') {
    render(`<section class="survey"><p class="kicker">场景已选定 · 答卷已记录</p><h1>带着这个选择走进橱窗</h1>${change}
    <p>当你替一件衣服挑人时，你会拿什么作标准？</p><div class="actions">${action('下一位参与者','next',true)}</div></section>`);
    return;
  }
  const r = score(finished.answers,finished.ties);
  const plot = (layer,title) => `<article class="card" data-chart="${layer}"><h2>${title}</h2><canvas class="radar" width="260" height="260" aria-hidden="true"></canvas>
    <ul class="scores">${r.axes.filter(a => a.layer === layer).map(a => `<li><span>${a.name}<small>${a.letter} · ${a.label}</small></span><strong>${a.value === null ? '待定' : Math.round(a.value)}</strong></li>`).join('')}</ul></article>`;
  render(`<section class="wrap section"><p class="kicker">你的双层画像 · 答卷已记录</p><h1 class="result-title">${r.type?.name || '部分判断维度待定'}</h1>
    <p class="result-code mono">${r.fullCode}</p><p class="lead">${r.type?.description || '问号表示该维度的回答不足，或你在补充题中保留了判断。'}</p>
    <div class="result-grid">${plot('资源','四轴资源画像')}${plot('判断','五轴审美判断')}</div>
    <h2 style="margin-top:2rem">情境里的选择</h2>${change}<p class="notice">这是本次作答得到的试测画像。轴分范围为 0–100。</p>
    <div class="actions">${action('浏览 32 个审美类型','types',true)}${action('返回首页','home')}</div></section>`);
  for (const [layer,color] of [['资源','#dcfc91'],['判断','#8fd5ce']]) radar(main.querySelector(`[data-chart="${layer}"]`),r.axes.filter(a => a.layer === layer),color);
}
function types() {
  render(`<section class="wrap section"><p class="kicker">类型档案</p><h1>32 种审美判断</h1>
  <p class="lead">每种判断大类可搭配 16 种资源画像，共 512 种组合。五字母描述选择时的关注点，四字母补充做出选择时的资源条件。</p>
  <div class="grid cards32">${bank.classes.map(c => `<article class="card type-card"><code class="type-code">${c.code}</code><h3>${c.name}</h3><p>${c.description}</p></article>`).join('')}</div></section>`);
}

function admin() {
  render(`<section class="survey"><p class="kicker">研究后台</p><h1>试测答卷与六型候选</h1>
  <form><label class="field"><span>后台访问密钥</span><input type="password" name="key" required autocomplete="off"></label>
  <div class="actions">${submit('查看研究数据')}</div>${error}</form></section>`);
  const form = main.querySelector('form');
  form.onsubmit = async event => {
    event.preventDefault();
    const key = form.elements.key.value;
    const button = form.querySelector('button');
    button.disabled = true;
    try {
      const res = await fetch(apiOrigin + '/api/analysis',{headers:{Authorization:'Bearer ' + key},cache:'no-store'});
      if (res.status === 401) throw new Error('密钥无效。');
      if (!res.ok) throw new Error('数据暂时无法读取，请重试。');
      if (location.hash === '#admin') dashboard(await res.json(),key);
    } catch (err) { form.querySelector('.error').textContent = err.message; button.disabled = false; }
  };
}
function dashboard(data,key) {
  const rows = data.ranking;
  const tab = list => `<div class="table-wrap"><table><thead><tr><th>代码</th><th>样本数</th><th>更换决定占比</th><th>平均意愿变化</th></tr></thead>
  <tbody>${list.map(r => `<tr><td><code>${r.code}</code></td><td>${r.n}</td><td>${(100*r.changed/r.n).toFixed(0)}%</td><td>${(r.delta/r.n).toFixed(1)}</td></tr>`).join('')}</tbody></table></div>`;
  render(`<section class="wrap section"><p class="kicker">研究后台</p><h1>第二轮试测</h1>
    <p class="lead">线上 ${data.online} 份 · 橱窗 ${data.installation} 份 · 线上可分入五字母大类 ${data.scored} 份</p>
    <div class="actions"><button class="action primary" data-export="csv">导出答卷 CSV</button><button class="action" data-export="json">导出答卷 JSON</button></div>${error}
    <div class="admin-grid"><article class="card"><h2>六型候选</h2><p class="notice">只使用线上试测。至少有 5 份答卷的类型参与提名，按人数排序，同数按五字母码排序。前六为本轮样本候选，可结合情境差异与开放回答复核。</p>
    ${data.candidates.length ? data.candidates.map(r => `<p><code>${r.code}</code> · ${bank.classes.find(c => c.code === r.code)?.name} · ${r.n} 份</p>`).join('') : '<p>当前没有达到提名门槛的类型。</p>'}</article>
    <article class="card"><h2>线上大类分布</h2>${rows.length ? tab(rows) : '<p>待线上答卷提交。</p>'}</article></div>
    <article class="card" style="margin-top:1rem"><h2>同类里的 16 种资源画像</h2><label class="field"><span>选择审美判断大类</span><select>${bank.classes.map(c => `<option value="${c.code}">${c.code} · ${c.name}</option>`).join('')}</select></label><div id="profile-table"></div></article>
  </section>`);
  const select = main.querySelector('select');
  if (rows.length) select.value = rows[0].code;
  const update = () => {
    const selected = select.value;
    const list = data.profiles.filter(r => r.code.endsWith('-' + selected));
    const pending = list.filter(r => r.code.includes('?'));
    const table = bank.resources.map(resource => {
      const code = resource.code + '-' + selected;
      return list.find(r => r.code === code) ?? {code,n:0,changed:0,delta:0};
    });
    const profiles = document.querySelector('#profile-table');
    profiles.innerHTML = tab([...table,...pending]);
    profiles.querySelectorAll('tbody tr').forEach((row,index) => {
      if (table[index]?.n === 0) { row.cells[2].textContent = '—'; row.cells[3].textContent = '—'; }
    });
  };
  select.onchange = update; update();
  main.querySelectorAll('[data-export]').forEach(button => button.onclick = async () => {
    button.disabled = true;
    try {
      const format = button.dataset.export;
      const res = await fetch(apiOrigin + '/api/export?format=' + format,{headers:{Authorization:'Bearer ' + key},cache:'no-store'});
      if (!res.ok) throw new Error('导出失败，请重试。');
      const url = URL.createObjectURL(await res.blob());
      const a = Object.assign(document.createElement('a'),{href:url,download:'衣服挑人-第二轮答卷.' + format});
      a.click();
      setTimeout(() => URL.revokeObjectURL(url),1000);
    } catch (err) { main.querySelector('.error').textContent = err.message; }
    finally { button.disabled = false; }
  });
}
function route() {
  switch (location.hash.slice(1)) {
    case 'online': consent('online'); break;
    case 'installation': consent('installation'); break;
    case 'research': render(researchPage()); break;
    case 'types': types(); break;
    case 'admin': admin(); break;
    case 'result': result(); break;
    case 'next': clear(); location.replace('#installation'); break;
    default: home(); window.scrollTo(0,0);
  }
}
window.addEventListener('hashchange', route);
route();
