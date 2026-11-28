// ===== まなびポコ（旧 BRAIN QUEST：零式） 共通の部品 =====

const APP_VERSION = 'v43.59';
const TOTAL_QUESTIONS = 10;
const DONT_KNOW = '__DONTKNOW__';

// バージョンチェック: 新しいバージョンが利用可能なら Service Worker を更新
function checkAndUpdateServiceWorker() {
  const lastVersion = localStorage.getItem('manabi_app_version');
  if (lastVersion !== APP_VERSION) {
    localStorage.setItem('manabi_app_version', APP_VERSION);
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        registrations.forEach((reg) => reg.unregister());
      });
    }
  }
}

checkAndUpdateServiceWorker();

// 画面にアプリのバージョンを表示（端末が最新版を読めているかの確認用）
(function showAppVersion() {
  const el = document.getElementById('app-version-label');
  if (el) el.textContent = 'バージョン ' + APP_VERSION;
})();

// 旧形式（プレイヤー共通だった）進捗・難易度・昇段チャレンジを一度だけ削除し、
// 名前別にリセットする。以降は manabi_*_{なまえ}_... を使う。
(function migrateToPerPlayer() {
  if (localStorage.getItem('manabi_perplayer_migrated') === '2') return;
  const subj = '(math|kanji|kotowaza|rikashakai|rika|shakai|eigo)';
  const legacyProgress  = new RegExp(`^manabi_progress_g\\d+_${subj}$`);
  const legacyDiff      = new RegExp(`^manabi_diff_\\d+_${subj}$`);
  const legacyChallenge = new RegExp(`^manabi_challenge(_attempt)?_\\d+_${subj}_\\d+$`);
  const toDelete = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key) continue;
    if (legacyProgress.test(key) || legacyDiff.test(key) || legacyChallenge.test(key)) {
      toDelete.push(key);
    }
  }
  toDelete.forEach(k => localStorage.removeItem(k));
  localStorage.setItem('manabi_perplayer_migrated', '2');
})();

// ===== 自動アップデート =====
// サーバーの version.json を必ずネットから取得し（HTTPキャッシュも回避）、
// 今動いているコードが古ければ、SWとキャッシュを全部消して強制リロードする。
// これで iOS のホーム画面アプリが古いまま固まっても、自力で最新へ更新できる。
//  ・アプリを ひらいたとき ／ アプリに もどってきたとき ／ 5ふんごと に かくにんする
//  ・勉強中・タイムアタック中・結果画面・ダイアログ表示中は 入れかえない（ホームなど、下のタブが 見えている画面で だけ）
//  ・あたらしいバージョンを 見つけたら、安全になるまで まって、お知らせの あとで 入れかえる
let pendingUpdate = null;      // 見つけた あたらしい バージョン
let updateApplying = false;
let lastUpdateCheckAt = 0;
const UPDATE_CHECK_GAP_MS = 60 * 1000;        // かくにんの いちばん みじかい あいだ
const UPDATE_CHECK_EVERY_MS = 5 * 60 * 1000;  // ひらいたままでも かくにんする あいだ

// いま 入れかえて よい画面か（下のタブが 見えている画面だけ。ダイアログが 出ていないとき）
function isSafeToUpdate() {
  const tabbar = document.getElementById('tabbar');
  if (!tabbar || tabbar.classList.contains('hidden')) return false;
  const modal = document.getElementById('modal');
  if (modal && !modal.classList.contains('hidden')) return false;
  return true;
}

