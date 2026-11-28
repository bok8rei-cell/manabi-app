// ===== 「げきむず」（レベル4）：3年の 算数と 国語 =====
// 「ちょうむずかしい」の さらに 上。考える力の もんだい（3年の 範囲）と、さきどり（算数は 4年・国語は 5〜6年）を 半分ずつ。
// maxDiff（core.js の GEKI_LEVEL）が 4 を 返す 学年・教科だけで 使われる。
// 算数の さきどりは、問題文に「まだ ならって いなくても 解ける ように」ルールを 1行 そえる。
// math.js の generateMathProblem → genGeki、kanji.js の generateKanjiProblem → generateKanjiGeki。

const GEKI_PRE = '🔭 さきどり　';

const _gkOne = (arr) => arr[randInt(0, arr.length - 1)];
const _gkDec = (x) => String(Math.round(x * 100) / 100);
const _gkP = (question, answer, params, extra) => Object.assign({ question, type: 'input', inputType: 'number', answer: String(answer), params }, extra || {});

// なまえ（unitLabel）と、つくりかた・解き方を まとめて 登録する
const GEKI_THINK = [];
const GEKI_AHEAD = [];
function _gkAdd(list, key, label, make, steps) {
  MATH_UNIT_LABELS[key] = label;
  MATH_STEPS[key] = (p) => steps(p.params);
  list.push(() => { lastMathType = key; return make(); });
}

// ---------------- 考える力（3年の 範囲）----------------
_gkAdd(GEKI_THINK, 'gkShop', 'げきむず：3だんかいの 買いもの', () => {
  const a = randInt(3, 9) * 10, n = randInt(2, 6), b = randInt(2, 9) * 10, m = randInt(2, 5);
  const sum = a * n + b * m, pay = sum < 500 ? 500 : 1000;
  return _gkP(`1こ ${a}円の パンを ${n}こと、\n1本 ${b}円の ジュースを ${m}本 買って、\n${pay}円 はらいました。おつりは 何円？`, pay - sum, { a, n, b, m, sum, pay });
}, ({ a, n, b, m, sum, pay }) => ({ value: pay - sum, lines: ['パンの 代金 → ジュースの 代金 → あわせる → おつり の じゅんに もとめよう', `パン ${a} × ${n} ＝ ${a * n}、ジュース ${b} × ${m} ＝ ${b * m}`, `あわせて ${a * n} ＋ ${b * m} ＝ ${sum}（円）`, `${pay} － ${sum} ＝ ${pay - sum}（円）`] }));

_gkAdd(GEKI_THINK, 'gkBack', 'げきむず：もとの 数を もとめる', () => {
  const x = randInt(3, 9), a = randInt(3, 9), b = randInt(5, 30);
  const plus = Math.random() < 0.5 || x * a <= b;
  const c = plus ? x * a + b : x * a - b;
  return _gkP(`ある 数に ${a}を かけてから、${b}を ${plus ? 'たす' : 'ひく'}と\n${c}に なりました。\nある 数は いくつ？`, x, { x, a, b, c, plus });
}, ({ x, a, b, c, plus }) => ({ value: x, lines: ['さいごから ぎゃくに もどって いこう', `${plus ? 'たす' : 'ひく'}の ぎゃくは ${plus ? 'ひく' : 'たす'}：${c} ${plus ? '－' : '＋'} ${b} ＝ ${x * a}`, `かけるの ぎゃくは わる：${x * a} ÷ ${a}`, `${x * a} ÷ ${a} ＝ ${x}`] }));

_gkAdd(GEKI_THINK, 'gkBackDiv', 'げきむず：わられる数を もとめる', () => {
  const k = randInt(4, 9), q = randInt(3, 9), r = randInt(1, k - 1);
  return _gkP(`ある 数を ${k}で わると、\n${q}あまり ${r}に なりました。\nある 数は いくつ？`, k * q + r, { k, q, r });
}, ({ k, q, r }) => ({ value: k * q + r, lines: ['たしかめ算の かたちを つかおう', 'わる数 × 答え ＋ あまり ＝ わられる数', `${k} × ${q} ＝ ${k * q}`, `${k * q} ＋ ${r} ＝ ${k * q + r}`] }));

