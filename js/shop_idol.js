// ===== おしゃれ：アイドルの かざり =====
// フリフリワンピース・アイドルの いしょう（ふく）・ステージシューズ（くつ）・マイク・ペンライト（もちもの）・かみの け（あたま）と、
// ステージの へやの かざり。ふく・くつ・もちものは ポコまる いじょう。
// js/shop.js・pokobody.js・room.js の あとに よみこむ。
(() => {
  const star = (x, y, r, c) => (typeof perkStar === 'function') ? perkStar(x, y, r, c) : `<circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="${c}"/>`;
  const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 2.4 C-4 -0.6 -3.6 -4.2 0 -2.4 C3.6 -4.2 4 -0.6 0 2.4 Z" fill="${c}"/>`;
  const scallops = (y, x0, x1, step, r, fill, stroke) => { let s = ''; for (let x = x0; x <= x1 + 0.01; x += step) s += `<circle cx="${x.toFixed(1)}" cy="${y}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="0.35"` : ''}/>`; return s; };
  const bow = (x, y, w, c, d) => `<path d="M${x} ${y} L${x - w} ${y - w * 0.62} L${x - w} ${y + w * 0.62} Z M${x} ${y} L${x + w} ${y - w * 0.62} L${x + w} ${y + w * 0.62} Z" fill="${c}" stroke="${d}" stroke-width="0.4"/><circle cx="${x}" cy="${y}" r="${w * 0.3}" fill="${d}"/>`;

  // ---- ふく：フリフリワンピース ----
  const frillDress = (c) => () =>
    `<path d="M26 34 Q32 31.6 38 34 L39.6 42.4 H24.4 Z" fill="${c.main}"/>` +
    `<ellipse cx="22.2" cy="36.6" rx="3.5" ry="3.1" fill="${c.main}"/><ellipse cx="41.8" cy="36.6" rx="3.5" ry="3.1" fill="${c.main}"/>` +
    `<path d="M19.4 38.6 Q22.2 40.6 25 38.6 M39 38.6 Q41.8 40.6 44.6 38.6" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>` +
    // えりの フリル
    scallops(33.3, 27.6, 36.4, 1.8, 1.25, '#FFFFFF', c.dark) +
    // すそ（3だんの フリル）
    `<path d="M24.4 42 H39.6 L42.4 49.6 Q32 52.2 21.6 49.6 Z" fill="${c.main}"/>` +
    scallops(45.4, 25.4, 38.6, 2.6, 1.7, '#FFFFFF', c.dark) +
    `<path d="M23.4 45.8 Q32 47.6 40.6 45.8 L42 49.4 Q32 51.8 22 49.4 Z" fill="${c.light}"/>` +
    scallops(49.8, 22.6, 41.4, 2.7, 1.9, '#FFFFFF', c.dark) +
    // こしの リボン
    `<rect x="24.2" y="41" width="15.6" height="1.9" fill="${c.dark}"/>` + bow(32, 41.9, 3.6, c.main, c.dark) +
    heart(28, 38, 0.8, '#fff') + heart(36.4, 37.8, 0.7, '#fff');

  // ---- ふく：アイドルの いしょう ----
  const idolCostume = (c) => () =>
    `<path d="M26 34 Q32 31.6 38 34 L39.4 42 H24.6 Z" fill="${c.main}"/>` +
    `<ellipse cx="22.4" cy="36.4" rx="3.3" ry="2.9" fill="${c.accent}"/><ellipse cx="41.6" cy="36.4" rx="3.3" ry="2.9" fill="${c.accent}"/>` +
    star(20.8, 37.6, 1.6, '#FDE047') + star(43.2, 37.6, 1.6, '#FDE047') +
    // むねの ほしと ハート
    `<path d="M27.6 33.4 L32 39 L36.4 33.4" stroke="#fff" stroke-width="1.3" fill="none" stroke-linejoin="round"/>` + star(32, 37.6, 3, '#FDE047') +
    // ひろがる ミニスカート（とがった ひらひら）
    `<path d="M24.4 41.6 H39.6 L44 47 L40.6 46.6 L39.4 50.4 L36 47.8 L32 51 L28 47.8 L24.6 50.4 L23.4 46.6 L20 47 Z" fill="${c.accent}" stroke="${c.dark}" stroke-width="0.5" stroke-linejoin="round"/>` +
    `<path d="M24.6 41.6 H39.4 L41.2 45.6 Q32 47.8 22.8 45.6 Z" fill="${c.main}"/>` +
    `<rect x="24.2" y="40.8" width="15.6" height="2" fill="#F5B21B"/>` + bow(32, 41.8, 4.2, '#FDE047', '#F59E0B') +
    star(27, 46.6, 1.2, '#fff') + star(37.2, 46.8, 1.2, '#fff') + star(32, 48.6, 1, '#fff');

  const C = {
    pink: { main: '#FF8FB1', light: '#FFC2D6', dark: '#E8588C' },
    sky: { main: '#7CC4FF', light: '#BDE0FF', dark: '#3B82F6' },
    idolPink: { main: '#F472B6', accent: '#FBCFE8', dark: '#BE185D' },
    idolBlue: { main: '#60A5FA', accent: '#C4B5FD', dark: '#4338CA' }
  };

  // ---- くつ：ステージシューズ（リボンと フリルの ソックス）----
  const stageShoes = () => {
    const one = (x0, mirror) => `<g transform="translate(${x0} 0) scale(${mirror ? -1 : 1} 1)">` +
      '<path d="M-3.2 49.6 H3.2 V54 Q5.4 54.4 5.2 56.6 H-5.6 Q-6.4 56.6 -5.8 54.2 Z" fill="#F472B6" stroke="#BE185D" stroke-width="0.6"/>' +
      scallops(49.6, -2.6, 2.6, 2.6, 1.4, '#FFFFFF', '#F9A8D4') +
      '<rect x="-6" y="56" width="11.6" height="1.5" rx="0.7" fill="#FBCFE8" stroke="#BE185D" stroke-width="0.4"/>' +
      '<path d="M-3.2 53.2 Q0 55 3.2 53.2" stroke="#fff" stroke-width="0.9" fill="none" stroke-linecap="round"/>' +
      '<path d="M0 52 L-2 50.8 L-2 53.2 Z M0 52 L2 50.8 L2 53.2 Z" fill="#FDE047"/>' +
      '</g>';
    return one(28.6, false) + one(35.4, true);
  };

  // ---- もちもの：マイク・ペンライト（右手）----
  const mic = (head, body, band) => () =>
    `<path d="M47.8 35.2 L50.2 27.4" stroke="${body}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<circle cx="50.9" cy="24" r="3.9" fill="${head}" stroke="#6B7280" stroke-width="0.8"/>` +
    '<path d="M47.6 22.6 H54.2 M47.2 25 H54.6 M50.9 20.2 V27.8" stroke="#6B7280" stroke-width="0.5" opacity="0.7"/>' +
    `<rect x="48.6" y="27.2" width="4.6" height="2" rx="0.8" transform="rotate(14 50.9 28.2)" fill="${band}"/>` +
    '<circle cx="49.6" cy="22.6" r="0.9" fill="#fff" opacity="0.8"/>';
  const penlight = () =>
    '<path d="M47.8 35 L52.8 20.4" stroke="#F9A8D4" stroke-width="5" stroke-linecap="round" opacity="0.4"/>' +
    '<path d="M47.8 35 L52.8 20.4" stroke="#FFF1F6" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M47.8 35 L49.4 30.4" stroke="#4B5563" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M49.8 29.2 L53.6 22.6" stroke="#F472B6" stroke-width="1.2" stroke-linecap="round"/>' +
    star(55.8, 19.2, 1.7, '#FDE047') + star(49.8, 17.2, 1.3, '#F9A8D4') + '<circle cx="57.4" cy="24.6" r="0.8" fill="#fff"/>';

  // ---- あたま：かみの け ----
  const hairBase = (g, c) => {
    const xl = 32 - g.rx + 1, xr = 32 + g.rx - 1, ym = g.cy - 5, by = g.eyeY - 6.4, n = 6, w = (xr - xl - 6) / n;
    let d = `M${xl} ${ym} Q${xl - 1} ${g.y0 - 8} 32 ${g.y0 - 8} Q${xr + 1} ${g.y0 - 8} ${xr} ${ym} L${xr - 3} ${by + 1}`;
    for (let i = 0; i < n; i++) { const xn = xr - 3 - (i + 1) * w; d += ` Q${(xn + w / 2).toFixed(1)} ${(by + 4.6).toFixed(1)} ${xn.toFixed(1)} ${by.toFixed(1)}`; }
    d += ` L${xl} ${ym} Z`;
    return `<path d="${d}" fill="${c.main}" stroke="${c.dark}" stroke-width="0.8" stroke-linejoin="round"/>` +
      `<path d="M${xl + 6} ${g.y0 - 1} Q32 ${g.y0 - 8.4} ${xr - 6} ${g.y0 - 1}" stroke="${c.light}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.85"/>`;
  };
  const tailShape = (xb, yb, s, len, c) =>
    `<path d="M${xb} ${yb} Q${xb + s * 13} ${yb + 5} ${xb + s * 9} ${yb + len} Q${xb + s * 2.4} ${yb + len - 8} ${xb - s * 1.4} ${yb + 3} Z" fill="${c.main}" stroke="${c.dark}" stroke-width="0.8" stroke-linejoin="round"/>` +
    `<path d="M${xb + s * 5} ${yb + 5} Q${xb + s * 8} ${yb + len * 0.5} ${xb + s * 6} ${yb + len - 4}" stroke="${c.light}" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.8"/>`;
  const tie = (x, y, c) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${c}" stroke="#fff" stroke-width="0.6"/>`;
  const twin = (c, rib) => (g) => {
    const yb = g.cy - 12, xl = 32 - g.rx + 2, xr = 32 + g.rx - 2;
    return tailShape(xl, yb, -1, 26, c) + tailShape(xr, yb, 1, 26, c) + hairBase(g, c) + tie(xl, yb, rib) + tie(xr, yb, rib);
  };
  const pony = (c, rib) => (g) => {
    const xb = 32 + g.rx - 4, yb = g.y0 + 2;
    return tailShape(xb, yb, 1, 32, c) + hairBase(g, c) + tie(xb, yb, rib);
  };
  const longHair = (c) => (g) => {
    const xl = 32 - g.rx + 1, xr = 32 + g.rx - 1, ym = g.cy - 5, yb = g.cy + 17;
    const side = s => { const xe = s < 0 ? xl : xr; return `<path d="M${xe} ${ym} Q${xe + s * 7} ${g.cy + 4} ${xe + s * 3} ${yb} Q${xe - s * 4} ${yb - 3} ${xe - s * 7} ${ym + 3} Z" fill="${c.main}" stroke="${c.dark}" stroke-width="0.8" stroke-linejoin="round"/>`; };
    return side(-1) + side(1) + hairBase(g, c);
  };
  const H = {
    pink: { main: '#F9A8D4', light: '#FDE2EF', dark: '#DB2777' },
    sky: { main: '#93C5FD', light: '#DBEAFE', dark: '#2563EB' },
    gold: { main: '#FCD34D', light: '#FEF3C7', dark: '#D97706' },
    brown: { main: '#8B5E3C', light: '#B98A62', dark: '#5B3A21' }
  };

  const ADDED = '2026-12-18';
  const items = [
    { id: 'frill_pink', name: 'フリフリワンピース（ピンク）', slot: 'outfit', price: 1000, tier: 'n', draw: frillDress(C.pink) },
    { id: 'frill_sky', name: 'フリフリワンピース（みずいろ）', slot: 'outfit', price: 1000, tier: 'n', draw: frillDress(C.sky) },
    { id: 'idol_pink', name: 'アイドルの いしょう（ピンク）', slot: 'outfit', price: 1800, tier: 'r', draw: idolCostume(C.idolPink) },
    { id: 'idol_blue', name: 'アイドルの いしょう（あお）', slot: 'outfit', price: 1800, tier: 'r', draw: idolCostume(C.idolBlue) },
    { id: 'stage_shoes', name: 'ステージシューズ', slot: 'shoes', price: 600, tier: 'n', draw: stageShoes },
    { id: 'mic_silver', name: 'マイク', slot: 'hand', price: 500, tier: 'n', draw: mic('#D1D5DB', '#374151', '#EF4444') },
    { id: 'mic_gold', name: 'きんの マイク', slot: 'hand', price: 1500, tier: 'r', draw: mic('#F5B21B', '#B45309', '#DC2626') },
    { id: 'penlight', name: 'ペンライト', slot: 'hand', price: 400, tier: 's', draw: penlight },
    { id: 'hair_twin_pink', name: 'ツインテール（ピンク）', slot: 'head', price: 800, tier: 'n', draw: twin(H.pink, '#EF4444') },
    { id: 'hair_twin_sky', name: 'ツインテール（みずいろ）', slot: 'head', price: 800, tier: 'n', draw: twin(H.sky, '#F472B6') },
    { id: 'hair_pony', name: 'ポニーテール', slot: 'head', price: 800, tier: 'n', draw: pony(H.gold, '#EF4444') },
    { id: 'hair_long', name: 'ロングヘア', slot: 'head', price: 800, tier: 'n', draw: longHair(H.brown) }
  ];
  items.forEach(it => { SHOP_DRAW[it.id] = it.draw; if (!SHOP_ITEMS.find(x => x.id === it.id)) SHOP_ITEMS.push({ id: it.id, name: it.name, slot: it.slot, price: it.price, tier: it.tier, added: ADDED }); });

  // ---- へやの かざり：ステージ ----
  if (typeof ROOM_ITEMS !== 'undefined' && typeof ROOM_DRAW !== 'undefined') {
    ROOM_DRAW.floor_stage = () => {
      let s = '<rect x="0" y="72" width="160" height="38" fill="#6D28D9"/>';
      for (let y = 82; y < 110; y += 9) s += `<path d="M0 ${y} H160" stroke="#5B21B6" stroke-width="1"/>`;
      s += '<ellipse cx="80" cy="96" rx="46" ry="10" fill="#fff" opacity="0.28"/><ellipse cx="80" cy="96" rx="28" ry="6" fill="#fff" opacity="0.3"/>';
      s += '<rect x="0" y="72" width="160" height="4.6" fill="#EC4899"/>';
      for (let x = 6; x < 160; x += 12) s += `<circle cx="${x}" cy="74.3" r="1.5" fill="#FDE047"/>`;
      return s;
    };
    ROOM_DRAW.wall_stage = () => {
      let s = '<rect x="0" y="0" width="160" height="72" fill="#FBCFE8"/>';
      s += '<path d="M80 0 L58 72 H102 Z" fill="#fff" opacity="0.35"/><path d="M80 0 L36 66 L52 72 Z" fill="#fff" opacity="0.2"/><path d="M80 0 L124 66 L108 72 Z" fill="#fff" opacity="0.2"/>';
      s += '<path d="M0 0 H34 Q20 30 28 72 H0 Z" fill="#E11D48"/><path d="M126 0 H160 V72 H132 Q140 30 126 0 Z" fill="#E11D48"/>';
      s += '<path d="M10 0 Q4 34 8 72 M20 0 Q14 34 18 72 M140 72 Q146 34 140 0 M150 72 Q156 34 150 0" stroke="#9F1239" stroke-width="1.2" fill="none" opacity="0.7"/>';
      s += '<rect x="0" y="0" width="160" height="7" fill="#BE123C"/>';
      for (let x = 5; x < 160; x += 10) s += `<circle cx="${x}" cy="7" r="3.6" fill="#BE123C"/>`;
      s += '<rect x="0" y="66" width="160" height="6" fill="#F9A8D4"/>';
      return s;
    };
    ROOM_DRAW.corner_micstand = () =>
      '<ellipse cx="135" cy="97" rx="9" ry="2.6" fill="#4B5563"/><rect x="133.8" y="62" width="2.4" height="35" fill="#6B7280"/>' +
      '<path d="M135 62 L141 54" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="143" cy="50.6" r="4.6" fill="#D1D5DB" stroke="#6B7280" stroke-width="0.9"/><path d="M139 49.4 H147 M139 52 H147 M143 46.6 V54.6" stroke="#6B7280" stroke-width="0.5"/><rect x="139.8" y="54.2" width="6.4" height="2.4" rx="1" fill="#EF4444"/>';
    ROOM_DRAW.poster_neonheart = () =>
      '<rect x="104" y="14" width="34" height="30" rx="2" fill="#1E1B4B"/><path d="M121 38 C107 28 111 18 121 24 C131 18 135 28 121 38 Z" fill="none" stroke="#F472B6" stroke-width="5" opacity="0.35"/>' +
      '<path d="M121 38 C107 28 111 18 121 24 C131 18 135 28 121 38 Z" fill="none" stroke="#FBCFE8" stroke-width="1.8" stroke-linejoin="round"/>' + star(110, 19, 2, '#FDE047') + star(133, 40, 2, '#FDE047');
    [
      { id: 'floor_stage', name: 'ステージの ゆか', slot: 'floor', price: 1500, tier: 'r' },
      { id: 'wall_stage', name: 'ステージの カーテン', slot: 'wall', price: 1500, tier: 'r' },
      { id: 'corner_micstand', name: 'スタンドマイク', slot: 'corner', price: 500, tier: 'n' },
      { id: 'poster_neonheart', name: 'ネオンの ハート', slot: 'poster', price: 600, tier: 'n' }
    ].forEach(it => { if (!ROOM_ITEMS.find(x => x.id === it.id)) ROOM_ITEMS.push(Object.assign(it, { added: ADDED })); });
  }
})();
