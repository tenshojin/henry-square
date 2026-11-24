// 界面文字：中文、英文在这里，日文在 lang/ja.js（三种语言的键必须一一对应，tools/test_i18n.mjs 会查）
import { TOUCH } from './render/device.js';
import { JA } from './lang/ja.js';

const STR = {
  zh: {
    title: '亨利酒馆',
    titleSub: "HENRY'S TAVERN",
    tagline: '所有，或者一无所有',
    enter: '推门而入',
    loading: '正在摆桌……',
    boot: '正在推门…… 第一次打开要等一会儿',
    skip: '跳过 ›',
    language: '语言',
    feedback: '意见反馈',
    chooseDiff: '挑选你的对手',
    menuKicker: '一席烛火 · 六枚骰子',
    fateKicker: '入座之前 · 配好你的骰子',
    yourDice: '你的六枚骰子',
    chooseDie: '这一枚，交给哪一种命运？',
    swapAvailable: '可替换',
    equipped: '已选用',
    commonOnly: '保留普通骰子',
    fateSummary: (n) => `${n} 枚特殊骰子 · ${6 - n} 枚普通骰子。本局中途不可更换。`,
    tossKicker: '金币裁定 · 谁先出手',
    beginRound: '开始对局',
    start: '入座开局',
    rules: '计分规则',
    codex: '骰子图鉴',
    back: '返回',
    close: '合上',
    targetN: (n) => `先到 ${n} 分者胜`,
    diff: {
      casual: { name: '休闲', who: '忙里偷闲的女店员', desc: '端完这盘酒，陪你随手掷两把' },
      novice: { name: '新手', who: '贪杯的游侠', desc: '刚学会规矩，还算谨慎' },
      regular: { name: '酒馆常客', who: '白胡子老酒客', desc: '精于算计，从不手软' },
      king: { name: '斯卡利茨骰子王', who: '传说中的骰子王', desc: '据说从没输过一局' },
    },
    tipPick: '金色光圈标出了能计分的骰子。点它们放到一边：1 和 5 单个就算分，三个相同和顺子分更高。',
    tipPickHard: '点能计分的骰子放到一边：1 和 5 单个就算分，三个相同和顺子分更高。',
    tipBank: '这些分还没到手。长按「收分过手」存进总分，或者冒险用剩下的骰子再掷：要是一把掷不出分，本回合就全丢了。',
    tipBust: '爆骰！这一把没有能计分的骰子，本回合的分全丢了。贪心是要付账的。',
    tipHot: '六枚全部计分：收回六枚再掷一轮，分数接着涨！',
    tipSpeed: TOUCH ? '等得着急？按住桌面，时间走快一点。' : '等得着急？按住空格或按住桌面，时间走快一点。',
    pickBest: '选最高分',
    pickBestTip: '自动选中这一把得分最高的组合（快捷键 A）',
    more: '更多',
    fullscreen: '全屏',
    leaveTitle: '离开这一局？',
    leaveText: '现在回到菜单，这局就作废了。',
    leaveYes: '回到菜单',
    records: '战绩',
    recWL: (w, l) => `${w} 胜 ${l} 负`,
    recBestThrow: '最佳一掷',
    recBestTurn: '最高回合分',
    recStreak: '最长连胜',
    achTitle: (a, b) => `成就 ${a} / ${b}`,
    achUnlocked: '解锁成就',
    achHidden: '？？？',
    ach: {
      firstWin: ['初尝甜头', '赢下第一局'],
      beatNovice: ['放倒酒鬼', '赢过贪杯的游侠'],
      beatRegular: ['老将退场', '赢过白胡子老酒客'],
      beatKing: ['新的骰子王', '赢过传说中的骰子王'],
      hotDice: ['全骰得分', '六枚骰子全部计分'],
      bigThrow: ['一掷千金', '一次掷出 2000 分以上'],
      greed: ['贪字头上', '本回合攒到 1000 分以上时爆骰'],
      comeback: ['绝地翻盘', '落后一半以上时反败为胜'],
      streak3: ['手气连连', '连赢三局'],
      collector: ['骰子收藏家', '用过 10 种特殊骰子'],
      drunk: ['酒量惊人', '把桌边那杯酒喝到见底'],
      darkness: ['摸黑赌钱', '吹灭蜡烛掷一把'],
    },
    sumBest: (n) => `最佳一掷 ${n}`,
    sumBusts: (n) => `爆骰 ${n} 次`,
    sumHots: (n) => `全骰得分 ${n} 次`,
    sumTurns: (n) => `共 ${n} 回合`,
    fateTitle: '命运之骰',
    fateSub: '每枚骰子有一半机会获得特殊替代。金色描边的骰子可以更换，点选后查看。',
    fateNone: '命运今晚没有眷顾你——六枚都是普通骰子。',
    slot: (i) => `第 ${i} 枚`,
    keepNormal: '保留普通',
    transform: '换成它',
    normalDie: '普通骰子',
    confirm: '就这么定了',
    oppDie: '对手的骰子',
    keySpace: '空格',
    keyEnter: '回车',
    target: '目标',
    you: '你',
    opponent: '对手',
    turnScore: '本回合',
    selected: '所选',
    invalid: '所选骰子无法全部计分',
    pickHint: '点击骰子挑出计分组合',
    pickNameHint: '点选骰子，查看名称',
    holdBank: '长按收分过手',
    holdHint: '按住确认 · 松开取消',
    holdingHint: '继续按住……',
    roll: '掷骰',
    rollAgain: '留下并再掷',
    rollAll: '留下并重掷六枚',
    bank: '收分过手',
    yourTurn: '你的回合',
    oppTurn: '对手的回合',
    firstYou: '掷币定先手：你先来',
    firstOpp: '掷币定先手：对手先来',
    tossTitle: '掷币定先手',
    tossRule: '正面，你先手　·　反面，对手先手',
    tossHeads: '正面',
    tossCross: '反面',
    firstYouShort: '你先手',
    firstOppShort: '对手先手',
    firstBadge: '先手',
    tossLog: (you) => (you ? '掷币：正面，你先手' : '掷币：反面，对手先手'),
    bust: '一无所获！',
    bustSub: '本回合分数全部作废',
    hot: '全骰得分！',
    hotSub: '六枚骰子全部收回，可以再掷',
    big: '好一手！',
    scoreUnit: '分',
    scoreRoll: (who) => `${who} · 本次掷骰最高可得`,
    scoreBust: (who) => `${who} · 回合结束`,
    banked: (n) => `收下 ${n} 分`,
    oppKeeps: (n) => `对手留下 ${n} 分`,
    oppBanks: (n) => `对手收下 ${n} 分`,
    oppRolls: '对手继续掷骰……',
    thinking: '对手在盘算……',
    win: '你赢了！',
    lose: '你输了',
    winSub: '酒馆里的人都在为你举杯。',
    loseSub: '今晚的骰子不站在你这边。',
    again: '再来一局',
    menu: '回到菜单',
    music: '音乐',
    sound: '音效',
    on: '开',
    off: '关',
    log: '牌局记录',
    jokerNote: '恶魔面',
    rulesBody: [
      ['单个 1', '100'],
      ['单个 5', '50'],
      ['三个 1', '1000'],
      ['三个 2 / 3 / 4 / 5 / 6', '点数 × 100'],
      ['四个 / 五个 / 六个相同', '三个的分数 × 2 / × 4 / × 8'],
      ['小顺 <span class="nw">1-2-3-4-5</span>', '500'],
      ['大顺 <span class="nw">2-3-4-5-6</span>', '750'],
      ['全顺 <span class="nw">1-2-3-4-5-6</span>', '1500'],
    ],
    rulesText: [
      '轮流掷骰。每次掷出后，至少要挑出一组计分骰子放到一边，且挑出的每一枚都必须参与计分。',
      '组合只在同一次投掷内有效，不能和之前留下的骰子拼凑。',
      '之后可以「收分过手」把本回合分数存入总分，或用剩下的骰子「再掷」继续累积。',
      '如果一次投掷里没有任何计分骰子——一无所获，本回合累积的分数全部作废。',
      '六枚骰子全部计分后，可以把六枚全收回来继续掷。',
      '魔鬼骰子的恶魔面是万能面，可当任意点数，但必须和至少两枚其他骰子一起组成得分组合。',
      '天国骰子的神圣 6 面只能当作 6。',
      '先达到目标分数者获胜。',
    ],
    rulesKeys: '快捷键：空格掷骰、留下并再掷；按住回车收分；1–6 选骰子；A 选这一把的最高分。对手回合按住空格可以加速。',
    part: (p) => {
      if (p.k === 'single') return p.v === 1 ? '单1' : '单5';
      if (p.k === 'kind') return `${['', '', '', '三', '四', '五', '六'][p.n]}个${p.v}`;
      if (p.k === 'straightLow') return '小顺';
      if (p.k === 'straightHigh') return '大顺';
      if (p.k === 'straight6') return '全顺';
      return '';
    },
    codexHint: '把鼠标移到骰子上可以查看它的脾气。',
    dieOf: (name) => name,
    keptLabel: '已留',
    score: (n) => `${n} 分`,
    who: (i) => (i === 0 ? '你' : '对手'),
    face: (v, joker) => (joker ? '魔' : String(v)),
    logRoll: (w, vals) => `${w}掷出 ${vals}`,
    logKeep: (w, desc, n) => `${w}留下 ${desc}（${n}）`,
    logBank: (w, n) => `${w}收下 ${n} 分`,
    logBust: (w) => `${w}一无所获`,
    logHot: (w) => `${w}全骰得分，重掷六枚`,
    jokerTip: '恶魔面：与至少两枚其他骰子同选时可当任意点数',
    faceNow: (v) => `当前点数：${v}`,
  },
  en: {
    title: "Henry’s Tavern",
    titleSub: 'A TAVERN GAME OF DICE',
    tagline: 'All, or nothing.',
    enter: 'Step Inside',
    loading: 'Setting the table…',
    boot: 'Opening the door… the first visit takes a moment',
    skip: 'Skip ›',
    language: 'Language',
    feedback: 'Feedback',
    chooseDiff: 'Choose Your Opponent',
    menuKicker: 'CANDLELIGHT · SIX DICE · ONE CHANCE',
    fateKicker: 'BEFORE THE FIRST THROW',
    yourDice: 'Your six dice',
    chooseDie: 'Which fate will you carry?',
    swapAvailable: 'Swappable',
    equipped: 'Equipped',
    commonOnly: 'Common die only',
    fateSummary: (n) => `${n} special · ${6 - n} common. These dice stay with you for this game.`,
    tossKicker: 'A GOLD COIN DECIDES',
    beginRound: 'Let Us Play',
    start: 'Take a Seat',
    rules: 'Scoring',
    codex: 'Dice Codex',
    back: 'Back',
    close: 'Close',
    targetN: (n) => `First to ${n} wins`,
    diff: {
      casual: { name: 'Casual', who: 'The barmaid on her break', desc: 'Throws for fun between rounds of ale' },
      novice: { name: 'Novice', who: 'A thirsty ranger', desc: 'Knows the rules, plays it safe' },
      regular: { name: 'Regular', who: 'The white-bearded regular', desc: 'Calculating and merciless' },
      king: { name: 'Dice King', who: 'The legend of Skalitz', desc: 'Said never to have lost a game' },
    },
    tipPick: `The golden rings mark dice that can score. ${TOUCH ? 'Tap' : 'Click'} them to set them aside: single 1s and 5s score, and so do triples and straights.`,
    tipPickHard: `${TOUCH ? 'Tap' : 'Click'} the dice that can score to set them aside: single 1s and 5s score, and so do triples and straights.`,
    tipBank: 'These points are not yours yet. Hold to bank them, or risk the remaining dice: a throw with no score loses the whole turn.',
    tipBust: 'Bust! No die in that throw could score, so the turn is lost. Greed always comes with a bill.',
    tipHot: 'All six scored: take all six back and keep the score growing!',
    tipSpeed: TOUCH ? 'In a hurry? Press and hold the table to speed things up.' : 'In a hurry? Hold Space or press and hold the table to speed things up.',
    pickBest: 'Pick Best',
    pickBestTip: 'Select the highest-scoring combo in this throw (shortcut A)',
    more: 'More',
    fullscreen: 'Fullscreen',
    leaveTitle: 'Leave this game?',
    leaveText: 'Going back to the menu ends the game in progress.',
    leaveYes: 'Back to Menu',
    records: 'Records',
    recWL: (w, l) => `${w} won, ${l} lost`,
    recBestThrow: 'Best throw',
    recBestTurn: 'Best turn',
    recStreak: 'Longest win streak',
    achTitle: (a, b) => `Honours ${a} / ${b}`,
    achUnlocked: 'Honour earned',
    achHidden: '???',
    ach: {
      firstWin: ['First Taste', 'Win your first game'],
      beatNovice: ['Under the Table', 'Beat the thirsty ranger'],
      beatRegular: ['Put Out to Pasture', 'Beat the white-bearded regular'],
      beatKing: ['A New King', 'Beat the legend of Skalitz'],
      hotDice: ['Hot Dice', 'Score with all six dice'],
      bigThrow: ['King’s Ransom', 'Score 2000 or more in a single throw'],
      greed: ['Greedy Fingers', 'Bust with 1000 or more in the turn'],
      comeback: ['Back From the Dead', 'Win after trailing by half or more'],
      streak3: ['Hot Hand', 'Win three games in a row'],
      collector: ['Dice Collector', 'Use 10 kinds of special dice'],
      drunk: ['Iron Liver', 'Drain the mug by the table'],
      darkness: ['In the Dark', 'Throw after blowing out the candle'],
    },
    sumBest: (n) => `Best throw ${n}`,
    sumBusts: (n) => `${n} bust${n === 1 ? '' : 's'}`,
    sumHots: (n) => `Hot dice ×${n}`,
    sumTurns: (n) => `${n} turn${n === 1 ? '' : 's'}`,
    fateTitle: 'Dice of Fate',
    fateSub: 'Each die has an even chance of a special offer. Gold-bordered dice can be swapped. Select one to compare.',
    fateNone: 'Fate passed you by tonight — all six are common dice.',
    slot: (i) => `Die ${i}`,
    keepNormal: 'Keep',
    transform: 'Swap',
    normalDie: 'Common Die',
    confirm: 'So be it',
    oppDie: "Opponent’s die",
    keySpace: 'Space',
    keyEnter: 'Enter',
    target: 'Target',
    you: 'You',
    opponent: 'Opponent',
    turnScore: 'This turn',
    selected: 'Selected',
    invalid: 'Every selected die must score',
    pickHint: `${TOUCH ? 'Tap' : 'Click'} dice to set aside a scoring combo`,
    pickNameHint: 'Select a die to see its name',
    holdBank: 'Hold to Bank',
    holdHint: 'Release to cancel',
    holdingHint: 'Keep holding…',
    roll: 'Roll',
    rollAgain: 'Keep & Roll',
    rollAll: 'Keep & Roll all six',
    bank: 'Bank & Pass',
    yourTurn: 'Your Turn',
    oppTurn: "Opponent’s Turn",
    firstYou: 'Coin toss: you go first',
    firstOpp: 'Coin toss: opponent goes first',
    tossTitle: 'The Coin Toss',
    tossRule: 'Heads: you go first · Tails: opponent goes first',
    tossHeads: 'Heads',
    tossCross: 'Tails',
    firstYouShort: 'You go first',
    firstOppShort: 'Opponent goes first',
    firstBadge: 'First',
    tossLog: (you) => (you ? 'Coin toss: heads — you go first' : 'Coin toss: tails — opponent goes first'),
    bust: 'Bust!',
    bustSub: 'All points this turn are lost',
    hot: 'Hot Dice!',
    hotSub: 'All six dice come back — roll again',
    big: 'What a Throw!',
    scoreUnit: 'PTS',
    scoreRoll: (who) => `${who} · Best available this throw`,
    scoreBust: (who) => `${who} · Turn ended`,
    banked: (n) => `Banked ${n}`,
    oppKeeps: (n) => `Opponent keeps ${n}`,
    oppBanks: (n) => `Opponent banks ${n}`,
    oppRolls: 'Opponent rolls again…',
    thinking: 'Opponent is thinking…',
    win: 'Victory!',
    lose: 'Defeat',
    winSub: 'The whole tavern raises a cup to you.',
    loseSub: 'The dice were not on your side tonight.',
    again: 'Play Again',
    menu: 'Main Menu',
    music: 'Music',
    sound: 'Sound',
    on: 'On',
    off: 'Off',
    log: 'Game Log',
    jokerNote: 'Devil face',
    rulesBody: [
      ['Single 1', '100'],
      ['Single 5', '50'],
      ['Three 1s', '1000'],
      ['Three 2s / 3s / 4s / 5s / 6s', 'face × 100'],
      ['Four / five / six of a kind', 'three-of-a-kind × 2 / × 4 / × 8'],
      ['Small straight <span class="nw">1-2-3-4-5</span>', '500'],
      ['Large straight <span class="nw">2-3-4-5-6</span>', '750'],
      ['Full straight <span class="nw">1-2-3-4-5-6</span>', '1500'],
    ],
    rulesText: [
      'Players take turns. After each throw you must set aside at least one scoring combo, and every die you set aside must score.',
      'Combos only count within a single throw — you cannot combine them with dice kept earlier.',
      'Then either Bank your turn points into your total, or Roll the remaining dice to build them higher.',
      'If a throw contains no scoring dice at all, you bust and lose every point gathered that turn.',
      'If all six dice have scored, you may pick all six up and keep rolling.',
      'The devil face on the Devil’s Die is wild: it can be any number, but only in a combo with at least two other dice.',
      "The Heavenly Die’s holy 6 always counts as a 6.",
      'The first to reach the target score wins.',
    ],
    rulesKeys: 'Shortcuts: Space to roll or keep & roll; hold Enter to bank; 1–6 to select dice; A to pick the best combo. Hold Space to speed up the opponent’s turn.',
    part: (p) => {
      if (p.k === 'single') return p.v === 1 ? 'single 1' : 'single 5';
      if (p.k === 'kind') return `${['', '', '', 'three', 'four', 'five', 'six'][p.n]} ${p.v}s`;
      if (p.k === 'straightLow') return 'small straight';
      if (p.k === 'straightHigh') return 'large straight';
      if (p.k === 'straight6') return 'full straight';
      return '';
    },
    codexHint: 'Hover over a die to learn its temper.',
    dieOf: (name) => name,
    keptLabel: 'Kept',
    score: (n) => `${n} pts`,
    who: (i) => (i === 0 ? 'You' : 'Opponent'),
    face: (v, joker) => (joker ? 'D' : String(v)),
    logRoll: (w, vals) => `${w} rolled ${vals}`,
    logKeep: (w, desc, n) => `${w} kept ${desc} (${n})`,
    logBank: (w, n) => `${w} banked ${n}`,
    logBust: (w) => `${w} busted`,
    logHot: (w) => `${w}: hot dice, all six again`,
    jokerTip: 'Devil face: wild when chosen with at least two other dice',
    faceNow: (v) => `Showing: ${v}`,
  },
  ja: JA.ui,
};