_gkAdd(GEKI_THINK, 'gkTrees', 'げきむず：間の 数', () => {
  const gap = randInt(3, 9), n = randInt(4, 9), len = gap * n, v = _gkOne(['count', 'len']);
  if (v === 'count') return _gkP(`${len}mの まっすぐな 道の かたがわに、\nはしから はしまで ${gap}mおきに 木を うえます。\n（りょうはしにも うえます）\n木は 何本 いる？`, n + 1, { gap, n, len, v });
  return _gkP(`まっすぐな 道の かたがわに、${n + 1}本の 木が\n${gap}mおきに 1れつに ならんで います。\nはしの 木から はしの 木まで 何m？`, len, { gap, n, len, v });
}, ({ gap, n, len, v }) => v === 'count'
  ? { value: n + 1, lines: ['木と 木の「間」の 数を さきに 考えよう', `間の 数：${len} ÷ ${gap} ＝ ${n}`, 'りょうはしに うえるので、木は 間の 数より 1本 多い', `${n} ＋ 1 ＝ ${n + 1}（本）`] }
  : { value: len, lines: ['木と 木の「間」の 数を さきに 考えよう', `木が ${n + 1}本 なら、間は それより 1つ 少ない ${n}`, `${gap} × ${n} ＝ ${len}（m）`] });

_gkAdd(GEKI_THINK, 'gkSumDiff', 'げきむず：和と差', () => {
  const small = randInt(6, 24), d = randInt(2, 8) * 2, s = small * 2 + d, askBig = Math.random() < 0.5;
  return _gkP(`兄と 弟は シールを あわせて ${s}まい もって います。\n兄は 弟より ${d}まい 多いです。\n${askBig ? '兄' : '弟'}は 何まい？`, askBig ? small + d : small, { small, d, s, askBig });
}, ({ small, d, s, askBig }) => ({ value: askBig ? small + d : small, lines: ['多い ぶんを ひくと、2人は おなじ まい数に なるよ', `${s} － ${d} ＝ ${small * 2}`, `${small * 2} ÷ 2 ＝ ${small}（これが 弟）`, ...(askBig ? [`兄は ${small} ＋ ${d} ＝ ${small + d}`] : [])] }));

_gkAdd(GEKI_THINK, 'gkTime', 'げきむず：時こくを 2回 すすめる', () => {
  const h = randInt(1, 9);
  let m, a, b;
  do { m = randInt(6, 11) * 5; a = randInt(3, 7) * 5; b = randInt(2, 6) * 5; } while ((m + a + b) % 60 === 0);   // こたえが「○時ちょうど」に ならない ように
  const total = h * 60 + m + a + b;
  const ans = `${Math.floor(total / 60)}時${total % 60}分`;
  return _gkP(`${h}時${m}分に 家を 出て、${a}分 歩き、\nそれから バスに ${b}分 のりました。\nついた 時こくは 何時何分？\n（「3時5分」のように 入力）`, ans, { h, m, a, b, ans }, { inputType: 'text', answerType: 'time' });
}, ({ h, m, a, b, ans }) => ({ value: ans, lines: ['かかった 時間を さきに あわせよう', `${a} ＋ ${b} ＝ ${a + b}（分）`, `${h}時${m}分から ${a + b}分後。60分で 1時間 くり上がるよ`, `こたえは ${ans}`] }));

_gkAdd(GEKI_THINK, 'gkBox', 'げきむず：はこに 分ける', () => {
  const k = randInt(4, 8), box = randInt(6, 9), per = randInt(3, 6), have = randInt(2, k * box - 3);
  const total = per * k * box;   // 1ふくろ per こ × k ふくろ ずつ はいった はこ
  const use = per * have;
  return _gkP(`アメが ${per}こずつ 入った ふくろが、\n1はこに ${k}ふくろ あります。\n${box}はこ 買って、${use}こ くばりました。\nのこりは 何こ？`, total - use, { per, k, box, total, use });
}, ({ per, k, box, total, use }) => ({ value: total - use, lines: ['はじめに ぜんぶで 何こ あるかを もとめよう', `1はこ：${per} × ${k} ＝ ${per * k}（こ）`, `${box}はこ：${per * k} × ${box} ＝ ${total}（こ）`, `${total} － ${use} ＝ ${total - use}（こ）`] }));

// ---------------- さきどり（4年）----------------
_gkAdd(GEKI_AHEAD, 'gkDivLong', 'げきむず：2けた・3けた÷1けた（さきどり）', () => {
  const d = randInt(3, 8);
  let q;
  do { q = randInt(13, 98); } while (q % 10 === 0);
  return _gkP(`${GEKI_PRE}大きい くらいから じゅんに わろう。\n${d * q} ÷ ${d} ＝ ？`, q, { d, q });
}, ({ d, q }) => { const t = Math.floor(q / 10) * 10, o = q - t; return { value: q, lines: [`${d * q}を、${d}で わりやすい 2つに わけよう`, `${d} × ${t} ＝ ${d * t}、のこりは ${d * q - d * t}`, `${d * q - d * t} ÷ ${d} ＝ ${o}`, `${t} ＋ ${o} ＝ ${q}`] }; });

