const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fields = SHEET.parts.flatMap(p => p.questions.flatMap(q => q.fields));

// デザインイメージの絵（自作）
const ART = {
  trust: '<rect width="320" height="180" fill="#fff"/><rect x="14" y="11" width="46" height="8" fill="#1d6fc4"/><path d="M200 15h24m10 0h24m10 0h34" stroke="#9fb3c8" stroke-width="3"/><rect y="30" width="320" height="104" fill="#d9ebfb"/><circle cx="238" cy="72" r="21" fill="#f2cdb0"/><path d="M216 68c0-32 45-32 45 0-10-3-16-8-20-13-5 7-14 12-25 13z" fill="#4b3a33"/><path d="M196 134c2-28 20-38 42-38s40 10 42 38z" fill="#1d6fc4"/><path d="M230 96l8 13 8-13z" fill="#fff"/><path d="M20 60h120M20 78h92" stroke="#1b3a5c" stroke-width="9"/><rect x="20" y="98" width="70" height="18" rx="3" fill="#1d6fc4"/><path d="M20 150h80m20 0h80m20 0h80M20 162h56m44 0h56m44 0h56" stroke="#b9c9d8" stroke-width="4"/>',
  cool: '<rect width="320" height="180" fill="#101a33"/><path d="M190 180L320 34v146z" fill="#2b6bff"/><path d="M250 180l70-79v79z" fill="#7fd4ff"/><path d="M14 15h34m212 0h46" stroke="#fff" stroke-width="4"/><text x="12" y="82" font-family="Arial,sans-serif" font-weight="700" font-size="44" fill="#fff">NEXT</text><text x="12" y="124" font-family="Arial,sans-serif" font-weight="700" font-size="44" fill="#fff">VISION</text><path d="M14 146h110M14 158h76" stroke="#8c9ac0" stroke-width="3"/>',
  soft: '<rect width="320" height="180" fill="#fff8ef"/><circle cx="246" cy="84" r="62" fill="#ffd9c7"/><circle cx="186" cy="138" r="30" fill="#cfe8d5"/><circle cx="296" cy="146" r="20" fill="#ffe9a8"/><path d="M226 80h.1m38 0h.1" stroke="#7a5548" stroke-width="8" stroke-linecap="round"/><path d="M230 98q16 14 31 0" fill="none" stroke="#7a5548" stroke-width="4" stroke-linecap="round"/><path d="M22 54h112M22 74h84" stroke="#7a5548" stroke-width="9" stroke-linecap="round"/><path d="M22 96h96M22 108h70" stroke="#d6bfae" stroke-width="4" stroke-linecap="round"/><rect x="20" y="126" width="80" height="22" rx="11" fill="#ee8d6b"/>',
  calm: '<rect width="320" height="180" fill="#f6f4ef"/><rect x="120" width="200" height="142" fill="#a59c8c"/><path d="M120 142V96l70-34 60 26 70-42v96z" fill="#6d6659"/><circle cx="270" cy="30" r="11" fill="#efe9dc"/><g font-family="\'Yu Mincho\',\'Hiragino Mincho ProN\',serif" font-size="19" fill="#2e2a24"><text x="74" y="44">静</text><text x="74" y="68">か</text><text x="74" y="92">な</text><text x="46" y="60">時</text><text x="46" y="84">間</text></g><path d="M120 160h90" stroke="#a59c8c" stroke-width="2"/>',
};

const choice = (f, type, v, extra = '') =>
  `<label class="opt"><input type="${type}" name="${f.id}" value="${esc(v)}"><span>${esc(v)}${extra}</span></label>`;

function control(f) {
  if (f.type === 'area') return `<textarea id="${f.id}" rows="3" placeholder="${esc(f.ph || '')}"></textarea>`;
  if (f.type === 'radio' || f.type === 'check')
    return `<div class="opts">${f.options.map(v => choice(f, f.type === 'check' ? 'checkbox' : 'radio', v)).join('')}</div>` +
      (f.max ? `<p class="hint" role="status"><b id="${f.id}-n">0</b> / ${f.max} 選択中</p>` : '');
  if (f.type === 'style')
    return `<div class="styles">${f.options.map(o => choice(f, 'radio', o.v,
      `<small>${esc(o.sub)}</small>${o.art ? `<svg viewBox="0 0 320 180" aria-hidden="true">${ART[o.art]}</svg>` : ''}`)).join('')}</div>`;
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