async function applyUpdate(latest) {
  if (updateApplying) return;
  // 同じバージョンへのリロードを何度も繰り返さないための安全弁
  if (sessionStorage.getItem('manabi_updating_to') === latest) return;
  updateApplying = true;
  sessionStorage.setItem('manabi_updating_to', latest);
  try {
    if (typeof showToast === 'function' && document.getElementById('toast')) {
      showToast('あたらしい バージョンに こうしん します…');
      await new Promise(r => setTimeout(r, 1500));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
    if (window.caches) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
    // ナビゲーションにユニークなクエリを付けて、HTTP/CDNキャッシュも確実に外す
    location.replace(location.pathname + '?u=' + encodeURIComponent(latest) + '.' + Date.now());
  } catch (e) {
    updateApplying = false;
  }
}

// opts.immediate：アプリを ひらいた直後は、まだ なにも していないので すぐ 入れかえる
async function checkForUpdate(opts) {
  const immediate = !!(opts && opts.immediate);
  const now = Date.now();
  if (!immediate && now - lastUpdateCheckAt < UPDATE_CHECK_GAP_MS) return;
  lastUpdateCheckAt = now;
  try {
    const res = await fetch('version.json?cb=' + now, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    const latest = data && data.version;
    if (!latest || latest === APP_VERSION) { pendingUpdate = null; return; }
    pendingUpdate = latest;
    if (immediate || isSafeToUpdate()) applyUpdate(latest);
  } catch (e) {
    // オフライン等は無視（次回オンライン時に再チェック）
  }
}

// あたらしい版が あるのに 勉強中で まっていたら、安全に なった時に 入れかえる
setInterval(() => { if (pendingUpdate && isSafeToUpdate()) applyUpdate(pendingUpdate); }, 15000);
// ひらいたままでも ときどき かくにん／アプリに もどってきたときも かくにん
setInterval(() => checkForUpdate(), UPDATE_CHECK_EVERY_MS);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') checkForUpdate();
});
checkForUpdate({ immediate: true });

const SUBJECTS = [
  { key: 'math',      label: '算数',          kanaLabel: 'さんすう',              cls: '' },
  { key: 'kanji',     label: '国語（漢字）',   kanaLabel: 'こくご（かんじ）',      cls: 'kokugo', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { key: 'kotowaza',  label: 'ことわざ・慣用句', kanaLabel: 'ことわざ・かんようく', cls: 'kokugo', grades: [3, 4, 5, 6, 7] },
  { key: 'rikashakai',label: '理科・社会',     kanaLabel: 'りか・しゃかい',        cls: 'rikashakai', grades: [3, 4, 5, 6, 7] },
  { key: 'rika',      label: '理科',          kanaLabel: 'りか',                cls: 'rikashakai', grades: [8, 9] },
  { key: 'shakai',    label: '社会',          kanaLabel: 'しゃかい',            cls: 'rikashakai', grades: [8, 9] },
  { key: 'eigo',      label: '英語',          kanaLabel: 'えいご',               cls: 'eigo' }
];

const ALL_GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9];   // 7 = 中学1年生、8 = 中学2年生、9 = 中学3年生

function gradeLabel(grade) {
  return grade >= 7 ? `中学${grade - 6}年生` : `${grade}年生`;
}

function subjectLabel(grade, subj) {
  if (grade === 1) return subj.kanaLabel;
  if (grade >= 7 && subj.key === 'math') return '数学';
  if (grade >= 8 && subj.key === 'kanji') return '国語';   // 中2・中3は 漢字だけでなく 国語ぜんたい
  if (subj.key === 'kotowaza' && grade === 7) return '熟語・ことわざ';
  return subj.label;
}

const GENERATORS = {
  math:       generateMathProblem,
  kanji:      generateKanjiProblem,
  kotowaza:   generateKotowazaProblem,
  rikashakai: generateRikaShakaiProblem,
  rika:       generateRikaJHProblem,
  shakai:     generateShakaiJHProblem,
  eigo:       generateEigoProblem
};

// ===== 難易度管理 =====
const DIFF_KEY = 'manabi_diff';
const DIFF_LABELS = ['やさしい', 'ふつう', 'むずかしい', 'ちょうむずかしい', 'げきむず'];
const DIFF_STARS  = ['⭐', '⭐⭐', '⭐⭐⭐', '🔥', '🔥🔥'];

// その学年・教科の いちばん 上の レベル（ふつうは 2＝むずかしい。ちょうむずかしい(3)が ある 学年は SUPER_LEVEL）
const SUPER_LEVEL = { math: [1, 2, 3, 4, 5, 6], kanji: [2, 3, 4, 5, 6, 7], eigo: [1, 2, 3, 4, 5, 6, 7, 8], rikashakai: [3, 4, 5, 6, 7], kotowaza: [3, 4, 5, 6, 7], rika: [8], shakai: [8] };
// 「げきむず」(4)が ある 学年・教科（js/geki.js）
const GEKI_LEVEL = { math: [3], kanji: [3] };
function maxDiff(grade, subject) {
  if ((GEKI_LEVEL[subject] || []).includes(Number(grade))) return 4;
  return (SUPER_LEVEL[subject] || []).includes(Number(grade)) ? 3 : 2;
}