_gkAdd(GEKI_AHEAD, 'gkOrder', 'げきむず：計算の じゅんじょ（さきどり）', () => {
  const a = randInt(20, 60), b = randInt(2, 9), c = randInt(2, 9), v = _gkOne(['mul', 'paren']);
  if (v === 'mul') { const top = a + b * c; return _gkP(`${GEKI_PRE}＋と × が あるときは、× を 先に 計算するよ。\n${a} ＋ ${b} × ${c} ＝ ？`, top, { a, b, c, v }); }
  const e = randInt(11, 19);
  return _gkP(`${GEKI_PRE}（ ）の 中を 先に 計算するよ。\n（${e} － ${b}） × ${c} ＝ ？`, (e - b) * c, { a: e, b, c, v });
}, ({ a, b, c, v }) => v === 'mul'
  ? { value: a + b * c, lines: ['かけ算を 先に しよう', `${b} × ${c} ＝ ${b * c}`, `${a} ＋ ${b * c} ＝ ${a + b * c}`] }
  : { value: (a - b) * c, lines: ['（ ）の 中を 先に しよう', `${a} － ${b} ＝ ${a - b}`, `${a - b} × ${c} ＝ ${(a - b) * c}`] });

_gkAdd(GEKI_AHEAD, 'gkDec2', 'げきむず：小数の たし算ひき算（さきどり）', () => {
  let a = randInt(101, 899), b = randInt(11, 99);
  if (a % 10 === 0) a++;
  const add = Math.random() < 0.5, A = _gkDec(a / 100), B = _gkDec(b / 100);
  return _gkP(`${GEKI_PRE}小数点の いちを そろえて 計算しよう。\n${A} ${add ? '＋' : '－'} ${B} ＝ ？`, _gkDec((add ? a + b : a - b) / 100), { a, b, add }, { inputType: 'text' });
}, ({ a, b, add }) => { const r = add ? a + b : a - b; return { value: _gkDec(r / 100), lines: ['0.01が 何こ分 かで 考えよう', `${_gkDec(a / 100)}は 0.01が ${a}こ、${_gkDec(b / 100)}は ${b}こ`, `${a} ${add ? '＋' : '－'} ${b} ＝ ${r}`, `0.01が ${r}こで ${_gkDec(r / 100)}`] }; });

_gkAdd(GEKI_AHEAD, 'gkDecMul', 'げきむず：小数×整数（さきどり）', () => {
  let a = randInt(12, 98); if (a % 10 === 0) a++;
  const n = randInt(3, 9);
  return _gkP(`${GEKI_PRE}小数を 10倍して 計算し、あとで 10で わろう。\n${_gkDec(a / 10)} × ${n} ＝ ？`, _gkDec((a * n) / 10), { a, n }, { inputType: 'text' });
}, ({ a, n }) => ({ value: _gkDec((a * n) / 10), lines: [`${_gkDec(a / 10)}の 10倍は ${a}`, `${a} × ${n} ＝ ${a * n}`, `${a * n}を 10で わって ${_gkDec((a * n) / 10)}`] }));

_gkAdd(GEKI_AHEAD, 'gkArea', 'げきむず：面積（さきどり）', () => {
  const v = _gkOne(['area', 'side']);
  const h = randInt(3, v === 'side' ? 9 : 12), w = randInt(4, 15);   // よこを もとめる ときは 1けたで わる
  const rule = `${GEKI_PRE}長方形の 面積（めんせき＝ひろさ）＝ たて × よこ。\nたんいは cm²（へいほうセンチメートル）。\n`;
  if (v === 'area') return _gkP(`${rule}たて ${h}cm、よこ ${w}cmの 長方形の 面積は\n何cm²？`, h * w, { h, w, v });
  return _gkP(`${rule}面積が ${h * w}cm²で、たてが ${h}cmの\n長方形の よこは 何cm？`, w, { h, w, v });
}, ({ h, w, v }) => v === 'area'
  ? { value: h * w, lines: ['面積 ＝ たて × よこ', `${h} × ${w}`, `${h} × ${w} ＝ ${h * w}（cm²）`] }
  : { value: w, lines: ['たて × よこ ＝ 面積 だから、よこは わり算で もとめるよ', `${h} × □ ＝ ${h * w}`, `${h * w} ÷ ${h} ＝ ${w}（cm）`] });

