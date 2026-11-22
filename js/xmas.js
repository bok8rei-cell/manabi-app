// ===== クリスマス：アドベントカレンダー（12/1〜12/25）と 1しゅうかん げんてい かざり =====
// ・アドベントカレンダー：25この はこ。その日の「そだちポイント 3つ」が そろうと、きょうの はこが ひらく。
//   休んだ日の はこは 3日あとまで ひらける（1日に とりもどせるのは 1こまで）。ぜんぶ ひらくと ボーナス。
//   きろく `manabi_advent_{なまえ}` = { o: { はこの ばんごう: ひらいた 日付 } }（どうきは はやい 日付）
// ・げんてい かざり：おみせに「⏳ 1しゅうかん だけ！」の たな。きめられた 7日間だけ 売る（もっている 子は ずっと つけられる）。
// ・おためしモード（おうちの人）は ぜんぶ ひらける。コイン・かざりは 子どもの きろくに 入らない。

const ADVENT_START = '2026-12-01';
const ADVENT_BOXES = 25;
const ADVENT_GRACE = 3;            // 休んだ日の はこは 3日あとまで
const ADVENT_ALL_BONUS = 500;      // ぜんぶ ひらいた とき

SHOP_TIERS.xmas = 'クリスマス';
SHOP_TIERS.limited = '1しゅうかん だけ';