function getDiff(grade, subject) {
  if (typeof isTrial === 'function' && isTrial() && trialLevel !== null) return Math.min(trialLevel, maxDiff(grade, subject));   // おためしモード：えらんだ レベルで 出す（js/trial.js）
  const raw = localStorage.getItem(`${DIFF_KEY}_${playerTag()}_${grade}_${subject}`);
  // 初期値は「やさしい(0)」。入門期は足場（1年漢字はふりがな付き）から始め、
  // 昇段チャレンジで ふつう→むずかしい へ上げていく。
  return raw !== null ? parseInt(raw) : 0;
}

function setDiff(grade, subject, level) {
  const v = Math.max(0, Math.min(maxDiff(grade, subject), level));
  localStorage.setItem(`${DIFF_KEY}_${playerTag()}_${grade}_${subject}`, String(v));
  return v;
}

// 管理者用: すべての難易度をリセット
function resetAllDifficultiesToEasy() {
  ALL_GRADES.forEach(grade => {
    SUBJECTS.forEach(subj => {
      setDiff(grade, subj.key, 0);
    });
  });
  console.log('✓ すべての難易度をリセットしました');
}

// ===== 昇段チャレンジシステム =====
const CHALLENGE_KEY = 'manabi_challenge';
const CHALLENGE_ATTEMPT_KEY = 'manabi_challenge_attempt';

function getChallengeKey(grade, subject, diffLevel) {
  return `${CHALLENGE_KEY}_${playerTag()}_${grade}_${subject}_${diffLevel}`;
}

function getChallengeAttemptKey(grade, subject, diffLevel) {
  return `${CHALLENGE_ATTEMPT_KEY}_${playerTag()}_${grade}_${subject}_${diffLevel}`;
}

function hasChallenge(grade, subject) {
  const cur = getDiff(grade, subject);
  if (cur >= maxDiff(grade, subject)) return false;
  const nextLevel = cur + 1;
  const key = getChallengeKey(grade, subject, nextLevel);
  return localStorage.getItem(key) !== null;
}

function offerChallenge(grade, subject) {
  const cur = getDiff(grade, subject);
  if (cur >= maxDiff(grade, subject)) return null;
  const nextLevel = cur + 1;
  const key = getChallengeKey(grade, subject, nextLevel);
  const today = localDateStr();
  localStorage.setItem(key, today);
  return nextLevel;
}

function canAttemptChallenge(grade, subject, diffLevel) {
  if ((typeof isTrial === 'function' && isTrial())) return true;   // おためしモードは なんかいでも
  const attemptKey = getChallengeAttemptKey(grade, subject, diffLevel);
  const lastAttempt = localStorage.getItem(attemptKey);
  const today = localDateStr();
  return lastAttempt !== today;
}

function markChallengeAttempt(grade, subject, diffLevel) {
  const attemptKey = getChallengeAttemptKey(grade, subject, diffLevel);
  const today = localDateStr();
  localStorage.setItem(attemptKey, today);
}

function passChallengeAndUpgrade(grade, subject, diffLevel) {
  setDiff(grade, subject, diffLevel);
  const key = getChallengeKey(grade, subject, diffLevel);
  localStorage.removeItem(key);
  const attemptKey = getChallengeAttemptKey(grade, subject, diffLevel);
  localStorage.removeItem(attemptKey);
}

function teacherEvaluate(grade, subject, correct, total) {
  const rate = correct / total;
  const cur  = getDiff(grade, subject);
  let next   = cur;
  let comment, badge, showChallenge = false;

  if (rate >= 0.8) {
    if (cur < maxDiff(grade, subject)) {
      offerChallenge(grade, subject);
      showChallenge = true;
      comment = rate === 1 ? '🌟 かんぺき！すごいです！' : '✨ よくできました！';
      badge = '🚀 つぎのレベルに チャレンジできます！';
    } else {
      comment = rate === 1 ? '🌟 かんぺき！すごいです！' : '✨ よくできました！';
      badge = '🏆 もうさいこうレベル！';
    }
  } else if (rate >= 0.5) {
    comment = '👍 よくがんばりました！';
    badge = '➡️ このままつづけよう';
  } else {
    next = Math.max(0, cur - 1);
    setDiff(grade, subject, next);
    comment = '💪 もう少しれんしゅうしよう！';
    badge = next < cur ? '⬇️ もう少しやさしくします' : 'このレベルでもう少し！';
    return { comment, badge, level: next, showChallenge: false };
  }

  return { comment, badge, level: cur, showChallenge };
}