_gkAdd(GEKI_AHEAD, 'gkRound', 'げきむず：がい数（さきどり）', () => {
  const unit = _gkOne([[100, '百', '十'], [1000, '千', '百']]);
  let n; do { n = randInt(1200, 9400); } while (n % unit[0] === 0);
  const ans = Math.round(n / unit[0]) * unit[0];
  return _gkP(`${GEKI_PRE}四捨五入（ししゃごにゅう）：0〜4は 切りすて、5〜9は 切り上げ。\n${n}を、${unit[2]}の位（くらい）を 四捨五入して\n${unit[1]}の位までの がい数（およその 数）に すると？`, ans, { n, u: unit[0], low: unit[2] });
}, ({ n, u, low }) => { const ans = Math.round(n / u) * u, digit = Math.floor((n % u) / (u / 10)); return { value: ans, lines: [`${low}の位の 数字を 見よう`, `${low}の位は ${digit}`, `${digit >= 5 ? '5いじょう だから 切り上げ' : '4いか だから 切りすて'}`, `こたえは ${ans}`] }; });

_gkAdd(GEKI_AHEAD, 'gkFrac', 'げきむず：1より大きい分数（さきどり）', () => {
  const d = _gkOne([5, 7, 8, 9]), a = randInt(Math.ceil(d / 2), d - 1), b = randInt(d - a + 1, d - 1), t = a + b;
  return _gkP(`${GEKI_PRE}分母が おなじ 分数は、分子だけ たすよ。\n分子が 分母より 大きい 分数も あるよ。\n${a}/${d} ＋ ${b}/${d} ＝ ？`, `${t}/${d}`, { a, b, d }, { inputType: 'text', isFraction: true });
}, ({ a, b, d }) => ({ value: `${a + b}/${d}`, lines: ['分母は そのままで、分子を たそう', `分子：${a} ＋ ${b} ＝ ${a + b}`, `こたえは ${a + b}/${d}`] }));

// 考える力と さきどりを 半分ずつ
function genGeki(grade) {
  if (grade !== 3) return null;
  return _gkOne(Math.random() < 0.5 ? GEKI_THINK : GEKI_AHEAD)();
}

