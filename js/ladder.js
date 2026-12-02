// ===== にがて ごほうび：せいかいりつの 階段 と とっくん スタンプ =====
// ・階段：その学年の 教科が「にがて」（さいきん 100もんの じりき せいかいりつが 85%みまん）と みとめられたら、
//   そこから 80%→+100／85%→+300／90%→+600／95%→+1000 コイン（にがてに なった ときの りつを こえる だんだけ。1だんに つき 1かい）。
//   かず：いまの 学年の 教科だけ（まえの 学年や 上の 学年、昇段チャレンジ・ちょうむずかしい・テスト週間は 入れない。とくいな ものを くりかえして かせげない ように）。
//   さいしょは 50もん たまるまで みない（たんげんべつの きろく manabi_unit の r から 先に うめる）。
// ・スタンプ：「🎯 にがて とっくん」を 8わり いじょう せいかいで クリアすると 1日 1こ。3こめ +100、7こめ +500 コイン（7こで 1まい。つぎの まいへ）。
// きろく `manabi_ladder_{なまえ}` = { e:{ '学年|教科': { a:'1/0の れつ（100こまで）', cert:にがてに なった ときの %（なければ ない）, t } }, stamps:['日付', ...] }
// もらった きろくは pet.paid.ladder（'学年|教科|85' / 'stamp:まい:こ'）。どうきは あわせる（2かい もらえない）。

const LADDER_STEPS = [[80, 100], [85, 300], [90, 600], [95, 1000]];
const LADDER_N = 100;       // さいきん なんもんを みるか
const LADDER_MIN = 50;      // これだけ たまるまで はんてい しない
const LADDER_CERT = 85;     // これみまんなら「にがて」
const STAMP_MIN_RATE = 0.8;
const STAMP_REWARDS = { 3: 100, 7: 500 };
const STAMP_CARD = 7;

