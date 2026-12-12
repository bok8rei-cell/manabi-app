// ===== おしゃれ：ボクシング・チャンピオンの かざり =====
// チャンピオンベルト（ふく）・ボクシングパンツ（ふく）・ボクシンググローブ（もちもの。りょう手）・ヘッドギア（あたま）・ボクシングシューズ（くつ）
// js/shop.js・pokobody.js の あとに よみこむ。からだの ふく・くつ・もちものは ポコまる いじょう。
(() => {
  // ---- ふく：チャンピオンベルト（あかい パンツ ＋ きんの ベルト）----
  const trunks = (c) =>
    `<path d="M24.2 43.4 H39.8 L40.4 50 Q40.4 51 39.4 51 H33.4 Q32.6 51 32.4 50.2 L32 47.6 L31.6 50.2 Q31.4 51 30.6 51 H24.6 Q23.6 51 23.6 50 Z" fill="${c.main}" stroke="${c.dark}" stroke-width="0.7"/>` +
    `<path d="M24.1 44.6 L23.8 50.4 M39.9 44.6 L40.2 50.4" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round"/>`;
  const champBelt = () => {
    const c = { main: '#E53935', dark: '#991B1B' };
    return trunks(c) +
      // ベルトの かわ（くろ）と ふち
      '<rect x="23.6" y="39.6" width="16.8" height="4.4" rx="1" fill="#1F2937" stroke="#0B1220" stroke-width="0.6"/>' +
      '<path d="M24.2 40.4 H39.8 M24.2 43.2 H39.8" stroke="#F5B21B" stroke-width="0.6"/>' +
      // よこの きんの プレート
      '<rect x="25" y="40.1" width="3.8" height="3.4" rx="0.9" fill="#F5B21B" stroke="#B45309" stroke-width="0.5"/><rect x="35.2" y="40.1" width="3.8" height="3.4" rx="0.9" fill="#F5B21B" stroke="#B45309" stroke-width="0.5"/>' +
      // まんなかの おおきな プレート
      '<ellipse cx="32" cy="41.8" rx="5.6" ry="4.9" fill="#F5B21B" stroke="#B45309" stroke-width="0.9"/>' +
      '<ellipse cx="32" cy="41.8" rx="4" ry="3.4" fill="#FDE047" stroke="#D97706" stroke-width="0.5"/>' +
      perkStar(32, 41.8, 2.6, '#DC2626') +
      '<circle cx="28.6" cy="39.6" r="0.7" fill="#fff" opacity="0.9"/>';
  };
  // ---- ふく：ボクシングパンツ（あおい）----
  const boxTrunks = () => {
    const c = { main: '#2563EB', dark: '#1E3A8A' };
    return trunks(c) +
      '<rect x="23.9" y="42.2" width="16.2" height="3" rx="1" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="0.6"/>' +
      '<path d="M24.6 43.7 H39.4" stroke="#2563EB" stroke-width="0.9"/>' +
      '<path d="M28.4 46.6 L30.2 46.6 M33.8 46.6 L35.6 46.6" stroke="#fff" stroke-width="0.9" stroke-linecap="round"/>';
  };
  // ---- くつ：ボクシングシューズ ----
  const boxShoes = () => {
    const one = (x0, mirror) => {
      const sx = mirror ? -1 : 1;
      return `<g transform="translate(${x0} 0) scale(${sx} 1)">` +
        '<path d="M-3.2 48.6 H3.2 V54 Q5.4 54.4 5.2 56.6 H-5.6 Q-6.4 56.6 -5.8 54.2 Z" fill="#E53935" stroke="#991B1B" stroke-width="0.6"/>' +
        '<rect x="-6" y="56" width="11.6" height="1.6" rx="0.8" fill="#FFFFFF" stroke="#9CA3AF" stroke-width="0.4"/>' +
        '<rect x="-3.2" y="48.6" width="6.4" height="1.5" fill="#FFFFFF"/>' +
        '<path d="M-2 51.4 L2 52.2 M-2 53.2 L2 54" stroke="#FFFFFF" stroke-width="0.8" stroke-linecap="round"/>' +
        '</g>';
    };
    return one(28.6, false) + one(35.4, true);
  };
  // ---- あたま：ヘッドギア（あたまと ほっぺの よこを まもる）----
  const headgear = (g) => {
    const R = '#E53935', D = '#991B1B', L = '#F87171';
    const fy = g.eyeY - 5.6;   // おでこの バンドの したの ふち（めの うえ）
    const sx = g.rx - 1.6;     // よこの ふち
    // 上の ドーム（あたま ぜんたい）
    let o = `<path d="M${32 - sx} ${g.cy + 4} Q${32 - sx - 1} ${g.y0 - 5.5} 32 ${g.y0 - 5.5} Q${32 + sx + 1} ${g.y0 - 5.5} ${32 + sx} ${g.cy + 4} L${32 + sx - 6} ${g.cy + 4} L${32 + sx - 8} ${fy} Q32 ${fy - 2.4} ${32 - sx + 8} ${fy} L${32 - sx + 6} ${g.cy + 4} Z" fill="${R}" stroke="${D}" stroke-width="0.9" stroke-linejoin="round"/>`;
    // てっぺんの しろい ベルト
    o += `<path d="M32 ${g.y0 - 5.5} V${fy - 1.4}" stroke="#FFFFFF" stroke-width="2.4"/><path d="M26.5 ${g.y0 - 4.2} Q32 ${g.y0 - 6.8} 37.5 ${g.y0 - 4.2}" stroke="#1F2937" stroke-width="1.4" fill="none"/>`;
    // おでこの ロゴ（しろい ワッペン）
    o += `<rect x="27.2" y="${fy - 7.6}" width="9.6" height="5.6" rx="0.9" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="0.5"/><path d="M28.6 ${fy - 6.4} L35.4 ${fy - 6.4} L32 ${fy - 2.8} Z" fill="#E53935"/><path d="M28.3 ${fy - 3.1} H35.7" stroke="#1E3A8A" stroke-width="0.5"/>`;
    // うえの つやの すじ
    o += `<path d="M${32 - sx + 4} ${g.y0 + 3} Q32 ${g.y0 - 3} ${32 + sx - 4} ${g.y0 + 3}" stroke="${L}" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    // よこの おおきな パッド（みみ）
    const side = k => { const x = 32 + k * (g.rx - 2.4); return `<rect x="${x - 4.4}" y="${fy - 3}" width="8.8" height="${g.cy + 11 - fy}" rx="4.2" fill="${R}" stroke="${D}" stroke-width="0.9"/><path d="M${x - k * 1.6} ${fy + 1} v8" stroke="${L}" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>`; };
    // ほおあて（ほっぺの まえに まるく）
    const cheek = k => { const x = 32 + k * 14.6, y = g.cy + 7.4; return `<ellipse cx="${x}" cy="${y}" rx="6.6" ry="5.8" fill="${R}" stroke="${D}" stroke-width="0.9"/><path d="M${x - 3.6} ${y - 2.6} Q${x - 1} ${y - 4} ${x + 1.6} ${y - 3.4}" stroke="${L}" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.85"/>`; };
    return o + side(-1) + side(1) + cheek(-1) + cheek(1);
  };

  // グローブは りょう手に はめる（draw は つかわず、js/shop.js の shopDraw が SHOP_MITTENS を 見て js/pokobody.js の pokoMitts で かく。kind:'glove'）
  window.SHOP_MITTENS = Object.assign(window.SHOP_MITTENS || {}, {
    glove_red: { kind: 'glove', body: '#E53935', dark: '#991B1B', cuff: '#FFFFFF' },
    glove_blue: { kind: 'glove', body: '#2563EB', dark: '#1E3A8A', cuff: '#FFFFFF' }
  });
  const ADDED = '2026-12-12';
  const items = [
    { id: 'champ_belt', name: 'チャンピオンベルト', slot: 'outfit', price: 1800, tier: 'r', draw: champBelt },
    { id: 'box_trunks', name: 'ボクシングパンツ', slot: 'outfit', price: 800, tier: 'n', draw: boxTrunks },
    { id: 'glove_red', name: 'ボクシンググローブ（あか）', slot: 'hand', price: 700, tier: 'n', draw: () => '' },
    { id: 'glove_blue', name: 'ボクシンググローブ（あお）', slot: 'hand', price: 700, tier: 'n', draw: () => '' },
    { id: 'headgear', name: 'ヘッドギア', slot: 'head', price: 900, tier: 'n', draw: headgear },
    { id: 'box_shoes', name: 'ボクシングシューズ', slot: 'shoes', price: 600, tier: 'n', draw: boxShoes }
  ];
  items.forEach(it => { SHOP_DRAW[it.id] = it.draw; if (!SHOP_ITEMS.find(x => x.id === it.id)) SHOP_ITEMS.push({ id: it.id, name: it.name, slot: it.slot, price: it.price, tier: it.tier, added: ADDED }); });
})();

