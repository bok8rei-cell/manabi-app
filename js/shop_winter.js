// ===== おしゃれ：ふゆの かざり（こたつと みかん・もこもこ ダウンジャケット）=====
// js/pokobody.js・js/shop.js の あとに よみこむ。
(() => {
  // ---- はいけい：こたつと みかん ----
  const kotatsu = () =>
    '<rect x="0" y="0" width="64" height="60" rx="10" fill="#FFE9C7"/>' +
    '<rect x="0" y="38" width="64" height="22" rx="0" fill="#D9A56B"/><path d="M0 38 H64" stroke="#B9833F" stroke-width="1.2"/>' +
    // まど（そとは ゆき）
    '<rect x="6" y="6" width="16" height="16" rx="2" fill="#BFE3FF" stroke="#8B5A2B" stroke-width="1.4"/><path d="M14 6 V22 M6 14 H22" stroke="#8B5A2B" stroke-width="1"/>' +
    '<circle cx="10" cy="10" r="0.9" fill="#fff"/><circle cx="18" cy="17" r="0.9" fill="#fff"/><circle cx="11" cy="18" r="0.9" fill="#fff"/>' +
    // こたつ（ふとんの へりと テーブル）
    '<path d="M2 46 Q4 41 10 41 L54 41 Q60 41 62 46 L62 58 L2 58 Z" fill="#E4572E" stroke="#B3401F" stroke-width="1.2"/>' +
    '<path d="M2 49 Q32 52 62 49" stroke="#F6A77F" stroke-width="1.2" fill="none"/><path d="M2 54 Q32 57 62 54" stroke="#F6A77F" stroke-width="1" fill="none"/>' +
    '<rect x="4" y="37" width="56" height="5.4" rx="2.2" fill="#B7791F" stroke="#8B5A2B" stroke-width="1"/>' +
    // みかんの かご
    '<path d="M8 36.6 L9.4 30.4 H20.6 L22 36.6 Z" fill="#C2894B" stroke="#8B5A2B" stroke-width="0.8"/><path d="M10 33 H20 M10.6 35 H19.4" stroke="#8B5A2B" stroke-width="0.6"/>' +
    '<circle cx="11.6" cy="29.4" r="3" fill="#FB923C" stroke="#C2410C" stroke-width="0.6"/><circle cx="17.6" cy="29.2" r="3" fill="#F97316" stroke="#C2410C" stroke-width="0.6"/><circle cx="14.6" cy="26.4" r="3" fill="#FB923C" stroke="#C2410C" stroke-width="0.6"/>' +
    '<path d="M14.6 23.6 l1.6 -1.4 M11.6 26.6 l1.4 -1.4 M17.6 26.4 l1.4 -1.4" stroke="#2E7D32" stroke-width="0.9" stroke-linecap="round"/>' +
    // おちゃ
    '<rect x="46" y="31.6" width="7" height="5.2" rx="1.6" fill="#fff" stroke="#9CA3AF" stroke-width="0.7"/><path d="M53 33 q2.2 0.4 0 2.6" stroke="#9CA3AF" stroke-width="0.7" fill="none"/>' +
    '<path d="M48 29.6 q-1 -1.6 0 -3 M51 29.6 q-1 -1.6 0 -3" stroke="#CBD5E1" stroke-width="0.8" fill="none" stroke-linecap="round"/>';

  // ---- ふく：もこもこ ダウンジャケット ----
  const down = (c) => () => {
    let s = `<path d="M23.4 35.6 Q23.4 32.2 28 32.2 L36 32.2 Q40.6 32.2 40.6 35.6 L41.4 45 Q41.4 47.6 38.4 47.6 L25.6 47.6 Q22.6 47.6 22.6 45 Z" fill="${c.body}" stroke="${c.dark}" stroke-width="0.8"/>`;
    s += `<path d="M22.9 38.4 Q32 40.4 41.1 38.4 M22.7 41.8 Q32 43.8 41.3 41.8 M22.6 45 Q32 47 41.4 45" stroke="${c.dark}" stroke-width="0.8" fill="none"/>`;
    s += `<ellipse cx="21.4" cy="37.4" rx="4" ry="3.3" fill="${c.body}" stroke="${c.dark}" stroke-width="0.8"/><path d="M18 37.6 Q21.4 38.6 24.8 37.6" stroke="${c.dark}" stroke-width="0.6" fill="none"/>`;
    s += `<ellipse cx="42.6" cy="37.4" rx="4" ry="3.3" fill="${c.body}" stroke="${c.dark}" stroke-width="0.8"/><path d="M39.2 37.6 Q42.6 38.6 46 37.6" stroke="${c.dark}" stroke-width="0.6" fill="none"/>`;
    s += `<path d="M32 33.4 V47.4" stroke="#E5E7EB" stroke-width="1"/><rect x="31.2" y="37" width="1.6" height="3" rx="0.6" fill="#9CA3AF"/>`;
    // えりの ファー
    for (let i = 0; i < 7; i++) { const x = 25.6 + i * 2.1; s += `<circle cx="${x}" cy="${33.2 + (i % 2 ? 0.5 : 0)}" r="2.1" fill="${c.fur}" stroke="#D1D5DB" stroke-width="0.4"/>`; }
    return s;
  };

  const cols = {
    red: { body: '#EF4444', dark: '#991B1B', fur: '#FFFFFF' },
    yellow: { body: '#FACC15', dark: '#A16207', fur: '#FFFFFF' }
  };
  // ミトンは りょう手に はめる（draw は つかわず、js/shop.js の shopDraw が SHOP_MITTENS を 見て js/pokobody.js の pokoMitts で かく）
  window.SHOP_MITTENS = {
    mitten_red: { body: '#EF4444', dark: '#991B1B', cuff: '#FFFFFF' },
    mitten_yellow: { body: '#FACC15', dark: '#A16207', cuff: '#FFFFFF' }
  };
  const items = [
    { id: 'kotatsu', name: 'こたつと みかん', slot: 'back', price: 700, tier: 'n', draw: kotatsu },
    { id: 'down_red', name: 'もこもこ ダウン（あか）', slot: 'outfit', price: 1000, tier: 'r', draw: down(cols.red) },
    { id: 'down_yellow', name: 'もこもこ ダウン（きいろ）', slot: 'outfit', price: 1000, tier: 'r', draw: down(cols.yellow) },
    { id: 'mitten_red', name: 'ふわふわ ミトン（あか）　ダウンと おそろい', slot: 'hand', price: 600, tier: 'n', draw: () => '' },
    { id: 'mitten_yellow', name: 'ふわふわ ミトン（きいろ）　ダウンと おそろい', slot: 'hand', price: 600, tier: 'n', draw: () => '' }
  ];
  items.forEach(it => { SHOP_DRAW[it.id] = it.draw; if (!SHOP_ITEMS.find(x => x.id === it.id)) SHOP_ITEMS.push(/^mitten_/.test(it.id)
    // ミトンは 1しゅうかん げんてい（11/22〜11/28）。おみせの「⏳ 1しゅうかん だけ！」の たなに 出る（js/xmas.js）
    ? { id: it.id, name: it.name, slot: it.slot, price: it.price, tier: 'limited', limited: true, from: '2026-11-22', until: '2026-11-28', added: '2026-11-22' }
    : { id: it.id, name: it.name, slot: it.slot, price: it.price, tier: it.tier, added: '2026-11-22' }); });
})();