function ladderKey(name) { return `manabi_ladder_${playerTag(name)}`; }
function loadLadder(name) {
  const o = readJSON(ladderKey(name), {});
  const L = (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
  if (!L.e || typeof L.e !== 'object') L.e = {};
  if (!Array.isArray(L.stamps)) L.stamps = [];
  return L;
}

function ladderRate(e) {
  if (!e || typeof e.a !== 'string' || e.a.length === 0) return null;
  const ok = e.a.split('').filter(x => x === '1').length;
  return { n: e.a.length, rate: ok / e.a.length };
}

// たんげんべつの きろくから、さいしょの れつを つくる（じゅんばんは ふめい。りつだけ あれば よい）
function ladderSeed(grade, subject) {
  const u = loadUnits();
  let s = '';
  Object.keys(u).forEach(k => {
    const [g, sj] = k.split('|');
    if (Number(g) === grade && sj === subject && typeof u[k].r === 'string') s += u[k].r;
  });
  return s.slice(-LADDER_N);
}

// この こたえを 数えて いい か（いまの 学年の ふつうの べんきょうだけ）
function ladderCounts(s) {
  if (!s || s.fromMistakes || s.mode === 'challenge' || s.mode === 'testweek') return false;
  if (typeof isTrial === 'function' && isTrial()) return false;
  if (!state.playerName || !state.playerName.trim()) return false;
  if (loadGrade() !== s.grade) return false;
  return getDiff(s.grade, s.currentSubject) < 3;
}

// 1もん ぶんの けっかを たす。もらえた ものの よこく：[{ pct, coins, label }]
function ladderRecord(subject, grade, ok) {
  const L = loadLadder();
  const id = `${grade}|${subject}`;
  const e = L.e[id] || { a: ladderSeed(grade, subject) };
  e.a = (e.a + (ok ? '1' : '0')).slice(-LADDER_N);
  e.t = Date.now();
  const r = ladderRate(e);
  const out = [];
  if (r.n >= LADDER_MIN) {
    if (e.cert === undefined && r.rate * 100 < LADDER_CERT) e.cert = Math.floor(r.rate * 100);   // にがてと みとめる
    if (e.cert !== undefined) {
      const p = loadPet();
      const paid = petPaid(p);
      let got = 0;
      LADDER_STEPS.forEach(([pct, coins]) => {
        const key = `${id}|${pct}`;
        if (pct > e.cert && r.rate * 100 >= pct - 1e-9 && !paid.ladder.includes(key)) {
          paid.ladder.push(key);
          p.coins += coins;
          got += coins;
          out.push({ pct, coins, label: `${gradeLabel(grade)} ${subjectNameOf(grade, subject)} ${pct}%` });
        }
      });
      if (got > 0) writeJSON(petKey(), p);
    }
  }
  L.e[id] = e;
  writeJSON(ladderKey(), L);
  return out;
}

// にがて とっくんを クリア（8わり いじょう）した ときの スタンプ。きょう もう おしていたら null。{ pos, card, coins }
function ladderStamp() {
  if (typeof isTrial === 'function' && isTrial()) return null;
  const L = loadLadder();
  const today = localDateStr();
  if (L.stamps.includes(today)) return null;
  L.stamps.push(today);
  L.stamps = L.stamps.slice(-400);
  const count = L.stamps.length;
  const pos = ((count - 1) % STAMP_CARD) + 1, card = Math.floor((count - 1) / STAMP_CARD) + 1;
  let coins = 0;
  if (STAMP_REWARDS[pos]) {
    const p = loadPet();
    const paid = petPaid(p);
    const key = `stamp:${card}:${pos}`;
    if (!paid.ladder.includes(key)) {
      paid.ladder.push(key);
      p.coins += STAMP_REWARDS[pos];
      coins = STAMP_REWARDS[pos];
      writeJSON(petKey(), p);
    }
  }
  writeJSON(ladderKey(), L);
  return { pos, card, coins };
}

// ---- ホームの カード ----
function appendLadderCard(root) {
  if (!state.playerName.trim()) return;
  const g = loadGrade();
  if (!g) return;
  const L = loadLadder();
  const paid = petPaid(loadPet()).ladder;
  const rows = [];
  Object.keys(L.e).forEach(id => {
    const [eg, subj] = id.split('|');
    const e = L.e[id];
    if (Number(eg) !== g || e.cert === undefined) return;
    const r = ladderRate(e);
    if (!r) return;
    const left = LADDER_STEPS.filter(([pct]) => pct > e.cert && !paid.includes(`${id}|${pct}`));
    if (left.length === 0) return;
    rows.push({ id, subj, e, r, left });
  });
  let weakToday = false;
  try { const m = readJSON(missionKey(g), null); weakToday = !!(m && Array.isArray(m.items) && m.items.some(it => it.kind === 'weak')); } catch (e) { /* 無視 */ }
  if (rows.length === 0 && L.stamps.length === 0 && !weakToday) return;

  const card = el('div', 'panel food-card ladder-panel');
  card.appendChild(el('div', 'food-head')).appendChild(el('span', 'food-title', '🪜 にがて ごほうび'));
  rows.forEach(({ id, subj, e, r, left }) => {
    const pct = Math.floor(r.rate * 100);
    card.appendChild(el('div', 'ladder-name', `${gradeLabel(g)} ${subjectNameOf(g, subj)}　いま ${pct}%`));
    const steps = el('div', 'ladder-steps');
    LADDER_STEPS.forEach(([sp, coins]) => {
      if (sp <= e.cert) return;
      const got = paid.includes(`${id}|${sp}`);
      steps.appendChild(el('span', 'ladder-chip' + (got ? ' got' : (pct >= sp ? ' ready' : '')), `${got ? '✅' : '🔒'} ${sp}%　+${coins}`));
    });
    card.appendChild(steps);
    const next = left[0];
    card.appendChild(el('div', 'food-note', `つぎは ${next[0]}% で +${next[1]}コイン（あと ${Math.max(0, next[0] - pct)}%）`));
  });
  if (L.stamps.length > 0 || weakToday) {
    const count = L.stamps.length;
    const filled = count === 0 ? 0 : ((count - 1) % STAMP_CARD) + 1;
    let line = '';
    for (let i = 1; i <= STAMP_CARD; i++) line += i <= filled ? '🟡' : '⚪';
    card.appendChild(el('div', 'ladder-name', '🎯 にがて とっくん スタンプ'));
    card.appendChild(el('div', 'ladder-stamps', line));
    const doneToday = L.stamps.includes(localDateStr());
    card.appendChild(el('div', 'food-note', `8もん せいかいで 1こ（1日 1こ）。3こで +${STAMP_REWARDS[3]}・7こで +${STAMP_REWARDS[7]}コイン${doneToday ? '　きょうは おしたよ ✅' : ''}`));
  }
  root.appendChild(card);
}
