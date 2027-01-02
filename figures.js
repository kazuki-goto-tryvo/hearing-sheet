// 冒頭の説明に使う図とイラスト（自作のSVG）
const FIG = (() => {
  const K = '#0b6e99', P = '#d9ebf3', I = '#2b3a46', Y = '#f2b84b', R = '#c62828';
  const at = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  // 部品（sheet 44x58 / page 64x50 / person 40x52）
  const sheet = `<rect x="1" y="1" width="42" height="56" rx="2" fill="#fff" stroke="${I}" stroke-width="2"/><path d="M9 13h16" stroke="${K}" stroke-width="4"/><path d="M9 24h26M9 33h26M9 42h17" stroke="#9fb3c0" stroke-width="2.5"/>`;
  const pencil = `<path d="M0 30L4 20 22 0l8 7L12 27z" fill="${Y}" stroke="${I}" stroke-width="2" stroke-linejoin="round"/><path d="M0 30l2-5 3 3z" fill="${I}"/>`;
  const page = (main, hero) => `<rect x="1" y="1" width="62" height="48" rx="2" fill="#fff" stroke="${I}" stroke-width="2"/><path d="M6 7h10M44 7h13" stroke="${main}" stroke-width="2.5"/><rect x="2" y="12" width="60" height="20" fill="${hero}"/><path d="M7 19h22M7 25h14" stroke="${main}" stroke-width="3"/><circle cx="49" cy="22" r="6" fill="${main}"/><path d="M7 39h13M26 39h13M45 39h12" stroke="#9fb3c0" stroke-width="3"/>`;
  const blue = page(K, P), yellow = page('#9a6a10', '#fbe7bd');
  const person = `<path d="M3 52c0-17 7-24 17-24s17 7 17 24z" fill="${K}"/><circle cx="20" cy="15" r="11" fill="#f2cdb0"/><path d="M8 15C6-3 34-3 32 15 27 13 23 10 20 7 17 11 13 14 8 15z" fill="${I}"/>`;
  const arrow = (x, y) => `<path d="M${x} ${y}h20m-7-7l7 7-7 7" fill="none" stroke="${K}" stroke-width="3"/>`;
  const label = (x, y, t, fill = I) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="700" fill="${fill}">${t}</text>`;
  const big = (h, alt, body) => `<svg viewBox="0 0 340 ${h}" role="img" aria-label="${alt}">${body}</svg>`;
  const small = body => `<svg viewBox="0 0 120 80" aria-hidden="true">${body}</svg>`;
  return {
    reason: big(132, 'ご記入いただいたシートから、デザインA案とB案の2つを作ります',
      at(14, 12, 1.5, sheet) + at(66, 50, 1.2, pencil) + label(47, 122, 'シート') + arrow(116, 56) +
      at(152, 20, 1.35, blue) + at(248, 20, 1.35, yellow) + label(195, 122, 'A案') + label(291, 122, 'B案')),
    first: big(178, '最初が合っていれば希望どおりの完成に着き、最初に少しずれると完成では大きく離れます',
      `<path d="M58 62H262" stroke="${K}" stroke-width="5"/><path d="M58 62L262 138" stroke="${R}" stroke-width="4" stroke-dasharray="9 7"/>` +
      `<path d="M262 68v58m-6-50l6-8 6 8m-12 42l6 8 6-8" fill="none" stroke="#8a969e" stroke-width="2"/>` +
      at(10, 34, 1, sheet) + at(272, 36, 1, blue) + at(272, 122, 1, page('#8a969e', '#e6e6e6')) +
      label(32, 24, '最初') + label(304, 24, '完成') + label(160, 50, 'イメージが合う', K) + label(128, 134, '少しずれる', R)),
    s1: small(at(34, 8, 1.1, sheet) + at(66, 30, 1, pencil)),
    s2: small(at(2, 20, .88, blue) + at(62, 20, .88, yellow)),
    s3: small(`<rect x="0" y="13" width="64" height="53" fill="none" stroke="${Y}" stroke-width="4"/>` + at(5, 18, .85, blue) + `<g opacity=".35">${at(68, 22, .78, yellow)}</g><path d="M46 48l4 24 6-7 9-1z" fill="#fff" stroke="${I}" stroke-width="2.5" stroke-linejoin="round"/>`),
    s4: small(at(2, 24, 1, person) + at(46, 14, 1.1, blue)),
    s5: small(`<rect x="24" y="8" width="72" height="50" rx="3" fill="${I}"/><path d="M12 64h96l-5 7H17z" fill="#9fb3c0"/><path d="M48 23L37 33l11 10M72 23l11 10-11 10M65 19L55 47" fill="none" stroke="#fff" stroke-width="3.5"/>`),
    s6: small(at(8, 6, 1.25, blue) + `<path d="M48 69v6m-16 1h32" stroke="${I}" stroke-width="3"/><rect x="82" y="26" width="28" height="50" rx="4" fill="#fff" stroke="${I}" stroke-width="2.5"/><rect x="84" y="34" width="24" height="15" fill="${P}"/><path d="M88 41h10M88 57h16M88 64h11" stroke="${K}" stroke-width="2.5"/>`),
    w1: small(at(34, 8, 1.1, sheet) + at(66, 30, 1, pencil)),
    w2: small(at(26, 4, 1, sheet) + at(50, 18, 1, sheet)),
    w3: small(at(4, 22, 1, person) + `<path d="M52 12h62v42H76L64 66V54H52z" fill="${P}" stroke="${I}" stroke-width="2" stroke-linejoin="round"/><path d="M62 25h42M62 34h42M62 43h26" stroke="${K}" stroke-width="3"/>`),
  };
})();