// ---- へやの かざり（ボクシング）：リング（ゆか）・サンドバッグ（すみ）・チャンピオンベルト（かべの かざり）----
if (typeof ROOM_ITEMS !== 'undefined' && typeof ROOM_DRAW !== 'undefined') {
  const star = (x, y, r, c) => (typeof perkStar === 'function') ? perkStar(x, y, r, c) : `<circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="${c}"/>`;
  ROOM_DRAW.floor_ring = () => {
    let s = '<rect x="0" y="72" width="160" height="38" fill="#2F6FD8"/><rect x="7" y="78" width="146" height="27" rx="2" fill="none" stroke="#fff" stroke-width="1.6" opacity="0.9"/>' +
      '<circle cx="80" cy="95" r="9" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.5"/>';
    // うしろの ロープ（あか・しろ・あお）
    [[52, '#EF4444'], [60, '#FFFFFF'], [68, '#3B82F6']].forEach(([y, c]) => { s += `<path d="M6 ${y} H154" stroke="#6B7280" stroke-width="3.6" opacity="0.35"/><path d="M6 ${y} H154" stroke="${c}" stroke-width="2.4"/>`; });
    // コーナーの ポスト
    [4, 150].forEach(x => { s += `<rect x="${x}" y="44" width="6" height="56" rx="2" fill="#9CA3AF" stroke="#6B7280" stroke-width="0.8"/><rect x="${x - 0.6}" y="50" width="7.2" height="20" rx="2" fill="#EF4444"/><rect x="${x - 0.6}" y="72" width="7.2" height="20" rx="2" fill="#2563EB"/>`; });
    return s;
  };
  ROOM_DRAW.corner_sandbag = () => '<path d="M131 42 L133 56 M139 42 L137 56" stroke="#6B7280" stroke-width="1.4" stroke-dasharray="2 1.4"/><rect x="123" y="40" width="24" height="3.4" rx="1.4" fill="#6B7280"/>' +
    '<rect x="125" y="56" width="20" height="40" rx="7" fill="#E53935" stroke="#991B1B" stroke-width="1.2"/><path d="M125 64 H145 M125 88 H145" stroke="#7F1D1D" stroke-width="1.6"/><path d="M129 62 V90" stroke="#F87171" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>' +
    '<rect x="128" y="72" width="14" height="8" rx="1.4" fill="#fff" opacity="0.92"/>' + star(135, 76, 3.2, '#E53935');
  ROOM_DRAW.poster_belt = () => '<rect x="100" y="23" width="46" height="13" rx="2" fill="#1F2937" stroke="#0B1220" stroke-width="1"/><path d="M101 25.4 H145 M101 33.6 H145" stroke="#F5B21B" stroke-width="0.8"/>' +
    '<rect x="104" y="25" width="8" height="9.4" rx="1.6" fill="#F5B21B" stroke="#B45309" stroke-width="0.7"/><rect x="134" y="25" width="8" height="9.4" rx="1.6" fill="#F5B21B" stroke="#B45309" stroke-width="0.7"/>' +
    '<ellipse cx="123" cy="29.5" rx="12" ry="10.4" fill="#F5B21B" stroke="#B45309" stroke-width="1.2"/><ellipse cx="123" cy="29.5" rx="8.6" ry="7.4" fill="#FDE047" stroke="#D97706" stroke-width="0.7"/>' + star(123, 29.5, 5.4, '#DC2626') +
    '<path d="M104 20 V23 M142 20 V23" stroke="#6B7280" stroke-width="1.2"/><circle cx="104" cy="19" r="1.4" fill="#9CA3AF"/><circle cx="142" cy="19" r="1.4" fill="#9CA3AF"/>';
  [
    { id: 'floor_ring', name: 'ボクシングの リング', slot: 'floor', price: 1500, tier: 'r' },
    { id: 'corner_sandbag', name: 'サンドバッグ', slot: 'corner', price: 700, tier: 'n' },
    { id: 'poster_belt', name: 'チャンピオンベルト（かべ）', slot: 'poster', price: 600, tier: 'n' }
  ].forEach(it => { if (!ROOM_ITEMS.find(x => x.id === it.id)) ROOM_ITEMS.push(Object.assign(it, { added: '2026-12-12' })); });
}