// ---- アプリの状態 ----
const state = {
  grade: null,
  subject: null,
  questionIndex: 0,
  correctCount: 0,
  incorrectCount: 0,
  currentProblem: null,
  selectedChoice: null,
  answered: false,
  playerName: ''
};

// ---- なまえ入力 ----
const playerNameInput = document.getElementById('player-name');
const playerNameSaved = document.getElementById('player-name-saved');
state.playerName = localStorage.getItem('manabi_playername') || '';
playerNameInput.value = state.playerName;

function loadPlayerNames() {
  const raw = localStorage.getItem('manabi_playernames');
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function selectPlayerName(name) {
  if (typeof isTrial === 'function' && isTrial()) { showToast('おためしを おわってから なまえを かえてね'); return; }
  if ((typeof isLocked === 'function' && isLocked())) return;   // この iPad は ロック中
  state.playerName = name;
  localStorage.setItem('manabi_playername', state.playerName);
  playerNameInput.value = name;
  renderPlayerNameSaved();
}

function deletePlayerName(name) {
  if ((typeof isLocked === 'function' && isLocked())) return;
  const names = loadPlayerNames().filter(n => n !== name);
  localStorage.setItem('manabi_playernames', JSON.stringify(names));
  if (state.playerName === name) {
    state.playerName = '';
    localStorage.removeItem('manabi_playername');
    playerNameInput.value = '';
  }
  renderPlayerNameSaved();
}

function renderPlayerNameSaved() {
  playerNameSaved.innerHTML = '';
  if ((typeof isLocked === 'function' && isLocked())) {   // ロック中は この子の なまえだけ（おせない）
    const lockChip = document.createElement('div');
    lockChip.className = 'name-chip selected locked-chip';
    lockChip.textContent = '🔒 ' + lockedName();
    playerNameSaved.appendChild(lockChip);
    if (typeof refreshHome === 'function') refreshHome();
    return;
  }
  loadPlayerNames().forEach(name => {
    const btn = document.createElement('button');
    btn.className = 'name-chip';
    if (name === state.playerName) btn.classList.add('selected');
    btn.textContent = name;
    btn.addEventListener('click', () => selectPlayerName(name));

    let pressTimer;
    const startPress = () => {
      pressTimer = setTimeout(() => deletePlayerName(name), 700);
    };
    const cancelPress = () => clearTimeout(pressTimer);
    btn.addEventListener('touchstart', startPress, { passive: true });
    btn.addEventListener('touchend',   cancelPress);
    btn.addEventListener('touchmove',  cancelPress);
    btn.addEventListener('mousedown',  startPress);
    btn.addEventListener('mouseup',    cancelPress);
    btn.addEventListener('mouseleave', cancelPress);

    playerNameSaved.appendChild(btn);
  });
  // なまえを切り替えたら、ホームの表示（ミッション・ポコ）も その子のものに更新する
  if (typeof refreshHome === 'function') refreshHome();
}

// ---- けした なまえ（「けす」を おしたら ここに のこす。ほかの iPad の どうきで もどって こないように）----
const DELETED_NAMES_KEY = 'manabi_deleted_names';
function loadDeletedNames() {
  try {
    const a = JSON.parse(localStorage.getItem(DELETED_NAMES_KEY) || '[]');
    return Array.isArray(a) ? a : [];
  } catch (e) { return []; }
}
function isNameDeleted(name) { return loadDeletedNames().includes(name); }
function saveDeletedNames(list) {
  try { localStorage.setItem(DELETED_NAMES_KEY, JSON.stringify(Array.from(new Set(list)).slice(-50))); } catch (e) { /* 無視 */ }
}
function undeleteName(name) { saveDeletedNames(loadDeletedNames().filter(n => n !== name)); }

// なまえと、その子の きろく（ポコ・せいせき・おしゃれ など）を ぜんぶ けす。もとには もどせない
function deleteChildCompletely(name) {
  if (!name) return false;
  if (typeof isLocked === 'function' && isLocked() && lockedName() === name) return false;   // この iPad の せんよう なまえは けせない
  const names = loadPlayerNames().filter(n => n !== name);
  localStorage.setItem('manabi_playernames', JSON.stringify(names));
  saveDeletedNames([...loadDeletedNames(), name]);
  const tag = playerTag(name);
  const del = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.indexOf('manabi_') === 0 && (k.indexOf('_' + tag + '_') >= 0 || k.endsWith('_' + tag))) del.push(k);
  }
  del.forEach(k => localStorage.removeItem(k));
  if (state.playerName === name) {
    state.playerName = '';
    localStorage.removeItem('manabi_playername');
    playerNameInput.value = '';
  }
  renderPlayerNameSaved();
  return true;
}