// ---------------- 絵（かざり）----------------
const _xm = {};
_xm.hat = (body, bodyDark, trim) => g => {
  const base = Math.min(g.y0 + 7.5, g.eyeY - 10);
  const dx = y => g.rx * Math.sqrt(Math.max(0, 1 - Math.pow((y - g.cy) / g.ry, 2)));
  const xs = dx(base) + 2;
  const tipx = 32 + xs * 0.85 + 4, tipy = Math.max(2.5, g.y0 - 11);
  return `<path d="M${32 - xs} ${base} Q${32 - xs - 1} ${g.y0 - 4} 30 ${g.y0 - 7} Q${tipx - 5} ${tipy - 1} ${tipx} ${tipy} Q${tipx + 4} ${g.y0 - 2} ${32 + xs} ${base} Z" fill="${body}" stroke="${bodyDark}" stroke-width="1" stroke-linejoin="round"/>` +
    `<rect x="${32 - xs - 1.4}" y="${base - 4.4}" width="${2 * xs + 2.8}" height="6.4" rx="3.2" fill="${trim}" stroke="#D1D5DB" stroke-width="0.8"/>` +
    `<circle cx="${tipx}" cy="${tipy}" r="3.6" fill="${trim}" stroke="#D1D5DB" stroke-width="0.8"/>`;
};
_xm.crownStar = g => {
  const base = Math.min(g.y0 + 6.5, g.eyeY - 10);
  const dx = y => g.rx * Math.sqrt(Math.max(0, 1 - Math.pow((y - g.cy) / g.ry, 2)));
  const xs = dx(base) + 0.5;
  const P = [[-1, 0], [-1, -6], [-0.55, -2.6], [-0.3, -9], [0, -3.6], [0.3, -9], [0.55, -2.6], [1, -6], [1, 0]];
  const pts = P.map(([u, v]) => `${(32 + u * xs).toFixed(1)} ${(base + v).toFixed(1)}`).join(' L');
  const sc = Math.max(2.5, g.y0 - 10.5);
  return `<path d="M${pts} Z" fill="#FACC15" stroke="#B45309" stroke-width="1" stroke-linejoin="round"/>` +
    `<path d="${shopStarPath(32, sc, 6.4)}" fill="#FDE047" stroke="#B45309" stroke-width="0.9" stroke-linejoin="round"/>` +
    `<circle cx="${32 - xs * 0.62}" cy="${base - 2}" r="1.5" fill="#EF4444"/><circle cx="${32 + xs * 0.62}" cy="${base - 2}" r="1.5" fill="#3B82F6"/><circle cx="32" cy="${base - 1.4}" r="1.6" fill="#22C55E"/>`;
};
_xm.snowBack = () => '<rect x="0" y="0" width="64" height="60" rx="10" fill="#1E3A8A"/>' +
  '<circle cx="52" cy="10" r="5" fill="#FEF3C7"/><circle cx="54" cy="8.8" r="4.4" fill="#1E3A8A"/>' +
  [[8, 8], [18, 14], [30, 6], [42, 16], [58, 26], [5, 28], [14, 36], [60, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff"/>`).join('') +
  '<path d="M0 46 Q14 40 28 45 T64 43 L64 60 L0 60 Z" fill="#F8FAFC"/><path d="M0 52 Q16 48 32 52 T64 51 L64 60 L0 60 Z" fill="#E0F2FE"/>' +
  '<path d="M7 44 L11 34 L15 44 Z M9 44 L11 38 L13 44 Z" fill="#166534"/><path d="M52 43 L56 32 L60 43 Z" fill="#166534"/>';
_xm.ornament = g => {
  const c = shopChain(g, '#DC2626', 1.9);
  const y = c.midY + 4.6;
  return c.svg + `<rect x="30.4" y="${y - 7.4}" width="3.2" height="2.4" rx="0.8" fill="#9CA3AF"/>` +
    `<circle cx="32" cy="${y}" r="4.6" fill="#FBBF24" stroke="#B45309" stroke-width="0.9"/>` +
    `<path d="M28.4 ${y} Q32 ${y + 2.4} 35.6 ${y}" stroke="#B45309" stroke-width="0.7" fill="none"/><circle cx="30.4" cy="${y - 1.8}" r="1" fill="#fff" opacity="0.85"/>`;
};
_xm.muffler = g => {
  const y = g.cy + g.ry;
  let s = `<path d="M${32 - g.rx + 3} ${y - 10} Q32 ${y + 1.5} ${32 + g.rx - 3} ${y - 10} L${32 + g.rx - 2.5} ${y - 3} Q32 ${y + 8} ${32 - g.rx + 2.5} ${y - 3} Z" fill="#DC2626" stroke="#991B1B" stroke-width="1" stroke-linejoin="round"/>`;
  for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6, x = 32 - g.rx + 3 + t * (2 * g.rx - 6); s += `<path d="M${x - 1.6} ${y - 9 + Math.sin(t * Math.PI) * 4.4} l-0.8 6.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/>`; }
  s += `<path d="M${32 + g.rx - 8} ${y - 3} L${32 + g.rx - 3} ${y + 7} L${32 + g.rx - 11} ${y + 8} Z" fill="#DC2626" stroke="#991B1B" stroke-width="1" stroke-linejoin="round"/>` +
    `<path d="M${32 + g.rx - 9.6} ${y + 1.6} l4.4 -0.6 M${32 + g.rx - 10.4} ${y + 4.4} l5 -0.8" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>` +
    `<path d="M${32 + g.rx - 11} ${y + 8} l-0.4 2.6 M${32 + g.rx - 8.4} ${y + 7.6} l0 2.8 M${32 + g.rx - 5.6} ${y + 7.1} l0.4 2.6" stroke="#FECACA" stroke-width="1" stroke-linecap="round"/>`;
  return s;
};
_xm.snowflakes = () => {
  const flake = (x, y, r) => { let d = ''; for (let a = 0; a < 3; a++) { const t = a * Math.PI / 3; d += `M${(x - r * Math.cos(t)).toFixed(1)} ${(y - r * Math.sin(t)).toFixed(1)} L${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)} `; } return `<path d="${d}" stroke="#BAE6FD" stroke-width="1.4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="1.2" fill="#fff"/>`; };
  return '<circle cx="32" cy="31" r="30" fill="#E0F2FE" opacity="0.35"/>' + [[8, 10, 5], [56, 12, 4.5], [5, 34, 4], [59, 36, 5], [14, 53, 4.5], [50, 54, 4], [32, 4, 3.6], [24, 57, 3], [58, 56, 3]].map(([x, y, r]) => flake(x, y, r)).join('');
};
_xm.maple = () => {
  const leaf = (x, y, sc, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})"><path d="M0 -6 L1.6 -3 L4.2 -4.2 L3 -1.2 L6 0 L3 1.6 L4.2 4.2 L0.6 3.2 L0 6.4 L-0.6 3.2 L-4.2 4.2 L-3 1.6 L-6 0 L-3 -1.2 L-4.2 -4.2 L-1.6 -3 Z" fill="${c}" stroke="#7C2D12" stroke-width="0.5" stroke-linejoin="round"/><path d="M0 -3 L0 7.5" stroke="#7C2D12" stroke-width="0.6" stroke-linecap="round"/></g>`;
  const cols = ['#DC2626', '#F97316', '#FACC15', '#EA580C', '#B91C1C'];
  return '<circle cx="32" cy="31" r="30" fill="#FED7AA" opacity="0.35"/>' + [[8, 10, 1, 20], [56, 11, 0.9, -30], [5, 33, 0.8, 70], [59, 35, 1, -60], [14, 53, 0.9, 150], [50, 54, 0.8, 200], [32, 4, 0.8, 10], [23, 58, 0.7, -20], [58, 54, 0.7, 120], [10, 24, 0.7, -50], [54, 24, 0.7, 40]].map(([x, y, sc, r], i) => leaf(x, y, sc, r, cols[i % cols.length])).join('');
};
// フード（かおの まわりを おおう どうぶつ）：shop_hoods.js の どうぐを つかう
_xm.reindeer = g => {
  const k = window.POKO_HOOD_KIT; const h = k.HG(g);
  let s = '';
  [-1, 1].forEach(sd => {
    const x0 = 32 + sd * h.rxO * 0.42, y0 = h.cyO - h.ryO * 0.78, ty = Math.max(1, y0 - 15);
    const a = `M${x0} ${y0} Q${x0 + sd * 3} ${y0 - 9} ${x0 + sd * 7} ${ty} M${x0 + sd * 1.6} ${y0 - 5.5} l${sd * 5.4} -3.2 M${x0 + sd * 4.6} ${y0 - 10.5} l${sd * 4.2} -2.4`;
    s += `<path d="${a}" stroke="#8A5A2B" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${a}" stroke="#E0B070" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  return s + k.earAt(g, -1, 4.4, '#A16207', '#6B4F3A', '#F5D0A0') + k.earAt(g, 1, 4.4, '#A16207', '#6B4F3A', '#F5D0A0') + k.ringPath(g, '#A16207', '#6B4F3A', true, 3.6) +
    `<circle cx="${32 - 8.6}" cy="${h.ty - 1}" r="1.4" fill="#1F2937"/><circle cx="${32 + 8.6}" cy="${h.ty - 1}" r="1.4" fill="#1F2937"/>` +
    `<circle cx="32" cy="${h.ty + 1.8}" r="3.1" fill="#EF4444" stroke="#B91C1C" stroke-width="0.8"/><circle cx="31" cy="${h.ty + 0.8}" r="0.9" fill="#fff" opacity="0.8"/>`;
};
_xm.snowman = g => {
  const k = window.POKO_HOOD_KIT; const h = k.HG(g);
  const hatY = h.top + 0.4;
  return k.ringPath(g, '#F8FAFC', '#94A3B8', false) +
    `<ellipse cx="32" cy="${hatY}" rx="9" ry="2" fill="#1F2937"/><rect x="25" y="${hatY - 8}" width="14" height="8" rx="1.2" fill="#1F2937"/><rect x="25" y="${hatY - 3.2}" width="14" height="2.2" fill="#DC2626"/>` +
    `<circle cx="${32 - 6.6}" cy="${h.ty + 0.2}" r="1.4" fill="#111827"/><circle cx="${32 + 6.6}" cy="${h.ty + 0.2}" r="1.4" fill="#111827"/>` +
    `<path d="M30.4 ${h.ty + 1.6} L33.6 ${h.ty + 1.6} L32 ${h.ty + 5.8} Z" fill="#F97316" stroke="#C2410C" stroke-width="0.6" stroke-linejoin="round"/>` +
    `<circle cx="${32 - 11}" cy="${h.ty + 3}" r="1.6" fill="#FDA4AF" opacity="0.8"/><circle cx="${32 + 11}" cy="${h.ty + 3}" r="1.6" fill="#FDA4AF" opacity="0.8"/>`;
};

// ---------------- かざりの とうろく ----------------
const XMAS_ADVENT_ITEMS = [
  { id: 'xm_hat', name: 'サンタぼうし', slot: 'head', draw: _xm.hat('#DC2626', '#991B1B', '#FFFFFF') },
  { id: 'xm_snowbg', name: 'ゆきの よるの はいけい', slot: 'back', draw: _xm.snowBack },
  { id: 'xm_ornament', name: 'きんの オーナメント', slot: 'neck', draw: _xm.ornament },
  { id: 'xm_reindeer', name: 'トナカイの フード', slot: 'head', draw: _xm.reindeer },
  { id: 'xm_goldhat', name: 'きらきら サンタぼうし', slot: 'head', draw: _xm.hat('#F59E0B', '#B45309', '#FEF3C7') }
];
XMAS_ADVENT_ITEMS.forEach(it => { SHOP_DRAW[it.id] = it.draw; SHOP_ITEMS.push({ id: it.id, name: it.name, slot: it.slot, price: 0, tier: 'xmas', special: true }); });

// 1しゅうかん げんてい（おみせで 売る）。まいしゅう 日よう日から 7日間。from〜until の 日だけ（その日を ふくむ）
const XMAS_LIMITED = [
  { id: 'lim_maple', name: 'もみじの オーラ', slot: 'aura', price: 1500, from: '2026-11-22', until: '2026-11-28', draw: _xm.maple },
  { id: 'lim_snowflake', name: 'ゆきの けっしょう オーラ', slot: 'aura', price: 1500, from: '2026-11-29', until: '2026-12-05', draw: _xm.snowflakes },
  { id: 'lim_muffler', name: 'ふかふか あかい マフラー', slot: 'neck', price: 1500, from: '2026-12-06', until: '2026-12-12', draw: _xm.muffler },
  { id: 'lim_snowman', name: 'ゆきだるまの フード', slot: 'head', price: 1500, from: '2026-12-13', until: '2026-12-19', draw: _xm.snowman },
  { id: 'lim_starcrown', name: 'ほしの かんむり', slot: 'head', price: 1500, from: '2026-12-20', until: '2026-12-26', draw: _xm.crownStar }
];
XMAS_LIMITED.forEach(it => { SHOP_DRAW[it.id] = it.draw; SHOP_ITEMS.push({ id: it.id, name: it.name, slot: it.slot, price: it.price, tier: 'limited', limited: true, from: it.from, until: it.until, added: it.from }); });

// へやの かざり（アドベントの はこで もらう。おみせには 出ない）
ROOM_ITEMS.push(
  { id: 'xm_tree', name: 'クリスマスツリー', slot: 'corner', price: 1, tier: 'xmas', special: true },
  { id: 'xm_wreath', name: 'クリスマスの リース', slot: 'poster', price: 1, tier: 'xmas', special: true }
);
ROOM_DRAW.xm_tree = () => '<rect x="133" y="82" width="5" height="14" fill="#8B5A2B"/><path d="M135.5 44 L124 64 H147 Z" fill="#2E7D32"/><path d="M135.5 54 L120 78 H151 Z" fill="#388E3C"/><path d="M135.5 64 L116 90 H155 Z" fill="#43A047"/>' +
  ((typeof perkStar === 'function') ? perkStar(135.5, 43, 5.4, '#FFD43B') : '<circle cx="135.5" cy="43" r="4" fill="#FFD43B"/>') +
  '<circle cx="131" cy="62" r="2.2" fill="#EF5350"/><circle cx="141" cy="70" r="2.2" fill="#4DA3FF"/><circle cx="128" cy="78" r="2.2" fill="#FFD43B"/><circle cx="143" cy="84" r="2.2" fill="#EF5350"/><circle cx="135" cy="86" r="2.2" fill="#fff"/>';
ROOM_DRAW.xm_wreath = () => '<circle cx="121" cy="29" r="14" fill="none" stroke="#2E7D32" stroke-width="7"/><circle cx="121" cy="29" r="14" fill="none" stroke="#43A047" stroke-width="3" stroke-dasharray="3 3"/>' +
  '<circle cx="111" cy="31" r="1.8" fill="#EF5350"/><circle cx="131" cy="25" r="1.8" fill="#EF5350"/><circle cx="125" cy="40" r="1.8" fill="#EF5350"/>' +
  '<path d="M121 41 L113 50 L117 42 Z M121 41 L129 50 L125 42 Z" fill="#DC2626"/><circle cx="121" cy="41" r="3" fill="#B91C1C"/>';

// ---------------- 1しゅうかん げんてい ----------------
function shopLimitedOpen(it) {
  if (!it || !it.limited) return true;
  const t = localDateStr();
  return t >= it.from && t <= it.until;
}
function xmDays(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

// おみせの いちばん うえの「⏳ 1しゅうかん だけ！」の たな（いま 売っている ものだけ）
function renderLimitedShelf(root, shop, stage, have) {
  const items = SHOP_ITEMS.filter(it => it.limited && shopLimitedOpen(it));
  if (items.length === 0) return;
  root.appendChild(el('h3', 'section-title', '⏳ 1しゅうかん だけ！'));
  const grid = el('div', 'shop-grid');
  items.forEach(it => {
    const card = el('div', 'shop-card limited-card' + (shop.own[it.id] ? ' owned' : ''));
    const preview = el('div', 'shop-card-pic');
    preview.innerHTML = petSVG(slotNeedsBody(it.slot) ? Math.max(stage, 3) : stage, 'happy', 64, null, { [it.slot]: it.id });
    card.appendChild(preview);
    const nameEl = el('div', 'shop-card-name', it.name);
    nameEl.appendChild(el('span', 'new-badge', 'げんてい'));
    card.appendChild(nameEl);
    const left = xmDays(localDateStr(), it.until) + 1;
    card.appendChild(el('div', 'limited-left', `あと ${left}日（${Number(it.until.split('-')[1])}/${Number(it.until.split('-')[2])} まで）`));
    if (shop.own[it.id]) { card.appendChild(el('div', 'shop-card-tier tier-limited', 'もっているよ')); grid.appendChild(card); return; }
    const btn = el('button', have >= it.price ? 'main-btn shop-btn' : 'sub-btn shop-btn', `💰 ${it.price}`);
    btn.addEventListener('click', () => {
      const now = petBalance(loadPet());
      if (now < it.price) { showToast(`コインが たりないよ（あと ${it.price - now}コイン）`); return; }
      askConfirm(`「${it.name}」を かう？\n（${it.price}コイン つかいます）\n${left}日で うりきれるよ。いま ${now}コイン`, 'かう', 'やめる', () => {
        const r = buyShopItem(it.id);
        if (r === 'ok') { FX.correct(); showToast(`「${it.name}」を かったよ！ つけたよ`); }
        else if (r === 'closed') showToast('この かざりは もう うりきれ だよ');
        else if (r === 'poor') showToast('コインが たりないよ');
        renderShop();
      }, { cancelFirst: true });
    });
    card.appendChild(btn);
    grid.appendChild(card);
  });
  root.appendChild(grid);
}

// ---------------- アドベントカレンダー ----------------
// 25この はこの なかみ（コイン／かざり）
const ADVENT_REWARDS = [
  { c: 50 }, { c: 100 }, { c: 0, item: 'xm_hat' }, { c: 100 }, { c: 150 },
  { c: 100 }, { c: 0, item: 'xm_snowbg' }, { c: 100 }, { c: 150 }, { c: 0, item: 'xm_tree' },
  { c: 100 }, { c: 200 }, { c: 0, item: 'xm_ornament' }, { c: 100 }, { c: 150 },
  { c: 100 }, { c: 0, item: 'xm_wreath' }, { c: 150 }, { c: 100 }, { c: 200 },
  { c: 0, item: 'xm_reindeer' }, { c: 150 }, { c: 200 }, { c: 300 }, { c: 300, item: 'xm_goldhat' }
];

function adventKey(name) { return `manabi_advent_${playerTag(name)}`; }
function loadAdvent(name) {
  const o = readJSON(adventKey(name), null);
  return { o: (o && o.o && typeof o.o === 'object') ? o.o : {} };
}
function adventBoxDate(d) { return addDaysStr(ADVENT_START, d - 1); }
function adventLastDate() { return addDaysStr(ADVENT_START, ADVENT_BOXES - 1 + ADVENT_GRACE); }
function adventTrial() { return typeof isTrial === 'function' && isTrial(); }

// はこの じょうたい：'opened' | 'future' | 'expired' | 'ready'
function adventState(d, rec) {
  if (rec.o[d]) return 'opened';
  if (adventTrial()) return 'ready';
  const t = localDateStr(), date = adventBoxDate(d);
  if (t < date) return 'future';
  if (t > addDaysStr(date, ADVENT_GRACE)) return 'expired';
  return 'ready';
}
// ひらけるか：{ ok, why }。きょうの 3ポイントが そろって いて、きょうの はこ ＋ とりもどし 1こまで
function adventCanOpen(d, rec) {
  const st = adventState(d, rec);
  if (st === 'opened') return { ok: false, why: 'もう ひらいたよ' };
  if (st === 'future') return { ok: false, why: `この はこは ${Number(adventBoxDate(d).split('-')[1])}月${Number(adventBoxDate(d).split('-')[2])}日に ひらくよ` };
  if (st === 'expired') return { ok: false, why: 'この はこは もう とりもどせないよ（3日まで）' };
  if (adventTrial()) return { ok: true };
  if (!petDayAllDone(loadPet())) return { ok: false, why: 'きょうの そだちポイントを 3つ そろえると ひらくよ' };
  const t = localDateStr();
  const missed = adventBoxDate(d) < t;
  if (missed) {
    const todayCatch = Object.keys(rec.o).filter(k => rec.o[k] === t && adventBoxDate(Number(k)) < t).length;
    if (todayCatch >= 1) return { ok: false, why: 'とりもどせるのは 1日に 1こまで。あした また ひらこう' };
  }
  return { ok: true };
}

// ひらく：コイン・かざりを わたす。{ coins, itemName, all }
function adventOpen(d) {
  const rec = loadAdvent();
  const can = adventCanOpen(d, rec);
  if (!can.ok) return { err: can.why };
  rec.o[d] = localDateStr();
  writeJSON(adventKey(), rec);
  const rw = ADVENT_REWARDS[d - 1];
  const p = loadPet();
  const paid = petPaid(p);
  let coins = 0;
  if (!paid.advent.includes(String(d))) { paid.advent.push(String(d)); coins += rw.c; }
  let all = false;
  if (Object.keys(rec.o).length >= ADVENT_BOXES && !paid.advent.includes('all')) { paid.advent.push('all'); coins += ADVENT_ALL_BONUS; all = true; }
  p.coins += coins;
  writeJSON(petKey(), p);
  let itemName = '';
  if (rw.item) { const s = loadShop(); s.own[rw.item] = 1; saveShop(s); itemName = (shopItem(rw.item) || {}).name || ''; }
  return { coins: rw.c, itemName, all };
}

function adventRewardText(d) {
  const rw = ADVENT_REWARDS[d - 1];
  const parts = [];
  if (rw.item) parts.push(`🎁 ${(shopItem(rw.item) || {}).name || ''}`);
  if (rw.c) parts.push(`💰 ${rw.c}コイン`);
  return parts.join('　');
}

function appendAdventCard(root) {
  if (!state.playerName.trim()) return;
  const t = localDateStr();
  const trial = adventTrial();
  const untilStart = xmDays(t, ADVENT_START);
  if (!trial && (untilStart > 7 || t > adventLastDate())) return;   // はじまる 7日まえ〜おわる まで
  const card = el('div', 'panel food-card advent-panel');
  card.appendChild(el('div', 'advent-title', '🎄 アドベントカレンダー'));
  if (!trial && untilStart > 0) {
    card.appendChild(el('div', 'advent-note', `12月1日から はじまるよ！ あと ${untilStart}日`));
    card.appendChild(el('div', 'advent-note', '毎日 そだちポイント 3つを そろえると、その日の はこが ひらくよ。クリスマスまで 25この はこ！'));
    root.appendChild(card);
    return;
  }
  const rec = loadAdvent();
  const opened = Object.keys(rec.o).length;
  const done = petDayAllDone(loadPet());
  card.appendChild(el('div', 'advent-note', trial ? '（おためしモード：ぜんぶ ひらけます）' : (done ? 'きょうの そだちポイントは そろったよ！ はこを ひらこう' : 'そだちポイント 3つを そろえると、きょうの はこが ひらくよ')));
  card.appendChild(el('div', 'advent-note small', `ひらいた はこ：${opened} / ${ADVENT_BOXES}　休んだ日の はこは 3日あとまで（1日に 1こ とりもどせる）`));
  const grid = el('div', 'advent-grid');
  for (let d = 1; d <= ADVENT_BOXES; d++) {
    const st = adventState(d, rec);
    const can = adventCanOpen(d, rec);
    const cls = st === 'opened' ? 'opened' : (st === 'expired' ? 'expired' : (st === 'future' ? 'future' : (can.ok ? 'ready' : 'wait')));
    const missed = st === 'ready' && !trial && adventBoxDate(d) < t;
    const b = el('button', `advent-box ${cls}${d === ADVENT_BOXES ? ' last' : ''}`);
    b.appendChild(el('span', 'advent-no', String(d)));
    b.appendChild(el('span', 'advent-ico', st === 'opened' ? '✅' : (st === 'expired' ? '✖' : (st === 'future' ? '🔒' : (missed ? '⏰' : '🎁')))));
    b.addEventListener('click', () => {
      if (st === 'opened') { showToast(`${d}日目：${adventRewardText(d)}`); return; }
      const c = adventCanOpen(d, loadAdvent());
      if (!c.ok) { showToast(c.why); return; }
      const r = adventOpen(d);
      if (r.err) { showToast(r.err); return; }
      FX.levelUp();
      askConfirm(`🎄 ${d}日目の はこ！\n\n${adventRewardText(d)}${r.all ? `\n\n🎉 25こ ぜんぶ ひらいた！ ボーナス +${ADVENT_ALL_BONUS}コイン` : ''}`, 'やったー！', 'とじる', () => { if (typeof renderHome === 'function') renderHome(); }, { cancelFirst: false });
      if (typeof renderHome === 'function') setTimeout(renderHome, 0);
    });
    grid.appendChild(b);
  }
  card.appendChild(grid);
  root.appendChild(card);
}