// 语言列表：name 用这种语言自己的写法，html 是写在 <html lang> 上的（字体、断行都看它），locale 用来排数字
export const LANGS = [
  { id: 'zh', name: '中文', html: 'zh-CN', locale: 'zh-CN' },
  { id: 'en', name: 'English', html: 'en', locale: 'en-US' },
  { id: 'ja', name: '日本語', html: 'ja', locale: 'ja-JP' },
];
const IDS = LANGS.map((l) => l.id);

// 第一次来按浏览器的语言挑（日文浏览器看日文、中文看中文，其余看英文）；自己选过就一直用选的。
// index.html 开头的小脚本用同样的规则先把加载画面的字换好，两边要一起改
function detect() {
  try {
    const saved = localStorage.getItem('tavern-dice-lang');
    if (IDS.includes(saved)) return saved;
  } catch (e) {
    /* 无法使用本地存储 */
  }
  const nav = globalThis.navigator;
  for (const l of nav?.languages?.length ? nav.languages : [nav?.language || '']) {
    const id = String(l).slice(0, 2).toLowerCase();
    if (IDS.includes(id)) return id;
  }
  return 'en';
}

let lang = detect();
const listeners = new Set();
const docTitle = (l) => (l === 'en' ? STR.en.title : `${STR[l].title} · ${STR.en.title}`);

// 加载画面用的字：打包时写进 index.html 开头的小脚本（那时游戏脚本还没下载完）
export const BOOT = Object.fromEntries(LANGS.map((l) => [l.id, { html: l.html, title: STR[l.id].title, text: STR[l.id].boot, doc: docTitle(l.id) }]));

export const VERSION = 'v6.2';

export const i18n = {
  get lang() {
    return lang;
  },
  get t() {
    return STR[lang];
  },
  get locale() {
    return LANGS.find((l) => l.id === lang).locale;
  },
  // save：玩家亲手选的才记下来；开场按浏览器语言自动挑的不记，换了浏览器语言还能跟着变
  set(l, save = true) {
    if (!IDS.includes(l)) l = 'en';
    lang = l;
    if (save) {
      try {
        localStorage.setItem('tavern-dice-lang', l);
      } catch (e) {
        /* ignore */
      }
    }
    const doc = globalThis.document;
    if (doc) {
      doc.documentElement.lang = LANGS.find((x) => x.id === l).html;
      doc.title = docTitle(l);
      doc.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content', STR[l].title);
    }
    listeners.forEach((fn) => fn(l));
  },
  onChange(fn) {
    listeners.add(fn);
  },
};