function registerPlayerName(name) {
  if (!name) return;
  const names = loadPlayerNames();
  if (!names.includes(name)) {
    names.unshift(name);
    localStorage.setItem('manabi_playernames', JSON.stringify(names.slice(0, 10)));
  }
  renderPlayerNameSaved();
}

renderPlayerNameSaved();

playerNameInput.addEventListener('input', () => {
  if ((typeof isLocked === 'function' && isLocked())) return;
  state.playerName = playerNameInput.value.trim();
  localStorage.setItem('manabi_playername', state.playerName);
  renderPlayerNameSaved();
});
playerNameInput.addEventListener('change', () => {
  if ((typeof isLocked === 'function' && isLocked())) return;
  if (state.playerName) undeleteName(state.playerName);   // いちど けした なまえを また つかう ときは もどす
  registerPlayerName(state.playerName);
});

// ---- 画面切り替え ----
// 下のタブバーを出す画面
const TAB_SCREENS = ['home', 'zukan', 'shop', 'report', 'settings', 'parent'];

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(el => el.classList.add('hidden'));
  document.getElementById(`screen-${name}`).classList.remove('hidden');
  const tabbar = document.getElementById('tabbar');
  if (tabbar) tabbar.classList.toggle('hidden', !TAB_SCREENS.includes(name));
  document.querySelectorAll('.tab-btn').forEach(b => {
    const active = b.dataset.tab === name;
    b.classList.toggle('active', active);
    if (active) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  if (name !== 'quiz' && typeof FX !== 'undefined') FX.stopSpeak();
  window.scrollTo(0, 0);
}

// ---- 進捗の保存・読み込み（プレイヤーごとに分ける）----
// なまえ未設定のときは共通の「_」バケツに入れる。プレイヤー識別はこの関数に統一
// （進捗・難易度・昇段チャレンジで共通利用）。
function playerTag(name = state.playerName) {
  return (name || '').trim() || '_';
}
function progressKey(grade, subject, name = state.playerName) {
  return `manabi_progress_${playerTag(name)}_g${grade}_${subject}`;
}
// 旧形式（プレイヤー共通で全員合算されていた）進捗キーかどうか。
// リセット対象であり、同期でも無視して水増しデータを復活させない。
function isLegacyProgressKey(key) {
  return /^manabi_progress_g\d+_(math|kanji|kotowaza|rikashakai|rika|shakai|eigo)$/.test(key);
}
// 旧形式（プレイヤー共通）の難易度キーかどうか。同期でも無視する。
function isLegacyDiffKey(key) {
  return /^manabi_diff_\d+_(math|kanji|kotowaza|rikashakai|rika|shakai|eigo)$/.test(key);
}

function loadProgress(grade, subject, name = state.playerName) {
  const raw = localStorage.getItem(progressKey(grade, subject, name));
  if (!raw) return { correct: 0, total: 0, best: 0, streak: 0, lastDate: null };
  try {
    return JSON.parse(raw);
  } catch (e) {
    return { correct: 0, total: 0, best: 0, streak: 0, lastDate: null };
  }
}

function saveProgress(grade, subject, sessionCorrect, sessionTotal) {
  const p = loadProgress(grade, subject);
  p.correct += sessionCorrect;
  p.total += sessionTotal;
  if (sessionCorrect > p.best) p.best = sessionCorrect;

  const today = localDateStr();
  if (p.lastDate !== today) {
    const yesterday = addDaysStr(today, -1);
    if (p.lastDate === yesterday) {
      p.streak = (p.streak || 0) + 1;
    } else {
      p.streak = 1;
    }
    p.lastDate = today;
  }

  localStorage.setItem(progressKey(grade, subject), JSON.stringify(p));
  return p;
}