// ---------------- 国語（3年の げきむず）----------------
// [もんだい文, せいかい, まちがい3つ, 解説]。考える力：ことばの 意味・つながり・読みとり
const GEKI_KOKUGO = [
  ['「明るい」と 反対の 意味の ことばは？', '暗い', ['黒い', '重い', '遠い'], '「明るい」の 反対は「暗い」。'],
  ['「勝つ」と 反対の 意味の ことばは？', '負ける', ['終わる', '休む', '戦う'], '「勝つ」の 反対は「負ける」。'],
  ['「親切」と にた 意味の ことばは？', 'やさしさ', ['きびしさ', 'さびしさ', 'めずらしさ'], '「親切」は、思いやりが あって やさしい こと。'],
  ['「決して」の あとに つづく 言い方は？\n「ぼくは 決して あきらめ（　）。」', 'ない', ['る', 'た', 'よう'], '「決して」は「〜ない」と いっしょに つかう。'],
  ['「まるで」の あとに つづく 言い方は？\n「まるで 雪の（　）白い。」', 'ように', ['ために', 'ことに', 'ままに'], '「まるで〜ように」で たとえを あらわす。'],
  ['「もし」の あとに つづく 言い方は？\n「もし 雨が（　）、中で あそぼう。」', 'ふったら', ['ふるので', 'ふったが', 'ふるのに'], '「もし」は「〜たら」「〜なら」と いっしょに つかう。'],
  ['（　）に 入る ことばは？\n「一生けんめい 走った。（　）、まけて しまった。」', 'しかし', ['だから', 'そのうえ', 'たとえば'], '前と ぎゃくの ことが つづく ときは「しかし」。'],
  ['（　）に 入る ことばは？\n「ねつが 出た。（　）、学校を 休んだ。」', 'だから', ['しかし', 'ところで', 'または'], '前が 理由に なって いる ときは「だから」。'],
  ['この文の 主語は どれ？\n「大きな 白い 犬が、庭を 元気に 走る。」', '犬が', ['庭を', '元気に', '走る'], '「何が 走る？」→「犬が」。'],
  ['「小さな 花が きれいに さいた。」\n「きれいに」が くわしくして いるのは どれ？', 'さいた', ['小さな', '花が', '文の はじめ'], '「どのように さいた？」→「きれいに」。'],
  ['「手を かす」の 意味は？', 'てつだう', ['あくしゅする', 'あきらめる', 'さわる'], '「手を かす」は 人を てつだう こと。'],
  ['「首を 長くする」の 意味は？', '今か今かと まつ', ['びっくりする', 'じまんする', 'こまって しまう'], 'たのしみに まって いる ようす。'],
  ['「耳が いたい」の 意味は？', '自分の 弱いところを 言われて つらい', ['大きな 音が して うるさい', 'うわさを よく 知って いる', '話を 聞くのが じょうず'], '本当の ことを 言われて、聞くのが つらい こと。'],
  ['「ねこの 手も かりたい」の 意味は？', 'とても いそがしい', ['ねこが 大すき', '手が つめたい', 'ひまで こまる'], 'だれでも いいから 手つだって ほしいほど いそがしい。'],
  ['ことわざ「急がば回れ」の 意味は？', '急ぐ ときほど、安全で たしかな 方法を えらぶ', ['急ぐ ときは、近道を 走る', '遠回りは ぜったいに しては いけない', '急いで いる 人を 手つだう'], 'あわてず、たしかな 道を えらぶ ほうが けっきょく 早い。'],
  ['ことわざ「石の上にも三年」の 意味は？', 'がまんして つづければ、いつか うまく いく', ['石の 上は 三年で あたたまる', '三年は 休んで よい', 'かたい 石は こわれない'], 'しんぼう づよく つづける ことの 大切さ。'],
  ['「あつい」を 漢字で 書くと？\n「ことしの 夏は とても（あつい）。」', '暑い', ['熱い', '寒い', '明い'], '気温は「暑い」。ものの 温度は「熱い」。'],
  ['「うつす」を 漢字で 書くと？\n「黒板の 字を ノートに（うつす）。」', '写す', ['移す', '打す', '書す'], '書きとるのは「写す」。場所を かえるのは「移す」。'],
  ['「あける」を 漢字で 書くと？\n「夜が（あける）。」', '明ける', ['開ける', '空ける', '赤ける'], '夜が おわって 朝に なるのは「明ける」。'],
  ['「ゆうたは かさを 2本 もって 家を 出た。\n帰りは 雨だった。ゆうたは 1本しか もって\nいなかったが、友だちは ぬれずに 帰れた。」\nゆうたが した ことは どれだと 考えられる？', '友だちに かさを 1本 かした', ['かさを 1本 なくして ないた', '友だちから かさを もらった', 'かさを 2本とも 学校に わすれた'], '2本が 1本に なり、友だちが ぬれなかった ことから わかる。'],
  ['「あやは 朝おきて まどの 外を 見ると、\nいそいで 長ぐつを 出した。」\n外の ようすは どうだったと 考えられる？', '雨や 雪が ふって いた', ['よく 晴れて いた', '花火が あがって いた', 'せみが ないて いた'], '長ぐつを 出すのは、道が ぬれて いる とき。'],
  ['「弟は 点数を 見せると、\n何も 言わずに にっこり わらった。」\n弟の 気持ちに いちばん ちかいのは？', 'うれしくて、ほこらしい', ['くやしくて、なきたい', 'こわくて、にげたい', 'ねむくて、たいくつ'], '自分から 見せて わらって いる ことから わかる。'],
  ['たねから そだてます。じゅんじょが 正しい ならべ方は？\nア 芽が 出る　イ 花が さく　ウ たねを まく', 'ウ → ア → イ', ['ア → イ → ウ', 'イ → ウ → ア', 'ウ → イ → ア'], 'たねを まくと 芽が 出て、そのあと 花が さく。'],
  ['「ぼくの すきな 食べ物は カレーです。\n（　）、母が 作る カレーが いちばんです。」\n（　）に 入る ことばは？', 'とくに', ['けれども', 'または', 'それでは'], '中でも 目立つ ものを あげる ときは「とくに」。']
];
let _gkLast = -1;
function generateKanjiGeki(grade) {
  if (grade !== 3) return null;
  if (Math.random() < 0.5) return generateKanjiProblem(Math.random() < 0.5 ? 5 : 6, 2);   // さきどり（5・6年）
  let i;
  do { i = randInt(0, GEKI_KOKUGO.length - 1); } while (i === _gkLast);
  _gkLast = i;
  const [question, answer, wrongs, ex] = GEKI_KOKUGO[i];
  return { question, type: 'choice', choices: shuffleArray([answer, ...wrongs]), answer, key: `geki:${i}`, unitLabel: 'げきむず：ことばの 力', explain: ex };
}
