const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fields = SHEET.parts.flatMap(p => p.questions.flatMap(q => q.fields));

const choice = (f, type, v, extra = '') =>
  `<label class="opt"><input type="${type}" name="${f.id}" value="${esc(v)}"><span>${esc(v)}${extra}</span></label>`;

function control(f) {
  if (f.type === 'area') return `<textarea id="${f.id}" rows="3" placeholder="${esc(f.ph || '')}"></textarea>`;
  if (f.type === 'radio' || f.type === 'check')
    return `<div class="opts">${f.options.map(v => choice(f, f.type === 'check' ? 'checkbox' : 'radio', v)).join('')}</div>` +
      (f.max ? `<p class="hint" role="status"><b id="${f.id}-n">0</b> / ${f.max} 選択中</p>` : '');
  if (f.type === 'style')
    return `<div class="styles">${f.options.map(o => choice(f, 'radio', o.v,
      `<small>${esc(o.sub)}</small>${o.art ? `<span class="shots">${[1, 2, 3, 4].map(i => `<img src="img/${o.art}${i}.webp" width="640" height="416" alt="" loading="lazy">`).join('')}</span>` : ''}`)).join('')}</div>`;
  if (f.type === 'pairs')
    return f.pairs.map(([name, a, b], i) => `<fieldset class="pair"><legend>${esc(name)}</legend><div>${[a, f.mid, b].map(v =>
      `<label><input type="radio" name="${f.id}-${i}" value="${esc(v)}"><span>${esc(v)}</span></label>`).join('')}</div></fieldset>`).join('');
  return `<input id="${f.id}" type="${f.type}" placeholder="${esc(f.ph || '')}" autocomplete="${f.auto || 'off'}"${f.required ? ' aria-required="true"' : ''}>`;
}

function fieldHtml(f) {
  const req = f.required ? '<em class="req">必須</em>' : '';
  const err = f.required ? `<p class="err" id="${f.id}-err" role="alert"></p>` : '';
  const single = !['radio', 'check', 'style', 'pairs'].includes(f.type);
  return single
    ? `<div class="field" id="f-${f.id}"><label class="name" for="${f.id}">${esc(f.label)}${req}</label><div>${control(f)}${err}</div></div>`
    : `<div class="field${f.hideLabel ? ' full' : ''}" id="f-${f.id}" role="group" aria-label="${esc(f.label)}">${f.hideLabel ? '' : `<span class="name">${esc(f.label)}${req}</span>`}<div>${control(f)}${err}</div></div>`;
}

// 画面を組み立てる
let n = 0;
$('form').innerHTML = SHEET.parts.map(p => `<p class="part">${esc(p.title)}</p>` + p.questions.map(q =>
  `<section class="q"><h2><span>Q${++n}</span>${esc(q.q)}${q.fields.some(f => f.required && f.hideLabel) ? '<em class="req">必須</em>' : ''}</h2>${q.hint ? `<p class="hint">${esc(q.hint)}</p>` : ''}${q.fields.map(fieldHtml).join('')}</section>`
).join('')).join('') + '<div class="send"><button type="submit">回答をまとめる</button></div>';
$('title').textContent = SHEET.title;
const bold = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
$('lead').innerHTML = `<h2>${SHEET.reason.h.split("|").map(t => `<span>${esc(t)}</span>`).join("")}</h2>
<img class="reason" src="img/reason.webp" width="1100" height="733" alt="お客様と制作者が、同じ完成イメージを思い浮かべている">
${SHEET.reason.p.map(t => `<p>${bold(t)}</p>`).join('')}
<h2>${esc(SHEET.flow.h)}</h2>
<ol>${SHEET.flow.steps.map(([t, d], i) => `<li><img src="img/step${i + 1}.webp" width="440" height="400" alt=""><div><b>${i + 1}. ${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}</div></li>`).join('')}</ol>`;
$('after').textContent = SHEET.after;

// ?name=会社名 で宛名を出し、会社名欄にも入れておく
const client = (new URLSearchParams(location.search).get('name') || '').trim().replace(/\s*様$/, '').slice(0, 60);
if (client) {
  $('client').textContent = `${client} 様`;
  $('client').hidden = false;
  document.title = `${client} 様 ${SHEET.title}`;
  $('company').value = client;
}

const picked = name => [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(x => x.value);
function answer(f) {
  if (f.type === 'pairs') return f.pairs.map((p, i) => `\n　${p[0]}：${picked(`${f.id}-${i}`)[0] || '（未回答）'}`).join('');
  if (['radio', 'check', 'style'].includes(f.type)) return picked(f.id).join('、');
  return $(f.id).value.trim().replace(/\n/g, '\n　');
}

$('form').addEventListener('input', e => {
  const f = fields.find(x => x.id === (e.target.name || e.target.id));
  if (f?.max) {
    if (picked(f.id).length > f.max) e.target.checked = false;
    $(`${f.id}-n`).textContent = picked(f.id).length;
  }
  if (f?.required) $(`${f.id}-err`).textContent = '';
  $('result').hidden = true; // 直したら、古いまとめを残さない
});

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const missing = fields.filter(f => f.required && !answer(f));
  fields.filter(f => f.required).forEach(f => {
    $(`${f.id}-err`).textContent = missing.includes(f) ? `${f.label}を${f.type === 'style' ? '選んで' : '入力して'}ください。` : '';
  });
  if (missing.length) {
    $('result').hidden = true;
    const box = $(`f-${missing[0].id}`);
    box.querySelector('input,textarea').focus({ preventScroll: true });
    box.scrollIntoView({ block: 'center' });
    return;
  }
  let i = 0;
  $('out').textContent = `【${SHEET.title}】\n` + SHEET.parts.flatMap(p => p.questions).map(q =>
    `\nQ${++i}. ${q.q}\n` + q.fields.map(f => f.type === 'pairs' ? answer(f).slice(1) : `・${f.label}：${answer(f) || '（未回答）'}`).join('\n')
  ).join('\n');
  $('copyMsg').textContent = '';
  $('result').hidden = false;
  $('result').focus({ preventScroll: true });
  $('result').scrollIntoView();
});

$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('out').textContent);
    $('copyMsg').textContent = 'コピーしました。担当者への連絡に貼り付けてください。';
  } catch {
    getSelection().selectAllChildren($('out'));
    $('copyMsg').textContent = document.execCommand('copy')
      ? 'コピーしました。担当者への連絡に貼り付けてください。'
      : '自動でコピーできませんでした。選択された文章を長押し（右クリック）してコピーしてください。';
  }
});
