/* =========================================================
   梦间 · 字卡传讯
   ========================================================= */

"use strict";

/* ---------- Icons ---------- */

const ICON_PATHS = {
  back: '<path d="M15 18 9 12l6-6"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
  arrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="m20 6-11 11-5-5"/>',
  send: '<path d="M21 3 10.5 13.5"/><path d="m21 3-7 18-3.5-7.5L3 10l18-7Z"/>',
  speak: '<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3M8 21h8"/>',
  play: '<path d="m8 5 11 7-11 7Z"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  trash: '<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  move: '<path d="M5 9h14M5 15h14"/><path d="m15 6 3 3-3 3"/><path d="m9 12 3 3-3 3"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="m3 3 18 18"/><path d="M10.6 6.1A10.8 10.8 0 0 1 12 6c6 0 9.5 6 9.5 6a16.9 16.9 0 0 1-2.2 2.8"/><path d="M6.5 6.5C3.9 8.4 2.5 12 2.5 12S6 18 12 18a9.8 9.8 0 0 0 4.2-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
  upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.7-4L3 10"/><path d="M3 5v5h5"/><path d="M4 13a8 8 0 0 0 14.7 4L21 14"/><path d="M21 19v-5h-5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  cards: '<rect x="6" y="4" width="12" height="16" rx="2"/><path d="M3 7v12a2 2 0 0 0 2 2h11"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  chat: '<path d="M20 11.5a8 8 0 0 1-8.5 8 9.4 9.4 0 0 1-4-1L3 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',
  ledger: '<path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v18H7.5A2.5 2.5 0 0 1 5 18.5Z"/><path d="M5 6h14"/><path d="M9 10h6M9 14h4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
  moments: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="m6 18 4-4 3 3 2-2 3 3"/>',
  appearance: '<path d="M12 3a9 9 0 1 0 9 9c0-1.5-.4-3-1-4.2A6.5 6.5 0 0 1 12 3Z"/><path d="M17 3v3M15.5 4.5h3"/><path d="M7 15h.01M9 11h.01"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18h1.5a1.8 1.8 0 0 0 1.4-3l-.2-.3a1.8 1.8 0 0 1 1.4-3H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="10" cy="6.8" r="1"/><circle cx="14.2" cy="6.8" r="1"/><circle cx="17" cy="10" r="1"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  transfer: '<path d="M4 8h14"/><path d="m15 5 3 3-3 3"/><path d="M20 16H6"/><path d="m9 13-3 3 3 3"/>',
  emoji: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9h.01M15 9h.01"/>',
  survey: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/><path d="m8 7 1 1 2-2"/>',
  continue: '<path d="M5 12h14"/><path d="m14 7 5 5-5 5"/>',
  quote: '<path d="M7 7H4v6h4v5H3V9a3 3 0 0 1 3-3h1Z"/><path d="M17 7h-3v6h4v5h-5V9a3 3 0 0 1 3-3h1Z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  font: '<path d="M5 20 12 4l7 16"/><path d="M8 14h8"/>',
  bubble: '<path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.7L4 21l1.8-4.5A8.5 8.5 0 1 1 21 11.5Z"/>',
  receipt: '<path d="M5 3v18l3-2 4 2 4-2 3 2V3l-3 2-4-2-4 2-3-2Z"/><path d="M9 9h6M9 13h6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10"/><path d="M9 21v-7h6v7"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  sort: '<path d="M7 4v16M4 17l3 3 3-3"/><path d="M17 20V4M14 7l3-3 3 3"/>',
  filter: '<path d="M4 5h16l-6 7v6l-4 2v-8Z"/>',
  sparkle: '<path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6Z"/><path d="M19 16v4M17 18h4"/>',
  reply: '<path d="M9 14 4 9l5-5"/><path d="M4 9h9a7 7 0 0 1 7 7v4"/>',
  wallet: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2Z"/><path d="M16 10h5v5h-5a2.5 2.5 0 0 1 0-5Z"/><circle cx="17" cy="12.5" r=".6"/>',
  food: '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M8 3v4M12 2v5M16 3v4"/><path d="M3 20h18"/>',
  entertainment: '<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
  study: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5Z"/><path d="M8 7h8M8 11h6"/>',
  transport: '<rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 10h14M9 17v3M15 17v3"/><circle cx="9" cy="13" r=".6"/><circle cx="15" cy="13" r=".6"/>',
  clothes: '<path d="M9 4 5 6 3 11l3 1v8h12v-8l3-1-2-5-4-2"/><path d="M9 4a3 3 0 0 0 6 0"/>',
  other: '<circle cx="12" cy="12" r="9"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  today: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><circle cx="12" cy="15" r="2"/>',
  drag: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
  select: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r=".8"/><circle cx="4" cy="12" r=".8"/><circle cx="4" cy="18" r=".8"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/>',
  inbox: '<path d="M4 4h16v16H4z"/><path d="M4 14h4l2 3h4l2-3h4"/>',
  sendMail: '<path d="M3 11 21 3l-8 18-2-8-8-2Z"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/>',
  gift: '<rect x="4" y="9" width="16" height="12" rx="2"/><path d="M3 9h18v4H3zM12 9v12"/><path d="M12 9c-1.4-3.2-6-4.2-6-1.4C6 9.4 9.2 9 12 9Zm0 0c1.4-3.2 6-4.2 6-1.4C18 9.4 14.8 9 12 9Z"/>',
  route: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h6a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h1"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="12" cy="12" r="1"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6.3 9 4.5 4.5 0 0 0 7 18Z"/>',
  box: '<path d="m4 8 8-4 8 4v8l-8 4-8-4Z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
  album: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 4v16"/><circle cx="14.5" cy="14.5" r="1.4"/>',
  cart: '<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 4h2l2.4 11h11L21 7H6"/>',
  bag: '<path d="M5 8h14l-1 12H6Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  whisper: '<path d="M12 3a7 7 0 0 0-7 7c0 2.5 1.2 4.3 3 5.6V20l3-2h1a7 7 0 0 0 0-14Z"/><path d="M9 9h.01M12 9h.01M15 9h.01"/>',
  broom: '<path d="m14 4 6 6"/><path d="M4 20c3-1 5-3 6-6l4 4c-3 1-5 3-6 6Z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2Z"/><path d="M8 7h6M8 11h4"/>',
  bed: '<path d="M3 18V7M3 12h18v6M21 18v-6a3 3 0 0 0-3-3H10v3"/><path d="M6 9h2"/>',
  cup: '<path d="M5 8h11v7a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5Z"/><path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16"/><path d="M5 21h11"/>',
  leaf: '<path d="M20 4C12 4 5 8 5 15c0 2 .8 4 2 5 3-6 7-9 12-11-4 3-7 6-9 11 8 1 10-7 10-16Z"/>',
};

function icon(name, size = 18) {
  const path = ICON_PATHS[name] || ICON_PATHS.other;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

/* ---------- App definitions ---------- */

const APP_DEFS = [
  { id: "chat", name: "微信", icon: "chat", tone: "ink" },
  { id: "cards", name: "字卡库", icon: "cards", tone: "paper" },
  { id: "moments", name: "朋友圈", icon: "moments", tone: "mist" },
  { id: "appearance", name: "外观", icon: "appearance", tone: "mist" },
  { id: "mail", name: "邮箱", icon: "mail", tone: "rose" },
  { id: "ledger", name: "记账", icon: "ledger", tone: "paper" },
  { id: "calendar", name: "日历", icon: "calendar", tone: "stone" },
  { id: "gifts", name: "礼物柜", icon: "gift", tone: "rose" },
  { id: "memories", name: "回忆", icon: "album", tone: "mist" },
  { id: "shop", name: "商城", icon: "bag", tone: "rose" },
  { id: "homeRoom", name: "小家", icon: "bed", tone: "stone" },
  { id: "entertainment", name: "娱乐", icon: "dice", tone: "paper" },
  { id: "settings", name: "设置", icon: "settings", tone: "paper" },
];

const APP_MAP = Object.fromEntries(APP_DEFS.map((app) => [app.id, app]));

const MOODS = [
  { key: "bright", emoji: "☀️", label: "明亮" },
  { key: "calm", emoji: "☁️", label: "平静" },
  { key: "tired", emoji: "🌙", label: "疲惫" },
  { key: "low", emoji: "🌧️", label: "低落" },
  { key: "soft", emoji: "🫧", label: "心动" },
];

const CATEGORIES = [
  { key: "food", label: "饮食", icon: "food" },
  { key: "fun", label: "娱乐", icon: "entertainment" },
  { key: "study", label: "学习", icon: "study" },
  { key: "transport", label: "交通", icon: "transport" },
  { key: "clothes", label: "服装", icon: "clothes" },
  { key: "other", label: "其他", icon: "other" },
];

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]));
const ACCENTS = ["#b57f88", "#8d9a8d", "#b19a67", "#8e8aa8", "#7f8c99", "#a86f6f"];
const SEPARATORS = [" · ", " / ", " — ", "，", "。", "…", " ~ ", " ﹒ "];
const STORAGE_KEY = "mengjian.dream.phone.v1";
const STORAGE_META_KEY = `${STORAGE_KEY}.meta`;
const STORAGE_CORRUPT_KEY = `${STORAGE_KEY}.corrupt`;
const CHAT_STORAGE_KEY = `${STORAGE_KEY}.chat`;
const SESSION_UI_KEY = "mengjian.session.ui.v1";
const SESSION_INTRO_KEY = "mengjian.session.intro.v1";
const IDB_NAME = "mengjian-dream-phone";
const IDB_STORE = "state";
const IDB_MEDIA_STORE = "media";
const IDB_VERSION = 3;
const DEFAULT_CARD_ID_PREFIX = "c_default_";
const DEFAULT_CARD_GROUPS = new Set(["g_daily", "g_miss", "g_night"]);
const BUILTIN_GROUP_NAMES = new Set(["日常", "想念", "夜谈"]);
const DEFAULT_WHISPER_PREFIX = "w_default_";
const GROUPED_CARD_TYPES = new Set(["text", "kaomoji", "emoji", "sticker"]);

// 开屏爱心：15 个方块，大块占 2×2 个小格 + 1 个间隙。
// 统一网格与统一空隙，所以任意相邻方块之间的留白都完全一致。
const INTRO_HEART_GAP = 0.12;
const INTRO_HEART_PITCH = 1 + INTRO_HEART_GAP;
const INTRO_HEART_COLS = 7;
const INTRO_HEART_ROWS = 6;
const INTRO_HEART_CANVAS =
  INTRO_HEART_COLS + (INTRO_HEART_COLS - 1) * INTRO_HEART_GAP;
const INTRO_HEART_OFFSET_Y =
  (INTRO_HEART_CANVAS -
    (INTRO_HEART_ROWS + (INTRO_HEART_ROWS - 1) * INTRO_HEART_GAP)) /
  2;
// [col, row, cells]  cells: 1 = 小块，2 = 大块
const INTRO_HEART_GRID = [
  [1, 0, 1],
  [2, 0, 1],
  [4, 0, 2],
  [6, 1, 1],
  [0, 1, 1],
  [1, 1, 2],
  [3, 1, 1],
  [3, 2, 1],
  [0, 2, 1],
  [6, 2, 1],
  [4, 2, 2],
  [1, 3, 1],
  [2, 3, 2],
  [4, 4, 1],
  [3, 5, 1],
];
const INTRO_HEART_BLOCKS = INTRO_HEART_GRID.map(([col, row, cells]) => {
  const big = cells === 2;
  const size = big ? 2 + INTRO_HEART_GAP : 1;
  return {
    big,
    size,
    x: col * INTRO_HEART_PITCH + size / 2,
    y: INTRO_HEART_OFFSET_Y + row * INTRO_HEART_PITCH + size / 2,
  };
});

let autoCompressRunning = false;
let lastAutoCompressAt = 0;
let skipSaveOnUnload = false;
let stateDBPromise = null;
let stateDB = null;
let idbSaveTimer = null;
let idbLastQueued = null;
let idbFlushPromise = null;
let idbRestored = false;
let idbRetryAfter = 0;
let loadStateError = false;
let storageSyncTimer = null;
let lastIdbStamp = 0;
let autoBackupTimer = null;
// 本次页面加载时所基于的已落盘时间戳。用于阻止旧页面/旧缓存
// 在退出或后台切回时用过期快照覆盖更新的数据。
let baseStamp = 0;
let bootHadLocalState = false;
let bootInteracted = false;
const mediaCache = new Map();

// 记录用户是否已经开始操作本次页面。备用存储恢复/刷新只在“页面刚打开、
// 用户还没动过”时进行，避免用旧快照把正在进行的操作覆盖掉。
["pointerdown", "keydown", "touchstart"].forEach((type) => {
  document.addEventListener(type, () => { bootInteracted = true; }, { capture: true, passive: true });
});

/* ---------- Defaults ---------- */

function makeDefaultState() {
  const now = Date.now();
  const groups = [
    { id: "g_daily", name: "日常", blocked: false, order: 0 },
    { id: "g_miss", name: "想念", blocked: false, order: 1 },
    { id: "g_night", name: "夜谈", blocked: false, order: 2 },
  ];

  const cardSeeds = [
    ["g_daily", "text", "今天也好好吃饭了吗。"],
    ["g_daily", "text", "在想你，只有一点点。"],
    ["g_daily", "text", "刚刚看到一片很好看的云。"],
    ["g_daily", "text", "慢慢来，我在这里。"],
    ["g_miss", "text", "什么时候来见我？"],
    ["g_miss", "text", "今天也梦到你了。"],
    ["g_miss", "text", "有一点想你，不只是一点。"],
    ["g_miss", "text", "把今天不开心的事留给我。"],
    ["g_night", "text", "晚安，做个好梦。"],
    ["g_night", "text", "别熬夜。"],
    ["g_night", "text", "明天见。"],
    ["g_night", "text", "梦里也要记得我。"],
    ["g_daily", "emoji", "🌙"],
    ["g_daily", "emoji", "🫧"],
    ["g_daily", "emoji", "🤍"],
    ["g_miss", "emoji", "🌧️"],
    ["g_night", "emoji", "☕"],
    ["g_night", "emoji", "🐈‍⬛"],
    ["g_daily", "kaomoji", "( ˘ω˘ )"],
    ["g_daily", "kaomoji", "(*´▽`*)"],
    ["g_miss", "kaomoji", "(っ˘ω˘ς)"],
    ["g_night", "kaomoji", "ᵕ̈"],
    ["g_daily", "pat", "轻轻拍了拍你的头。"],
    ["g_daily", "pat", "把外套披在你肩上。"],
    ["g_miss", "pat", "隔着屏幕碰了碰你的脸。"],
    ["g_night", "pat", "给你掖了掖被角。"],
    ["g_daily", "weather", "☀️", "晴"],
    ["g_daily", "weather", "🌤️", "晴间多云"],
    ["g_daily", "weather", "☁️", "阴"],
    ["g_daily", "weather", "🌧️", "小雨"],
    ["g_daily", "weather", "🌫️", "薄雾"],
    ["g_daily", "mood", "☀️", "明亮"],
    ["g_daily", "mood", "☁️", "平静"],
    ["g_daily", "mood", "🌙", "疲惫"],
    ["g_daily", "mood", "🌧️", "低落"],
    ["g_daily", "mood", "🫧", "心动"],
    ["g_daily", "status", "在窗边发呆。"],
    ["g_daily", "status", "刚睡醒，声音还有点哑。"],
    ["g_daily", "status", "在听一首很旧的歌。"],
    ["g_miss", "status", "在等你的消息。"],
    ["g_night", "status", "准备关灯了。"],
    ["", "emotion", "开心"],
    ["", "emotion", "平静"],
    ["", "emotion", "有点想你"],
    ["", "emotion", "害羞"],
    ["", "emotion", "安心"],
    ["", "emotion", "低落"],
    ["", "emotion", "心软"],
    ["", "intent", "想靠近你"],
    ["", "intent", "想逗你笑"],
    ["", "intent", "想被安慰"],
    ["", "intent", "只是想说说话"],
    ["", "intent", "想听你的声音"],
    ["", "intent", "想和你待一会儿"],
    ["", "intent", "想照顾你"],
  ];

  const cards = cardSeeds.map(([groupId, type, text, note = ""], index) => ({
    id: `c_default_${index}`,
    groupId: GROUPED_CARD_TYPES.has(type) ? groupId : "",
    type,
    text,
    note,
    blocked: false,
    order: index,
    createdAt: now - (cardSeeds.length - index) * 86400000,
  }));

  return {
    version: 2,
    createdAt: now,
    savedAt: 0,
    profile: {
      userName: "我",
      partnerName: "mj",
      userAvatar: "",
      partnerAvatar: "",
      togetherSince: "2025-05-20",
    },
    appearance: {
      theme: "auto",
      fontSize: 15,
      accent: "#b57f88",
      uiFont: '"Songti SC", "STSong", "SimSun", "Noto Serif SC", serif',
      bubbleFont: "",
      fontUrl: "",
      homeBg: "",
      chatBg: "",
      bubbleStyle: "paper",
      bubbleCustom: false,
      bubbleMe: "#1c1b19",
      bubbleThem: "#fbfaf7",
      showPartnerName: true,
      showPartnerAvatar: true,
      showUserName: true,
      showUserAvatar: true,
      showTimestamps: true,
      showRead: true,
      readStyle: "text",
      readText: "已读",
      introHeart: [],
    },
    home: {
      order: APP_DEFS.map((app) => app.id),
      pages: [
        ["chat", "cards", "moments", "appearance", "mail", "calendar", "ledger"],
        ["gifts", "memories", "shop", "homeRoom", "entertainment", "settings"],
      ],
      page: 0,
      modulePage: 0,
      moduleOrder: ["clock", "greeting", "couple", "phrase"],
      phrase: "想见你，在每一个梦里。",
    },
    blackboard: {
      notes: [],
    },
    badges: {
      chat: 0,
      mail: 0,
      moments: 0,
      memories: 0,
      shop: 0,
    },
    cards: {
      groups,
      cards,
      seededV2: true,
    },
    chat: {
      messages: [
        {
          id: "m_welcome",
          sender: "partner",
          type: "text",
          text: "我在。",
          timestamp: now - 1000 * 60 * 18,
          read: true,
          quote: null,
        },
      ],
      pendingReply: null,
      nextProactiveAt: null,
      nextPatAt: null,
      status: {
        weatherId: "",
        statusId: "",
        updatedAt: 0,
        nextAt: 0,
      },
    },
    settings: {
      replyDelayMin: 3,
      replyDelayMax: 9,
      noteReplyDelayMin: 2,
      noteReplyDelayMax: 18,
      replyCountMin: 1,
      replyCountMax: 3,
      quoteChance: 45,
      voiceChance: 20,
      multiSentence: false,
      readIgnoreEnabled: false,
      readIgnoreChance: 35,
      proactiveEnabled: false,
      proactiveMin: 25,
      proactiveMax: 70,
      quietEnabled: true,
      quietStart: "23:30",
      quietEnd: "07:30",
      transferEnabled: true,
      transferChance: 14,
      transferMin: 5.2,
      transferMax: 52,
      notify: false,
      typingText: "正在输入…",
      patChance: 22,
      momentCommentChance: 65,
      partnerMomentChance: 30,
      partnerMomentSentences: 2,
      memoryChance: 35,
      partnerShopChance: 20,
    },
    mail: {
      letters: [],
      pending: [],
      nextProactiveAt: null,
      settings: {
        unit: "hours",
        delayMin: 1,
        delayMax: 6,
        replyCountMin: 1,
        replyCountMax: 2,
        proactiveEnabled: false,
        proactiveMin: 3,
        proactiveMax: 12,
      },
    },
    ledger: {
      balance: 0,
      transactions: [],
    },
    calendar: {
      entries: {},
      anniversaries: [],
      periods: [],
    },
    gifts: {
      items: [],
    },
    entertainment: {
      tests: [],
      surveys: [],
    },
    moments: {
      background: "",
      posts: [],
      pending: [],
      nextPartnerAt: null,
    },
    memories: {
      items: [],
    },
    shop: {
      custom: [],
      cart: [],
      orders: [],
      pendingPay: [],
      nextPartnerAt: null,
    },
    homeRoom: {
      colors: {
        window: "#cfd8dc",
        bed: "#c9b8a8",
        blanket: "#b57f88",
        nightstand: "#b99a7c",
        lamp: "#e4c88f",
        rug: "#d8c7b6",
        wardrobe: "#a8927d",
        vanity: "#c7ad96",
        mirror: "#dfe6e9",
        books: "#8d9a8d",
      },
      stats: {
        clean: 72,
        userMood: 68,
        partnerMood: 74,
        userEnergy: 64,
        partnerEnergy: 70,
      },
      whispers: [
        { id: "w_default_1", text: "靠过来一点。", createdAt: now - 500000 },
        { id: "w_default_2", text: "今天也辛苦了。", createdAt: now - 400000 },
        { id: "w_default_3", text: "我把灯留着。", createdAt: now - 300000 },
        { id: "w_default_4", text: "晚安，只对你说。", createdAt: now - 200000 },
        { id: "w_default_5", text: "别怕，我在。", createdAt: now - 100000 },
      ],
      deepChat: [],
      lastDay: "",
      lastDriftAt: 0,
    },
    reminders: {
      lastShownDate: "",
    },
  };
}

/* ---------- State ---------- */

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function deepMerge(base, incoming) {
  if (Array.isArray(base)) {
    return Array.isArray(incoming) ? incoming : base;
  }
  if (isObject(base)) {
    const out = { ...base };
    if (isObject(incoming)) {
      for (const key of Object.keys(incoming)) {
        out[key] = key in base ? deepMerge(base[key], incoming[key]) : incoming[key];
      }
    }
    return out;
  }
  return incoming === undefined || incoming === null ? base : incoming;
}

function readChatBackup() {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.messages)) return null;
    return {
      savedAt: Number(parsed.savedAt) || 0,
      messages: parsed.messages,
    };
  } catch (error) {
    return null;
  }
}

function openStateDB() {
  if (!window.indexedDB) return Promise.resolve(null);
  if (stateDB) return Promise.resolve(stateDB);
  if (stateDBPromise) return stateDBPromise;
  if (idbRetryAfter && Date.now() < idbRetryAfter) return Promise.resolve(null);
  stateDBPromise = new Promise((resolve) => {
    let settled = false;
    let timedOut = false;
    const succeed = (db) => {
      stateDB = db;
      idbRestored = true;
      idbRetryAfter = 0;
      if (!settled) {
        settled = true;
        resolve(db);
        return;
      }
      if (timedOut) {
        // 移动端首次打开 IndexedDB 可能超过等待时间。此时再补做一次备份，
        // 本地没有数据时优先尝试从备用存储恢复。
        stateDBPromise = Promise.resolve(db);
        restoreFromIndexedDb({ respectInteraction: true })
          .then((changed) => {
            if (!changed) return;
            // 把恢复出来的数据立刻写回本地，避免下次启动时被默认数据盖过。
            saveState({ force: true });
            baseStamp = Number(S.savedAt) || 0;
            applyAppearance();
            renderHome();
            if (currentApp()) renderApp();
          })
          .catch(() => {});
        autoBackupTick();
      }
    };
    try {
      const request = indexedDB.open(IDB_NAME, IDB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (db.objectStoreNames.contains(IDB_STORE)) {
          const store = request.transaction.objectStore(IDB_STORE);
          if (store.keyPath !== "key") {
            db.deleteObjectStore(IDB_STORE);
            db.createObjectStore(IDB_STORE, { keyPath: "key" });
          }
        } else {
          db.createObjectStore(IDB_STORE, { keyPath: "key" });
        }
        if (!db.objectStoreNames.contains(IDB_MEDIA_STORE)) {
          db.createObjectStore(IDB_MEDIA_STORE, { keyPath: "key" });
        }
      };
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          try { db.close(); } catch (error) {}
          if (stateDB === db) stateDB = null;
          stateDBPromise = null;
        };
        succeed(db);
      };
      request.onerror = () => {
        if (!settled) {
          settled = true;
          resolve(null);
        }
        stateDBPromise = null;
        idbRetryAfter = Date.now() + 12000;
      };
      request.onblocked = () => {
        // 旧连接还没释放数据库时不要立即判失败，继续等待它关闭。
      };
      setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOut = true;
        resolve(null);
        if (!stateDB) {
          // 释放等待中的 Promise，稍后重试；真正的连接成功后仍会补做备份。
          stateDBPromise = null;
          idbRetryAfter = Date.now() + 12000;
        }
      }, 8000);
    } catch (error) {
      if (!settled) {
        settled = true;
        resolve(null);
      }
      stateDBPromise = null;
      idbRetryAfter = Date.now() + 12000;
    }
  });
  return stateDBPromise;
}

async function idbPut(key, value) {
  const db = await openStateDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put({ key, value });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
      tx.onabort = () => resolve(false);
    } catch (error) {
      resolve(false);
    }
  });
}

async function idbGet(key) {
  const db = await openStateDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readonly");
      const request = tx.objectStore(IDB_STORE).get(key);
      request.onsuccess = () => resolve(request.result?.value ?? null);
      request.onerror = () => resolve(null);
    } catch (error) {
      resolve(null);
    }
  });
}

async function mediaPut(key, value) {
  const db = await openStateDB();
  if (!db || !key || typeof value !== "string") return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_MEDIA_STORE, "readwrite");
      tx.objectStore(IDB_MEDIA_STORE).put({ key, value, at: Date.now() });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
      tx.onabort = () => resolve(false);
    } catch (error) {
      resolve(false);
    }
  });
}

async function mediaGetAll() {
  const db = await openStateDB();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_MEDIA_STORE, "readonly");
      const request = tx.objectStore(IDB_MEDIA_STORE).getAll();
      request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : []);
      request.onerror = () => resolve([]);
    } catch (error) {
      resolve([]);
    }
  });
}

function cardImageSrc(card) {
  if (!card) return "";
  if (typeof card.image === "string" && card.image) return card.image;
  if (card.mediaKey) return mediaCache.get(card.mediaKey) || "";
  return "";
}

function stickerMessageFields(card) {
  if (!card) return { image: "", mediaKey: "" };
  if (card.mediaKey) return { image: "", mediaKey: card.mediaKey };
  return { image: cardImageSrc(card), mediaKey: "" };
}

function stickerImageValue(card) {
  return cardImageSrc(card) || normalizeText(card?.text || "");
}

async function loadMediaCache() {
  const records = await mediaGetAll();
  mediaCache.clear();
  for (const record of records) {
    if (record && record.key && typeof record.value === "string") mediaCache.set(record.key, record.value);
  }
  return records.length;
}

async function stashStickerImage(card, dataUrl) {
  if (!card || card.type !== "sticker" || typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) return false;
  const key = card.mediaKey || `sticker:${card.id}`;
  card.mediaKey = key;
  card.image = "";
  mediaCache.set(key, dataUrl);
  const ok = await mediaPut(key, dataUrl);
  if (!ok) {
    card.image = dataUrl;
    card.mediaKey = "";
    mediaCache.delete(key);
  }
  return ok;
}

// 把旧版本留在主状态里的表情包图片迁到 IndexedDB。
// 主状态只保留很小的 mediaKey，避免 localStorage 被图片撑爆后整批表情丢失。
async function prepareStickerMedia() {
  await loadMediaCache();
  let changed = false;
  for (const card of S.cards?.cards || []) {
    if (card.type !== "sticker") continue;
    const embedded = typeof card.image === "string" && card.image.startsWith("data:image/");
    if (!embedded) continue;
    const dataUrl = card.image;
    const ok = await stashStickerImage(card, dataUrl);
    if (ok) changed = true;
  }
  for (const message of S.chat?.messages || []) {
    if (message.type !== "sticker") continue;
    const embedded = typeof message.image === "string" && message.image.startsWith("data:image/");
    if (!embedded) continue;
    const key = message.mediaKey || `chat:${message.id}`;
    message.mediaKey = key;
    const dataUrl = message.image;
    message.image = "";
    mediaCache.set(key, dataUrl);
    const ok = await mediaPut(key, dataUrl);
    if (!ok) {
      message.image = dataUrl;
      message.mediaKey = "";
      mediaCache.delete(key);
    } else {
      changed = true;
    }
  }
  const migrateVoice = async (message) => {
    if (!message || message.type !== "voice") return;
    const embedded = typeof message.audio === "string" && message.audio.startsWith("data:audio/");
    if (!embedded) return;
    const key = message.mediaKey || `voice:${message.id}`;
    message.mediaKey = key;
    const dataUrl = message.audio;
    message.audio = "";
    mediaCache.set(key, dataUrl);
    const ok = await mediaPut(key, dataUrl);
    if (!ok) {
      message.audio = dataUrl;
      message.mediaKey = "";
      mediaCache.delete(key);
    } else {
      changed = true;
    }
  };
  for (const message of S.chat?.messages || []) await migrateVoice(message);
  for (const message of S.homeRoom?.deepChat || []) await migrateVoice(message);
  if (changed) saveState({ force: true });
  return changed;
}

async function mediaDelete(key) {
  const db = await openStateDB();
  if (!db || !key) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_MEDIA_STORE, "readwrite");
      tx.objectStore(IDB_MEDIA_STORE).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
      tx.onabort = () => resolve(false);
    } catch (error) {
      resolve(false);
    }
  });
}

// 删掉字卡/消息后，把不再被引用的表情图片一起清掉，避免备用存储越滚越大。
async function cleanupMedia() {
  const used = new Set();
  for (const card of S.cards?.cards || []) {
    if (card.mediaKey) used.add(card.mediaKey);
  }
  for (const message of S.chat?.messages || []) {
    if (message.mediaKey) used.add(message.mediaKey);
  }
  for (const message of S.homeRoom?.deepChat || []) {
    if (message.mediaKey) used.add(message.mediaKey);
  }
  const records = await mediaGetAll();
  let removed = 0;
  for (const record of records) {
    if (!record?.key || used.has(record.key)) continue;
    if (await mediaDelete(record.key)) {
      mediaCache.delete(record.key);
      removed += 1;
    }
  }
  return removed;
}

async function closeStateDB() {
  const promise = stateDBPromise;
  stateDBPromise = null;
  const db = stateDB;
  stateDB = null;
  if (db) {
    try { db.close(); } catch (error) {}
  }
  if (!promise) return;
  try {
    const opened = await promise;
    if (opened && opened !== db) opened.close();
  } catch (error) {}
}

function deleteStateDB() {
  return new Promise((resolve) => {
    if (!window.indexedDB) {
      resolve(false);
      return;
    }
    try {
      const request = indexedDB.deleteDatabase(IDB_NAME);
      request.onsuccess = () => resolve(true);
      request.onerror = () => resolve(false);
      request.onblocked = () => resolve(false);
    } catch (error) {
      resolve(false);
    }
  });
}

function queueIdbBackup(savedAt, payload, messages) {
  // 备用存储尚未完成首次打开时先不写入，避免用当前（可能是默认）数据
  // 覆盖已有备份；打开成功后由 autoBackupTick 补写。
  if (!idbRestored) {
    openStateDB().catch(() => {});
    return;
  }
  idbLastQueued = {
    savedAt,
    payload,
    messages: Array.isArray(messages) ? messages : [],
    at: Date.now(),
  };
  // 移动端页面进入后台后定时器随时会被冻结，所以不再延迟写入。
  flushIdbBackup().catch(() => {});
}

async function flushIdbBackup() {
  if (!idbRestored) {
    const db = await openStateDB();
    if (db) idbRestored = true;
  }
  const queued = idbLastQueued;
  idbLastQueued = null;
  if (idbSaveTimer) {
    clearTimeout(idbSaveTimer);
    idbSaveTimer = null;
  }
  if (!queued || !idbRestored) {
    // 队列为空通常表示刚刚已经立刻写入过；等待正在进行的写入结束再判断。
    if (!queued && idbRestored) {
      if (idbFlushPromise) {
        const ok = await idbFlushPromise.catch(() => false);
        if (ok) return true;
      }
      return (Number(S.savedAt) || 0) <= lastIdbStamp;
    }
    return false;
  }
  const task = Promise.all([
    idbPut("main", { savedAt: queued.savedAt, payload: queued.payload, at: queued.at }),
    idbPut("chat", { savedAt: queued.savedAt, messages: queued.messages, at: queued.at }),
  ])
    .then((results) => {
      if (results.every(Boolean)) lastIdbStamp = Math.max(lastIdbStamp, Number(queued.savedAt) || 0);
      return results.every(Boolean);
    })
    .catch(() => false);
  idbFlushPromise = task;
  try {
    return await task;
  } finally {
    if (idbFlushPromise === task) idbFlushPromise = null;
  }
}

// 每隔几秒静默备份一次到 IndexedDB。只有数据有变化时才写入，
// 整个过程不弹提示，避免打扰。
function autoBackupTick() {
  if (!idbRestored) {
    openStateDB().catch(() => {});
    return;
  }
  const stamp = Number(S.savedAt) || 0;
  if (!stamp || stamp <= lastIdbStamp) return;
  let payload = "";
  try {
    payload = JSON.stringify(S);
  } catch (error) {
    return;
  }
  const messages = Array.isArray(S.chat?.messages) ? S.chat.messages : [];
  idbLastQueued = { savedAt: stamp, payload, messages, at: Date.now() };
  flushIdbBackup().catch(() => {});
}

async function restoreFromIndexedDb(options = {}) {
  const db = await openStateDB();
  if (!db) return false;
  idbRestored = true;
  const force = Boolean(options.force);
  const allowEmpty = options.allowEmpty !== false;
  const [mainRecord, chatRecord] = await Promise.all([idbGet("main"), idbGet("chat")]);
  let changed = false;
  let idbState = null;
  let idbStamp = 0;

  if (mainRecord && typeof mainRecord.payload === "string") {
    try {
      const parsed = JSON.parse(mainRecord.payload);
      if (isObject(parsed)) {
        idbState = parsed;
        idbStamp = Number(mainRecord.savedAt) || Number(parsed.savedAt) || 0;
      }
    } catch (error) {
      console.warn("Unable to parse IndexedDB backup", error);
    }
  }

  const chatStamp = Number(chatRecord?.savedAt) || 0;
  const chatMessages = Array.isArray(chatRecord?.messages) ? chatRecord.messages : null;
  const currentStamp = Number(S.savedAt) || 0;
  // 只在“启动时本地确实没有数据”时才把空本地视为需要恢复。延迟补做恢复时
  // 额外要求用户还没开始操作，避免页面用起来之后被旧快照覆盖。
  const localEmpty = allowEmpty
    && !bootHadLocalState
    && (options.respectInteraction ? !bootInteracted : true);

  if (idbState && (force || localEmpty || idbStamp > currentStamp + 20)) {
    S = deepMerge(makeDefaultState(), idbState);
    S.savedAt = Math.max(idbStamp, Number(S.savedAt) || 0);
    changed = true;
  }
  if (chatMessages && (force || localEmpty || chatStamp > (Number(S.savedAt) || 0) + 20)) {
    S.chat = S.chat || {};
    S.chat.messages = chatMessages;
    S.savedAt = Math.max(Number(S.savedAt) || 0, chatStamp);
    changed = true;
  }
  if (changed) {
    ensureState();
    baseStamp = Number(S.savedAt) || 0;
  }
  return changed;
}

function persistedMetaStamp() {
  try {
    return Number(localStorage.getItem(STORAGE_META_KEY)) || 0;
  } catch (error) {
    return 0;
  }
}

function persistedStamp() {
  let stamp = 0;
  try {
    stamp = Math.max(stamp, Number(localStorage.getItem(STORAGE_META_KEY)) || 0);
  } catch (error) {}
  const chat = readChatBackup();
  if (chat) stamp = Math.max(stamp, chat.savedAt);
  return stamp;
}

function syncFromStorageIfNewer(options = {}) {
  const render = options.render !== false;
  const stamp = persistedStamp();
  if (stamp <= (Number(S.savedAt) || 0) + 20) return false;
  const next = loadState();
  if ((Number(next.savedAt) || 0) <= (Number(S.savedAt) || 0) + 20) return false;
  S = next;
  ensureState();
  baseStamp = Number(S.savedAt) || 0;
  if (render) {
    applyAppearance();
    renderHome();
    if (currentApp()) renderApp();
  }
  return true;
}

function loadState() {
  let metaStamp = 0;
  let parsed = null;
  loadStateError = false;
  try {
    metaStamp = Number(localStorage.getItem(STORAGE_META_KEY)) || 0;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        parsed = JSON.parse(raw);
      } catch (error) {
        loadStateError = true;
        try { localStorage.setItem(STORAGE_CORRUPT_KEY, raw); } catch (backupError) {}
        throw error;
      }
    }
  } catch (error) {
    console.warn("Unable to read saved state", error);
  }

  const merged = deepMerge(makeDefaultState(), parsed || {});
  merged.savedAt = Math.max(Number(merged.savedAt) || 0, metaStamp);
  const chatBackup = readChatBackup();
  if (chatBackup && chatBackup.savedAt >= merged.savedAt) {
    merged.chat = merged.chat || {};
    merged.chat.messages = chatBackup.messages;
    merged.savedAt = Math.max(merged.savedAt, chatBackup.savedAt);
  }
  return merged;
}

bootHadLocalState = (() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return Boolean(raw && raw !== "null" && raw.length > 2);
  } catch (error) {
    return false;
  }
})();
let S = loadState();
baseStamp = Number(S.savedAt) || 0;

function normalizeHomePages() {
  const valid = new Set(APP_DEFS.map((app) => app.id));
  let pages = Array.isArray(S.home.pages) ? S.home.pages.map((page) => (Array.isArray(page) ? page.slice() : [])) : [];
  if (!pages.length) {
    const order = (Array.isArray(S.home.order) ? S.home.order : []).filter((id) => valid.has(id));
    for (const app of APP_DEFS) if (!order.includes(app.id)) order.push(app.id);
    pages = [];
    for (let index = 0; index < order.length; index += 8) pages.push(order.slice(index, index + 8));
  }
  const seen = new Set();
  pages = pages.map((page) => page.filter((id) => {
    if (!valid.has(id) || seen.has(id)) return false;
    seen.add(id);
    return true;
  }));
  const missing = APP_DEFS.map((app) => app.id).filter((id) => !seen.has(id));
  if (missing.length) {
    if (!pages.length) pages.push([]);
    pages[pages.length - 1].push(...missing);
  }
  pages = pages.filter((page, index) => page.length || index === 0);
  if (!pages.length) pages = [APP_DEFS.map((app) => app.id)];
  S.home.pages = pages;
  S.home.order = pages.flat();
  S.home.page = clamp(Number(S.home.page) || 0, 0, pages.length - 1);
}

function ensureState() {
  const defaults = makeDefaultState();

  if (!Number.isFinite(S.savedAt) || S.savedAt < 0) S.savedAt = 0;
  if (!S.profile || typeof S.profile !== "object") S.profile = defaults.profile;
  if (!S.profile.partnerName || S.profile.partnerName === "沈昼") S.profile.partnerName = "mj";
  if (!S.profile.userName) S.profile.userName = "我";
  if (!S.profile.togetherSince) S.profile.togetherSince = defaults.profile.togetherSince;

  S.home = S.home || {};
  normalizeHomePages();
  if (!Array.isArray(S.home.moduleOrder)) S.home.moduleOrder = ["clock", "greeting", "couple", "phrase"];
  for (const key of ["clock", "greeting", "couple", "phrase"]) {
    if (!S.home.moduleOrder.includes(key)) S.home.moduleOrder.push(key);
  }
  if (!Number.isFinite(S.home.modulePage)) S.home.modulePage = 0;
  S.home.modulePage = clamp(S.home.modulePage, 0, Math.max(0, (S.home.pages?.length || 1) - 1));
  if (typeof S.home.phrase !== "string") S.home.phrase = defaults.home.phrase;

  S.blackboard = S.blackboard || {};
  if (!Array.isArray(S.blackboard.notes)) S.blackboard.notes = [];
  S.blackboard.notes = S.blackboard.notes.filter((note) => note && typeof note.text === "string" && note.text.trim());
  const blackboardSeen = new Set();
  S.blackboard.notes.forEach((note, index) => {
    if (!note.id || blackboardSeen.has(note.id)) note.id = uid("bb");
    blackboardSeen.add(note.id);
    if (!Number.isFinite(note.x)) note.x = 0.06 + (index % 3) * 0.22;
    if (!Number.isFinite(note.y)) note.y = 0.08 + Math.floor(index / 3) * 0.28;
    if (!Number.isFinite(note.w)) note.w = 0.18;
    if (!Number.isFinite(note.h)) note.h = 0.24;
    note.x = clamp(note.x, 0, 0.98);
    note.y = clamp(note.y, 0, 0.98);
    note.w = clamp(note.w, 0.12, 0.46);
    note.h = clamp(note.h, 0.16, 0.6);
    if (!Number.isFinite(note.rot)) note.rot = 0;
    if (typeof note.color !== "string" || !/^#[0-9a-f]{3,8}$/i.test(note.color)) note.color = "#f0dfae";
    if (typeof note.emoji !== "string") note.emoji = "";
    if (!Number.isFinite(note.emojiAt)) note.emojiAt = 0;
    if (!Number.isFinite(note.createdAt)) note.createdAt = Date.now();
    if (note.emoji) {
      note.replyAt = 0;
    } else if (!Number.isFinite(note.replyAt) || note.replyAt <= 0) {
      note.replyAt = note.createdAt + noteReplyDelayMs();
    }
    note.favorite = !!note.favorite;
  });

  if (!S.badges || typeof S.badges !== "object") S.badges = { chat: 0, mail: 0, moments: 0, memories: 0, shop: 0 };
  for (const key of ["chat", "mail", "moments", "memories", "shop"]) {
    S.badges[key] = Math.max(0, Number(S.badges[key]) || 0);
  }
  if (!Number.isFinite(S.createdAt) || S.createdAt <= 0) S.createdAt = defaults.createdAt;

  S.cards = S.cards || {};
  if (!Array.isArray(S.cards.groups) || !S.cards.groups.length) S.cards.groups = defaults.cards.groups;
  if (!Array.isArray(S.cards.cards)) S.cards.cards = [];
  S.cards.cards.forEach((card, index) => {
    if (!card.id) card.id = uid("c");
    // 没有分组就保持无分组，不能自动塞进第一个分组，否则保存后会串组。
    if (typeof card.groupId !== "string") card.groupId = "";
    if (!Number.isFinite(card.order)) card.order = index;
    if (typeof card.note !== "string") card.note = "";
    if (typeof card.image !== "string") card.image = "";
    if (typeof card.mediaKey !== "string") card.mediaKey = "";
    card.rating = normalizeRatingValue(card.rating);
    if (!Number.isFinite(card.ratedAt) || card.ratedAt < 0) card.ratedAt = 0;
    if (!Number.isFinite(card.ratingDueAt) || card.ratingDueAt < 0) card.ratingDueAt = 0;
  });
  S.cards.cards = S.cards.cards.filter((card) => card.type !== "itinerary");
  const retiredGroups = new Set(S.cards.groups.filter((group) => group.scope === "itinerary").map((group) => group.id));
  if (retiredGroups.size) {
    S.cards.groups = S.cards.groups.filter((group) => !retiredGroups.has(group.id));
    S.cards.cards.forEach((card) => {
      if (retiredGroups.has(card.groupId)) card.groupId = "";
    });
  }
  if (!S.cards.groups.length) S.cards.groups = defaults.cards.groups;
  if (!S.cards.seededV2) {
    const existing = new Set(S.cards.cards.map((card) => `${card.type}::${normalizeText(card.text)}`));
    const extras = defaults.cards.cards.filter((card) => ["pat", "weather", "mood", "status"].includes(card.type));
    for (const card of extras) {
      const key = `${card.type}::${normalizeText(card.text)}`;
      if (existing.has(key)) continue;
      S.cards.cards.push({ ...card, id: uid("c"), groupId: "", createdAt: Date.now(), builtin: true });
      existing.add(key);
    }
    S.cards.seededV2 = true;
  }
  if (!S.cards.seededV3) {
    const presentTypes = new Set(S.cards.cards.map((card) => card.type || "text"));
    const extraTypes = ["pat", "weather", "mood", "status"];
    const existingTexts = new Set(S.cards.cards.map((card) => `${card.type}::${normalizeText(card.text)}`));
    for (const card of defaults.cards.cards) {
      if (!extraTypes.includes(card.type) || presentTypes.has(card.type)) continue;
      const key = `${card.type}::${normalizeText(card.text)}`;
      if (existingTexts.has(key)) continue;
      S.cards.cards.push({ ...card, id: uid("c"), groupId: "", createdAt: Date.now(), builtin: true });
      existingTexts.add(key);
    }
    S.cards.seededV3 = true;
  }
  if (!S.cards.seededV4 || !S.cards.ungroupV1) {
    const existing = new Set(S.cards.cards.map((card) => `${card.type}::${normalizeText(card.text)}`));
    for (const card of defaults.cards.cards) {
      if (!["emotion", "intent"].includes(card.type)) continue;
      const key = `${card.type}::${normalizeText(card.text)}`;
      if (existing.has(key)) continue;
      S.cards.cards.push({ ...card, id: uid("c"), groupId: "", createdAt: Date.now(), builtin: true });
      existing.add(key);
    }
    S.cards.cards.forEach((card) => {
      if (!GROUPED_CARD_TYPES.has(card.type || "text")) card.groupId = "";
    });
    S.cards.groups = S.cards.groups.filter((group) => GROUPED_CARD_TYPES.has(group.scope || "text"));
    S.cards.seededV4 = true;
    S.cards.ungroupV1 = true;
  }
  S.cards.cards = S.cards.cards.filter((card) => !["doing", "place"].includes(card.type));
  S.cards.groups = S.cards.groups.filter((group) => !["doing", "place"].includes(group.scope || ""));
  S.cards.groups.forEach((group, index) => {
    if (!group.scope) group.scope = "text";
    if (!Number.isFinite(group.order)) group.order = index;
    if (typeof group.name !== "string") group.name = "未分组";
  });
  S.cards.cards.forEach((card, index) => {
    const type = card.type || "text";
    if (!GROUPED_CARD_TYPES.has(type)) {
      card.groupId = "";
    } else {
      const group = S.cards.groups.find((item) => item.id === card.groupId);
      if (!group || (group.scope || "text") !== type) card.groupId = "";
    }
    if (!card.id) card.id = uid("c");
    if (!Number.isFinite(card.order)) card.order = index;
    if (typeof card.note !== "string") card.note = "";
  });
  for (const scope of ["text", "kaomoji", "emoji", "sticker"]) {
    if (!S.cards.groups.some((group) => (group.scope || "text") === scope)) {
      const group = ensureGroup("日常", scope);
      group.builtin = true;
    }
  }

  S.chat = S.chat || {};
  if (!Array.isArray(S.chat.messages)) S.chat.messages = defaults.chat.messages;
  if (!S.chat.status || typeof S.chat.status !== "object") S.chat.status = { ...defaults.chat.status };
  S.chat.status.weatherId = S.chat.status.weatherId || "";
  S.chat.status.moodId = S.chat.status.moodId || "";
  S.chat.status.statusId = S.chat.status.statusId || "";
  S.chat.status.date = S.chat.status.date || "";
  S.chat.status.updatedAt = Number(S.chat.status.updatedAt) || 0;
  S.chat.status.nextAt = Number(S.chat.status.nextAt) || 0;
  if (!("nextPatAt" in S.chat)) S.chat.nextPatAt = null;

  S.settings = S.settings || {};
  for (const [key, value] of Object.entries(defaults.settings)) {
    if (S.settings[key] === undefined) S.settings[key] = value;
  }
  delete S.settings.keepAlive;

  S.mail = S.mail || {};
  S.mail.settings = S.mail.settings || {};
  for (const [key, value] of Object.entries(defaults.mail.settings)) {
    if (S.mail.settings[key] === undefined) S.mail.settings[key] = value;
  }
  if (S.mail.settings.unit !== "hours") {
    const toHours = (value, fallback) => clamp(Math.round((Number(value) || fallback) / 60), 1, 999);
    S.mail.settings.delayMin = toHours(S.mail.settings.delayMin, 8);
    S.mail.settings.delayMax = Math.max(S.mail.settings.delayMin, toHours(S.mail.settings.delayMax, 30));
    S.mail.settings.proactiveMin = toHours(S.mail.settings.proactiveMin, 180);
    S.mail.settings.proactiveMax = Math.max(S.mail.settings.proactiveMin, toHours(S.mail.settings.proactiveMax, 480));
    S.mail.settings.unit = "hours";
  }

  S.calendar = S.calendar || {};
  if (!S.calendar.entries || typeof S.calendar.entries !== "object") S.calendar.entries = {};
  if (!Array.isArray(S.calendar.periods)) S.calendar.periods = [];
  if (!Array.isArray(S.calendar.anniversaries)) S.calendar.anniversaries = [];
  if (!S.calendar.notified || typeof S.calendar.notified !== "object") S.calendar.notified = {};
  for (const [key, entry] of Object.entries(S.calendar.entries)) {
    if (!entry || typeof entry !== "object") continue;
    if (!Array.isArray(entry.schedules)) entry.schedules = [];
    if (entry.anniversary) {
      if (!S.calendar.anniversaries.some((item) => item.date === key)) {
        S.calendar.anniversaries.push({ id: uid("a"), date: key, title: "纪念日", yearly: true });
      }
      entry.anniversary = false;
    }
  }
  normalizePeriodRanges();

  S.gifts = S.gifts || {};
  if (!Array.isArray(S.gifts.items)) S.gifts.items = [];
  S.gifts.items.forEach((item) => {
    if (!item.id) item.id = uid("gift");
    if (!item.category) item.category = "物品";
    if (typeof item.message !== "string") item.message = "";
    if (typeof item.image !== "string") item.image = "";
  });

  S.entertainment = S.entertainment || {};
  if (!Array.isArray(S.entertainment.tests)) S.entertainment.tests = [];
  if (!Array.isArray(S.entertainment.surveys)) S.entertainment.surveys = [];
  S.entertainment.tests.forEach((test) => {
    if (!Array.isArray(test.questions)) test.questions = [];
    if (!("userAnswers" in test)) test.userAnswers = null;
    if (!("partnerAnswers" in test)) test.partnerAnswers = null;
    if (typeof test.revealed !== "boolean") test.revealed = false;
  });

  S.moments = S.moments || {};
  if (!Array.isArray(S.moments.posts)) S.moments.posts = [];
  if (!Array.isArray(S.moments.pending)) S.moments.pending = [];
  if (typeof S.moments.background !== "string") S.moments.background = "";
  if (!("nextPartnerAt" in S.moments)) S.moments.nextPartnerAt = null;
  S.moments.posts.forEach((post) => {
    if (!post.author) post.author = "me";
    if (!Array.isArray(post.images)) post.images = [];
    if (!Array.isArray(post.comments)) post.comments = [];
  });

  S.memories = S.memories || {};
  if (!Array.isArray(S.memories.items)) S.memories.items = [];

  S.shop = S.shop || {};
  if (!Array.isArray(S.shop.custom)) S.shop.custom = [];
  if (!Array.isArray(S.shop.cart)) S.shop.cart = [];
  if (!Array.isArray(S.shop.orders)) S.shop.orders = [];
  if (!Array.isArray(S.shop.pendingPay)) S.shop.pendingPay = [];
  if (!("nextPartnerAt" in S.shop)) S.shop.nextPartnerAt = null;
  S.shop.orders.forEach((order) => {
    if (!Array.isArray(order.items)) order.items = [];
    ensureOrderTimers(order);
  });

  S.homeRoom = S.homeRoom || {};
  if (!S.homeRoom.colors || typeof S.homeRoom.colors !== "object") S.homeRoom.colors = defaults.homeRoom.colors;
  S.homeRoom.colors = { ...defaults.homeRoom.colors, ...S.homeRoom.colors };
  if (!S.homeRoom.stats || typeof S.homeRoom.stats !== "object") S.homeRoom.stats = { ...defaults.homeRoom.stats };
  for (const [key, value] of Object.entries(defaults.homeRoom.stats)) {
    S.homeRoom.stats[key] = clamp(Number(S.homeRoom.stats[key]) || 0, 0, 100);
  }
  if (!Array.isArray(S.homeRoom.whispers)) S.homeRoom.whispers = defaults.homeRoom.whispers.slice();
  if (!Array.isArray(S.homeRoom.whisperGroups)) S.homeRoom.whisperGroups = [];
  S.homeRoom.whisperGroups.forEach((group, index) => {
    if (!group || typeof group !== "object") return;
    if (!group.id) group.id = uid("wg");
    if (typeof group.name !== "string" || !group.name.trim()) group.name = "未命名分组";
    if (!Number.isFinite(group.order)) group.order = index;
  });
  S.homeRoom.whisperGroups = S.homeRoom.whisperGroups.filter((group) => group && typeof group === "object");
  const whisperGroupIds = new Set(S.homeRoom.whisperGroups.map((group) => group.id));
  S.homeRoom.whispers.forEach((item, index) => {
    if (!item || typeof item !== "object") return;
    if (!item.id) item.id = uid("w");
    if (typeof item.text !== "string") item.text = String(item.text || "");
    if (typeof item.groupId !== "string" || !whisperGroupIds.has(item.groupId)) item.groupId = "";
    if (!Number.isFinite(item.createdAt)) item.createdAt = Date.now() - index;
    item.rating = normalizeRatingValue(item.rating);
    if (!Number.isFinite(item.ratedAt) || item.ratedAt < 0) item.ratedAt = 0;
    if (!Number.isFinite(item.ratingDueAt) || item.ratingDueAt < 0) item.ratingDueAt = 0;
  });
  S.homeRoom.whispers = S.homeRoom.whispers.filter((item) => item && typeof item === "object" && normalizeText(item.text));
  // 同一分组里的同一句密语只保留一条，自动去重。
  const whisperSeen = new Set();
  S.homeRoom.whispers = S.homeRoom.whispers.filter((item) => {
    const key = `${item.groupId || ""}::${normalizeText(item.text)}`;
    if (whisperSeen.has(key)) return false;
    whisperSeen.add(key);
    return true;
  });
  if (!Array.isArray(S.homeRoom.deepChat)) S.homeRoom.deepChat = [];
  S.homeRoom.deepChat.forEach((message, index) => {
    if (!message || typeof message !== "object") return;
    if (!message.id) message.id = uid("dc");
    if (message.sender !== "me") message.sender = "partner";
    if (typeof message.text !== "string") message.text = "";
    if (message.type !== "voice") message.type = "text";
    if (!Number.isFinite(message.timestamp)) message.timestamp = Date.now() - index;
    if (message.type === "voice") {
      if (typeof message.transcript !== "string") message.transcript = message.text || "";
      if (!Number.isFinite(message.duration)) message.duration = voiceDurationForText(message.text);
      if (typeof message.mediaKey !== "string") message.mediaKey = "";
      if (typeof message.audio !== "string") message.audio = "";
    }
  });
  S.homeRoom.deepChat = S.homeRoom.deepChat.filter((message) => message && typeof message === "object");
  if (typeof S.homeRoom.lastDay !== "string") S.homeRoom.lastDay = "";
  if (!Number.isFinite(S.homeRoom.lastDriftAt)) S.homeRoom.lastDriftAt = 0;

  S.reminders = S.reminders || {};
  if (typeof S.reminders.lastShownDate !== "string") S.reminders.lastShownDate = "";

  S.appearance = deepMerge(defaults.appearance, S.appearance || {});
  if (!S.appearance.timestampsMigrated) {
    S.appearance.showTimestamps = true;
    S.appearance.timestampsMigrated = true;
  }
  normalizeIntroHeart();
  decorateChatMeters();
  roomDayTick();
}

ensureState();

const ui = {
  booted: false,
  appStack: [],
  homeEditing: false,
  homePage: 0,
  suppressOpen: false,
  typing: false,
  replyTimer: null,
  proactiveTimer: null,
  mailTimer: null,
  momentTimer: null,
  patTimer: null,
  statusTimer: null,
  sheetCloseTimer: null,
  draft: "",
  quoteId: null,
  cardSection: "reply",
  cardTab: "text",
  cardGroup: "all",
  cardSearch: "",
  cardSort: "new",
  cardSelectMode: false,
  selectedCards: new Set(),
  cardBadOnly: false,
  mailView: "list",
  mailOpenId: null,
  mailComposeSubject: "",
  calendarCursor: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  calendarSwipeAt: 0,
  momentsReplyTo: null,
  entertainmentTab: "soul",
  openTestId: null,
  homeRoomView: "room",
  homeRoomEditing: false,
  whisperSelectMode: false,
  selectedWhispers: new Set(),
  whisperGroup: "all",
  deepDraft: "",
  roomEnteredAt: 0,
  roomNextEventAt: 0,
  lastDeepInviteAt: 0,
  roomBubbleTimer: null,
  shopTab: "mall",
  shopMode: "mall",
  shopCategory: "all",
  shopSearch: "",
  shopOrderFilter: "all",
  memoryAlbum: "chat",
  lastPatTap: 0,
  lastPatId: "",
  shopPartnerTimer: null,
  partnerMomentTimer: null,
  introDone: false,
};

let homeDrag = null;

/* ---------- Utilities ---------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function randInt(min, max) {
  return Math.floor(rand(min, max + 1));
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function sample(list, count) {
  const copy = list.slice();
  const out = [];
  while (copy.length && out.length < count) {
    out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  }
  return out;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(value) {
  return escapeHTML(value).replace(/\n/g, "&#10;");
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatClock(date = new Date()) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatFullTime(timestamp) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatDateDivider(timestamp) {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (dateKey(date) === dateKey(today)) return "今天";
  if (dateKey(date) === dateKey(yesterday)) return "昨天";
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatShortDate(timestamp) {
  const date = new Date(timestamp);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatRelative(timestamp) {
  const diff = Date.now() - timestamp;
  if (diff < 60 * 1000) return "刚刚";
  if (diff < 60 * 60 * 1000) return `${Math.floor(diff / 60000)} 分钟前`;
  if (diff < 24 * 60 * 60 * 1000) return `${Math.floor(diff / 3600000)} 小时前`;
  return formatShortDate(timestamp);
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function addDays(date, count) {
  const next = new Date(date);
  next.setDate(next.getDate() + count);
  return next;
}

function daysBetween(startKey, endKey = dateKey()) {
  const start = parseDateKey(startKey);
  const end = parseDateKey(endKey);
  return Math.max(0, Math.round((end - start) / 86400000));
}

function parseTimeToMinutes(value) {
  const [hour, minute] = String(value || "00:00").split(":").map(Number);
  return (hour || 0) * 60 + (minute || 0);
}

function minutesToTime(value) {
  const minutes = clamp(Math.round(value), 0, 23 * 60 + 59);
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

function cardPool(type) {
  const blockedGroups = new Set(S.cards.groups.filter((group) => group.blocked).map((group) => group.id));
  return S.cards.cards.filter((card) => {
    if (card.type !== type || card.blocked || blockedGroups.has(card.groupId)) return false;
    if (type === "sticker") return Boolean(cardImageSrc(card) || normalizeText(card.text));
    return Boolean(normalizeText(card.text));
  });
}

function textCards() {
  return cardPool("text");
}

function replyCards() {
  return ["text", "kaomoji", "emoji"].flatMap((type) => cardPool(type)).filter((card) => normalizeText(card.text));
}

function stickerCards() {
  return cardPool("sticker").filter((card) => cardImageSrc(card));
}

function atmosphereCard(type) {
  return cardPool(type);
}

function moodCards() {
  return cardPool("mood");
}

function moodEmoji(value) {
  if (!value) return "";
  const card = S.cards.cards.find((item) => item.type === "mood" && (item.id === value || item.text === value));
  if (card) return card.text;
  return MOODS.find((mood) => mood.key === value)?.emoji || value;
}

function moodLabel(value) {
  if (!value) return "";
  const card = S.cards.cards.find((item) => item.type === "mood" && (item.id === value || item.text === value));
  if (card) return card.note || card.text;
  return MOODS.find((mood) => mood.key === value)?.label || "";
}

function addBadge(app, count = 1) {
  if (!S.badges) S.badges = {};
  S.badges[app] = Math.max(0, (Number(S.badges[app]) || 0) + count);
  saveState();
  updateHomeBadges();
}

function clearBadge(app) {
  if (!S.badges || !S.badges[app]) return;
  S.badges[app] = 0;
  saveState();
  updateHomeBadges();
}

function updateHomeBadges() {
  $$(".app-item").forEach((item) => {
    const badge = item.querySelector(".app-badge");
    if (!badge) return;
    const count = Number(S.badges?.[item.dataset.appid]) || 0;
    badge.classList.toggle("show", count > 0);
    badge.textContent = count > 9 ? "9+" : count ? String(count) : "";
  });
}

function showSystemNotification(title, body, tag = "mengjian") {
  if (!S.settings.notify) return;
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const safeTitle = String(title || S.profile.partnerName || "他");
  const options = {
    body: String(body || "").slice(0, 120),
    tag: `mengjian-${tag}-${Date.now()}`,
    silent: false,
  };
  const fallback = () => {
    try {
      const notification = new Notification(safeTitle, options);
      setTimeout(() => notification.close(), 8000);
    } catch (error) {
      console.warn("Notification failed", error);
    }
  };
  if (navigator.serviceWorker?.register) {
    Promise.race([
      navigator.serviceWorker.ready,
      new Promise((resolve) => setTimeout(() => resolve(null), 1800)),
    ])
      .then((registration) => {
        if (registration?.showNotification) {
          return registration.showNotification(safeTitle, options).catch(fallback);
        }
        fallback();
        return undefined;
      })
      .catch(fallback);
  } else {
    fallback();
  }
}

function notify(title, body, tag = "mengjian") {
  if (document.visibilityState === "visible" && document.hasFocus() && currentApp() === "chat") return;
  showSystemNotification(title, body, tag);
}

async function registerNotificationWorker() {
  if (!navigator.serviceWorker?.register) return;
  if (!/^https?:$/.test(location.protocol)) return;
  try {
    if (window.DreamNotify?.register) {
      await window.DreamNotify.register();
      return;
    }
    await navigator.serviceWorker.register("sw.js", { scope: "./", updateViaCache: "none" });
  } catch (error) {
    console.warn("Service worker unavailable", error);
  }
}

function pickFiles(accept, callback) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = accept;
  input.multiple = true;
  input.style.display = "none";
  document.body.appendChild(input);
  input.addEventListener("change", () => {
    const files = Array.from(input.files || []);
    if (files.length) callback(files);
    setTimeout(() => input.remove(), 500);
  });
  input.click();
}

function weekdayCN(date) {
  return ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"][date.getDay()];
}

function monthTitle(date) {
  return `${date.getFullYear()}年 ${date.getMonth() + 1}月`;
}

function normalizeText(text) {
  return String(text ?? "").replace(/\s+/g, " ").trim();
}

function hashString(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function shade(hex, percent) {
  const { r, g, b } = hexToRgb(hex);
  const adjust = (channel) => clamp(Math.round(channel + (percent / 100) * 255), 0, 255);
  return `#${[adjust(r), adjust(g), adjust(b)].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function contrastInk(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? "#1b1a18" : "#faf7f0";
}

function setRangeFill(input) {
  if (!input) return;
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const value = Number(input.value || 0);
  const progress = max === min ? 0 : ((value - min) / (max - min)) * 100;
  input.style.setProperty("--range-progress", `${progress}%`);
}

function formatBytes(bytes) {
  const value = Math.max(0, Number(bytes) || 0);
  if (value < 1024) return `${Math.round(value)} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
  return `${(value / 1024 / 1024).toFixed(2)} MB`;
}

function collectImageRefs() {
  const refs = [];
  const seen = new Set();
  const walk = (node) => {
    if (!node || typeof node !== "object" || seen.has(node)) return;
    seen.add(node);
    if (Array.isArray(node)) {
      node.forEach((value, index) => {
        if (typeof value === "string" && value.startsWith("data:image/")) refs.push({ container: node, key: index, value });
        else walk(value);
      });
      return;
    }
    Object.keys(node).forEach((key) => {
      const value = node[key];
      if (typeof value === "string" && value.startsWith("data:image/")) refs.push({ container: node, key, value });
      else walk(value);
    });
  };
  walk(S);
  return refs;
}

function storageStats() {
  const refs = collectImageRefs();
  const imageBytes = refs.reduce((sum, ref) => sum + ref.value.length, 0);
  let totalBytes = 0;
  try {
    const payload = JSON.stringify(S);
    totalBytes = new TextEncoder().encode(payload).length;
  } catch (error) {
    totalBytes = 0;
  }
  return {
    totalBytes,
    imageBytes,
    imageCount: refs.length,
    imagePercent: totalBytes ? Math.round((imageBytes / totalBytes) * 100) : 0,
  };
}

function compressDataUrl(dataUrl, maxSize = 1400, quality = 0.74) {
  return new Promise((resolve) => {
    if (!dataUrl || dataUrl.length < 9000) {
      resolve(dataUrl);
      return;
    }
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      try {
        const ratio = Math.min(1, maxSize / Math.max(image.width || 1, image.height || 1));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round((image.width || 1) * ratio));
        canvas.height = Math.max(1, Math.round((image.height || 1) * ratio));
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        const next = canvas.toDataURL("image/jpeg", quality);
        resolve(next.length < dataUrl.length * 0.94 ? next : dataUrl);
      } catch (error) {
        resolve(dataUrl);
      }
    };
    image.onerror = () => resolve(dataUrl);
    image.src = dataUrl;
  });
}

async function compressAllImages(options = {}) {
  const silent = Boolean(options.silent);
  const refs = collectImageRefs().filter((ref) => ref.value.length >= 9000);
  if (!refs.length) {
    if (!silent) toast("图片已经很小了");
    return { count: 0, saved: 0 };
  }
  if (!silent) toast("正在压缩图片…");
  let before = 0;
  let after = 0;
  let count = 0;
  for (const ref of refs) {
    try {
      const next = await compressDataUrl(ref.value);
      if (next && next !== ref.value) {
        before += ref.value.length;
        after += next.length;
        ref.container[ref.key] = next;
        count += 1;
      }
    } catch (error) {
      console.warn("Unable to compress image", error);
    }
  }
  if (count) {
    saveState();
    applyAppearance();
    renderHome();
    if (currentApp()) renderApp();
  }
  if (!silent) {
    toast(count ? `已压缩 ${count} 张图片，节省 ${formatBytes(Math.max(0, before - after))}` : "图片已经很小了");
  }
  return { count, saved: Math.max(0, before - after) };
}
function saveState(options = {}) {
  const stamp = !options || options.stamp !== false;
  // 部署新版本后，仍开着的旧页面或浏览器缓存的旧脚本可能拿着过期快照。
  // 写入前先确认磁盘上的数据是否比自己更新；如果是，先同步回来，
  // 避免旧页面退出时把新数据覆盖掉。
  const remoteStamp = persistedMetaStamp();
  const knownStamp = Number(baseStamp) || 0;
  if (!options?.force && remoteStamp > knownStamp + 20 && remoteStamp > (Number(S.savedAt) || 0) + 20) {
    const latest = loadState();
    if ((Number(latest.savedAt) || 0) > (Number(S.savedAt) || 0) + 20) {
      S = latest;
      ensureState();
    }
  }
  if (stamp) S.savedAt = Date.now();
  const savedAt = Number(S.savedAt) || Date.now();
  const messages = Array.isArray(S.chat?.messages) ? S.chat.messages : [];

  // 先单独保存对话。主状态可能因为图片过多而写入失败，
  // 但对话数据体积更小，优先落盘可以避免聊天记录整段丢失。
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify({ savedAt, messages }));
  } catch (error) {
    console.warn("Unable to save chat backup", error);
  }

  let payload = "";
  let wroteMeta = false;
  try {
    payload = JSON.stringify(S);
    localStorage.setItem(STORAGE_KEY, payload);
    localStorage.setItem(STORAGE_META_KEY, String(savedAt));
    wroteMeta = true;
  } catch (error) {
    console.warn("Unable to save state in localStorage", error);
    if (!payload) {
      try { payload = JSON.stringify(S); } catch (stringifyError) {}
    }
    // 自动备份到备用存储时保持静默，不弹任何提示。
    if (!autoCompressRunning && Date.now() - lastAutoCompressAt > 60000) {
      autoCompressRunning = true;
      lastAutoCompressAt = Date.now();
      setTimeout(() => {
        compressAllImages({ silent: true }).finally(() => {
          autoCompressRunning = false;
        });
      }, 0);
    }
  }

  if (wroteMeta) baseStamp = savedAt;
  if (payload) queueIdbBackup(savedAt, payload, messages);
  return { savedAt, payload };
}

function commit() {
  saveState();
}

function avatarHTML(who, extraClass = "") {
  const isPartner = who === "partner";
  const name = isPartner ? S.profile.partnerName : S.profile.userName;
  const src = isPartner ? S.profile.partnerAvatar : S.profile.userAvatar;
  const initial = (name || "梦").trim().slice(-1) || "梦";
  const mono = isPartner ? "mono" : "";
  if (src) {
    return `<div class="avatar ${extraClass} ${mono}"><img src="${src}" alt=""></div>`;
  }
  return `<div class="avatar ${extraClass} ${mono}">${escapeHTML(initial)}</div>`;
}

function toast(message) {
  const host = $("#toastHost");
  if (!host) return;
  const item = document.createElement("div");
  item.className = message.length > 22 ? "toast toast-long" : "toast";
  item.textContent = message;
  host.appendChild(item);
  setTimeout(() => item.remove(), 2900);
}

function applyAppearance() {
  const appearance = S.appearance;
  const resolved = resolveTheme();
  const root = document.documentElement;
  root.dataset.theme = resolved;

  const accent = appearance.accent || "#b57f88";
  root.style.setProperty("--accent", accent);
  root.style.setProperty("--accent-ink", resolved === "dark" ? shade(accent, 22) : shade(accent, -26));
  root.style.setProperty("--accent-soft", rgba(accent, resolved === "dark" ? 0.16 : 0.13));
  root.style.setProperty("--fs", `${clamp(Number(appearance.fontSize) || 15, 12, 20)}px`);
  root.style.setProperty("--font-ui", appearance.uiFont || '"Songti SC", "STSong", "SimSun", serif');

  let bubbleFont = appearance.bubbleFont?.trim();
  if (!bubbleFont) bubbleFont = appearance.uiFont || '"Songti SC", "STSong", "SimSun", serif';
  if (appearance.fontUrl?.trim()) {
    bubbleFont = `"DreamCustom", ${bubbleFont}`;
  }
  root.style.setProperty("--font-bubble", bubbleFont);

  let fontStyle = document.getElementById("customFontStyle");
  if (appearance.fontUrl?.trim()) {
    if (!fontStyle) {
      fontStyle = document.createElement("style");
      fontStyle.id = "customFontStyle";
      document.head.appendChild(fontStyle);
    }
    fontStyle.textContent = `@font-face{font-family:"DreamCustom";src:url("${appearance.fontUrl.replace(/"/g, '\\"')}");font-display:swap;}`;
    root.style.setProperty("--font-ui", `"DreamCustom", ${appearance.uiFont || '"Songti SC", "STSong", "SimSun", serif'}`);
  } else if (fontStyle) {
    fontStyle.remove();
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", resolved === "dark" ? "#0d0d0e" : "#efede8");
  requestAnimationFrame(syncBlackboardHeight);
}

function resolveTheme() {
  const theme = S.appearance.theme;
  if (theme === "dark") return "dark";
  if (theme === "light") return "light";
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/* ---------- Home ---------- */

function greetingForHour(hour) {
  if (hour < 5) return "夜安";
  if (hour < 9) return "早安";
  if (hour < 12) return "上午好";
  if (hour < 14) return "午后好";
  if (hour < 18) return "下午好";
  if (hour < 22) return "晚上好";
  return "夜安";
}

function homeModuleHTML(key) {
  const tools = ui.homeEditing ? `
    <div class="module-tools">
      <button data-module-move="${key}" data-dir="-1" aria-label="上移">${icon("arrowUp", 12)}</button>
      <button data-module-move="${key}" data-dir="1" aria-label="下移">${icon("arrowDown", 12)}</button>
    </div>
  ` : "";
  let body = "";
  if (key === "clock") {
    body = `<div class="home-clock" id="homeClock">--:--</div><div class="home-clock-date" id="homeDate"></div>`;
  } else if (key === "greeting") {
    body = `<div class="home-greeting" id="homeGreeting"></div>`;
  } else if (key === "couple") {
    const days = daysBetween(S.profile.togetherSince || dateKey()) + 1;
    body = `
      <button class="couple-widget" id="coupleWidget">
        <span class="couple-side">
          ${avatarHTML("partner", "md")}
          <span class="couple-name">${escapeHTML(S.profile.partnerName || "mj")}</span>
        </span>
        <span class="couple-mid">
          <span class="couple-kicker">在一起</span>
          <span class="couple-days">${days}</span>
          <span class="couple-unit">天</span>
        </span>
        <span class="couple-side right">
          ${avatarHTML("me", "md")}
          <span class="couple-name">${escapeHTML(S.profile.userName || "我")}</span>
        </span>
      </button>
    `;
  } else if (key === "phrase") {
    body = `<button class="home-phrase" id="homePhrase">${escapeHTML(S.home.phrase || "想见你，在每一个梦里。")}</button>`;
  }
  return `<div class="home-module module-${key}" data-module="${key}">${body}${tools}</div>`;
}

const BLACKBOARD_COLORS = ["#f2e2b3", "#ecc9cf", "#c9dfc5", "#cbd9ea", "#e6d4ec", "#f0d8c2"];
const BLACKBOARD_EMOJIS = ["🌙", "🫧", "🌿", "✨", "🍂", "🌼", "☁️", "🐾", "🍬", "🕯️", "🩹", "⭐"];

function noteBarColor(hex) {
  const raw = String(hex || "").replace("#", "");
  const full = raw.length === 3 ? raw.split("").map((char) => char + char).join("") : raw;
  if (!/^[0-9a-f]{6}$/i.test(full)) return "#8f7a52";
  const base = [0x3d, 0x38, 0x2d];
  const channels = [0, 2, 4].map((offset, index) => {
    const value = parseInt(full.slice(offset, offset + 2), 16);
    return Math.round(value * 0.64 + base[index] * 0.36);
  });
  return `rgb(${channels.join(", ")})`;
}

function noteReplyDelayMs() {
  const rawMin = Number(S.settings?.noteReplyDelayMin);
  const rawMax = Number(S.settings?.noteReplyDelayMax);
  const min = Number.isFinite(rawMin) ? Math.max(0, rawMin) : 2;
  const max = Number.isFinite(rawMax) ? Math.max(min, rawMax) : Math.max(min, 18);
  return Math.round(rand(min, max) * 60000);
}

function blackboardReplyEmoji() {
  const pool = (S.cards?.cards || [])
    .filter((card) => card.type === "emoji" && !card.blocked)
    .map((card) => String(card.text || "").trim())
    .filter(Boolean);
  const unique = [...new Set(pool)];
  return unique.length ? pick(unique) : pick(BLACKBOARD_EMOJIS);
}

function blackboardNotes() {
  return Array.isArray(S.blackboard?.notes) ? S.blackboard.notes : [];
}

function blackboardNoteHTML(note, index) {
  const style = [
    `--note-x:${note.x}`,
    `--note-y:${note.y}`,
    `--note-w:${note.w}`,
    `--note-h:${note.h}`,
    `--note-rot:${note.rot}deg`,
    `--note-color:${escapeAttr(note.color)}`,
    `--note-z:${index + 1}`,
  ].join(";");
  return `
    <div class="bb-note" data-bb-note="${escapeAttr(note.id)}" style="${style}" role="button" tabindex="0" aria-label="查看便签">
      <svg class="bb-note-pin" viewBox="0 0 9 8" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="2" y="0" width="2" height="1" fill="#f4b8c6"/>
        <rect x="5" y="0" width="2" height="1" fill="#d97d96"/>
        <rect x="1" y="1" width="2" height="1" fill="#f7ccd6"/>
        <rect x="3" y="1" width="3" height="1" fill="#e88fa6"/>
        <rect x="6" y="1" width="2" height="1" fill="#d97d96"/>
        <rect x="0" y="2" width="9" height="1" fill="#e88fa6"/>
        <rect x="1" y="3" width="7" height="1" fill="#e88fa6"/>
        <rect x="2" y="4" width="5" height="1" fill="#d97d96"/>
        <rect x="3" y="5" width="3" height="1" fill="#d97d96"/>
        <rect x="4" y="6" width="1" height="1" fill="#c46c85"/>
      </svg>
      <span class="bb-note-card" aria-hidden="true">
        <span class="bb-note-inner">
          <span class="bb-note-face">
            <span class="bb-note-band"><i></i><i></i><i></i><i></i><i></i><i></i></span>
            <span class="bb-note-rows">
              <span class="bb-note-row"><i class="bb-note-diamond pink"></i><i class="bb-note-bar"></i></span>
              <span class="bb-note-row"><i class="bb-note-diamond yellow"></i><i class="bb-note-bar"></i></span>
              <span class="bb-note-row"><i class="bb-note-diamond blue"></i><i class="bb-note-bar"></i></span>
            </span>
          </span>
        </span>
      </span>
    </div>
  `;
}

function blackboardNotesHTML() {
  return blackboardNotes().map((note, index) => blackboardNoteHTML(note, index)).join("");
}

function blackboardHTML() {
  return `
    <section class="home-blackboard" id="homeBlackboard" aria-label="黑板">
      <div class="bb-frame">
        <div class="bb-surface" id="bbSurface">
          <div class="bb-notes" id="bbNotes">${blackboardNotesHTML()}</div>
          <button type="button" class="bb-crayon" id="bbCrayon" aria-label="写一张便签">
            <svg viewBox="0 0 56 96" shape-rendering="crispEdges" aria-hidden="true">
              <rect x="12" y="5" width="32" height="7" fill="#2b211d"/>
              <rect x="14" y="11" width="28" height="10" fill="#e7c3c8"/>
              <rect x="14" y="21" width="28" height="53" fill="#b57f88"/>
              <rect x="14" y="21" width="6" height="53" fill="#cf9ca3"/>
              <rect x="36" y="21" width="6" height="53" fill="#8f5f68"/>
              <rect x="14" y="34" width="28" height="8" fill="#f2eee6"/>
              <rect x="18" y="36" width="18" height="2" fill="#b57f88"/>
              <rect x="18" y="40" width="12" height="2" fill="#b57f88"/>
              <rect x="14" y="73" width="28" height="2" fill="#8f5f68"/>
              <path d="M14 75h28l-7 12H21Z" fill="#e7c3c8"/>
              <path d="M21 87h14l-3 6h-8Z" fill="#cf9ca3"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  `;
}

function syncBlackboardHeight() {
  const surface = $("#bbSurface");
  if (!surface) return;
  const total = ["clock", "couple", "phrase"].reduce((sum, key) => {
    const module = document.querySelector(`.module-${key}`);
    return sum + (module ? module.offsetHeight : 0);
  }, 0);
  if (total <= 0) return;
  surface.style.height = `${Math.max(132, Math.round(total) - 24)}px`;
}

function refreshBlackboard() {
  const host = $("#bbNotes");
  if (host) host.innerHTML = blackboardNotesHTML();
  syncBlackboardHeight();
}

function blackboardRectOverlap(a, b, gap = 0) {
  return a.x < b.x + b.w + gap && a.x + a.w + gap > b.x && a.y < b.y + b.h + gap && a.y + a.h + gap > b.y;
}

function blackboardOverlapArea(a, b, gap = 0) {
  const width = Math.min(a.x + a.w + gap, b.x + b.w + gap) - Math.max(a.x - gap, b.x - gap);
  const height = Math.min(a.y + a.h + gap, b.y + b.h + gap) - Math.max(a.y - gap, b.y - gap);
  return width > 0 && height > 0 ? width * height : 0;
}

function blackboardPlacement(notes) {
  const w = rand(0.15, 0.21);
  const h = rand(0.2, 0.27);
  let best = null;
  let bestScore = Infinity;
  for (let attempt = 0; attempt < 220; attempt += 1) {
    const x = rand(0.03, 0.95 - w);
    const y = rand(0.07, 0.9 - h);
    // 右下角留给斜放的蜡笔，便签不要压在上面。
    if (x + w > 0.84 && y + h > 0.72) continue;
    const candidate = { x, y, w, h };
    let score = 0;
    for (const note of notes) {
      if (blackboardRectOverlap(candidate, note, 0.015)) score += blackboardOverlapArea(candidate, note, 0.015);
    }
    if (score === 0) return candidate;
    if (score < bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return best || { x: rand(0.03, 0.5), y: rand(0.06, 0.46), w, h };
}

function addBlackboardNote(text) {
  const clean = String(text || "").trim().slice(0, 160);
  if (!clean) return false;
  const notes = blackboardNotes();
  const place = blackboardPlacement(notes);
  notes.push({
    id: uid("bb"),
    text: clean,
    color: pick(BLACKBOARD_COLORS),
    x: place.x,
    y: place.y,
    w: place.w,
    h: place.h,
    rot: rand(-4.2, 4.2),
    favorite: false,
    emoji: "",
    emojiAt: 0,
    replyAt: Date.now() + noteReplyDelayMs(),
    createdAt: Date.now(),
  });
  saveState();
  refreshBlackboard();
  return true;
}

function openBlackboardEditor() {
  showSheet({
    title: "粉笔字",
    body: `<div class="bb-editor"><textarea id="bbEditorText" maxlength="160" rows="5" aria-label="便签文字"></textarea></div>`,
    actions: `<button class="btn ghost" data-sheet-close>再想想</button><button class="btn primary" id="bbEditorSave">写上去</button>`,
    onMount(host) {
      const textarea = host.querySelector("#bbEditorText");
      const save = () => {
        if (addBlackboardNote(textarea?.value || "")) closeSheet();
        else textarea?.focus();
      };
      host.querySelector("#bbEditorSave")?.addEventListener("click", save);
      textarea?.addEventListener("keydown", (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
          event.preventDefault();
          save();
        }
      });
      setTimeout(() => textarea?.focus(), 260);
    },
  });
}

function toggleBlackboardFavorite(id) {
  const note = blackboardNotes().find((item) => item.id === id);
  if (!note) return;
  note.favorite = !note.favorite;
  const memoryIndex = S.memories.items.findIndex((item) => item.kind === "blackboard" && item.refId === id);
  if (note.favorite) {
    if (memoryIndex < 0) {
      S.memories.items.push({
        id: uid("mem"),
        kind: "blackboard",
        refId: id,
        by: "me",
        content: note.text,
        color: note.color,
        createdAt: note.createdAt,
        savedAt: Date.now(),
      });
    }
  } else if (memoryIndex >= 0) {
    S.memories.items.splice(memoryIndex, 1);
  }
  saveState();
  refreshBlackboard();
}

function deleteBlackboardNote(id) {
  const index = blackboardNotes().findIndex((note) => note.id === id);
  if (index < 0) return;
  S.blackboard.notes.splice(index, 1);
  S.memories.items = S.memories.items.filter((item) => !(item.kind === "blackboard" && item.refId === id));
  saveState();
  refreshBlackboard();
  toast("黑板好像太满了，虽然舍不得，但是为了有更多新的回忆，先清掉这张吧。");
}

function openBlackboardNote(id) {
  const note = blackboardNotes().find((item) => item.id === id);
  if (!note) return;
  showSheet({
    title: "",
    className: "bb-view-sheet",
    body: `
      <div class="bb-note-view" style="--note-color:${escapeAttr(note.color)}">
        <p class="bb-note-view-text">${escapeHTML(note.text)}</p>
        ${note.emoji ? `<span class="bb-note-view-emoji" aria-label="对方留下的小回应">${note.emoji}</span>` : ""}
      </div>
    `,
    actions: `
      <button class="btn ghost ${note.favorite ? "is-fav" : ""}" data-bb-view-fav="${escapeAttr(id)}">${icon("star", 15)}${note.favorite ? "已收藏" : "收藏"}</button>
      <button class="btn danger" data-bb-view-del="${escapeAttr(id)}">${icon("trash", 15)}删除</button>
    `,
    onMount(host) {
      host.querySelector("[data-bb-view-fav]")?.addEventListener("click", () => {
        toggleBlackboardFavorite(id);
        openBlackboardNote(id);
      });
      host.querySelector("[data-bb-view-del]")?.addEventListener("click", () => {
        deleteBlackboardNote(id);
        closeSheet();
      });
    },
  });
}

function processBlackboardReplies() {
  const notes = blackboardNotes();
  if (!notes.length) return;
  const now = Date.now();
  let changed = false;
  for (const note of notes) {
    if (note.emoji) continue;
    const due = Number(note.replyAt);
    if (!Number.isFinite(due) || due <= 0) {
      note.replyAt = now + noteReplyDelayMs();
      changed = true;
      continue;
    }
    if (due <= now) {
      note.emoji = blackboardReplyEmoji();
      note.emojiAt = now;
      note.replyAt = 0;
      changed = true;
    }
  }
  if (!changed) return;
  saveState();
  refreshBlackboard();
}

function homePagesHTML() {
  const pages = S.home.pages || [];
  const modulePage = clamp(Number(S.home.modulePage) || 0, 0, Math.max(0, pages.length - 1));
  return pages.map((page, index) => `
    <div class="app-page" data-page="${index}">
      ${index === modulePage ? `
        <div class="home-modules" id="homeModules">
          ${S.home.moduleOrder.map((key) => homeModuleHTML(key)).join("")}
        </div>
      ` : ""}
      ${index === Math.min(1, pages.length - 1) ? blackboardHTML() : ""}
      <div class="app-grid app-grid-rows-${Math.ceil(page.length / 4) || 1}">
        ${page.map((id) => {
          const app = APP_MAP[id];
          if (!app) return "";
          const count = Number(S.badges?.[app.id]) || 0;
          return `
            <button class="app-item tone-${app.tone}" data-appid="${app.id}" aria-label="${app.name}">
              <span class="app-icon">
                ${icon(app.icon, 30)}
                <i class="app-badge ${count ? "show" : ""}">${count > 9 ? "9+" : count || ""}</i>
              </span>
              <span class="app-label">${app.name}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `).join("");
}

function refreshHomeModules() {
  const host = $("#homeModules");
  if (host) host.innerHTML = S.home.moduleOrder.map((key) => homeModuleHTML(key)).join("");
  updateHomeInfo();
  requestAnimationFrame(syncBlackboardHeight);
}

function updateHomeInfo() {
  const now = new Date();
  const dateEl = $("#homeDate");
  const clockEl = $("#homeClock");
  const greetingEl = $("#homeGreeting");
  const footerEl = $("#homeFooterMark");

  if (dateEl) {
    dateEl.textContent = `${now.getMonth() + 1}月${now.getDate()}日 · ${weekdayCN(now)}`;
  }
  if (clockEl) clockEl.textContent = formatClock(now);
  if (greetingEl) greetingEl.textContent = greetingForHour(now.getHours());
  if (footerEl) footerEl.textContent = (S.profile.partnerName || "M").trim().slice(0, 1) || "M";
}

function homePageTransform(offset = 0, base = S.home.page) {
  const width = $("#homePages")?.clientWidth || 1;
  $$(".app-page").forEach((el, index) => {
    const position = index - base + offset / width;
    const travel = clamp(position, -2, 2);
    const depth = Math.min(Math.abs(travel), 1);
    el.style.transform = `translateX(${travel * 100}%)`;
    el.style.opacity = String(Math.max(0, 1 - depth));
    el.style.visibility = Math.abs(travel) > 0.985 ? "hidden" : "visible";
    el.style.zIndex = String(100 - Math.round(Math.abs(travel) * 10));
    el.style.pointerEvents = Math.abs(travel) < 0.45 ? "auto" : "none";
    el.setAttribute("aria-hidden", Math.abs(travel) < 0.45 ? "false" : "true");
  });
}

function applyHomePage(page, animate = false) {
  const track = $("#homePagesTrack");
  if (!track) return;
  const total = S.home.pages?.length || 1;
  const index = clamp(Number(page) || 0, 0, total - 1);
  $$(".app-page").forEach((el) => {
    el.style.transition = animate
      ? "transform .5s cubic-bezier(.2,.72,.24,1), opacity .34s ease"
      : "none";
  });
  homePageTransform(0, index);
  if (!animate) void track.offsetWidth;
  refreshHomeModules();
}

function renderHome() {
  const pages = $("#homePages");
  const dots = $("#homeDots");
  if (!pages || !dots) return;

  normalizeHomePages();
  S.home.modulePage = clamp(Number(S.home.modulePage) || 0, 0, Math.max(0, (S.home.pages?.length || 1) - 1));
  pages.innerHTML = `<div class="home-pages-track" id="homePagesTrack">${homePagesHTML()}</div>`;
  dots.innerHTML = (S.home.pages || []).map((_, index) => `
    <button class="home-dot ${index === S.home.page ? "active" : ""}" data-page-dot="${index}" aria-label="第 ${index + 1} 页"></button>
  `).join("");

  refreshHomeModules();
  updateHomeBadges();

  const bg = $("#homeBg");
  if (bg) {
    if (S.appearance.homeBg) {
      bg.style.backgroundImage = `url("${S.appearance.homeBg}")`;
      bg.classList.add("has-image");
    } else {
      bg.style.backgroundImage = "";
      bg.classList.remove("has-image");
    }
  }

  updateHomeEditButton();
  applyHomePage(S.home.page, false);
  requestAnimationFrame(() => homePageTransform(0, S.home.page));
}

function updateHomeEditButton() {
  const button = $("#editHomeBtn");
  const home = $("#home");
  if (!button || !home) return;
  home.classList.toggle("editing", ui.homeEditing);
  button.innerHTML = ui.homeEditing ? icon("check", 17) : icon("grid", 17);
  button.setAttribute("aria-label", ui.homeEditing ? "完成整理" : "整理桌面");
}

function enterHomeEdit() {
  ui.homeEditing = true;
  updateHomeEditButton();
  renderHome();
  if (navigator.vibrate) navigator.vibrate(12);
}

function exitHomeEdit() {
  ui.homeEditing = false;
  homeDrag = null;
  $$(".app-item.dragging, .app-item.drop-target").forEach((el) => {
    el.classList.remove("dragging", "drop-target");
  });
  updateHomeEditButton();
  renderHome();
}

function setHomePage(index) {
  const pages = $("#homePages");
  if (!pages) return;
  const total = S.home.pages.length;
  const page = clamp(index, 0, total - 1);
  S.home.page = page;
  applyHomePage(page, true);
  $$(".home-dot").forEach((dot, i) => dot.classList.toggle("active", i === page));
  saveState();
}

let homeSwipe = null;

function onHomeSwipeDown(event) {
  if (ui.homeEditing) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  const total = S.home.pages?.length || 1;
  if (total <= 1) return;
  const track = $("#homePagesTrack");
  if (!track) return;
  homeSwipe = {
    startX: event.clientX,
    startY: event.clientY,
    startTime: performance.now(),
    lastX: event.clientX,
    lastTime: performance.now(),
    pointerId: event.pointerId,
    active: false,
    dx: 0,
  };
  window.addEventListener("pointermove", onHomeSwipeMove, { passive: false });
  window.addEventListener("pointerup", onHomeSwipeUp, { once: true });
  window.addEventListener("pointercancel", onHomeSwipeUp, { once: true });
}

function onHomeSwipeMove(event) {
  if (!homeSwipe || event.pointerId !== homeSwipe.pointerId) return;
  const dx = event.clientX - homeSwipe.startX;
  const dy = event.clientY - homeSwipe.startY;
  if (!homeSwipe.active) {
    if (Math.abs(dx) < 10) return;
    if (Math.abs(dx) < Math.abs(dy) * 1.15) return;
    if (homeDrag?.dragging) return;
    homeSwipe.active = true;
    $("#home")?.classList.add("page-swiping");
    $$(".app-page").forEach((el) => {
      el.style.transition = "none";
    });
    if (homeDrag?.timer) {
      clearTimeout(homeDrag.timer);
      homeDrag.timer = null;
    }
  }
  event.preventDefault();
  const width = $("#homePages")?.clientWidth || 1;
  const total = S.home.pages.length;
  let offset = dx;
  const atEdge = (S.home.page === 0 && dx > 0) || (S.home.page === total - 1 && dx < 0);
  if (atEdge) offset = dx * 0.24;
  homeSwipe.dx = offset;
  homeSwipe.lastX = event.clientX;
  homeSwipe.lastTime = performance.now();
  homePageTransform(offset);
}

function onHomeSwipeUp(event) {
  window.removeEventListener("pointermove", onHomeSwipeMove);
  $("#home")?.classList.remove("page-swiping");
  if (!homeSwipe) return;
  const state = homeSwipe;
  homeSwipe = null;
  if (!state.active) {
    return;
  }
  ui.suppressOpen = true;
  setTimeout(() => {
    ui.suppressOpen = false;
  }, 620);
  const width = $("#homePages")?.clientWidth || 1;
  const total = S.home.pages.length;
  const elapsed = Math.max(1, performance.now() - state.startTime);
  const velocity = state.dx / elapsed;
  let target = S.home.page;
  if (state.dx < -width * 0.16 || velocity < -0.42) target += 1;
  else if (state.dx > width * 0.16 || velocity > 0.42) target -= 1;
  setHomePage(clamp(target, 0, total - 1));
}

function moveModule(key, direction) {
  const order = S.home.moduleOrder.slice();
  const index = order.indexOf(key);
  const swap = index + direction;
  if (index < 0 || swap < 0 || swap >= order.length) return;
  [order[index], order[swap]] = [order[swap], order[index]];
  S.home.moduleOrder = order;
  saveState();
  renderHome();
}

function openAppMoveSheet(appId) {
  const app = APP_MAP[appId];
  if (!app) return;
  showSheet({
    title: `移动「${app.name}」`,
    body: `<div class="action-list">${S.home.pages.map((page, index) => `
      <button class="action-item" data-move-page="${index}">${icon("grid", 16)}第 ${index + 1} 页<span class="action-meta">${page.length}</span></button>
    `).join("")}</div>`,
    onMount(host) {
      host.querySelectorAll("[data-move-page]").forEach((button) => {
        button.addEventListener("click", () => {
          const target = Number(button.dataset.movePage);
          S.home.pages = S.home.pages.map((page) => page.filter((id) => id !== appId));
          S.home.pages[target].push(appId);
          S.home.pages = S.home.pages.filter((page, index) => page.length || index === 0);
          S.home.order = S.home.pages.flat();
          closeSheet();
          saveState();
          renderHome();
          setTimeout(() => setHomePage(target), 80);
        });
      });
    },
  });
}

function openCoupleSheet() {
  showSheet({
    title: "在一起",
    body: `
      <div class="field">
        <label class="field-label">开始的日期</label>
        <input class="input" id="togetherSince" type="date" value="${escapeAttr(S.profile.togetherSince || dateKey())}">
      </div>
      <p class="muted" style="font-size:11px;margin:0">每一天都会重新计算。</p>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveTogether">保存</button>`,
    onMount(host) {
      host.querySelector("#saveTogether").addEventListener("click", () => {
        S.profile.togetherSince = host.querySelector("#togetherSince").value || dateKey();
        saveState();
        closeSheet();
        renderHome();
      });
    },
  });
}

function openPhraseSheet() {
  showSheet({
    title: "短语",
    body: `<div class="field"><label class="field-label">写在桌面上</label><textarea class="textarea" id="homePhraseInput" maxlength="60">${escapeHTML(S.home.phrase || "")}</textarea></div>`,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="savePhrase">保存</button>`,
    onMount(host) {
      host.querySelector("#savePhrase").addEventListener("click", () => {
        S.home.phrase = host.querySelector("#homePhraseInput").value.trim();
        saveState();
        closeSheet();
        renderHome();
      });
    },
  });
}

function openModuleMoveSheet(key) {
  const index = S.home.moduleOrder.indexOf(key);
  showSheet({
    title: "板块",
    body: `
      <div class="action-list">
        <button class="action-item" data-module-move="${key}" data-dir="-1" ${index <= 0 ? "disabled" : ""}>${icon("arrowUp", 17)}上移</button>
        <button class="action-item" data-module-move="${key}" data-dir="1" ${index >= S.home.moduleOrder.length - 1 ? "disabled" : ""}>${icon("arrowDown", 17)}下移</button>
        ${S.home.pages.map((page, pageIndex) => `
          <button class="action-item" data-module-page="${pageIndex}">${icon("grid", 17)}放到第 ${pageIndex + 1} 页${pageIndex === S.home.modulePage ? `<span class="action-meta">${icon("check", 14)}</span>` : ""}</button>
        `).join("")}
      </div>
    `,
    onMount(host) {
      host.querySelectorAll("[data-module-move]").forEach((button) => {
        button.addEventListener("click", () => {
          moveModule(button.dataset.moduleMove, Number(button.dataset.dir));
          closeSheet();
        });
      });
      host.querySelectorAll("[data-module-page]").forEach((button) => {
        button.addEventListener("click", () => {
          const target = Number(button.dataset.modulePage);
          S.home.modulePage = clamp(target, 0, S.home.pages.length - 1);
          saveState();
          closeSheet();
          renderHome();
          setHomePage(S.home.modulePage);
        });
      });
    },
  });
}

function bindHomeEvents() {
  const pages = $("#homePages");
  const editButton = $("#editHomeBtn");
  if (!pages || !editButton) return;

  editButton.addEventListener("click", () => {
    if (ui.homeEditing) {
      exitHomeEdit();
      saveState();
    } else {
      enterHomeEdit();
    }
  });

  const home = $("#home");
  if (home) home.addEventListener("pointerdown", onHomeSwipeDown);

  let modulePress = null;
  home?.addEventListener("pointerdown", (event) => {
    const module = event.target.closest(".home-module");
    if (!module || event.target.closest("button:not(.home-module)")) return;
    const key = module.dataset.module;
    const startX = event.clientX;
    const startY = event.clientY;
    clearTimeout(modulePress);
    modulePress = setTimeout(() => {
      modulePress = null;
      ui.suppressOpen = true;
      setTimeout(() => { ui.suppressOpen = false; }, 320);
      openModuleMoveSheet(key);
    }, 480);
    const cancel = (moveEvent) => {
      if (!modulePress) return;
      if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) > 9) {
        clearTimeout(modulePress);
        modulePress = null;
      }
    };
    const finish = () => {
      if (modulePress) {
        clearTimeout(modulePress);
        modulePress = null;
      }
      window.removeEventListener("pointermove", cancel);
      window.removeEventListener("pointerup", finish);
    };
    window.addEventListener("pointermove", cancel);
    window.addEventListener("pointerup", finish, { once: true });
  });

  document.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-page-dot]");
    if (dot) {
      setHomePage(Number(dot.dataset.pageDot));
      return;
    }
    const moduleButton = event.target.closest("[data-module-move]");
    if (moduleButton) {
      moveModule(moduleButton.dataset.moduleMove, Number(moduleButton.dataset.dir));
      return;
    }
    if (event.target.closest("#coupleWidget")) {
      if (ui.homeEditing) openCoupleSheet();
      return;
    }
    if (event.target.closest("#homePhrase")) {
      if (ui.homeEditing) openPhraseSheet();
    }
  });

  pages.addEventListener("click", (event) => {
    if (event.target.closest("#bbCrayon")) {
      openBlackboardEditor();
      return;
    }
    const favorite = event.target.closest("[data-bb-fav]");
    if (favorite) {
      toggleBlackboardFavorite(favorite.dataset.bbFav);
      return;
    }
    const remove = event.target.closest("[data-bb-del]");
    if (remove) {
      deleteBlackboardNote(remove.dataset.bbDel);
      return;
    }
    const note = event.target.closest("[data-bb-note]");
    if (note) {
      openBlackboardNote(note.dataset.bbNote);
      return;
    }
  });

  pages.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const note = event.target.closest("[data-bb-note]");
    if (!note || event.target.closest("button")) return;
    event.preventDefault();
    openBlackboardNote(note.dataset.bbNote);
  });

  pages.addEventListener("click", (event) => {
    const item = event.target.closest(".app-item");
    if (!item) return;
    if (ui.suppressOpen) return;
    if (ui.homeEditing) {
      openAppMoveSheet(item.dataset.appid);
      return;
    }
    openApp(item.dataset.appid);
  });

  pages.addEventListener("pointerdown", (event) => {
    const item = event.target.closest(".app-item");
    if (!item) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const state = {
      item,
      startX: event.clientX,
      startY: event.clientY,
      pointerId: event.pointerId,
      dragging: ui.homeEditing,
      moved: false,
      lastPageSwitch: 0,
      timer: null,
    };
    homeDrag = state;

    if (ui.homeEditing) {
      item.classList.add("dragging");
    } else {
      state.timer = setTimeout(() => {
        if (!homeDrag || homeDrag !== state) return;
        const appId = state.item.dataset.appid;
        enterHomeEdit();
        const fresh = pages.querySelector(`[data-appid="${appId}"]`);
        if (fresh) {
          state.item = fresh;
          fresh.classList.add("dragging");
        }
        state.dragging = true;
        state.moved = true;
      }, 430);
    }

    window.addEventListener("pointermove", onHomePointerMove);
    window.addEventListener("pointerup", onHomePointerUp, { once: true });
    window.addEventListener("pointercancel", onHomePointerUp, { once: true });
  });
}

function pageElementAtPoint(x, y) {
  return $$(".app-page").find((page) => {
    const rect = page.getBoundingClientRect();
    return x >= rect.left && x <= rect.right && y >= rect.top - 4 && y <= rect.bottom + 4;
  }) || null;
}

function gridInsertIndex(grid, x, y, dragged) {
  const items = Array.from(grid.querySelectorAll(".app-item")).filter((el) => el !== dragged);
  if (!items.length) return 0;
  const rect = grid.getBoundingClientRect();
  const first = items[0].getBoundingClientRect();
  const columns = 4;
  const cellWidth = rect.width / columns;
  const rowHeight = first.height + 14;
  const col = clamp(Math.floor((x - rect.left) / cellWidth), 0, columns - 1);
  const row = Math.max(0, Math.floor((y - rect.top) / rowHeight));
  return clamp(row * columns + col, 0, items.length);
}

function onHomePointerMove(event) {
  if (!homeDrag) return;
  const state = homeDrag;
  const distance = Math.hypot(event.clientX - state.startX, event.clientY - state.startY);

  if (!state.dragging) {
    if (distance > 9 && state.timer) {
      clearTimeout(state.timer);
      state.timer = null;
    }
    return;
  }

  state.moved = true;
  event.preventDefault();

  const phone = $("#phone")?.getBoundingClientRect();
  if (phone && Date.now() - (state.lastPageSwitch || 0) > 620) {
    const total = S.home.pages.length;
    if (event.clientX < phone.left + 28 && S.home.page > 0) {
      state.lastPageSwitch = Date.now();
      setHomePage(S.home.page - 1);
    } else if (event.clientX > phone.right - 28 && S.home.page < total - 1) {
      state.lastPageSwitch = Date.now();
      setHomePage(S.home.page + 1);
    }
  }

  const pageEl = pageElementAtPoint(event.clientX, event.clientY);
  if (!pageEl) return;
  const grid = pageEl.querySelector(".app-grid");
  if (!grid) return;
  const index = gridInsertIndex(grid, event.clientX, event.clientY, state.item);
  const items = Array.from(grid.querySelectorAll(".app-item")).filter((el) => el !== state.item);
  const before = items[index] || null;
  if (before) {
    if (state.item.parentElement !== grid || state.item.nextSibling !== before) {
      grid.insertBefore(state.item, before);
    }
  } else if (grid.lastElementChild !== state.item) {
    grid.appendChild(state.item);
  }
}

function onHomePointerUp() {
  if (!homeDrag) return;
  const state = homeDrag;
  if (state.timer) clearTimeout(state.timer);
  state.item.classList.remove("dragging");
  $$(".app-item.drop-target").forEach((el) => el.classList.remove("drop-target"));

  if (state.moved) {
    ui.suppressOpen = true;
    setTimeout(() => {
      ui.suppressOpen = false;
    }, 620);
    const pageEls = $$(".app-page");
    S.home.pages = pageEls.map((pageEl) => Array.from(pageEl.querySelectorAll(".app-item")).map((el) => el.dataset.appid));
    S.home.order = S.home.pages.flat();
    saveState();
    updateHomeBadges();
  }

  homeDrag = null;
  window.removeEventListener("pointermove", onHomePointerMove);
}

/* ---------- Navigation ---------- */

function openApp(id, options = {}) {
  if (!APP_MAP[id]) return;
  if (!options.replace && ui.appStack[ui.appStack.length - 1] === id) return;
  if (options.replace) ui.appStack.pop();
  ui.appStack.push(id);
  if (id === "mail" && options.resetView !== false) {
    ui.mailView = "list";
    ui.mailOpenId = null;
  }
  if (id === "homeRoom") {
    ui.homeRoomView = "room";
    ui.roomEnteredAt = Date.now();
    ui.roomNextEventAt = Date.now() + randInt(40, 80) * 1000;
    ui.deepDraft = "";
    if (roomDayTick()) saveState();
  }
  if (id === "entertainment") ui.entertainmentTab = ui.entertainmentTab || "soul";
  if (S.badges?.[id]) clearBadge(id);
  renderApp();
  $("#appLayer")?.classList.add("active");
}

function backApp() {
  ui.appStack.pop();
  if (!ui.appStack.length) {
    clearSessionUi();
    $("#appLayer")?.classList.remove("active");
    setTimeout(() => {
      const layer = $("#appLayer");
      if (layer && !ui.appStack.length) layer.innerHTML = "";
    }, 520);
    renderHome();
    return;
  }
  renderApp();
}

function currentApp() {
  return ui.appStack[ui.appStack.length - 1] || null;
}

// 把当前所在页面记在 sessionStorage。页面若被浏览器回收/刷新，回来时仍停在
// 原来的应用里，而不是像“重启”一样回到桌面。
function readSessionUi() {
  try {
    const raw = sessionStorage.getItem(SESSION_UI_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!isObject(parsed) || !Array.isArray(parsed.stack)) return null;
    const stack = parsed.stack.filter((id) => typeof id === "string" && APP_MAP[id]).slice(-4);
    if (!stack.length) return null;
    return { stack, homeRoomView: parsed.homeRoomView };
  } catch (error) {
    return null;
  }
}

function saveSessionUi() {
  if (!ui.appStack.length) return;
  try {
    sessionStorage.setItem(SESSION_UI_KEY, JSON.stringify({
      stack: ui.appStack.filter((id) => APP_MAP[id]).slice(-4),
      homeRoomView: ui.homeRoomView,
    }));
  } catch (error) {}
}

function clearSessionUi() {
  try { sessionStorage.removeItem(SESSION_UI_KEY); } catch (error) {}
}

function restoreSessionUi() {
  const saved = readSessionUi();
  if (!saved) return false;
  ui.appStack = saved.stack;
  if (["room", "deep", "whispers"].includes(saved.homeRoomView)) ui.homeRoomView = saved.homeRoomView;
  renderApp();
  $("#appLayer")?.classList.add("active");
  return true;
}

function refreshApp(id) {
  if (currentApp() === id) renderApp();
}

function renderApp() {
  const layer = $("#appLayer");
  const id = currentApp();
  if (!layer || !id) return;

  const renderers = {
    chat: renderChatApp,
    cards: renderCardApp,
    mail: renderMailApp,
    ledger: renderLedgerApp,
    calendar: renderCalendarApp,
    moments: renderMomentsApp,
    gifts: renderGiftsApp,
    memories: renderMemoriesApp,
    shop: renderShopApp,
    homeRoom: renderHomeRoomApp,
    entertainment: renderEntertainmentApp,
    settings: renderSettingsApp,
    appearance: renderAppearanceApp,
  };

  layer.innerHTML = renderers[id] ? renderers[id]() : "";
  const app = layer.querySelector(".app");
  if (app) app.dataset.app = id;

  const backButton = layer.querySelector("[data-back]");
  if (backButton) backButton.addEventListener("click", backApp);

  bindCurrentApp(id);
  saveSessionUi();
}

function bindCurrentApp(id) {
  if (id === "chat") bindChatApp();
  if (id === "cards") bindCardApp();
  if (id === "mail") bindMailApp();
  if (id === "ledger") bindLedgerApp();
  if (id === "calendar") bindCalendarApp();
  if (id === "moments") bindMomentsApp();
  if (id === "gifts") bindGiftsApp();
  if (id === "memories") bindMemoriesApp();
  if (id === "shop") bindShopApp();
  if (id === "homeRoom") bindHomeRoomApp();
  if (id === "entertainment") bindEntertainmentApp();
  if (id === "settings") bindSettingsApp();
  if (id === "appearance") bindAppearanceApp();
}

/* ---------- Sheets ---------- */

function showSheet({ title = "", body = "", actions = "", className = "", onMount = null } = {}) {
  const host = $("#sheetHost");
  if (!host) return;
  if (ui.sheetCloseTimer) {
    clearTimeout(ui.sheetCloseTimer);
    ui.sheetCloseTimer = null;
  }
  host.hidden = false;
  host.classList.remove("open");
  host.innerHTML = `
    <div class="sheet-backdrop" data-sheet-close></div>
    <div class="sheet-panel ${className}" role="dialog" aria-modal="true">
      <div class="sheet-handle"></div>
      ${title ? `
        <div class="sheet-head">
          <div class="sheet-title">${title}</div>
          <button class="sheet-close" data-sheet-close aria-label="关闭">${icon("close", 15)}</button>
        </div>
      ` : ""}
      <div class="sheet-body">${body}</div>
      ${actions ? `<div class="sheet-actions">${actions}</div>` : ""}
    </div>
  `;
  requestAnimationFrame(() => host.classList.add("open"));
  host.querySelectorAll("[data-sheet-close]").forEach((el) => {
    el.addEventListener("click", closeSheet);
  });
  if (onMount) onMount(host);
  return host;
}

function closeSheet() {
  const host = $("#sheetHost");
  if (!host || host.hidden) return;
  if (ui.sheetCloseTimer) clearTimeout(ui.sheetCloseTimer);
  host.classList.remove("open");
  ui.sheetCloseTimer = setTimeout(() => {
    ui.sheetCloseTimer = null;
    host.hidden = true;
    host.innerHTML = "";
  }, 380);
}

function showConfirm(title, message, confirmLabel, onConfirm, danger = false) {
  showSheet({
    title,
    body: `<p class="muted" style="margin:0;font-size:13px;line-height:1.8;letter-spacing:.04em">${escapeHTML(message)}</p>`,
    actions: `
      <button class="btn ghost" data-sheet-close>取消</button>
      <button class="btn ${danger ? "danger" : "primary"}" id="confirmAction">${escapeHTML(confirmLabel)}</button>
    `,
    onMount(host) {
      host.querySelector("#confirmAction").addEventListener("click", () => {
        closeSheet();
        setTimeout(onConfirm, 60);
      });
    },
  });
}

/* ---------- File helpers ---------- */

function pickFile(accept, callback) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = accept;
  input.style.display = "none";
  document.body.appendChild(input);
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (file) callback(file);
    setTimeout(() => input.remove(), 500);
  });
  input.click();
}

function downloadFile(filename, content, type = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function readFileText(file, callback) {
  const reader = new FileReader();
  reader.onload = () => callback(String(reader.result || ""));
  reader.readAsText(file, "utf-8");
}

function readImageFile(file, callback, maxSize = 1600) {
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const ratio = Math.min(1, maxSize / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * ratio));
      canvas.height = Math.max(1, Math.round(image.height * ratio));
      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      try {
        callback(canvas.toDataURL("image/jpeg", 0.84));
      } catch (error) {
        toast("图片读取失败");
      }
    };
    image.onerror = () => toast("图片读取失败");
    image.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

/* ---------- Intro heart ---------- */

function normalizeIntroHeart() {
  if (!Array.isArray(S.appearance.introHeart)) S.appearance.introHeart = [];
  const list = S.appearance.introHeart;
  const count = INTRO_HEART_BLOCKS.length;
  while (list.length < count) list.push("");
  if (list.length > count) list.length = count;
  for (let i = 0; i < list.length; i += 1) {
    if (typeof list[i] !== "string") list[i] = "";
  }
  return list;
}

function introHeartLayout(block) {
  return {
    left: ((block.x - block.size / 2) / INTRO_HEART_CANVAS) * 100,
    top: ((block.y - block.size / 2) / INTRO_HEART_CANVAS) * 100,
    side: (block.size / INTRO_HEART_CANVAS) * 100,
  };
}

function seededRand(seed) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function renderIntroHeart() {
  const host = $("#introHeart");
  if (!host) return;
  host.innerHTML = "";
  const images = normalizeIntroHeart();
  const total = INTRO_HEART_BLOCKS.length;
  INTRO_HEART_BLOCKS.forEach((block, index) => {
    const position = introHeartLayout(block);
    const node = document.createElement("span");
    node.className = `intro-heart-block ${block.big ? "big" : "small"}`;
    node.style.left = `${position.left}%`;
    node.style.top = `${position.top}%`;
    node.style.width = `${position.side}%`;
    node.style.height = `${position.side}%`;
    const image = images[index];
    if (image) node.style.backgroundImage = `url("${image}")`;
    const angle = (index / total) * Math.PI * 2 + 0.4;
    const distance = 130 + seededRand(index + 1) * 130;
    node.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    node.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
    node.style.setProperty("--rot", `${(seededRand(index + 20) - 0.5) * 150}deg`);
    node.style.setProperty("--delay", `${0.04 + index * 0.035}s`);
    host.appendChild(node);
  });
}

function introHeartSlotsHTML() {
  const images = normalizeIntroHeart();
  return INTRO_HEART_BLOCKS.map((block, index) => {
    const position = introHeartLayout(block);
    const image = images[index];
    const style = `left:${position.left}%;top:${position.top}%;width:${position.side}%;height:${position.side}%;${image ? `background-image:url('${escapeAttr(image)}')` : ""}`;
    return `<div class="heart-slot ${image ? "has-image" : ""}" data-heart-index="${index}" style="${style}" title="第 ${index + 1} 块">${image ? `<button class="heart-slot-clear" data-heart-clear="${index}" aria-label="清除">×</button>` : ""}</div>`;
  }).join("");
}

/* ---------- Intro ---------- */

function startIntro() {
  const intro = $("#intro");
  const stars = $("#introStars");
  const line = $("#introLine");
  if (!intro) return;
  // 同一个标签页里刷新/被浏览器回收后重开时，不再重播开屏，避免像“重启”。
  let introSeen = false;
  try { introSeen = sessionStorage.getItem(SESSION_INTRO_KEY) === "1"; } catch (error) {}
  if (introSeen) {
    intro.style.display = "none";
    ui.introDone = true;
    return;
  }
  try { sessionStorage.setItem(SESSION_INTRO_KEY, "1"); } catch (error) {}
  if (line) line.textContent = `${S.profile.partnerName || "他"} 正在靠近`;
  if (stars) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 52; i += 1) {
      const star = document.createElement("i");
      const size = rand(1, 2.6);
      star.style.left = `${rand(4, 96)}%`;
      star.style.top = `${rand(3, 88)}%`;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.animationDelay = `${rand(0, 1.8)}s`;
      star.style.animationDuration = `${rand(1.8, 3.4)}s`;
      fragment.appendChild(star);
    }
    stars.appendChild(fragment);
  }
  renderIntroHeart();

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    intro.classList.add("leaving");
    ui.introDone = true;
    setTimeout(() => {
      intro.style.display = "none";
    }, 900);
  };

  const timer = setTimeout(close, 3400);
  intro.addEventListener("click", () => {
    clearTimeout(timer);
    close();
  });
}

/* =========================================================
   Chat
   ========================================================= */

function availableCards() {
  const blockedGroups = new Set(S.cards.groups.filter((g) => g.blocked).map((g) => g.id));
  return S.cards.cards.filter((card) => ["text", "kaomoji", "emoji"].includes(card.type) && !card.blocked && !blockedGroups.has(card.groupId) && normalizeText(card.text));
}

function groupName(groupId) {
  return S.cards.groups.find((group) => group.id === groupId)?.name || "未分组";
}

function markUserMessagesRead() {
  let changed = false;
  for (const message of S.chat.messages) {
    if (message.sender === "me" && !message.read) {
      message.read = true;
      changed = true;
    }
  }
  return changed;
}

function isQuietNow(timestamp = Date.now()) {
  if (!S.settings.quietEnabled) return false;
  const start = S.settings.quietStart || "23:30";
  const end = S.settings.quietEnd || "07:30";
  if (start === end) return false;
  const [startHour, startMinute] = start.split(":").map(Number);
  const [endHour, endMinute] = end.split(":").map(Number);
  const startValue = startHour * 60 + startMinute;
  const endValue = endHour * 60 + endMinute;
  const date = new Date(timestamp);
  const value = date.getHours() * 60 + date.getMinutes();
  if (startValue < endValue) return value >= startValue && value < endValue;
  return value >= startValue || value < endValue;
}

function nextQuietEnd(timestamp = Date.now()) {
  const [hour, minute] = (S.settings.quietEnd || "07:30").split(":").map(Number);
  const date = new Date(timestamp);
  date.setHours(hour, minute, 0, 0);
  if (date.getTime() <= timestamp) date.setDate(date.getDate() + 1);
  return date.getTime();
}

function nextProactiveTimestamp() {
  const min = Math.max(1, Number(S.settings.proactiveMin) || 25);
  const max = Math.max(min, Number(S.settings.proactiveMax) || 70);
  return Date.now() + randInt(min * 60000, max * 60000);
}

function requestNotificationPermission() {
  if (!("Notification" in window)) {
    toast("当前浏览器不支持通知");
    return Promise.resolve(false);
  }
  if (Notification.permission === "granted") return Promise.resolve(true);
  if (Notification.permission === "denied") {
    toast("通知权限已被关闭");
    return Promise.resolve(false);
  }
  return Notification.requestPermission().then((permission) => permission === "granted");
}

/* -------------------- Voice -------------------- */

const voiceState = {
  active: false,
  // 每次录音都用独立 session，这样上一次还在收尾时马上录下一条也不会串数据。
  session: null,
  timer: null,
};

let voiceOverlay = null;
let voicePlayer = null;

function voiceAudioSrc(message) {
  if (!message) return "";
  if (message.mediaKey) return mediaCache.get(message.mediaKey) || message.audio || "";
  return typeof message.audio === "string" ? message.audio : "";
}

function voiceTranscriptText(message) {
  return normalizeText(message?.transcript || message?.text || "");
}

function voiceQuoteText(message) {
  const transcript = voiceTranscriptText(message);
  if (transcript) return `[语音] ${transcript}`;
  const duration = clamp(Number(message?.duration) || 1, 1, 60);
  return `[语音 ${duration}″]`;
}

function voiceTranscriptHTML(message) {
  if (!message?.transcriptVisible) return "";
  const text = voiceTranscriptText(message);
  return `<div class="voice-transcript">${text ? escapeHTML(text) : "没有听清，再靠近一点说一遍吧"}</div>`;
}

function voiceBarHTML(message, isMe) {
  const duration = clamp(Number(message.duration) || 1, 1, 60);
  const width = clamp(84 + duration * 3.1, 96, 208);
  return `
    <button class="voice-bar ${isMe ? "me" : "them"}" data-voice-id="${escapeAttr(message.id)}" style="--voice-width:${width}px" aria-label="语音 ${duration} 秒">
      <span class="voice-icon">${icon("play", 11)}</span>
      <span class="voice-waves" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="voice-duration">${duration}″</span>
    </button>
  `;
}

function blobToDataURL(blob) {
  return new Promise((resolve) => {
    try {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => resolve("");
      reader.readAsDataURL(blob);
    } catch (error) {
      resolve("");
    }
  });
}

function showVoiceOverlay(session) {
  if (!voiceOverlay) {
    voiceOverlay = document.createElement("div");
    voiceOverlay.className = "voice-recording";
    document.body.appendChild(voiceOverlay);
  }
  voiceOverlay.hidden = false;
  voiceOverlay.innerHTML = `<span class="rec-dot"></span><span class="rec-time">0″</span><span class="rec-hint">松开发送</span>`;
  clearInterval(voiceState.timer);
  voiceState.timer = setInterval(() => {
    if (!session || voiceState.session !== session || !voiceOverlay) return;
    const seconds = clamp(Math.floor((Date.now() - session.startedAt) / 1000), 0, 60);
    const time = voiceOverlay.querySelector(".rec-time");
    if (time) time.textContent = `${seconds}″`;
  }, 200);
}

function hideVoiceOverlay() {
  clearInterval(voiceState.timer);
  voiceState.timer = null;
  if (voiceOverlay) voiceOverlay.hidden = true;
}

function foldRecognitionInstance(session) {
  if (!session) return;
  if (session.instanceText) {
    session.finalTranscript = normalizeText(`${session.finalTranscript || ""}${session.instanceText}`);
    session.instanceText = "";
  }
  session.transcript = normalizeText(session.finalTranscript || session.transcript || "");
}

// 浏览器识别会在静音时自动 onend，也可能中途重启。这里把每次识别实例的文字
// 累加进 session，等真正松手时再统一取，避免只取到最后一段或空结果。
function startVoiceRecognition(session) {
  if (!session) return;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return;
  session.alive = true;
  session.stopRequested = false;

  const spawn = () => {
    if (!session.alive || session.stopRequested || session.recognitionDisabled) return;
    let recognition = null;
    try {
      recognition = new Recognition();
      recognition.lang = "zh-CN";
      recognition.interimResults = true;
      recognition.continuous = true;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        // 不能拿 voiceState.session 判断：松手时它已经被清空，而浏览器往往
        // 正是在 stop() 之后才补发最后一段结果。
        if (session.recognitionResolved) return;
        let text = "";
        for (let index = 0; index < event.results.length; index += 1) {
          const result = event.results[index];
          if (result && result[0]) text += result[0].transcript || "";
        }
        session.instanceText = text;
        session.transcript = normalizeText(`${session.finalTranscript || ""}${text}`);
      };
      recognition.onerror = (event) => {
        const reason = event?.error || "";
        if (["not-allowed", "service-not-allowed", "audio-capture"].includes(reason)) {
          session.recognitionDisabled = true;
        }
      };
      recognition.onend = () => {
        if (session.recognition === recognition) session.recognition = null;
        foldRecognitionInstance(session);
        if (session.recognitionDone) {
          session.recognitionDone();
          return;
        }
        if (session.alive && !session.stopRequested && !session.recognitionDisabled) {
          session.restartTimer = setTimeout(spawn, 180);
        }
      };
      recognition.start();
      session.recognition = recognition;
    } catch (error) {
      session.recognition = null;
      if (session.alive && !session.stopRequested) {
        session.restartTimer = setTimeout(spawn, 500);
      }
    }
  };

  spawn();
}

function stopVoiceRecognition(session) {
  return new Promise((resolve) => {
    if (!session) return resolve("");
    session.stopRequested = true;
    if (session.restartTimer) {
      clearTimeout(session.restartTimer);
      session.restartTimer = null;
    }
    if (session.recognitionResolved) return resolve(normalizeText(session.finalTranscript || session.transcript || ""));
    const finish = () => {
      if (session.recognitionResolved) return;
      session.recognitionResolved = true;
      if (session.recognitionStopTimer) {
        clearTimeout(session.recognitionStopTimer);
        session.recognitionStopTimer = null;
      }
      foldRecognitionInstance(session);
      session.recognitionDone = null;
      resolve(normalizeText(session.finalTranscript || session.transcript || ""));
    };
    session.recognitionDone = finish;
    const recognition = session.recognition;
    if (!recognition) return finish();
    // stop() 之后还会补发最后一段 final result，给它一点时间。
    session.recognitionStopTimer = setTimeout(finish, 900);
    try {
      recognition.stop();
    } catch (error) {
      finish();
    }
  });
}

async function startVoiceRecording(target) {
  if (voiceState.active) return false;
  if (target === "deep") {
    if (isPeriodKey(dateKey())) {
      roomPeriodReminder();
      return false;
    }
    if (roomDeepLocked()) {
      toast("有一方心情或精力太低了");
      return false;
    }
  }
  if (!navigator.mediaDevices?.getUserMedia || typeof window.MediaRecorder === "undefined") {
    toast("这个浏览器不能录音");
    return false;
  }
  let stream = null;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (error) {
    toast("需要麦克风权限");
    return false;
  }
  if (voiceState.active) {
    stream.getTracks().forEach((track) => track.stop());
    return false;
  }
  let recorder = null;
  try {
    recorder = new MediaRecorder(stream);
  } catch (error) {
    stream.getTracks().forEach((track) => track.stop());
    toast("这个浏览器不能录音");
    return false;
  }
  const session = {
    target,
    recorder,
    stream,
    chunks: [],
    startedAt: Date.now(),
    transcript: "",
    finalTranscript: "",
    instanceText: "",
    recognition: null,
    recognitionDone: null,
    recognitionResolved: false,
    recognitionDisabled: false,
    recognitionStopTimer: null,
    restartTimer: null,
    alive: true,
    stopRequested: false,
  };
  voiceState.active = true;
  voiceState.session = session;
  recorder.ondataavailable = (event) => {
    if (event.data && event.data.size) session.chunks.push(event.data);
  };
  try {
    recorder.start();
  } catch (error) {
    voiceState.active = false;
    voiceState.session = null;
    stream.getTracks().forEach((track) => track.stop());
    toast("这个浏览器不能录音");
    return false;
  }
  startVoiceRecognition(session);
  showVoiceOverlay(session);
  return true;
}

async function stopVoiceRecording({ cancel = false } = {}) {
  const session = voiceState.session;
  if (!session || !voiceState.active) return null;
  voiceState.active = false;
  voiceState.session = null;
  session.alive = false;
  hideVoiceOverlay();
  const duration = clamp(Math.max(1, Math.round((Date.now() - session.startedAt) / 1000)), 1, 60);

  const transcriptPromise = stopVoiceRecognition(session);
  const audioPromise = new Promise((resolve) => {
    let settled = false;
    const finish = async () => {
      if (settled) return;
      settled = true;
      if (cancel) {
        resolve("");
        return;
      }
      try {
        await sleep(260);
        const blob = new Blob(session.chunks, { type: session.recorder?.mimeType || "audio/webm" });
        const audio = blob.size ? await blobToDataURL(blob) : "";
        resolve(audio || "");
      } catch (error) {
        resolve("");
      }
    };
    const guard = setTimeout(finish, 1600);
    const done = () => {
      clearTimeout(guard);
      finish();
    };
    try {
      session.recorder.onstop = done;
      if (session.recorder.state === "inactive") done();
      else session.recorder.stop();
    } catch (error) {
      done();
    }
  });

  const [audio, transcript] = await Promise.all([audioPromise, transcriptPromise]);
  try { session.stream?.getTracks().forEach((track) => track.stop()); } catch (error) {}
  if (cancel || !audio) return null;
  return {
    audio,
    duration,
    transcript: normalizeText(transcript || session.finalTranscript || session.transcript || ""),
  };
}

function quoteFromMessage(message) {
  if (!message) return null;
  if (message.type === "voice") {
    return { id: message.id, sender: message.sender, type: "voice", text: voiceQuoteText(message) };
  }
  if (message.type === "text" && normalizeText(message.text)) {
    return { id: message.id, sender: message.sender, type: "text", text: message.text };
  }
  return null;
}

function takeChatQuote() {
  if (!ui.quoteId) return null;
  const target = S.chat.messages.find((message) => message.id === ui.quoteId);
  const quote = quoteFromMessage(target);
  if (!quote) ui.quoteId = null;
  return quote;
}

async function sendUserVoice(target, result) {
  if (!result?.audio) return;
  const transcript = normalizeText(result.transcript || "");
  const quote = target === "chat" ? takeChatQuote() : null;
  const id = target === "chat" ? uid("m") : uid("dc");
  const mediaKey = `voice:${id}`;
  const stored = await mediaPut(mediaKey, result.audio);
  const message = {
    id,
    sender: "me",
    type: "voice",
    text: transcript,
    transcript,
    transcriptVisible: false,
    duration: result.duration,
    timestamp: Date.now(),
    mediaKey: stored ? mediaKey : "",
    audio: stored ? "" : result.audio,
  };
  if (target === "chat") {
    message.read = false;
    message.quote = quote;
    S.chat.messages.push(message);
    ui.quoteId = null;
    saveState();
    refreshApp("chat");
    return;
  }
  S.homeRoom.deepChat.push(message);
  ui.deepDraft = "";
  saveState();
  renderApp();
  const list = $("#deepMessages");
  if (list) list.scrollTop = list.scrollHeight;
}

// 按住说话绑定在整个输入栏上：轻点输入框仍然正常打字，移动超过阈值则视为
// 选择文字并取消，只有稳定长按才会进入录音。
function bindHoldToTalk(container, target) {
  if (!container) return;
  if (container.dataset.holdBound === "1") return;
  container.dataset.holdBound = "1";

  const voiceButton = container.querySelector(".voice-btn, .deep-voice-btn");
  let pressed = false;
  let holdTimer = null;
  let activePointer = null;
  let startX = 0;
  let startY = 0;
  let moved = false;
  let windowRelease = null;
  let windowMove = null;

  const setState = (state) => {
    container.classList.toggle("holding", state === "holding" || state === "recording");
    container.classList.toggle("recording", state === "recording");
    if (voiceButton) {
      voiceButton.classList.toggle("holding", state === "holding");
      voiceButton.classList.toggle("recording", state === "recording");
    }
  };

  const cleanup = () => {
    if (windowRelease) {
      window.removeEventListener("pointerup", windowRelease, true);
      window.removeEventListener("pointercancel", windowRelease, true);
      windowRelease = null;
    }
    if (windowMove) {
      window.removeEventListener("pointermove", windowMove, true);
      windowMove = null;
    }
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  };

  const isRecordingHere = () => voiceState.active && voiceState.session?.target === target;

  const finish = async (event) => {
    if (activePointer !== null && event?.pointerId !== undefined && event.pointerId !== activePointer) return;
    const recording = !holdTimer && isRecordingHere();
    pressed = false;
    activePointer = null;
    cleanup();
    setState("");
    if (!recording) return;
    const result = await stopVoiceRecording();
    if (result?.audio) await sendUserVoice(target, result);
  };

  const cancelHold = async () => {
    const recording = !holdTimer && isRecordingHere();
    pressed = false;
    activePointer = null;
    cleanup();
    setState("");
    if (recording) await stopVoiceRecording({ cancel: true });
  };

  const start = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (voiceState.active) return;
    if (activePointer !== null) return;
    const button = event.target.closest("button");
    if (button && !button.classList.contains("voice-btn") && !button.classList.contains("deep-voice-btn")) return;
    const isField = Boolean(event.target.closest("textarea, input"));
    // 输入框保留正常的聚焦、选词和光标移动，不在这里阻止默认行为。
    if (!isField) event.preventDefault();
    pressed = true;
    moved = false;
    activePointer = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    setState("holding");
    // 页面可能随时重渲染，松手事件挂到 window 上才不会漏掉。
    windowRelease = (releaseEvent) => {
      if (releaseEvent.type === "pointercancel") cancelHold();
      else finish(releaseEvent);
    };
    windowMove = (moveEvent) => {
      if (moveEvent.pointerId !== activePointer) return;
      if (Math.abs(moveEvent.clientX - startX) > 12 || Math.abs(moveEvent.clientY - startY) > 12) {
        moved = true;
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
          cancelHold();
        }
      }
    };
    window.addEventListener("pointerup", windowRelease, true);
    window.addEventListener("pointercancel", windowRelease, true);
    window.addEventListener("pointermove", windowMove, true);
    holdTimer = setTimeout(async () => {
      holdTimer = null;
      if (!pressed || moved) {
        setState("");
        return;
      }
      if (isField) {
        try { event.target.blur(); } catch (error) {}
      }
      const started = await startVoiceRecording(target);
      if (!started) {
        pressed = false;
        activePointer = null;
        cleanup();
        setState("");
        return;
      }
      if (!pressed) {
        await stopVoiceRecording({ cancel: true });
        cleanup();
        setState("");
        return;
      }
      setState("recording");
    }, 320);
  };

  container.addEventListener("pointerdown", start);
  container.addEventListener("contextmenu", (event) => {
    if (voiceState.active || event.target.closest(".voice-btn, .deep-voice-btn")) event.preventDefault();
  });
  container.addEventListener("dragstart", (event) => event.preventDefault());
}

function findVoiceMessage(scope, id) {
  if (scope === "deep") return (S.homeRoom.deepChat || []).find((message) => message.id === id) || null;
  return (S.chat.messages || []).find((message) => message.id === id) || null;
}

function stopVoicePlayback() {
  if (!voicePlayer) return;
  const player = voicePlayer;
  voicePlayer = null;
  if (player.audio) {
    try { player.audio.pause(); } catch (error) {}
    try { player.audio.currentTime = 0; } catch (error) {}
  }
  if (player.utter && window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (error) {}
  }
  player.bar?.classList.remove("playing");
}

function playVoiceMessage(message, bar) {
  if (!message || !bar) return;
  if (voicePlayer?.bar === bar) {
    stopVoicePlayback();
    return;
  }
  stopVoicePlayback();
  const src = voiceAudioSrc(message);
  if (src) {
    try {
      const audio = new Audio(src);
      voicePlayer = { audio, bar };
      bar.classList.add("playing");
      audio.onended = () => {
        bar.classList.remove("playing");
        if (voicePlayer?.audio === audio) voicePlayer = null;
      };
      audio.onerror = () => {
        bar.classList.remove("playing");
        if (voicePlayer?.audio === audio) voicePlayer = null;
        toast("语音无法播放");
      };
      audio.play().catch(() => {
        bar.classList.remove("playing");
        if (voicePlayer?.audio === audio) voicePlayer = null;
        toast("语音无法播放");
      });
    } catch (error) {
      toast("语音无法播放");
    }
    return;
  }
  if (message.sender === "partner" && normalizeText(message.text) && window.speechSynthesis) {
    try {
      const utter = new SpeechSynthesisUtterance(message.text);
      utter.lang = "zh-CN";
      utter.rate = 1.02;
      voicePlayer = { utter, bar };
      bar.classList.add("playing");
      utter.onend = () => {
        bar.classList.remove("playing");
        if (voicePlayer?.utter === utter) voicePlayer = null;
      };
      utter.onerror = () => {
        bar.classList.remove("playing");
        if (voicePlayer?.utter === utter) voicePlayer = null;
      };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch (error) {
      toast("语音无法播放");
    }
    return;
  }
  toast("语音已丢失");
}

function refreshVoiceScope(scope) {
  if (scope === "deep") {
    if (currentApp() !== "homeRoom" || ui.homeRoomView !== "deep") return;
    const before = $("#deepMessages");
    const atBottom = before ? before.scrollHeight - before.scrollTop - before.clientHeight < 90 : true;
    const top = before?.scrollTop || 0;
    renderApp();
    requestAnimationFrame(() => {
      const next = $("#deepMessages");
      if (next) next.scrollTop = atBottom ? next.scrollHeight : top;
    });
    return;
  }
  const before = $("#messageList");
  const atBottom = before ? before.scrollHeight - before.scrollTop - before.clientHeight < 90 : true;
  const top = before?.scrollTop || 0;
  refreshApp("chat");
  requestAnimationFrame(() => {
    const next = $("#messageList");
    if (next) next.scrollTop = atBottom ? next.scrollHeight : top;
  });
}

function toggleVoiceTranscript(message, scope = "chat") {
  if (!message) return;
  if (!normalizeText(message.transcript)) message.transcript = normalizeText(message.text);
  if (!normalizeText(message.transcript)) {
    toast("这条语音没有识别出文字");
    return;
  }
  message.transcriptVisible = !message.transcriptVisible;
  saveState();
  refreshVoiceScope(scope);
}

function bindVoiceBars(root, scope) {
  if (!root) return;
  $$("[data-voice-id]", root).forEach((bar) => {
    if (bar.dataset.voiceBound) return;
    bar.dataset.voiceBound = "1";
    let pressTimer = null;
    let longPressed = false;
    let moved = false;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    const clearTimer = () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
    };
    bar.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      longPressed = false;
      moved = false;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      clearTimer();
      pressTimer = setTimeout(() => {
        pressTimer = null;
        longPressed = true;
        const message = findVoiceMessage(scope, bar.dataset.voiceId);
        if (message) openMessageActions(message, scope);
      }, 520);
    });
    bar.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointerId) return;
      if (Math.abs(event.clientX - startX) > 10 || Math.abs(event.clientY - startY) > 10) {
        moved = true;
        clearTimer();
      }
    });
    bar.addEventListener("pointerup", () => {
      clearTimer();
      pointerId = null;
      if (longPressed) {
        longPressed = false;
        return;
      }
      if (moved) {
        moved = false;
        return;
      }
      const message = findVoiceMessage(scope, bar.dataset.voiceId);
      if (message) playVoiceMessage(message, bar);
    });
    bar.addEventListener("pointercancel", () => {
      pointerId = null;
      clearTimer();
    });
    bar.addEventListener("pointerleave", clearTimer);
    bar.addEventListener("contextmenu", (event) => event.preventDefault());
  });
}

function notifyPartner(message) {
  if (!S.settings.notify) return;
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  if (document.visibilityState === "visible" && document.hasFocus() && currentApp() === "chat") return;
  let body = message.text || "";
  if (message.type === "transfer") body = `向你转账 ¥${formatMoney(message.amount)}`;
  if (message.type === "questionnaire") body = message.question;
  if (message.type === "q_answer") body = message.selected?.join("、") || "";
  if (message.type === "sticker") body = "发来一个表情包";
  if (message.type === "voice") body = "发来一条语音";
  showSystemNotification(S.profile.partnerName || "他", body, "chat");
}

function renderReadMark(message) {
  if (!S.appearance.showRead || message.sender !== "me" || !message.read) return "";
  if (S.appearance.readStyle === "checks") {
    return `<span class="read-checks"><svg viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m1 8 4 4L13 3"/><path d="m9 10 2 2L21 3"/></svg></span>`;
  }
  if (S.appearance.readStyle === "dots") {
    return `<span class="read-dots"><i></i><i></i><i></i></span>`;
  }
  return `<span class="read-text">${escapeHTML(S.appearance.readText || "已读")}</span>`;
}

function quoteHTML(quote) {
  if (!quote) return "";
  return `
    <div class="quote">
      <span class="quote-label">${quote.sender === "me" ? escapeHTML(S.profile.userName || "我") : escapeHTML(S.profile.partnerName || "他")}</span>
      ${escapeHTML(quote.text)}
    </div>
  `;
}

function messageHTML(message) {
  const isMe = message.sender === "me";
  const showPartnerAvatar = S.appearance.showPartnerAvatar;
  const showUserAvatar = S.appearance.showUserAvatar;
  const avatar = isMe
    ? (showUserAvatar ? `<div class="msg-avatar" data-pat-hit>${avatarHTML("me", "sm")}</div>` : "")
    : (showPartnerAvatar ? `<div class="msg-avatar" data-pat-hit>${avatarHTML("partner", "sm")}</div>` : "");

  let content = "";
  if (message.type === "transfer") {
    const isPending = message.status === "pending";
    const statusText = message.status === "accepted" ? "已收款" : message.status === "returned" ? "已退回" : "待收款";
    content = `
      <div class="transfer-bubble" data-msgid="${message.id}">
        <div class="transfer-top">${icon("transfer", 15)}<span>${isMe ? "转给对方" : "对方转账"}</span></div>
        <div class="transfer-amount">¥ ${formatMoney(message.amount)}</div>
        ${message.note ? `<div class="transfer-note">${escapeHTML(message.note)}</div>` : ""}
        <div class="transfer-status">
          <span>${statusText}</span>
          ${!isMe && isPending ? `
            <div class="transfer-actions">
              <button data-transfer-return="${message.id}">退回</button>
              <button data-transfer-accept="${message.id}">收款</button>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  } else if (message.type === "questionnaire") {
    content = `
      <div class="question-card" data-msgid="${message.id}">
        <div class="question-kicker">问卷</div>
        <div class="question-title">${escapeHTML(message.question)}</div>
        <div class="question-options">
          ${(message.options || []).map((option) => `
            <div class="question-option ${message.multiple ? "multiple" : ""}">
              <span class="mark"></span>${escapeHTML(option)}
            </div>
          `).join("")}
        </div>
      </div>
    `;
  } else if (message.type === "q_answer") {
    content = `
      <div class="question-card" data-msgid="${message.id}">
        <div class="question-kicker">回答</div>
        <div class="question-title">${escapeHTML(message.question)}</div>
        <div class="question-options">
          ${(message.options || []).map((option) => {
            const selected = (message.selected || []).includes(option);
            return `
              <div class="question-option ${message.multiple ? "multiple" : ""} ${selected ? "selected" : ""}">
                <span class="mark"></span>${escapeHTML(option)}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  } else if (message.type === "sticker") {
    content = `
      <button class="sticker-bubble" data-msgid="${message.id}" aria-label="表情">
        <img src="${escapeAttr(cardImageSrc(message))}" alt="">
      </button>
    `;
  } else if (message.type === "voice") {
    content = `${voiceBarHTML(message, isMe)}${voiceTranscriptHTML(message)}`;
  } else if (message.type === "note") {
    return `
      <div class="note-row" data-rowid="${message.id}">
        <span>${escapeHTML(message.text)}</span>
      </div>
    `;
  } else if (message.type === "pat") {
    const who = message.sender === "me" ? "你" : escapeHTML(S.profile.partnerName || "他");
    const target = message.sender === "me" ? escapeHTML(S.profile.partnerName || "他") : "你";
    return `
      <div class="pat-row" data-rowid="${message.id}">
        <span class="pat-main">${who} 拍了拍 ${target}</span>
        ${message.text ? `<span class="pat-text">${escapeHTML(message.text)}</span>` : ""}
      </div>
    `;
  } else if (message.type === "gift") {
    content = `
      <button class="gift-bubble box-${escapeAttr(message.boxColor || "rose")}" data-gift-msg="${message.id}" data-msgid="${message.id}">
        <span class="gift-box-icon">${icon("gift", 22)}</span>
        <span class="gift-box-copy">
          <span class="gift-box-kicker">${isMe ? "送出的礼物" : "收到的礼物"}</span>
          <span class="gift-box-name">${escapeHTML(message.giftName || "礼物")}</span>
          <span class="gift-box-hint">${message.opened ? "点击再看一眼" : "点击打开"}</span>
        </span>
      </button>
    `;
  } else if (message.type === "test") {
    content = `
      <button class="test-card" data-test-msg="${escapeAttr(message.testId)}" data-msgid="${message.id}">
        <span class="test-card-kicker">灵魂默契</span>
        <span class="test-card-title">${escapeHTML(message.title || "默契测试")}</span>
        <span class="test-card-hint">点击打开</span>
      </button>
    `;
  } else {
    content = `<div class="bubble" data-msgid="${message.id}">${quoteHTML(message.quote)}<span class="bubble-text">${escapeHTML(message.text)}</span>${isMe ? "" : meterHTML(message)}</div>`;
  }

  const metaParts = [];
  if (S.appearance.showTimestamps && message.timestamp) metaParts.push(`<span>${formatTime(message.timestamp)}</span>`);
  const readMark = renderReadMark(message);
  if (readMark) metaParts.push(readMark);
  const meta = metaParts.length ? `<div class="msg-meta">${metaParts.join("")}</div>` : "";

  return `
    <div class="msg-row ${isMe ? "me" : "them"}" data-rowid="${message.id}">
      ${avatar}
      <div class="msg-stack">
        ${content}
        ${meta}
      </div>
    </div>
  `;
}

function messagesHTML() {
  const list = [];
  let lastDate = "";
  for (const message of S.chat.messages) {
    const key = dateKey(new Date(message.timestamp));
    if (key !== lastDate) {
      list.push(`<div class="date-divider">${formatDateDivider(message.timestamp)}</div>`);
      lastDate = key;
    }
    list.push(messageHTML(message));
  }
  if (ui.typing) {
    list.push(`
      <div class="typing-row">
        ${S.appearance.showPartnerAvatar ? `<div class="msg-avatar">${avatarHTML("partner", "sm")}</div>` : ""}
        <div class="typing-bubble">
          <span>${escapeHTML(S.settings.typingText || "正在输入…")}</span>
          <span class="typing-dots"><i></i><i></i><i></i></span>
        </div>
      </div>
    `);
  }
  return list.join("");
}

function attachPartnerMeters(message) {
  if (!message || message.sender !== "partner" || message.type !== "text") return message;
  if (Array.isArray(message.meters) && message.meters.length) return message;
  const emotionPool = atmosphereCard("emotion");
  const intentPool = atmosphereCard("intent");
  const options = [];
  if (emotionPool.length) options.push({ type: "emotion", label: "情绪", card: pick(emotionPool) });
  if (intentPool.length) options.push({ type: "intent", label: "意图", card: pick(intentPool) });
  if (!options.length) return message;
  const count = options.length > 1 && Math.random() < 0.55 ? 2 : 1;
  const chosen = count >= 2 ? options : [pick(options)];
  message.meters = chosen.map((item) => ({
    type: item.type,
    label: item.label,
    text: item.card.text,
  }));
  return message;
}

function decorateChatMeters() {
  for (const message of S.chat.messages || []) attachPartnerMeters(message);
}

function meterHTML(message) {
  if (!Array.isArray(message.meters) || !message.meters.length) return "";
  return `<div class="bubble-meters">${message.meters.map((meter) => `<span class="bubble-meter ${meter.type}"><i>${meter.label}</i>${escapeHTML(meter.text)}</span>`).join("")}</div>`;
}

function composerQuoteHTML() {
  if (!ui.quoteId) return "";
  const message = S.chat.messages.find((item) => item.id === ui.quoteId);
  if (!message) {
    ui.quoteId = null;
    return "";
  }
  const label = message.type === "voice" ? voiceQuoteText(message) : message.text;
  return `
    <div class="composer-quote">
      ${icon("quote", 12)}
      <span>${escapeHTML(message.sender === "me" ? label : `${S.profile.partnerName || "他"}：${label}`)}</span>
      <button id="clearQuote" aria-label="取消引用">${icon("close", 12)}</button>
    </div>
  `;
}

function partnerStatusInfo() {
  const status = S.chat.status;
  const today = dateKey();
  let changed = false;
  if (status.date !== today) {
    status.date = today;
    status.statusId = "";
    status.nextAt = 0;
    changed = true;
  }
  const statusPool = atmosphereCard("status");
  const now = Date.now();
  if (!status.statusId || !status.nextAt || now >= status.nextAt) {
    if (statusPool.length) {
      const others = statusPool.filter((card) => card.id !== status.statusId);
      status.statusId = pick(others.length ? others : statusPool).id;
    }
    status.updatedAt = now;
    status.nextAt = now + randInt(16, 64) * 60000;
    changed = true;
  }
  if (changed) saveState();
  const current = S.cards.cards.find((card) => card.id === status.statusId);
  return { status: current?.text || "" };
}

function partnerStatusLineHTML() {
  const info = partnerStatusInfo();
  return info.status ? `<span class="status-word">${escapeHTML(info.status)}</span>` : "";
}

function refreshChatStatusLine() {
  const line = $("#chatStatusLine");
  if (line) line.innerHTML = partnerStatusLineHTML();
}

function renderChatApp() {
  const partnerName = S.profile.partnerName || "他";
  const nameVisible = S.appearance.showPartnerName;
  const avatarVisible = S.appearance.showPartnerAvatar;
  const bubbleClass = `bubble-style-${S.appearance.bubbleStyle || "paper"}`;
  const customBubble = S.appearance.bubbleCustom
    ? `--bubble-me:${S.appearance.bubbleMe};--bubble-me-ink:${contrastInk(S.appearance.bubbleMe)};--bubble-them:${S.appearance.bubbleThem};--bubble-them-ink:${contrastInk(S.appearance.bubbleThem)};--bubble-them-line:${rgba(contrastInk(S.appearance.bubbleThem) === "#1b1a18" ? "#1b1a18" : "#ffffff", 0.09)};`
    : "";
  const bgStyle = S.appearance.chatBg ? `background-image:url("${escapeAttr(S.appearance.chatBg)}")` : "";

  return `
    <div class="app chat-app ${bubbleClass}" style="${customBubble}">
      <header class="app-header chat-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="chat-peer" id="chatPeer" title="">
          ${avatarVisible ? `<span class="chat-peer-avatar">${avatarHTML("partner", "sm")}</span>` : `<span class="chat-peer-avatar ghost"></span>`}
          <div class="chat-peer-meta">
            <div class="chat-peer-name">${nameVisible ? escapeHTML(partnerName) : "微信"}</div>
            <div class="chat-status" id="chatStatusLine">${ui.typing ? escapeHTML(S.settings.typingText || "正在输入…") : partnerStatusLineHTML()}</div>
          </div>
        </div>
        <button class="icon-btn" id="chatMenuBtn" aria-label="对话菜单">${icon("more", 19)}</button>
      </header>

      <div class="chat-body ${S.appearance.chatBg ? "has-image" : ""}">
        <div class="chat-bg" style="${bgStyle}"></div>
        <div class="message-list" id="messageList">${messagesHTML()}</div>
      </div>

      <div class="composer-wrap">
        ${composerQuoteHTML()}
        <div class="composer" id="chatComposer">
          <button class="plus-btn" id="chatPlusBtn" aria-label="更多功能">${icon("plus", 19)}</button>
          <div class="input-shell">
            <textarea id="chatInput" rows="1" placeholder="说点什么…">${escapeHTML(ui.draft)}</textarea>
            <button class="voice-btn" id="chatVoiceBtn" aria-label="按住说话">${icon("mic", 17)}</button>
          </div>
          <button class="speak-btn ${ui.typing ? "typing" : ""}" id="chatSpeakBtn" aria-label="让对方说话">${icon("speak", 20)}</button>
          <button class="send-btn ${ui.draft.trim() ? "ready" : ""}" id="chatSendBtn" aria-label="发送">${icon("send", 18)}</button>
        </div>
      </div>
    </div>
  `;
}

function bindChatApp() {
  const list = $("#messageList");
  if (list) {
    requestAnimationFrame(() => {
      list.scrollTop = list.scrollHeight;
    });
  }

  const input = $("#chatInput");
  const sendButton = $("#chatSendBtn");
  if (input) {
    input.addEventListener("input", () => {
      ui.draft = input.value;
      input.style.height = "auto";
      input.style.height = `${Math.min(input.scrollHeight, 96)}px`;
      sendButton?.classList.toggle("ready", Boolean(input.value.trim()));
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendUserText(input.value);
      }
    });
    requestAnimationFrame(() => {
      input.style.height = "auto";
      input.style.height = `${Math.min(input.scrollHeight, 96)}px`;
    });
  }

  sendButton?.addEventListener("click", () => sendUserText(input?.value || ""));
  bindHoldToTalk($("#chatComposer") || $("#chatVoiceBtn"), "chat");
  bindVoiceBars(list, "chat");
  $("#chatSpeakBtn")?.addEventListener("click", () => triggerPartnerReply("speak"));
  $("#chatPlusBtn")?.addEventListener("click", openPlusMenu);
  $("#chatMenuBtn")?.addEventListener("click", openChatMenu);
  $("#clearQuote")?.addEventListener("click", () => {
    ui.quoteId = null;
    refreshApp("chat");
  });

  $("#messageList")?.addEventListener("click", (event) => {
    const avatar = event.target.closest(".msg-row [data-pat-hit]");
    if (avatar) {
      const now = Date.now();
      const rowId = avatar.closest(".msg-row")?.dataset.rowid || "";
      if (now - ui.lastPatTap < 360 && ui.lastPatId === rowId) {
        ui.lastPatTap = 0;
        ui.lastPatId = "";
        performPat();
      } else {
        ui.lastPatTap = now;
        ui.lastPatId = rowId;
      }
      return;
    }
    if (event.target.closest("[data-gift-msg]")) {
      openGiftMessage(event.target.closest("[data-gift-msg]").dataset.giftMsg);
      return;
    }
    if (event.target.closest("[data-test-msg]")) {
      openTestById(event.target.closest("[data-test-msg]").dataset.testMsg);
      return;
    }
    if (event.target.closest("[data-transfer-accept]")) {
      resolveTransfer(event.target.closest("[data-transfer-accept]").dataset.transferAccept, "accept");
      return;
    }
    if (event.target.closest("[data-transfer-return]")) {
      resolveTransfer(event.target.closest("[data-transfer-return]").dataset.transferReturn, "return");
      return;
    }
    const row = event.target.closest("[data-rowid]");
    if (!row) return;
    if (event.target.closest("button")) return;
    const message = S.chat.messages.find((item) => item.id === row.dataset.rowid);
    if (message) openMessageActions(message);
  });
}

function sendUserText(raw) {
  const text = String(raw || "").trim();
  if (!text) {
    // 语音已经发出去了，但对方要等你按下发送才回。
    const last = S.chat.messages[S.chat.messages.length - 1];
    if (last && last.sender === "me" && last.type === "voice") triggerPartnerReply("speak");
    return;
  }
  const quote = takeChatQuote();
  S.chat.messages.push({
    id: uid("m"),
    sender: "me",
    type: "text",
    text,
    timestamp: Date.now(),
    read: false,
    quote,
  });
  const sent = S.chat.messages[S.chat.messages.length - 1];
  maybePartnerSave("chat", sent.id, { content: sent.text, author: "me", type: "text", createdAt: sent.timestamp });
  ui.draft = "";
  ui.quoteId = null;
  saveState();
  refreshApp("chat");
  scheduleReadIgnore();
}

function scheduleReadIgnore() {
  if (S.chat.pendingReply) return false;
  const chance = clamp(Number(S.settings.readIgnoreChance) || 0, 0, 100);
  if (!S.settings.readIgnoreEnabled || Math.random() * 100 >= chance) return false;
  const min = Math.max(0, Number(S.settings.replyDelayMin) || 3);
  const max = Math.max(min, Number(S.settings.replyDelayMax) || 9);
  S.chat.pendingReply = {
    dueAt: Date.now() + randInt(min * 1000, Math.max(min * 1000 + 1200, max * 1000)),
    source: "readIgnore",
    readIgnore: true,
  };
  ui.typing = false;
  saveState();
  scheduleReplyTimer();
  refreshApp("chat");
  return true;
}

function appendPartnerMessage(message, options = {}) {
  const full = {
    id: uid("m"),
    sender: "partner",
    timestamp: Date.now(),
    read: true,
    quote: null,
    ...message,
  };
  attachPartnerMeters(full);
  S.chat.messages.push(full);
  markUserMessagesRead();
  saveState();
  refreshApp("chat");
  if (currentApp() !== "chat") addBadge("chat");
  if (options.notify !== false) notifyPartner(full);
  return full;
}

function buildCardReply(pending = {}) {
  const pool = availableCards();
  const stickers = stickerCards();
  const fallback = stickers.length ? [] : [{ text: "我在。", type: "text" }];
  const source = pool.length ? pool : fallback;
  const countMin = clamp(Number(S.settings.replyCountMin) || 1, 1, 8);
  const countMax = clamp(Number(S.settings.replyCountMax) || 3, countMin, 8);
  const requestedCount = pending.count || randInt(countMin, countMax);
  const chosen = source.length ? sample(source, Math.min(Math.max(1, requestedCount), source.length)) : [];

  let quote = null;
  if (pending.quote !== false && Math.random() * 100 < (Number(S.settings.quoteChance) || 0)) {
    const mine = S.chat.messages.filter((message) => message.sender === "me" && message.type === "text" && normalizeText(message.text)).slice(-10);
    if (mine.length) {
      const target = pick(mine);
      quote = { id: target.id, sender: "me", text: target.text };
    }
  }

  const messages = [];
  const voiceChance = clamp(Number(S.settings.voiceChance) || 0, 0, 100);
  const makeTextOrVoice = (card, text, targetQuote) => {
    if (card.type === "text" && voiceChance > 0 && Math.random() * 100 < voiceChance) {
      return { type: "voice", text, transcript: text, duration: voiceDurationForText(text), quote: targetQuote };
    }
    return { type: "text", text, quote: targetQuote };
  };
  if (S.settings.multiSentence && chosen.length > 1) {
    const text = chosen
      .map((card) => card.text.trim().replace(/[。！？!?…\s]+$/g, ""))
      .filter(Boolean)
      .join("。") + "。";
    const canVoice = chosen.every((card) => card.type === "text") && voiceChance > 0 && Math.random() * 100 < voiceChance;
    messages.push(canVoice
      ? { type: "voice", text, transcript: text, duration: voiceDurationForText(text), quote }
      : { type: "text", text, quote });
  } else {
    chosen.forEach((card, index) => {
      messages.push(makeTextOrVoice(card, card.text, index === 0 ? quote : null));
    });
  }

  if (stickers.length && Math.random() * 100 < 22) {
    const sticker = pick(stickers);
    const stickerMessage = { type: "sticker", ...stickerMessageFields(sticker), text: "", quote: null };
    if (!messages.length) messages.push(stickerMessage);
    else if (S.settings.multiSentence) messages.push(stickerMessage);
    else messages[randInt(0, messages.length - 1)] = stickerMessage;
  }
  if (!messages.length) {
    if (stickers.length) messages.push({ type: "sticker", ...stickerMessageFields(pick(stickers)), text: "", quote: null });
    else messages.push({ type: "text", text: "我在。", quote });
  }
  return messages;
}

function triggerPartnerReply(source = "speak", options = {}) {
  if (S.chat.pendingReply && !S.chat.pendingReply.readIgnore) {
    toast("对方正在输入");
    return;
  }
  if (!availableCards().length && !stickerCards().length) {
    toast("字卡库还没有可用字卡");
    return;
  }
  const min = Math.max(0, Number(S.settings.replyDelayMin) || 3);
  const max = Math.max(min, Number(S.settings.replyDelayMax) || 9);
  const delay = options.delay ?? randInt(min * 1000, max * 1000);
  S.chat.pendingReply = {
    dueAt: Date.now() + delay,
    source,
    count: options.count || null,
    quote: options.quote !== false,
    transfer: options.transfer !== false,
  };
  ui.typing = true;
  saveState();
  refreshApp("chat");
  scheduleReplyTimer();
}

function scheduleReplyTimer() {
  clearTimeout(ui.replyTimer);
  const pending = S.chat.pendingReply;
  if (!pending) {
    ui.typing = false;
    return;
  }
  const wait = Math.max(0, pending.dueAt - Date.now());
  ui.replyTimer = setTimeout(deliverPendingReply, wait);
}

async function deliverPendingReply() {
  const pending = S.chat.pendingReply;
  if (!pending) return;
  S.chat.pendingReply = null;
  saveState();

  if (pending.source === "readIgnore") {
    ui.typing = false;
    markUserMessagesRead();
    appendPartnerMessage({
      type: "note",
      text: `${S.profile.partnerName || "他"}看见你的消息了，但暂时没有回复`,
    }, { notify: false });
    scheduleProactiveChat();
    return;
  }

  if (pending.source === "questionnaire") {
    ui.typing = false;
    refreshApp("chat");
    await deliverQuestionnaireAnswer(pending.questionnaireId);
    scheduleProactiveChat();
    return;
  }

  const replies = buildCardReply(pending);
  for (let index = 0; index < replies.length; index += 1) {
    if (index > 0) {
      ui.typing = true;
      refreshApp("chat");
      await sleep(randInt(650, 1200));
    }
    ui.typing = false;
    appendPartnerMessage(replies[index]);
    await sleep(randInt(380, 700));
  }

  if (pending.transfer !== false && S.settings.transferEnabled && Math.random() * 100 < (Number(S.settings.transferChance) || 0)) {
    await sleep(randInt(550, 1000));
    const min = Math.max(0.01, Number(S.settings.transferMin) || 5.2);
    const max = Math.max(min, Number(S.settings.transferMax) || 52);
    appendPartnerMessage({
      type: "transfer",
      amount: Number(rand(min, max).toFixed(2)),
      note: pick(["给自己买点喜欢的。", "今天也要开心。", "收下。", "请你喝一杯。", "不许退回来。"]),
      status: "pending",
    });
  }

  ui.typing = false;
  refreshApp("chat");

  if (pending.source === "proactive") {
    S.chat.nextProactiveAt = nextProactiveTimestamp();
    saveState();
  }
  scheduleProactiveChat();
}

function deliverQuestionnaireAnswer(questionnaireId) {
  const question = S.chat.messages.find((message) => message.id === questionnaireId);
  if (!question || question.type !== "questionnaire") return;
  const options = (question.options || []).filter(Boolean);
  if (!options.length) return;
  let selected = [];
  if (question.multiple) {
    const count = Math.min(options.length, randInt(2, Math.min(3, options.length)));
    selected = sample(options, count);
  } else {
    selected = [pick(options)];
  }
  question.answered = true;
  const message = appendPartnerMessage({
    type: "q_answer",
    question: question.question,
    options,
    selected,
    multiple: question.multiple,
  });
  const survey = S.entertainment.surveys
    .slice()
    .reverse()
    .find((item) => item.question === question.question && !(item.selected || []).length);
  if (survey) {
    survey.selected = selected.slice();
    saveState();
  }
  return message;
}

function resolveTransfer(messageId, action) {
  const message = S.chat.messages.find((item) => item.id === messageId);
  if (!message || message.type !== "transfer" || message.sender !== "partner" || message.status !== "pending") return;
  message.status = action === "accept" ? "accepted" : "returned";
  saveState();
  refreshApp("chat");
  setTimeout(() => {
    triggerPartnerReply("transferChoice", {
      delay: randInt(1600, 3200),
      count: 1,
      quote: false,
      transfer: false,
    });
  }, 450);
}

function queuePartnerReply(source, options = {}, attempt = 0) {
  if (attempt > 40) return;
  if (S.chat.pendingReply) {
    setTimeout(() => queuePartnerReply(source, options, attempt + 1), 1500);
    return;
  }
  triggerPartnerReply(source, options);
}

function performPat() {
  const pool = atmosphereCard("pat");
  if (!pool.length) {
    toast("氛围里还没有拍一拍");
    return;
  }
  const card = pick(pool);
  appendPartnerMessage({
    sender: "me",
    type: "pat",
    text: card.text,
  }, { notify: false });
  saveState();
  refreshApp("chat");
  setTimeout(() => queuePartnerReply("pat", {
    delay: randInt(1200, 2600),
    count: 1,
    quote: false,
    transfer: false,
  }), 500);
  if (navigator.vibrate) navigator.vibrate(14);
}

function performPartnerPat() {
  const pool = atmosphereCard("pat");
  if (!pool.length) return;
  appendPartnerMessage({
    type: "pat",
    text: pick(pool).text,
  });
}

function schedulePatTimer() {
  clearTimeout(ui.patTimer);
  const chance = clamp(Number(S.settings.patChance) || 0, 0, 100);
  if (chance <= 0) {
    S.chat.nextPatAt = null;
    return;
  }
  if (!S.chat.nextPatAt) {
    S.chat.nextPatAt = Date.now() + randInt(28, 95) * 60000;
    saveState();
  }
  ui.patTimer = setTimeout(firePatTimer, Math.max(1200, S.chat.nextPatAt - Date.now()));
}

function firePatTimer() {
  const chance = clamp(Number(S.settings.patChance) || 0, 0, 100);
  if (chance <= 0) {
    S.chat.nextPatAt = null;
    saveState();
    return;
  }
  if (isQuietNow()) {
    S.chat.nextPatAt = nextQuietEnd() + randInt(5, 20) * 60000;
    saveState();
    schedulePatTimer();
    return;
  }
  if (Math.random() * 100 < chance && !S.chat.pendingReply) {
    performPartnerPat();
  }
  S.chat.nextPatAt = Date.now() + randInt(28, 95) * 60000;
  saveState();
  schedulePatTimer();
}

function memoryExists(kind, refId, by = "me") {
  return S.memories.items.some((item) => item.kind === kind && item.refId === refId && item.by === by);
}

function toggleMemory(kind, refId, data = {}, by = "me") {
  const index = S.memories.items.findIndex((item) => item.kind === kind && item.refId === refId && item.by === by);
  if (index >= 0) {
    S.memories.items.splice(index, 1);
    saveState();
    return false;
  }
  S.memories.items.push({
    id: uid("mem"),
    kind,
    refId,
    by,
    savedAt: Date.now(),
    ...data,
  });
  saveState();
  return true;
}

function maybePartnerSave(kind, refId, data = {}) {
  const chance = clamp(Number(S.settings.memoryChance) || 0, 0, 100);
  if (Math.random() * 100 >= chance) return false;
  if (memoryExists(kind, refId, "partner")) return false;
  S.memories.items.push({
    id: uid("mem"),
    kind,
    refId,
    by: "partner",
    savedAt: Date.now(),
    ...data,
  });
  saveState();
  if (currentApp() !== "memories") addBadge("memories");
  return true;
}

function openGiftMessage(messageId) {
  const message = S.chat.messages.find((item) => item.id === messageId);
  if (!message || message.type !== "gift") return;
  if (!message.opened) {
    message.opened = true;
    saveState();
    refreshApp("chat");
  }
  showSheet({
    title: message.sender === "me" ? "送出的礼物" : "收到的礼物",
    body: `
      <div class="gift-detail box-${escapeAttr(message.boxColor || "rose")}">
        ${message.giftImage ? `<div class="gift-detail-image"><img src="${escapeAttr(message.giftImage)}" alt=""></div>` : `<div class="gift-detail-image placeholder">${icon("gift", 40)}</div>`}
        <div class="gift-detail-name">${escapeHTML(message.giftName || "礼物")}</div>
        ${message.giftCategory ? `<div class="gift-detail-cat">${escapeHTML(message.giftCategory)}</div>` : ""}
        ${message.giftMessage ? `<div class="gift-detail-message">${escapeHTML(message.giftMessage)}</div>` : ""}
      </div>
    `,
    actions: `<button class="btn primary" data-sheet-close>收好</button>`,
  });
}

function openMessageActions(message, scope = "chat") {
  const time = formatFullTime(message.timestamp);
  const actions = [];
  const isVoice = message.type === "voice";
  const transcript = isVoice ? normalizeText(message.transcript || message.text) : "";

  if (isVoice) {
    actions.push(`<button class="action-item" data-action="transcript">${icon(message.transcriptVisible ? "eyeOff" : "eye", 17)}${message.transcriptVisible ? "隐藏文字" : "转文字"}</button>`);
  }
  if (scope === "chat" && (message.type === "text" || isVoice)) {
    actions.push(`<button class="action-item" data-action="quote">${icon("quote", 17)}引用回复</button>`);
    if (message.type === "text" && message.sender === "me") {
      actions.push(`<button class="action-item" data-action="card">${icon("cards", 17)}加入字卡库</button>`);
    }
  }
  const memoryText = isVoice ? (transcript || voiceQuoteText(message)) : message.text;
  if (scope === "chat" && normalizeText(memoryText)) {
    const saved = memoryExists("chat", message.id, "me");
    actions.push(`<button class="action-item" data-action="memory">${icon("album", 17)}${saved ? "取消收藏" : "收藏到回忆"}</button>`);
  }
  const deleteLabel = message.sender === "me" ? "撤回消息" : "删除消息";
  actions.push(`<button class="action-item danger" data-action="delete">${icon("trash", 17)}${deleteLabel}</button>`);

  showSheet({
    title: "消息",
    body: `
      <div class="msg-time-chip">${escapeHTML(time)}</div>
      <div class="action-list">${actions.join("")}</div>
    `,
    onMount(host) {
      host.querySelector('[data-action="transcript"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => toggleVoiceTranscript(message, scope), 80);
      });
      host.querySelector('[data-action="quote"]')?.addEventListener("click", () => {
        ui.quoteId = message.id;
        closeSheet();
        setTimeout(() => refreshApp("chat"), 60);
      });
      host.querySelector('[data-action="card"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openAddCardSheet({
          text: message.text,
          type: "text",
          onSaved: () => toast("已加入字卡库"),
        }), 120);
      });
      host.querySelector('[data-action="memory"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => {
          const saved = toggleMemory("chat", message.id, {
            content: memoryText,
            author: message.sender,
            type: message.type,
            createdAt: message.timestamp,
          }, "me");
          toast(saved ? "已收藏到回忆" : "已取消收藏");
          refreshApp("chat");
        }, 120);
      });
      host.querySelector('[data-action="delete"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => {
          showConfirm(deleteLabel, "这条消息会从对话里消失。", "确定", () => {
            if (message.type === "voice") stopVoicePlayback();
            if (scope === "deep") {
              S.homeRoom.deepChat = (S.homeRoom.deepChat || []).filter((item) => item.id !== message.id);
              saveState();
              refreshVoiceScope("deep");
            } else {
              S.chat.messages = S.chat.messages.filter((item) => item.id !== message.id);
              if (ui.quoteId === message.id) ui.quoteId = null;
              saveState();
              refreshApp("chat");
            }
            cleanupMedia().catch(() => {});
          }, true);
        }, 100);
      });
    },
  });
}

function openChatMenu() {
  showSheet({
    title: "对话",
    body: `
      <div class="action-list">
        <button class="action-item" data-action="settings">${icon("settings", 17)}聊天设置</button>
        <button class="action-item" data-action="cards">${icon("cards", 17)}字卡库</button>
        <button class="action-item danger" data-action="clear">${icon("trash", 17)}清空所有消息</button>
      </div>
    `,
    onMount(host) {
      host.querySelector('[data-action="settings"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openApp("settings"), 80);
      });
      host.querySelector('[data-action="cards"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openApp("cards"), 80);
      });
      host.querySelector('[data-action="clear"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => {
          showConfirm("清空所有消息", "对话会被全部清空，无法恢复。", "清空", () => {
            S.chat.messages = [];
            S.chat.pendingReply = null;
            ui.typing = false;
            ui.quoteId = null;
            clearTimeout(ui.replyTimer);
            saveState();
            refreshApp("chat");
            cleanupMedia().catch(() => {});
          }, true);
        }, 100);
      });
    },
  });
}

function openPlusMenu() {
  showSheet({
    title: "更多",
    body: `
      <div class="plus-menu">
        <button class="plus-item" data-plus="transfer">${icon("transfer", 23)}转账</button>
        <button class="plus-item" data-plus="cards">${icon("cards", 23)}字卡库</button>
        <button class="plus-item" data-plus="emoji">${icon("emoji", 23)}表情包</button>
        <button class="plus-item accent" data-plus="continue">${icon("continue", 23)}继续说</button>
        <button class="plus-item" data-plus="survey">${icon("survey", 23)}问卷</button>
      </div>
    `,
    onMount(host) {
      host.querySelectorAll("[data-plus]").forEach((button) => {
        button.addEventListener("click", () => {
          const action = button.dataset.plus;
          closeSheet();
          setTimeout(() => {
            if (action === "transfer") openUserTransferSheet();
            if (action === "cards") openApp("cards");
            if (action === "emoji") openEmojiPicker();
            if (action === "continue") triggerPartnerReply("speak");
            if (action === "survey") openQuestionnaireSheet();
          }, 100);
        });
      });
    },
  });
}

function openEmojiPicker() {
  const stickers = stickerCards();
  if (!stickers.length) {
    toast("还没有表情包");
    return;
  }
  showSheet({
    title: "表情包",
    body: `
      <div class="emoji-grid sticker-grid">${stickers.map((card) => `
        <button class="emoji-cell sticker-cell" data-sticker="${card.id}"><img src="${escapeAttr(cardImageSrc(card))}" alt=""></button>
      `).join("")}</div>
    `,
    onMount(host) {
      host.querySelectorAll("[data-sticker]").forEach((button) => {
        button.addEventListener("click", () => {
          const card = S.cards.cards.find((item) => item.id === button.dataset.sticker);
          closeSheet();
          if (card) setTimeout(() => sendUserSticker(card), 100);
        });
      });
    },
  });
}

function sendUserSticker(card) {
  if (!card || (!card.image && !card.mediaKey)) return;
  S.chat.messages.push({
    id: uid("m"),
    sender: "me",
    type: "sticker",
    image: card.mediaKey ? "" : cardImageSrc(card),
    mediaKey: card.mediaKey || "",
    text: "",
    timestamp: Date.now(),
    read: false,
    quote: null,
  });
  saveState();
  refreshApp("chat");
  scheduleReadIgnore();
}

function openUserTransferSheet() {
  showSheet({
    title: "转账",
    body: `
      <div class="field">
        <label class="field-label">金额</label>
        <input class="input" id="userTransferAmount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0.00">
      </div>
      <div class="field">
        <label class="field-label">备注</label>
        <input class="input" id="userTransferNote" type="text" maxlength="24" placeholder="想说的话">
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="sendUserTransfer">转过去</button>`,
    onMount(host) {
      host.querySelector("#sendUserTransfer").addEventListener("click", () => {
        const amount = Number(host.querySelector("#userTransferAmount").value);
        if (!amount || amount <= 0) {
          toast("输入一个金额");
          return;
        }
        const note = host.querySelector("#userTransferNote").value.trim();
        const message = {
          id: uid("m"),
          sender: "me",
          type: "transfer",
          amount: Number(amount.toFixed(2)),
          note,
          status: "pending",
          timestamp: Date.now(),
          read: false,
        };
        S.chat.messages.push(message);
        saveState();
        closeSheet();
        refreshApp("chat");
        setTimeout(() => {
          const target = S.chat.messages.find((item) => item.id === message.id);
          if (target) {
            target.status = "accepted";
            target.read = true;
            saveState();
            refreshApp("chat");
          }
          triggerPartnerReply("transferChoice", {
            delay: randInt(1800, 3200),
            count: 1,
            quote: false,
            transfer: false,
          });
        }, 1700);
      });
    },
  });
}

function openQuestionnaireSheet() {
  let multiple = false;
  const body = `
    <div class="field">
      <label class="field-label">问题</label>
      <input class="input" id="surveyQuestion" type="text" maxlength="80" placeholder="想问对方什么？">
    </div>
    <div class="field">
      <label class="field-label">选项</label>
      <div id="surveyOptions" style="display:flex;flex-direction:column;gap:8px">
        <div class="survey-option-row"><input class="input" type="text" maxlength="40" placeholder="选项一"><button class="survey-option-remove" aria-label="删除选项">${icon("close", 13)}</button></div>
        <div class="survey-option-row"><input class="input" type="text" maxlength="40" placeholder="选项二"><button class="survey-option-remove" aria-label="删除选项">${icon("close", 13)}</button></div>
      </div>
      <button class="btn sm ghost" id="surveyAddOption" style="align-self:flex-start">${icon("plus", 14)}添加选项</button>
    </div>
    <div class="field">
      <label class="field-label">选择方式</label>
      <div class="segmented" id="surveyType">
        <button class="active" data-survey-type="single">单选</button>
        <button data-survey-type="multiple">多选</button>
      </div>
    </div>
  `;

  showSheet({
    title: "问卷",
    body,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="sendSurvey">发送</button>`,
    onMount(host) {
      const optionsContainer = host.querySelector("#surveyOptions");
      const bindRemove = (row) => {
        row.querySelector(".survey-option-remove").addEventListener("click", () => {
          if (optionsContainer.children.length <= 2) {
            toast("至少保留两个选项");
            return;
          }
          row.remove();
        });
      };
      optionsContainer.querySelectorAll(".survey-option-row").forEach(bindRemove);

      host.querySelector("#surveyAddOption").addEventListener("click", () => {
        if (optionsContainer.children.length >= 10) {
          toast("最多十个选项");
          return;
        }
        const row = document.createElement("div");
        row.className = "survey-option-row";
        row.innerHTML = `<input class="input" type="text" maxlength="40" placeholder="新的选项"><button class="survey-option-remove" aria-label="删除选项">${icon("close", 13)}</button>`;
        optionsContainer.appendChild(row);
        bindRemove(row);
        row.querySelector("input").focus();
      });

      host.querySelectorAll("[data-survey-type]").forEach((button) => {
        button.addEventListener("click", () => {
          multiple = button.dataset.surveyType === "multiple";
          host.querySelectorAll("[data-survey-type]").forEach((item) => item.classList.toggle("active", item === button));
        });
      });

      host.querySelector("#sendSurvey").addEventListener("click", () => {
        if (S.chat.pendingReply) {
          toast("等对方说完这句");
          return;
        }
        const question = host.querySelector("#surveyQuestion").value.trim();
        const options = Array.from(optionsContainer.querySelectorAll("input"))
          .map((input) => input.value.trim())
          .filter(Boolean);
        const unique = Array.from(new Set(options));
        if (!question) {
          toast("先写下问题");
          return;
        }
        if (unique.length < 2) {
          toast("至少填两个选项");
          return;
        }
        const message = {
          id: uid("m"),
          sender: "me",
          type: "questionnaire",
          question,
          options: unique.slice(0, 10),
          multiple,
          answered: false,
          timestamp: Date.now(),
          read: false,
        };
        S.chat.messages.push(message);
        S.entertainment.surveys.push({
          id: uid("survey"),
          question,
          options: unique.slice(0, 10),
          multiple,
          selected: [],
          createdAt: Date.now(),
        });
        S.chat.pendingReply = {
          dueAt: Date.now() + randInt(2600, 5200),
          source: "questionnaire",
          questionnaireId: message.id,
        };
        ui.typing = true;
        saveState();
        closeSheet();
        refreshApp("chat");
        scheduleReplyTimer();
      });
    },
  });
}

/* =========================================================
   Card library
   ========================================================= */

const CARD_TYPES = {
  text: "字卡",
  kaomoji: "颜文字",
  emoji: "emoji",
  sticker: "表情包",
  pat: "拍一拍",
  weather: "天气",
  mood: "心情",
  status: "对方状态",
  emotion: "情绪",
  intent: "交流意图",
};

const CARD_SECTIONS = {
  reply: { label: "回复库", tabs: ["text", "kaomoji", "emoji", "sticker"] },
  atmosphere: { label: "氛围", tabs: ["pat", "weather", "mood", "status", "emotion", "intent"] },
};

function cardSectionOf(type) {
  return Object.entries(CARD_SECTIONS).find(([, section]) => section.tabs.includes(type))?.[0] || "reply";
}

function ensureGroup(name, scope = "text") {
  const clean = normalizeText(name) || "未分组";
  const scopeKey = scope || "text";
  let group = S.cards.groups.find((item) => item.name === clean && (item.scope || "text") === scopeKey);
  if (group) return group;
  const scoped = S.cards.groups.filter((item) => (item.scope || "text") === scopeKey);
  const order = scoped.length ? Math.max(...scoped.map((item) => item.order || 0)) + 1 : 0;
  group = { id: uid("g"), name: clean, scope: scopeKey, blocked: false, order };
  S.cards.groups.push(group);
  return group;
}

function groupsForScope(scope) {
  const scopeKey = scope || "text";
  if (!GROUPED_CARD_TYPES.has(scopeKey)) return [];
  return S.cards.groups
    .filter((group) => (group.scope || "text") === scopeKey)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

const RATING_META = {
  like: { label: "喜欢", icon: "heart" },
  keep: { label: "可以保留", icon: "check" },
  bad: { label: "不妥", icon: "close" },
};

function normalizeRatingValue(value) {
  return value === "like" || value === "keep" || value === "bad" ? value : "";
}

function ratingBadgeHTML(value) {
  const key = normalizeRatingValue(value);
  const meta = RATING_META[key];
  if (!meta) return "";
  return `<span class="rating-badge ${key}" title="他的喜好 · ${meta.label}" aria-label="他的喜好：${meta.label}">${icon(meta.icon, 10)}</span>`;
}

function ratingLineHTML(value) {
  const key = normalizeRatingValue(value);
  const meta = RATING_META[key];
  return `<div class="rating-line"><span>他的喜好</span>${meta
    ? `<span class="rating-line-value">${ratingBadgeHTML(key)}${meta.label}</span>`
    : `<span class="rating-line-empty">还没有评价</span>`}</div>`;
}

function ratingDelayMs() {
  return randInt(1800, 4600);
}

function voiceDurationForText(text) {
  const length = String(text || "").replace(/\s+/g, "").length;
  return clamp(Math.max(1, Math.round(length / 4.2) + randInt(0, 1)), 1, 60);
}

function queueRating(item, delay = null) {
  if (!item) return;
  item.ratingDueAt = Date.now() + (Number.isFinite(delay) ? Math.max(400, delay) : ratingDelayMs());
  scheduleRatingCheck();
}

function allRatingItems() {
  const cards = Array.isArray(S?.cards?.cards) ? S.cards.cards : [];
  const whispers = Array.isArray(S?.homeRoom?.whispers) ? S.homeRoom.whispers : [];
  return cards.concat(whispers);
}

function pickPartnerRating() {
  const roll = Math.random() * 100;
  if (roll < 45) return "like";
  if (roll < 80) return "keep";
  return "bad";
}

let ratingTimer = null;

function scheduleRatingCheck() {
  clearTimeout(ratingTimer);
  ratingTimer = null;
  const pending = allRatingItems().filter((item) => Number(item?.ratingDueAt) > 0);
  if (!pending.length) return;
  const nextAt = Math.min(...pending.map((item) => Number(item.ratingDueAt)));
  const wait = Math.max(260, Math.min(60000, nextAt - Date.now()));
  ratingTimer = setTimeout(processRatingQueue, wait);
}

function processRatingQueue() {
  const now = Date.now();
  let changed = false;
  const apply = (item) => {
    if (!item || !Number(item.ratingDueAt) || item.ratingDueAt > now) return;
    item.rating = pickPartnerRating();
    item.ratedAt = now;
    item.ratingDueAt = 0;
    changed = true;
  };
  allRatingItems().forEach(apply);
  if (changed) {
    saveState();
    if (currentApp() === "cards") refreshApp("cards");
    else if (currentApp() === "homeRoom" && ui.homeRoomView === "whispers") renderApp();
  }
  scheduleRatingCheck();
}

// 旧版本存下来的卡片和密语没有评价，第一次打开时按顺序补上，不一起跳。
function seedUnratedRatings() {
  const pending = allRatingItems().filter((item) => item && !item.rating && !Number(item.ratingDueAt));
  pending.slice(0, 120).forEach((item, index) => queueRating(item, ratingDelayMs() + index * 900));
}

function requestRerating(items, message = "") {
  const list = (items || []).filter(Boolean);
  if (!list.length) return;
  list.forEach((item, index) => queueRating(item, ratingDelayMs() + index * 180));
  saveState();
  if (message) toast(message);
}

function addCardRecord({ text, type = "text", groupId, note = "", image = "", rating = "", autoRate = true }) {
  const clean = String(text || "").trim();
  if (!clean && !image) return false;
  const requested = groupId ? S.cards.groups.find((item) => item.id === groupId) : null;
  const group = GROUPED_CARD_TYPES.has(type) && requested && (requested.scope || "text") === type ? requested : null;
  const groupKey = group ? group.id : "";
  // 只把“同一分组里的同一张卡”视为重复。不同分组允许出现相同内容，
  // 否则保存时会因为别的分组已有相同文字而跳到错误的分组。
  const duplicate = S.cards.cards.some((card) => {
    if (card.type !== type) return false;
    if ((card.groupId || "") !== groupKey) return false;
    if (type === "sticker") return cardImageSrc(card) === image || (!image && normalizeText(card.text) === normalizeText(clean));
    return normalizeText(card.text) === normalizeText(clean);
  });
  if (duplicate) return false;
  const card = {
    id: uid("c"),
    groupId: group ? group.id : "",
    type,
    text: clean,
    note: String(note || "").trim(),
    image,
    mediaKey: "",
    blocked: false,
    rating: normalizeRatingValue(rating),
    ratedAt: 0,
    ratingDueAt: 0,
    order: S.cards.cards.length,
    createdAt: Date.now(),
  };
  if (type === "sticker" && image && image.startsWith("data:image/")) {
    card.mediaKey = `sticker:${card.id}`;
  }
  S.cards.cards.push(card);
  if (autoRate && !card.rating) queueRating(card);
  return card;
}

function cardItemsHTML() {
  const query = normalizeText(ui.cardSearch).toLowerCase();
  const groupMap = Object.fromEntries(S.cards.groups.map((group) => [group.id, group]));
  const groupOrder = Object.fromEntries(S.cards.groups.map((group) => [group.id, group.order || 0]));

  const scopeGroups = groupsForScope(ui.cardTab);
  const scopeGroupIds = new Set(scopeGroups.map((group) => group.id));
  let cards = ui.cardBadOnly
    ? S.cards.cards.filter((card) => card.rating === "bad")
    : S.cards.cards.filter((card) => card.type === ui.cardTab);
  if (!ui.cardBadOnly) {
    if (ui.cardGroup === "none") {
      cards = cards.filter((card) => !card.groupId || !scopeGroupIds.has(card.groupId));
    } else if (ui.cardGroup !== "all") {
      cards = cards.filter((card) => card.groupId === ui.cardGroup);
    }
  }
  if (query) {
    cards = cards.filter((card) => {
      const group = groupMap[card.groupId];
      return `${card.text} ${card.note || ""} ${group?.name || ""}`.toLowerCase().includes(query);
    });
  }

  cards.sort((a, b) => {
    if (ui.cardSort === "old") return a.createdAt - b.createdAt;
    if (ui.cardSort === "group") {
      const diff = (groupOrder[a.groupId] || 0) - (groupOrder[b.groupId] || 0);
      return diff || b.createdAt - a.createdAt;
    }
    if (ui.cardSort === "text") return a.text.localeCompare(b.text, "zh-CN");
    if (ui.cardSort === "manual") return (a.order || 0) - (b.order || 0);
    return b.createdAt - a.createdAt;
  });

  if (!cards.length) {
    return `<div class="empty">${icon("cards", 34)}<p>${query ? "没有找到" : "还没有内容"}</p></div>`;
  }

  return cards.map((card) => {
    const selected = ui.selectedCards.has(card.id);
    const group = groupMap[card.groupId];
    const isSticker = card.type === "sticker";
    return `
      <div class="card-item ${selected ? "selected" : ""} ${card.blocked ? "blocked" : ""} ${isSticker ? "is-sticker" : ""}" data-cardid="${card.id}">
        ${ui.cardSelectMode ? `<span class="card-check ${selected ? "on" : ""}">${icon("check", 12)}</span>` : ""}
        <div class="card-content">
          ${isSticker
            ? `<div class="card-sticker"><img src="${escapeAttr(cardImageSrc(card))}" alt=""></div>`
            : `<div class="card-text ${card.type === "kaomoji" ? "kao" : ""} ${["emoji", "weather", "mood"].includes(card.type) ? "emoji" : ""}">${escapeHTML(card.text)}</div>`}
          ${card.note ? `<div class="card-note">${escapeHTML(card.note)}</div>` : ""}
          <div class="card-meta">
            ${ui.cardBadOnly ? `<span class="card-type-tag">${CARD_TYPES[card.type] || ""}</span>` : ""}
            <span>${escapeHTML(group?.name || "无分组")}</span>
            <span>${formatShortDate(card.createdAt)}</span>
            ${card.blocked ? '<span class="blocked-mark">已屏蔽</span>' : ""}
          </div>
        </div>
        <div class="card-side">
          ${ratingBadgeHTML(card.rating)}
          ${ui.cardSelectMode ? "" : `<button class="card-more" data-card-more="${card.id}" aria-label="字卡操作">${icon("more", 16)}</button>`}
        </div>
      </div>
    `;
  }).join("");
}

function renderCardItemsOnly() {
  const container = $("#cardListWrap");
  if (!container) return;
  container.innerHTML = cardItemsHTML();
  updateBulkCount();
}

function updateBulkCount() {
  const count = $("#bulkCount");
  if (count) count.textContent = `已选 ${ui.selectedCards.size}`;
}

function renderCardApp() {
  const section = CARD_SECTIONS[ui.cardSection] || CARD_SECTIONS.reply;
  if (!section.tabs.includes(ui.cardTab)) ui.cardTab = section.tabs[0];
  const groups = groupsForScope(ui.cardTab);
  if (ui.cardGroup !== "all" && ui.cardGroup !== "none" && !groups.some((group) => group.id === ui.cardGroup)) ui.cardGroup = "all";
  const badCount = S.cards.cards.filter((card) => card.rating === "bad").length;
  const groupChips = [
    `<button class="chip soft ${ui.cardBadOnly ? "active" : ""} card-bad-filter" id="cardBadFilter">${icon("ban", 12)}不妥${badCount ? `<b>${badCount}</b>` : ""}</button>`,
    `<button class="chip ${ui.cardGroup === "all" && !ui.cardBadOnly ? "active" : ""}" data-group="all">全部</button>`,
    `<button class="chip ${ui.cardGroup === "none" && !ui.cardBadOnly ? "active" : ""}" data-group="none">无分组</button>`,
    ...groups.map((group) => `<button class="chip ${ui.cardGroup === group.id && !ui.cardBadOnly ? "active" : ""} ${group.blocked ? "blocked" : ""}" data-group="${group.id}">${escapeHTML(group.name)}</button>`),
  ].join("");

  return `
    <div class="app card-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main">
          <div class="app-title">字卡库</div>
        </div>
        <div class="header-actions">
          ${ui.cardSelectMode
            ? `<button class="btn sm" id="cardSelectAll">全选</button><button class="btn sm primary" id="cardDone">完成</button>`
            : `<button class="icon-btn filled" id="cardAddBtn" aria-label="添加字卡">${icon("plus", 19)}</button><button class="icon-btn" id="cardMoreBtn" aria-label="更多">${icon("more", 19)}</button>`}
        </div>
      </header>

      <div class="app-body">
        <div class="segmented card-sections">
          ${Object.entries(CARD_SECTIONS).map(([key, item]) => `
            <button class="${ui.cardSection === key ? "active" : ""}" data-card-section="${key}">${item.label}</button>
          `).join("")}
        </div>

        <div class="card-tabs">
          ${section.tabs.map((key) => `
            <button class="card-tab ${ui.cardTab === key ? "active" : ""}" data-card-tab="${key}">${CARD_TYPES[key]}</button>
          `).join("")}
        </div>

        <div class="card-tools">
          <div class="search-shell">
            ${icon("search", 15)}
            <input id="cardSearch" type="text" placeholder="搜索" value="${escapeAttr(ui.cardSearch)}">
          </div>
          <button class="icon-btn filled" id="cardSortBtn" aria-label="排序">${icon("sort", 18)}</button>
        </div>

        <div class="chip-scroll card-groups">${groupChips}</div>

        <div class="card-scroll" id="cardScroll">
          <div class="card-list ${ui.cardTab === "sticker" ? "sticker-grid-list" : ""}" id="cardListWrap">${cardItemsHTML()}</div>
        </div>

        ${ui.cardSelectMode ? `
          <div class="bulk-bar">
            <span class="bulk-count" id="bulkCount">已选 ${ui.selectedCards.size}</span>
            <button data-bulk="rerate">重新评价</button>
            <button data-bulk="move">移动</button>
            <button data-bulk="block">屏蔽</button>
            <button data-bulk="delete">删除</button>
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function bindCardApp() {
  $("#cardAddBtn")?.addEventListener("click", () => {
    if (ui.cardTab === "sticker") {
      openStickerImportSheet();
      return;
    }
    openAddCardSheet({
      type: ui.cardTab,
      groupId: ui.cardGroup !== "all" ? ui.cardGroup : undefined,
      onSaved: () => refreshApp("cards"),
    });
  });

  $("#cardMoreBtn")?.addEventListener("click", openCardMoreMenu);
  $("#cardSortBtn")?.addEventListener("click", openCardSortSheet);
  $("#cardDone")?.addEventListener("click", () => {
    ui.cardSelectMode = false;
    ui.selectedCards.clear();
    refreshApp("cards");
  });
  $("#cardSelectAll")?.addEventListener("click", () => {
    const ids = $$("[data-cardid]", $("#cardScroll")).map((el) => el.dataset.cardid);
    const allSelected = ids.length && ids.every((id) => ui.selectedCards.has(id));
    ids.forEach((id) => {
      if (allSelected) ui.selectedCards.delete(id);
      else ui.selectedCards.add(id);
    });
    renderCardItemsOnly();
    $$("[data-cardid]", $("#cardScroll")).forEach((el) => {
      el.classList.toggle("selected", ui.selectedCards.has(el.dataset.cardid));
      el.querySelector(".card-check")?.classList.toggle("on", ui.selectedCards.has(el.dataset.cardid));
    });
  });

  $("#cardSearch")?.addEventListener("input", (event) => {
    ui.cardSearch = event.target.value;
    renderCardItemsOnly();
  });

  $("#cardBadFilter")?.addEventListener("click", () => {
    ui.cardBadOnly = !ui.cardBadOnly;
    ui.selectedCards.clear();
    refreshApp("cards");
  });

  $$("[data-card-section]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.cardSection = button.dataset.cardSection;
      ui.cardTab = CARD_SECTIONS[ui.cardSection].tabs[0];
      ui.cardGroup = "all";
      ui.cardBadOnly = false;
      ui.selectedCards.clear();
      refreshApp("cards");
    });
  });

  $$("[data-card-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.cardTab = button.dataset.cardTab;
      ui.cardBadOnly = false;
      ui.selectedCards.clear();
      refreshApp("cards");
    });
  });

  $$("[data-group]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.cardGroup = button.dataset.group;
      ui.cardBadOnly = false;
      ui.selectedCards.clear();
      refreshApp("cards");
    });
  });

  $("#cardScroll")?.addEventListener("click", (event) => {
    const more = event.target.closest("[data-card-more]");
    if (more) {
      const card = S.cards.cards.find((item) => item.id === more.dataset.cardMore);
      if (card) openCardActions(card);
      return;
    }
    const item = event.target.closest("[data-cardid]");
    if (!item) return;
    if (ui.cardSelectMode) {
      const id = item.dataset.cardid;
      if (ui.selectedCards.has(id)) ui.selectedCards.delete(id);
      else ui.selectedCards.add(id);
      item.classList.toggle("selected", ui.selectedCards.has(id));
      item.querySelector(".card-check")?.classList.toggle("on", ui.selectedCards.has(id));
      updateBulkCount();
    } else {
      const card = S.cards.cards.find((entry) => entry.id === item.dataset.cardid);
      if (card) openCardActions(card);
    }
  });

  $$("[data-bulk]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.bulk;
      const ids = Array.from(ui.selectedCards);
      if (!ids.length) {
        toast("先选择字卡");
        return;
      }
      if (action === "rerate") {
        const items = S.cards.cards.filter((card) => ui.selectedCards.has(card.id));
        ui.selectedCards.clear();
        ui.cardSelectMode = false;
        requestRerating(items, `已让他重新评价 ${items.length} 张`);
        refreshApp("cards");
        return;
      }
      if (action === "move") openGroupPicker("移动字卡", (groupId) => {
        S.cards.cards.forEach((card) => {
          if (ui.selectedCards.has(card.id)) card.groupId = groupId;
        });
        ui.selectedCards.clear();
        saveState();
        refreshApp("cards");
        toast("已移动");
      }, ui.cardTab);
      if (action === "block") {
        S.cards.cards.forEach((card) => {
          if (ui.selectedCards.has(card.id)) card.blocked = true;
        });
        ui.selectedCards.clear();
        saveState();
        refreshApp("cards");
        toast("已屏蔽");
      }
      if (action === "delete") {
        showConfirm("删除字卡", `将删除 ${ids.length} 张字卡。`, "删除", () => {
          S.cards.cards = S.cards.cards.filter((card) => !ui.selectedCards.has(card.id));
          ui.selectedCards.clear();
          saveState();
          refreshApp("cards");
          cleanupMedia().catch(() => {});
        }, true);
      }
    });
  });
}

function openAddCardSheet({ text = "", type = "text", groupId, onSaved = null } = {}) {
  const section = CARD_SECTIONS[cardSectionOf(type)] || CARD_SECTIONS.reply;
  const types = section.tabs.filter((key) => key !== "sticker");
  if (!types.includes(type)) type = types[0] || "text";
  const initialGroups = groupsForScope(type);
  const preferredName = S.cards.groups.find((group) => group.id === groupId)?.name || "";
  const selectedGroup = groupId === "none"
    ? ""
    : (initialGroups.find((group) => group.id === groupId)?.id
      || initialGroups.find((group) => group.name === preferredName)?.id
      || "");
  showSheet({
    title: "添加内容",
    body: `
      <div class="segmented" id="addCardType">
        ${types.map((key) => `<button class="${type === key ? "active" : ""}" data-add-type="${key}">${CARD_TYPES[key]}</button>`).join("")}
      </div>
      <div class="field">
        <label class="field-label">内容</label>
        <textarea class="textarea" id="addCardText" placeholder="写下一句话">${escapeHTML(text)}</textarea>
      </div>
      <div class="field">
        <label class="field-label">备注（可选）</label>
        <input class="input" id="addCardNote" type="text" maxlength="30" placeholder="含义或说明">
      </div>
      <div class="field">
        <label class="field-label">分组</label>
        <select class="select" id="addCardGroup">
          <option value="" ${selectedGroup === "" ? "selected" : ""}>无分组</option>
          ${initialGroups.map((group) => `<option value="${group.id}" ${group.id === selectedGroup ? "selected" : ""}>${escapeHTML(group.name)}</option>`).join("")}
        </select>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveCard">保存</button>`,
    onMount(host) {
      let currentType = type;
      const groupSelect = host.querySelector("#addCardGroup");
      const paintGroups = (preferred = "") => {
        const groups = groupsForScope(currentType);
        const keep = groups.some((group) => group.id === preferred) ? preferred : "";
        groupSelect.innerHTML = `<option value="">无分组</option>${groups.map((group) => `<option value="${group.id}">${escapeHTML(group.name)}</option>`).join("")}`;
        groupSelect.value = keep;
      };
      paintGroups(selectedGroup);
      host.querySelectorAll("[data-add-type]").forEach((button) => {
        button.addEventListener("click", () => {
          currentType = button.dataset.addType;
          host.querySelectorAll("[data-add-type]").forEach((item) => item.classList.toggle("active", item === button));
          // 切换类型后不要沿用上一个类型的“同名分组”，避免存进错误分组。
          paintGroups("");
          const field = host.querySelector("#addCardText");
          field.placeholder = currentType === "emoji" || currentType === "weather" || currentType === "mood" ? "输入一个表情" : currentType === "kaomoji" ? "输入一段颜文字" : currentType === "pat" ? "写一个拍一拍动作" : currentType === "emotion" ? "一种情绪" : currentType === "intent" ? "此刻的交流意图" : "写下一句话";
        });
      });
      host.querySelector("#saveCard").addEventListener("click", () => {
        const value = host.querySelector("#addCardText").value.trim();
        if (!value) {
          toast("还没有内容");
          return;
        }
        const groupIdValue = groupSelect.value;
        const note = host.querySelector("#addCardNote").value.trim();
        if (!addCardRecord({ text: value, type: currentType, groupId: groupIdValue, note })) {
          toast("已经有这张字卡了");
          return;
        }
        saveState();
        closeSheet();
        if (onSaved) onSaved();
        else toast("已加入字卡库");
      });
    },
  });
}

function openStickerImportSheet() {
  const groups = groupsForScope("sticker");
  let selectedGroup = ui.cardGroup !== "all" ? ui.cardGroup : groups[0]?.id;
  let pending = [];

  showSheet({
    title: "添加表情包",
    body: `
      <div class="sticker-import">
        <button class="sticker-drop" id="stickerPick">
          ${icon("image", 26)}
          <span>从相册选择（可多选）</span>
        </button>
        <div class="sticker-preview-grid" id="stickerPreview"></div>
      </div>
      <div class="field">
        <label class="field-label">分组</label>
        <select class="select" id="stickerGroup">
          ${groups.map((group) => `<option value="${group.id}" ${group.id === selectedGroup ? "selected" : ""}>${escapeHTML(group.name)}</option>`).join("")}
        </select>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveStickers">加入</button>`,
    onMount(host) {
      const preview = host.querySelector("#stickerPreview");
      const paint = () => {
        preview.innerHTML = pending.map((item, index) => `
          <div class="sticker-preview"><img src="${escapeAttr(item)}" alt=""><button data-sticker-remove="${index}" aria-label="移除">${icon("close", 11)}</button></div>
        `).join("");
        preview.querySelectorAll("[data-sticker-remove]").forEach((button) => {
          button.addEventListener("click", () => {
            pending.splice(Number(button.dataset.stickerRemove), 1);
            paint();
          });
        });
      };
      host.querySelector("#stickerPick").addEventListener("click", () => {
        pickFiles("image/*", (files) => {
          files.forEach((file) => {
            readImageFile(file, (dataUrl) => {
              pending.push(dataUrl);
              paint();
            }, 700);
          });
        });
      });
      host.querySelector("#saveStickers").addEventListener("click", async () => {
        if (!pending.length) {
          toast("还没有选择图片");
          return;
        }
        const groupId = host.querySelector("#stickerGroup").value;
        let count = 0;
        for (let index = 0; index < pending.length; index += 1) {
          const image = pending[index];
          const card = addCardRecord({ text: `表情 ${Date.now()}-${index}`, type: "sticker", groupId, image });
          if (!card) continue;
          await stashStickerImage(card, image);
          count += 1;
        }
        saveState();
        closeSheet();
        ui.cardSection = "reply";
        ui.cardTab = "sticker";
        refreshApp("cards");
        toast(count ? `已加入 ${count} 个表情` : "这些表情已经在库里了");
      });
    },
  });
}

function openCardActions(card) {
  showSheet({
    title: "字卡",
    body: `${card.type === "sticker" && cardImageSrc(card) ? `<div class="card-sticker" style="margin-bottom:12px"><img src="${escapeAttr(cardImageSrc(card))}" alt=""></div>` : `<div class="soft-panel" style="font-size:13px;line-height:1.7;white-space:pre-wrap">${escapeHTML(card.text)}</div>`}
      ${ratingLineHTML(card.rating)}
      <div class="action-list">
        <button class="action-item" data-action="rerate">${icon("heart", 17)}让他重新评价</button>
        <button class="action-item" data-action="edit">${icon("edit", 17)}编辑</button>
        <button class="action-item" data-action="move">${icon("folder", 17)}移动到分组</button>
        ${card.groupId ? `<button class="action-item" data-action="ungroup">${icon("folder", 17)}取消分组</button>` : ""}
        <button class="action-item" data-action="up">${icon("arrowUp", 17)}向前移动</button>
        <button class="action-item" data-action="down">${icon("arrowDown", 17)}向后移动</button>
        <button class="action-item" data-action="block">${icon(card.blocked ? "eye" : "ban", 17)}${card.blocked ? "取消屏蔽" : "屏蔽这张字卡"}</button>
        <button class="action-item danger" data-action="delete">${icon("trash", 17)}删除</button>
      </div>`,
    onMount(host) {
      host.querySelector('[data-action="rerate"]')?.addEventListener("click", () => {
        requestRerating([card], "他会重新看的");
        closeSheet();
      });
      host.querySelector('[data-action="edit"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openEditCardSheet(card), 120);
      });
      host.querySelector('[data-action="move"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openGroupPicker("移动到分组", (groupId) => {
          card.groupId = groupId;
          saveState();
          refreshApp("cards");
          toast("已移动");
        }, card.type), 120);
      });
      host.querySelector('[data-action="ungroup"]')?.addEventListener("click", () => {
        card.groupId = "";
        saveState();
        closeSheet();
        setTimeout(() => refreshApp("cards"), 80);
        toast("已取消分组");
      });
      const shift = (direction) => {
        const siblings = S.cards.cards
          .filter((item) => item.type === card.type)
          .sort((a, b) => (a.order || 0) - (b.order || 0));
        const index = siblings.findIndex((item) => item.id === card.id);
        const swap = index + direction;
        if (index < 0 || swap < 0 || swap >= siblings.length) {
          closeSheet();
          return;
        }
        siblings.forEach((item, i) => { item.order = i; });
        const temp = siblings[index].order;
        siblings[index].order = siblings[swap].order;
        siblings[swap].order = temp;
        saveState();
        closeSheet();
        setTimeout(() => refreshApp("cards"), 80);
      };
      host.querySelector('[data-action="up"]')?.addEventListener("click", () => shift(-1));
      host.querySelector('[data-action="down"]')?.addEventListener("click", () => shift(1));
      host.querySelector('[data-action="block"]')?.addEventListener("click", () => {
        card.blocked = !card.blocked;
        saveState();
        closeSheet();
        setTimeout(() => refreshApp("cards"), 80);
      });
      host.querySelector('[data-action="delete"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => {
          showConfirm("删除字卡", "这张字卡会从字卡库里消失。", "删除", () => {
            S.cards.cards = S.cards.cards.filter((item) => item.id !== card.id);
            saveState();
            refreshApp("cards");
            cleanupMedia().catch(() => {});
          }, true);
        }, 100);
      });
    },
  });
}

function openEditCardSheet(card) {
  const isSticker = card.type === "sticker" && cardImageSrc(card);
  const groups = groupsForScope(card.type);
  showSheet({
    title: "编辑字卡",
    body: `
      ${isSticker ? `<div class="card-sticker" style="margin-bottom:12px"><img src="${escapeAttr(cardImageSrc(card))}" alt=""></div>` : `
        <div class="field">
          <label class="field-label">内容</label>
          <textarea class="textarea" id="editCardText">${escapeHTML(card.text)}</textarea>
        </div>
      `}
      <div class="field">
        <label class="field-label">备注（可选）</label>
        <input class="input" id="editCardNote" type="text" maxlength="30" value="${escapeAttr(card.note || "")}" placeholder="含义或说明">
      </div>
      <div class="field">
        <label class="field-label">分组</label>
        <select class="select" id="editCardGroup">
          <option value="" ${!card.groupId ? "selected" : ""}>无分组</option>
          ${groups.map((group) => `<option value="${group.id}" ${group.id === card.groupId ? "selected" : ""}>${escapeHTML(group.name)}</option>`).join("")}
        </select>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveEditCard">保存</button>`,
    onMount(host) {
      host.querySelector("#saveEditCard").addEventListener("click", () => {
        const value = isSticker ? card.text : host.querySelector("#editCardText").value.trim();
        if (!isSticker && !value) {
          toast("还没有内容");
          return;
        }
        const duplicate = S.cards.cards.some((item) => item.id !== card.id && item.type === card.type && (isSticker ? stickerImageValue(item) === stickerImageValue(card) : normalizeText(item.text) === normalizeText(value)));
        if (duplicate) {
          toast("已经有这张字卡了");
          return;
        }
        if (!isSticker) card.text = value;
        card.note = host.querySelector("#editCardNote").value.trim();
        card.groupId = host.querySelector("#editCardGroup").value;
        saveState();
        closeSheet();
        refreshApp("cards");
        toast("已保存");
      });
    },
  });
}

function openGroupPicker(title, callback, scope = ui.cardTab) {
  const groups = groupsForScope(scope);
  const scopeGroupIds = new Set(groups.map((group) => group.id));
  const ungrouped = S.cards.cards.filter((card) => card.type === scope && (!card.groupId || !scopeGroupIds.has(card.groupId))).length;
  showSheet({
    title,
    body: `<div class="action-list">
      <button class="action-item" data-group-pick="__none">${icon("folder", 17)}无分组<span class="action-meta">${ungrouped}</span></button>
      ${groups.map((group) => `
        <button class="action-item" data-group-pick="${group.id}">${icon("folder", 17)}${escapeHTML(group.name)}<span class="action-meta">${S.cards.cards.filter((card) => card.groupId === group.id).length}</span></button>
      `).join("")}
    </div>`,
    onMount(host) {
      host.querySelectorAll("[data-group-pick]").forEach((button) => {
        button.addEventListener("click", () => {
          const value = button.dataset.groupPick === "__none" ? "" : button.dataset.groupPick;
          closeSheet();
          setTimeout(() => callback(value), 100);
        });
      });
    },
  });
}

function openCardSortSheet() {
  const options = [
    ["new", "最近添加"],
    ["old", "最早添加"],
    ["group", "按分组"],
    ["text", "按内容"],
  ];
  showSheet({
    title: "排序",
    body: `<div class="action-list">${options.map(([key, label]) => `
      <button class="action-item" data-sort="${key}">${icon("sort", 17)}${label}${ui.cardSort === key ? `<span class="action-meta">${icon("check", 14)}</span>` : ""}</button>
    `).join("")}</div>`,
    onMount(host) {
      host.querySelectorAll("[data-sort]").forEach((button) => {
        button.addEventListener("click", () => {
          ui.cardSort = button.dataset.sort;
          closeSheet();
          setTimeout(() => refreshApp("cards"), 100);
        });
      });
    },
  });
}

function openCardMoreMenu() {
  showSheet({
    title: "字卡库",
    body: `<div class="action-list">
      <button class="action-item" data-action="select">${icon("select", 17)}批量管理</button>
      <button class="action-item" data-action="batch">${icon("plus", 17)}批量添加</button>
      <button class="action-item" data-action="import">${icon("upload", 17)}导入 JSON</button>
      <button class="action-item" data-action="export">${icon("download", 17)}导出 JSON</button>
      <button class="action-item" data-action="groups">${icon("folder", 17)}管理分组</button>
      <button class="action-item" data-action="dedupe">${icon("sparkle", 17)}自动去重</button>
    </div>`,
    onMount(host) {
      host.querySelector('[data-action="select"]')?.addEventListener("click", () => {
        closeSheet();
        ui.cardSelectMode = true;
        ui.selectedCards.clear();
        setTimeout(() => refreshApp("cards"), 80);
      });
      host.querySelector('[data-action="batch"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openBatchAddSheet(), 100);
      });
      host.querySelector('[data-action="import"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(importCardsFile, 100);
      });
      host.querySelector('[data-action="export"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(openCardExportSheet, 100);
      });
      host.querySelector('[data-action="groups"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(openGroupManager, 100);
      });
      host.querySelector('[data-action="dedupe"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(dedupeCards, 100);
      });
    },
  });
}

function openBatchAddSheet() {
  const section = CARD_SECTIONS[ui.cardSection] || CARD_SECTIONS.reply;
  const types = section.tabs.filter((key) => key !== "sticker");
  const initialType = types.includes(ui.cardTab) ? ui.cardTab : types[0];
  const initialGroups = groupsForScope(initialType);
  showSheet({
    title: "批量添加",
    body: `
      <div class="field">
        <label class="field-label">类型</label>
        <select class="select" id="batchType">
          ${types.map((key) => `<option value="${key}" ${initialType === key ? "selected" : ""}>${CARD_TYPES[key]}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label class="field-label">默认分组</label>
        <select class="select" id="batchGroup">
          <option value="">无分组</option>
          ${initialGroups.map((group) => `<option value="${group.id}">${escapeHTML(group.name)}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label class="field-label">内容</label>
        <textarea class="textarea tall" id="batchText" placeholder="【日常】&#10;今天也好好吃饭了吗。&#10;刚刚看到一片云。&#10;&#10;【想念】&#10;什么时候来见我？"></textarea>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveBatch">添加</button>`,
    onMount(host) {
      const typeSelect = host.querySelector("#batchType");
      const groupSelect = host.querySelector("#batchGroup");
      typeSelect.addEventListener("change", () => {
        const groups = groupsForScope(typeSelect.value);
        groupSelect.innerHTML = `<option value="">无分组</option>${groups.map((group) => `<option value="${group.id}">${escapeHTML(group.name)}</option>`).join("")}`;
      });
      host.querySelector("#saveBatch").addEventListener("click", () => {
        const text = host.querySelector("#batchText").value;
        const type = typeSelect.value;
        const defaultGroup = groupSelect.value;
        const count = parseBatchCards(text, type, defaultGroup);
        saveState();
        closeSheet();
        refreshApp("cards");
        toast(count ? `已添加 ${count} 张` : "没有新的字卡");
      });
    },
  });
}

function parseBatchCards(text, type, defaultGroupId) {
  let groupId = defaultGroupId;
  let count = 0;
  const lines = String(text || "").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const groupMatch = line.match(/^【(.+)】$/) || line.match(/^\[(.+)\]$/);
    if (groupMatch) {
      groupId = ensureGroup(groupMatch[1], type).id;
      continue;
    }
    if (addCardRecord({ text: line, type, groupId })) count += 1;
  }
  return count;
}

function cardsSnapshot(types = null) {
  const selected = Array.isArray(types) && types.length ? types : Object.keys(CARD_TYPES);
  const typeSet = new Set(selected.filter((type) => CARD_TYPES[type]));
  const groupById = new Map(S.cards.groups.map((group) => [group.id, group]));
  const cards = S.cards.cards
    .filter((card) => typeSet.has(card.type))
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map((card) => {
      const group = card.groupId ? groupById.get(card.groupId) : null;
      return {
        type: card.type,
        text: card.text || "",
        note: card.note || "",
        image: cardImageSrc(card),
        blocked: !!card.blocked,
        rating: normalizeRatingValue(card.rating),
        groupId: group ? group.id : "",
        groupName: group ? group.name : "",
      };
    });
  const usedGroupIds = new Set(cards.map((card) => card.groupId).filter(Boolean));
  const groups = S.cards.groups
    .filter((group) => usedGroupIds.has(group.id))
    .map((group) => ({
      id: group.id,
      name: group.name,
      scope: group.scope || "text",
      blocked: !!group.blocked,
      order: group.order || 0,
    }));
  return { groups, cards };
}

function exportCardsJSON(types = null) {
  const snapshot = cardsSnapshot(types);
  if (!snapshot.cards.length) {
    toast("没有可导出的字卡");
    return;
  }
  const payload = {
    format: "mengjian-cards",
    version: 1,
    exportedAt: new Date().toISOString(),
    groups: snapshot.groups,
    cards: snapshot.cards,
  };
  const names = [...new Set(snapshot.cards.map((card) => CARD_TYPES[card.type]).filter(Boolean))];
  const suffix = names.length === 1 ? names[0] : `${names.length}类`;
  downloadFile(`字卡-${suffix}-${dateKey()}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  toast("已导出");
}

function importCardSnapshot(data) {
  const cards = Array.isArray(data?.cards) ? data.cards : (Array.isArray(data) ? data : null);
  if (!cards) return -1;
  const groupMap = new Map();
  const groups = Array.isArray(data?.groups) ? data.groups : [];
  for (const group of groups) {
    if (!group || !group.name) continue;
    const scope = group.scope || "text";
    if (!GROUPED_CARD_TYPES.has(scope)) continue;
    const target = ensureGroup(group.name, scope);
    if (typeof group.blocked === "boolean") target.blocked = group.blocked;
    if (Number.isFinite(Number(group.order))) target.order = Number(group.order);
    if (group.id) groupMap.set(group.id, target.id);
  }
  let count = 0;
  for (const raw of cards) {
    if (!raw || typeof raw !== "object") continue;
    const type = CARD_TYPES[raw.type] ? raw.type : "text";
    const text = String(raw.text || "").trim();
    const image = String(raw.image || "");
    if (!text && !image) continue;
    let groupId = "";
    if (GROUPED_CARD_TYPES.has(type)) {
      if (raw.groupId && groupMap.has(raw.groupId)) groupId = groupMap.get(raw.groupId);
      else if (raw.groupName) groupId = ensureGroup(raw.groupName, type).id;
    }
    // 同一分组里已经存在的内容只更新备注/屏蔽状态，避免重复。
    const existing = S.cards.cards.find((card) => {
      if (card.type !== type) return false;
      if ((card.groupId || "") !== (groupId || "")) return false;
      if (type === "sticker") return image ? stickerImageValue(card) === image : normalizeText(card.text) === normalizeText(text);
      return normalizeText(card.text) === normalizeText(text);
    });
    if (existing) {
      if (raw.note && !existing.note) existing.note = String(raw.note).trim();
      if (typeof raw.blocked === "boolean") existing.blocked = raw.blocked;
      const importedRating = normalizeRatingValue(raw.rating);
      if (importedRating) { existing.rating = importedRating; existing.ratingDueAt = 0; }
      continue;
    }
    const importedRating = normalizeRatingValue(raw.rating);
    if (addCardRecord({
      text: text || `表情 ${Date.now()}-${count}`,
      type,
      groupId,
      note: raw.note || "",
      image,
      rating: importedRating,
      autoRate: !importedRating,
    })) count += 1;
  }
  return count;
}

function importCardsTXTText(text) {
  let type = "text";
  let groupName = "";
  let count = 0;
  const typeMap = {
    "字卡": "text",
    "表情": "emoji",
    "emoji": "emoji",
    "颜文字": "kaomoji",
    "表情包": "sticker",
    "拍一拍": "pat",
    "天气": "weather",
    "心情": "mood",
    "对方状态": "status",
    "状态": "status",
  };
  const groupIdFor = () => {
    if (groupName) return ensureGroup(groupName, type).id;
    return "";
  };
  for (const raw of String(text || "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const section = line.match(/^#\s*(字卡|表情|emoji|颜文字|表情包|拍一拍|天气|心情|对方状态|状态)$/);
    if (section) {
      type = typeMap[section[1]] || "text";
      groupName = "";
      continue;
    }
    const groupMatch = line.match(/^【(.+)】$/) || line.match(/^\[(.+)\]$/);
    if (groupMatch) {
      groupName = groupMatch[1];
      continue;
    }
    if (type === "sticker") continue;
    if (addCardRecord({ text: line, type, groupId: groupIdFor() })) count += 1;
  }
  return count;
}

function importCardsFile(after) {
  pickFile(".json,.txt,application/json,text/plain", (file) => {
    readFileText(file, async (text) => {
      const trimmed = String(text || "").trim();
      let count = -1;
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        try {
          count = importCardSnapshot(JSON.parse(trimmed));
        } catch (error) {
          count = -1;
        }
      }
      // 兼容以前导出的 TXT 文件；新导出一律使用 JSON。
      if (count < 0) count = importCardsTXTText(trimmed);
      // 导入进来的表情包先放进 IndexedDB，主状态只留引用。
      await prepareStickerMedia();
      saveState();
      refreshApp("cards");
      if (currentApp() === "homeRoom") renderApp();
      toast(count > 0 ? `已导入 ${count} 张` : "没有新的字卡");
      if (typeof after === "function") after(count);
    });
  });
}

function openCardExportSheet() {
  const types = Object.keys(CARD_TYPES);
  const initialType = types.includes(ui.cardTab) ? ui.cardTab : (types[0] || "");
  const selected = new Set(initialType ? [initialType] : []);
  showSheet({
    title: "导出 JSON",
    body: `
      <div class="field">
        <label class="field-label">选择要导出的内容</label>
        <div class="export-types">
          ${types.map((type) => `
            <label class="export-type">
              <input type="checkbox" data-export-type="${type}" ${selected.has(type) ? "checked" : ""}>
              <span>${CARD_TYPES[type]}</span>
              <b>${S.cards.cards.filter((card) => card.type === type).length}</b>
            </label>
          `).join("")}
        </div>
      </div>
      <div class="setting-note">JSON 会同时保存每张字卡所属的分组，重新导入时不会串组。</div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="doExportCards">导出所选</button>`,
    onMount(host) {
      host.querySelectorAll("[data-export-type]").forEach((input) => {
        input.addEventListener("change", () => {
          if (input.checked) selected.add(input.dataset.exportType);
          else selected.delete(input.dataset.exportType);
        });
      });
      host.querySelector("#doExportCards").addEventListener("click", () => {
        const chosen = types.filter((type) => selected.has(type));
        if (!chosen.length) {
          toast("至少选一项");
          return;
        }
        exportCardsJSON(chosen);
        closeSheet();
      });
    },
  });
}

function userWhispers() {
  return (S.homeRoom.whispers || []).filter((item) => !String(item.id || "").startsWith(DEFAULT_WHISPER_PREFIX));
}

function exportWhispersJSON() {
  const whispers = userWhispers();
  if (!whispers.length) {
    toast("还没有密语");
    return;
  }
  const usedGroupIds = new Set(whispers.map((item) => item.groupId).filter(Boolean));
  const groups = whisperGroupsSorted().filter((group) => usedGroupIds.has(group.id));
  const payload = {
    format: "mengjian-whispers",
    version: 1,
    exportedAt: new Date().toISOString(),
    groups: groups.map((group) => ({ id: group.id, name: group.name, order: group.order || 0 })),
    whispers: whispers.map((item) => ({
      id: item.id,
      text: item.text,
      groupId: item.groupId || "",
      createdAt: item.createdAt || Date.now(),
      rating: normalizeRatingValue(item.rating),
    })),
  };
  downloadFile(`密语-${dateKey()}.json`, JSON.stringify(payload, null, 2));
  toast("已导出密语");
}

function exportWhispersTXT() {
  const whispers = userWhispers();
  if (!whispers.length) {
    toast("还没有密语");
    return;
  }
  downloadFile(`密语-${dateKey()}.txt`, ["# 密语", ...whispers.map((item) => item.text)].join("\n"));
  toast("已导出密语");
}

function dedupeWhispers(silent = false) {
  const before = S.homeRoom.whispers.length;
  const seen = new Set();
  S.homeRoom.whispers = S.homeRoom.whispers.filter((item) => {
    const key = `${item.groupId || ""}::${normalizeText(item.text)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const removed = before - S.homeRoom.whispers.length;
  ui.selectedWhispers.clear();
  saveState();
  renderApp();
  if (!silent) toast(removed ? `去掉了 ${removed} 条重复密语` : "没有重复密语");
  return removed;
}

function importWhispersData(raw) {
  let source = raw;
  if (typeof raw === "string") {
    try {
      source = JSON.parse(raw);
    } catch (error) {
      return -1;
    }
  }
  const groups = Array.isArray(source?.groups) ? source.groups : [];
  const whispers = Array.isArray(source?.whispers) ? source.whispers : (Array.isArray(source) ? source : null);
  if (!whispers) return -1;
  const groupNameById = new Map();
  for (const group of groups) {
    if (!group || !group.name) continue;
    const target = ensureWhisperGroup(group.name);
    if (target && group.id) groupNameById.set(group.id, target.id);
  }
  const seen = new Set(S.homeRoom.whispers.map((item) => `${item.groupId || ""}::${normalizeText(item.text)}`));
  let count = 0;
  for (const rawWhisper of whispers) {
    const item = typeof rawWhisper === "string" ? { text: rawWhisper } : rawWhisper;
    const text = String(item?.text || "").trim();
    if (!text) continue;
    let groupId = "";
    if (item.groupId && groupNameById.has(item.groupId)) groupId = groupNameById.get(item.groupId);
    else if (typeof item.groupId === "string" && S.homeRoom.whisperGroups.some((group) => group.id === item.groupId)) groupId = item.groupId;
    else if (item.groupName) {
      const group = ensureWhisperGroup(item.groupName);
      if (group) groupId = group.id;
    }
    const key = `${groupId}::${normalizeText(text)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const importedRating = normalizeRatingValue(item.rating);
    const created = {
      id: item.id && !String(item.id).startsWith(DEFAULT_WHISPER_PREFIX) ? item.id : uid("w"),
      text,
      groupId,
      createdAt: Number(item.createdAt) || Date.now(),
      rating: importedRating,
      ratedAt: 0,
      ratingDueAt: 0,
    };
    S.homeRoom.whispers.push(created);
    if (!importedRating) queueRating(created);
    count += 1;
  }
  if (count) {
    saveState();
    renderApp();
  }
  return count;
}

function importWhispersJSON() {
  pickFile(".json,application/json", (file) => {
    readFileText(file, (text) => {
      const count = importWhispersData(text);
      toast(count > 0 ? `已导入 ${count} 条密语` : count === 0 ? "没有新的密语" : "文件无法读取");
    });
  });
}

function openWhisperBatchAddSheet() {
  const groups = whisperGroupsSorted();
  showSheet({
    title: "批量添加密语",
    body: `
      <p class="hint-text">一行一条。可以在行首写【分组名】来指定分组，例如：<br>【日常】今天也要好好吃饭。</p>
      <div class="field">
        <label class="field-label">默认分组</label>
        <select class="select" id="whisperBatchGroup">
          <option value="">无分组</option>
          ${groups.map((group) => `<option value="${group.id}">${escapeHTML(group.name)}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label class="field-label">密语内容</label>
        <textarea class="textarea" id="whisperBatchText" rows="8" placeholder="一行写一条密语"></textarea>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveWhisperBatch">添加</button>`,
    onMount(host) {
      host.querySelector("#saveWhisperBatch")?.addEventListener("click", () => {
        const raw = host.querySelector("#whisperBatchText").value;
        const defaultGroupId = host.querySelector("#whisperBatchGroup").value;
        const lines = String(raw || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
        if (!lines.length) {
          toast("还没有写");
          return;
        }
        const seen = new Set(S.homeRoom.whispers.map((item) => `${item.groupId || ""}::${normalizeText(item.text)}`));
        let count = 0;
        for (const line of lines) {
          let text = line;
          let groupId = defaultGroupId;
          const match = line.match(/^【([^】]+)】\s*(.+)$/);
          if (match) {
            const group = ensureWhisperGroup(match[1]);
            text = match[2].trim();
            if (group) groupId = group.id;
          }
          if (!text) continue;
          const key = `${groupId || ""}::${normalizeText(text)}`;
          if (seen.has(key)) continue;
          seen.add(key);
          const created = { id: uid("w"), text, groupId, createdAt: Date.now(), rating: "", ratedAt: 0, ratingDueAt: 0 };
          S.homeRoom.whispers.push(created);
          queueRating(created);
          count += 1;
        }
        saveState();
        closeSheet();
        renderApp();
        toast(count ? `已添加 ${count} 条密语` : "没有新的密语");
      });
    },
  });
}

function openWhisperMoveSheet() {
  const groups = whisperGroupsSorted();
  showSheet({
    title: "移动到分组",
    body: `
      <div class="action-list">
        <button class="action-item" data-whisper-move-group="">${icon("folder", 17)}无分组</button>
        ${groups.map((group) => `<button class="action-item" data-whisper-move-group="${group.id}">${icon("folder", 17)}${escapeHTML(group.name)}</button>`).join("")}
      </div>
    `,
    onMount(host) {
      host.querySelectorAll("[data-whisper-move-group]").forEach((button) => {
        button.addEventListener("click", () => {
          const groupId = button.dataset.whisperMoveGroup || "";
          S.homeRoom.whispers.forEach((item) => {
            if (ui.selectedWhispers.has(item.id)) item.groupId = groupId;
          });
          ui.selectedWhispers.clear();
          ui.whisperSelectMode = false;
          closeSheet();
          dedupeWhispers(true);
          toast("已移动");
        });
      });
    },
  });
}

function openWhisperGroupManager() {
  const groups = whisperGroupsSorted();
  showSheet({
    title: "密语分组",
    body: `
      <div class="soft-panel" style="padding:4px 12px">
        ${groups.length ? groups.map((group) => `
          <div class="group-row">
            <div class="group-row-main">
              <div class="group-row-name">${escapeHTML(group.name)}</div>
              <div class="group-row-count">${S.homeRoom.whispers.filter((item) => item.groupId === group.id).length}</div>
            </div>
            <div class="group-row-actions">
              <button data-whisper-group-rename="${group.id}" aria-label="重命名">${icon("edit", 15)}</button>
              <button data-whisper-group-delete="${group.id}" aria-label="删除">${icon("trash", 15)}</button>
            </div>
          </div>
        `).join("") : `<div class="empty" style="min-height:90px"><p>还没有分组</p></div>`}
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>关闭</button><button class="btn primary" id="whisperGroupAdd">${icon("plus", 15)}新建分组</button>`,
    onMount(host) {
      host.querySelector("#whisperGroupAdd")?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openWhisperGroupNameSheet(), 120);
      });
      host.querySelectorAll("[data-whisper-group-rename]").forEach((button) => {
        button.addEventListener("click", () => {
          const group = S.homeRoom.whisperGroups.find((item) => item.id === button.dataset.whisperGroupRename);
          if (!group) return;
          closeSheet();
          setTimeout(() => openWhisperGroupNameSheet(group), 120);
        });
      });
      host.querySelectorAll("[data-whisper-group-delete]").forEach((button) => {
        button.addEventListener("click", () => {
          const group = S.homeRoom.whisperGroups.find((item) => item.id === button.dataset.whisperGroupDelete);
          if (!group) return;
          closeSheet();
          setTimeout(() => {
            showConfirm("删除分组", `分组里的密语会移到未分组，不会被删除。`, "删除", () => {
              S.homeRoom.whispers.forEach((item) => {
                if (item.groupId === group.id) item.groupId = "";
              });
              S.homeRoom.whisperGroups = S.homeRoom.whisperGroups.filter((item) => item.id !== group.id);
              if (ui.whisperGroup === group.id) ui.whisperGroup = "all";
              saveState();
              renderApp();
              toast("已删除分组");
            });
          }, 100);
        });
      });
    },
  });
}

function openWhisperGroupNameSheet(group = null) {
  showSheet({
    title: group ? "重命名分组" : "新建分组",
    body: `
      <div class="field">
        <label class="field-label">分组名称</label>
        <input class="input" id="whisperGroupName" type="text" maxlength="16" value="${group ? escapeAttr(group.name) : ""}" placeholder="比如：日常、想念">
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveWhisperGroup">保存</button>`,
    onMount(host) {
      host.querySelector("#saveWhisperGroup")?.addEventListener("click", () => {
        const name = host.querySelector("#whisperGroupName").value.trim();
        if (!name) {
          toast("还没有写名字");
          return;
        }
        const existing = S.homeRoom.whisperGroups.find((item) => item.name === name && item.id !== group?.id);
        if (existing) {
          if (!group) {
            toast("已经有这个分组了");
            return;
          }
          // 改名撞上已有分组时合并过去，避免出现两个同名分组。
          S.homeRoom.whispers.forEach((item) => {
            if (item.groupId === group.id) item.groupId = existing.id;
          });
          S.homeRoom.whisperGroups = S.homeRoom.whisperGroups.filter((item) => item.id !== group.id);
          if (ui.whisperGroup === group.id) ui.whisperGroup = existing.id;
        } else if (group) {
          group.name = name;
        } else {
          ensureWhisperGroup(name);
        }
        saveState();
        closeSheet();
        renderApp();
        dedupeWhispers(true);
        toast("已保存");
      });
    },
  });
}

function openWhisperManagerSheet() {
  showSheet({
    title: "密语管理",
    body: `
      <div class="action-list">
        <button class="action-item" data-whisper-manage="select">${icon("check", 17)}批量管理</button>
        <button class="action-item" data-whisper-manage="batch">${icon("plus", 17)}批量添加</button>
        <button class="action-item" data-whisper-manage="groups">${icon("folder", 17)}分组管理</button>
        <button class="action-item" data-whisper-manage="import">${icon("upload", 17)}导入 JSON</button>
        <button class="action-item" data-whisper-manage="export">${icon("download", 17)}导出 JSON</button>
        <button class="action-item" data-whisper-manage="dedupe">${icon("cards", 17)}合并重复</button>
      </div>
    `,
    onMount(host) {
      host.querySelectorAll("[data-whisper-manage]").forEach((button) => {
        button.addEventListener("click", () => {
          const action = button.dataset.whisperManage;
          closeSheet();
          setTimeout(() => {
            if (action === "select") {
              ui.whisperSelectMode = true;
              ui.selectedWhispers.clear();
              renderApp();
            } else if (action === "batch") openWhisperBatchAddSheet();
            else if (action === "groups") openWhisperGroupManager();
            else if (action === "import") importWhispersJSON();
            else if (action === "export") exportWhispersJSON();
            else if (action === "dedupe") dedupeWhispers();
          }, 100);
        });
      });
    },
  });
}

function dedupeCards() {
  const seen = new Set();
  const before = S.cards.cards.length;
  S.cards.cards = S.cards.cards.filter((card) => {
    const groupKey = card.groupId || "";
    const key = card.type === "sticker" ? `sticker::${groupKey}::${stickerImageValue(card)}` : `${card.type}::${groupKey}::${normalizeText(card.text)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const removed = before - S.cards.cards.length;
  saveState();
  refreshApp("cards");
  cleanupMedia().catch(() => {});
  toast(removed ? `去掉了 ${removed} 张重复字卡` : "没有重复字卡");
}

function openGroupManager() {
  const scope = ui.cardTab;
  const groups = groupsForScope(scope);
  const grouped = GROUPED_CARD_TYPES.has(scope);
  showSheet({
    title: `${CARD_TYPES[scope] || ""}分组`,
    body: `
      <div class="soft-panel" style="padding:4px 12px">
        ${!grouped ? '<div class="empty" style="min-height:90px"><p>这个板块的字卡全部使用无分组</p></div>' : ""}
        ${grouped && groups.length ? groups.map((group, index) => `
          <div class="group-row">
            <div class="group-row-main">
              <div class="group-row-name">${escapeHTML(group.name)}</div>
              <div class="group-row-count">${S.cards.cards.filter((card) => card.groupId === group.id).length}</div>
            </div>
            <div class="group-row-actions">
              <button data-group-up="${group.id}" ${index === 0 ? "disabled" : ""} aria-label="上移">${icon("arrowUp", 15)}</button>
              <button data-group-down="${group.id}" ${index === groups.length - 1 ? "disabled" : ""} aria-label="下移">${icon("arrowDown", 15)}</button>
              <button data-group-rename="${group.id}" aria-label="重命名">${icon("edit", 15)}</button>
              <button class="${group.blocked ? "blocked" : ""}" data-group-block="${group.id}" aria-label="屏蔽">${icon(group.blocked ? "eye" : "ban", 15)}</button>
              <button data-group-delete="${group.id}" aria-label="删除">${icon("trash", 15)}</button>
            </div>
          </div>
        `).join("") : (grouped ? '<div class="empty" style="min-height:90px"><p>还没有分组</p></div>' : "")}
      </div>
      ${grouped ? `
        <div class="schedule-add" style="margin-top:4px">
          <input class="input" id="newGroupName" type="text" maxlength="16" placeholder="新的分组">
          <button class="btn sm primary" id="addGroupBtn">添加</button>
        </div>
      ` : ""}
    `,
    onMount(host) {
      host.querySelector("#addGroupBtn")?.addEventListener("click", () => {
        const input = host.querySelector("#newGroupName");
        const name = input.value.trim();
        if (!name) return;
        if (groupsForScope(scope).some((group) => group.name === name)) {
          toast("分组已存在");
          return;
        }
        ensureGroup(name, scope);
        saveState();
        refreshApp("cards");
        openGroupManager();
      });

      host.querySelectorAll("[data-group-block]").forEach((button) => {
        button.addEventListener("click", () => {
          const group = S.cards.groups.find((item) => item.id === button.dataset.groupBlock);
          if (!group) return;
          group.blocked = !group.blocked;
          saveState();
          refreshApp("cards");
          openGroupManager();
        });
      });

      host.querySelectorAll("[data-group-rename]").forEach((button) => {
        button.addEventListener("click", () => {
          const group = S.cards.groups.find((item) => item.id === button.dataset.groupRename);
          if (!group) return;
          openGroupRename(group);
        });
      });

      host.querySelectorAll("[data-group-delete]").forEach((button) => {
        button.addEventListener("click", () => {
          const group = S.cards.groups.find((item) => item.id === button.dataset.groupDelete);
          if (!group) return;
          showConfirm("删除分组", "分组和里面的字卡会一起消失。", "删除", () => {
            S.cards.groups = S.cards.groups.filter((item) => item.id !== group.id);
            S.cards.cards = S.cards.cards.filter((card) => card.groupId !== group.id);
            saveState();
            refreshApp("cards");
            openGroupManager();
          }, true);
        });
      });

      host.querySelectorAll("[data-group-up], [data-group-down]").forEach((button) => {
        button.addEventListener("click", () => {
          const id = button.dataset.groupUp || button.dataset.groupDown;
          const direction = button.dataset.groupUp ? -1 : 1;
          const ordered = groupsForScope(scope);
          const index = ordered.findIndex((group) => group.id === id);
          const swap = index + direction;
          if (index < 0 || swap < 0 || swap >= ordered.length) return;
          const current = ordered[index];
          const target = ordered[swap];
          const temp = current.order;
          current.order = target.order;
          target.order = temp;
          saveState();
          refreshApp("cards");
          openGroupManager();
        });
      });
    },
  });
}

function openGroupRename(group) {
  showSheet({
    title: "重命名",
    body: `<div class="field"><label class="field-label">分组名称</label><input class="input" id="renameGroupInput" type="text" maxlength="16" value="${escapeAttr(group.name)}"></div>`,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="renameGroupBtn">保存</button>`,
    onMount(host) {
      host.querySelector("#renameGroupBtn").addEventListener("click", () => {
        const name = host.querySelector("#renameGroupInput").value.trim();
        if (!name) return;
        if (S.cards.groups.some((item) => item.id !== group.id && (item.scope || "text") === (group.scope || "text") && item.name === name)) {
          toast("分组已存在");
          return;
        }
        group.name = name;
        saveState();
        closeSheet();
        refreshApp("cards");
        setTimeout(openGroupManager, 100);
      });
    },
  });
}

/* =========================================================
   Shared toggle
   ========================================================= */

function bindToggle(button, initial, onChange) {
  if (!button) return;
  let value = Boolean(initial);
  const paint = () => {
    button.classList.toggle("on", value);
    button.setAttribute("aria-pressed", value ? "true" : "false");
  };
  paint();
  button.addEventListener("click", () => {
    value = !value;
    paint();
    onChange(value);
  });
}

/* =========================================================
   Mail
   ========================================================= */

function renderMailApp() {
  if (ui.mailView === "compose") return renderMailCompose();
  if (ui.mailView === "read") return renderMailRead();
  return renderMailList();
}

function renderMailList() {
  const letters = S.mail.letters.slice().sort((a, b) => b.createdAt - a.createdAt);
  const unread = letters.filter((letter) => letter.sender === "partner" && !letter.read).length;
  return `
    <div class="app mail-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">邮箱</div></div>
        <div class="header-actions">
          <button class="icon-btn" id="mailSettingsBtn" aria-label="信件设置">${icon("settings", 18)}</button>
          <button class="icon-btn filled" id="mailComposeBtn" aria-label="写信">${icon("edit", 18)}</button>
        </div>
      </header>
      <div class="app-body">
        <div class="mail-intro">
          <div class="mail-intro-title">见字如面</div>
          <div class="mail-intro-sub">${unread ? `${unread} 封未读` : "纸短情长"}</div>
        </div>
        ${letters.length ? `
          <div class="mail-list">
            ${letters.map((letter) => `
              <button class="mail-card ${letter.sender === "partner" && !letter.read ? "unread" : ""}" data-letter="${letter.id}">
                <div class="mail-card-top">
                  ${letter.sender === "partner" && !letter.read ? '<i class="mail-unread-dot"></i>' : ""}
                  <span class="mail-card-from">${letter.sender === "me" ? escapeHTML(S.profile.userName || "我") : escapeHTML(S.profile.partnerName || "他")}</span>
                  <span class="mail-card-date">${formatShortDate(letter.createdAt)}</span>
                </div>
                <div class="mail-card-subject">${escapeHTML(letter.subject || "无题")}</div>
                <div class="mail-card-excerpt">${escapeHTML(letter.body)}</div>
              </button>
            `).join("")}
          </div>
        ` : `<div class="empty">${icon("mail", 34)}<p>还没有信</p></div>`}
      </div>
    </div>
  `;
}

function renderMailRead() {
  const letter = S.mail.letters.find((item) => item.id === ui.mailOpenId);
  if (!letter) {
    ui.mailView = "list";
    return renderMailList();
  }
  return `
    <div class="app mail-app">
      <header class="app-header">
        <button class="icon-btn" id="mailBack" aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">信</div></div>
        <div class="header-actions">
          <button class="icon-btn" id="mailFavBtn" aria-label="收藏信件">${icon(memoryExists("letter", letter.id, "me") ? "check" : "album", 18)}</button>
          <button class="icon-btn" id="mailReplyBtn" aria-label="回信">${icon("reply", 18)}</button>
          <button class="icon-btn" id="mailDeleteBtn" aria-label="删除信件">${icon("trash", 18)}</button>
        </div>
      </header>
      <div class="app-body">
        <div class="letter-paper">
          <div class="letter-head">
            <div class="letter-subject">${escapeHTML(letter.subject || "无题")}</div>
            <div class="letter-meta">${letter.sender === "me" ? escapeHTML(S.profile.userName || "我") : escapeHTML(S.profile.partnerName || "他")} · ${formatFullTime(letter.createdAt)}</div>
          </div>
          <div class="letter-body">${escapeHTML(letter.body)}</div>
          <div class="letter-sign">${letter.sender === "me" ? "寄出" : "来信"}</div>
        </div>
      </div>
    </div>
  `;
}

function renderMailCompose() {
  return `
    <div class="app mail-app">
      <header class="app-header">
        <button class="icon-btn" id="mailBack" aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">写信</div></div>
      </header>
      <div class="app-body mail-compose">
        <div class="field">
          <label class="field-label">主题</label>
          <input class="input" id="mailSubject" type="text" maxlength="60" value="${escapeAttr(ui.mailComposeSubject)}" placeholder="无题">
        </div>
        <div class="field">
          <label class="field-label">内容</label>
          <textarea class="textarea tall" id="mailBody" placeholder="写给 ${escapeAttr(S.profile.partnerName || "他")} 的信"></textarea>
        </div>
        <button class="btn primary wide" id="mailSendBtn">${icon("sendMail", 17)}寄出</button>
      </div>
    </div>
  `;
}

function bindMailApp() {
  if (ui.mailView === "list") {
    $("#mailComposeBtn")?.addEventListener("click", () => {
      ui.mailView = "compose";
      ui.mailComposeSubject = "";
      renderApp();
    });
    $("#mailSettingsBtn")?.addEventListener("click", openMailSettings);
    $$("[data-letter]").forEach((button) => {
      button.addEventListener("click", () => openMailLetter(button.dataset.letter));
    });
    return;
  }

  $("#mailBack")?.addEventListener("click", () => {
    ui.mailView = "list";
    ui.mailOpenId = null;
    renderApp();
  });

  if (ui.mailView === "read") {
    $("#mailFavBtn")?.addEventListener("click", () => {
      const letter = S.mail.letters.find((item) => item.id === ui.mailOpenId);
      if (!letter) return;
      const saved = toggleMemory("letter", letter.id, {
        content: letter.body,
        subject: letter.subject,
        author: letter.sender,
        createdAt: letter.createdAt,
      }, "me");
      toast(saved ? "已收藏到回忆" : "已取消收藏");
      renderApp();
    });
    $("#mailReplyBtn")?.addEventListener("click", () => {
      const letter = S.mail.letters.find((item) => item.id === ui.mailOpenId);
      ui.mailView = "compose";
      ui.mailComposeSubject = letter?.subject ? `Re: ${letter.subject}` : "回信";
      renderApp();
    });
    $("#mailDeleteBtn")?.addEventListener("click", () => {
      const letter = S.mail.letters.find((item) => item.id === ui.mailOpenId);
      if (!letter) return;
      showConfirm("删除信件", "这封信会被永久删除。", "删除", () => {
        S.mail.letters = S.mail.letters.filter((item) => item.id !== letter.id);
        S.mail.pending = S.mail.pending.filter((item) => item.letterId !== letter.id);
        saveState();
        ui.mailView = "list";
        ui.mailOpenId = null;
        renderApp();
      }, true);
    });
    return;
  }

  if (ui.mailView === "compose") {
    $("#mailSendBtn")?.addEventListener("click", () => {
      const subject = $("#mailSubject").value.trim() || "无题";
      const body = $("#mailBody").value.trim();
      if (!body) {
        toast("信还是空的");
        return;
      }
      const letter = {
        id: uid("l"),
        sender: "me",
        subject,
        body,
        createdAt: Date.now(),
        read: true,
      };
      S.mail.letters.push(letter);
      maybePartnerSave("letter", letter.id, { content: letter.body, subject: letter.subject, author: "me", createdAt: letter.createdAt });
      const settings = S.mail.settings;
      const min = Math.max(1, Number(settings.delayMin) || 1);
      const max = Math.max(min, Number(settings.delayMax) || 6);
      S.mail.pending.push({
        id: uid("mp"),
        letterId: letter.id,
        dueAt: Date.now() + randInt(min * 3600000, max * 3600000),
      });
      saveState();
      ui.mailView = "list";
      ui.mailComposeSubject = "";
      renderApp();
      scheduleMailTimers();
      toast("信已寄出");
    });
  }
}

function openMailLetter(id) {
  const letter = S.mail.letters.find((item) => item.id === id);
  if (!letter) return;
  if (letter.sender === "partner" && !letter.read) {
    letter.read = true;
    saveState();
  }
  ui.mailView = "read";
  ui.mailOpenId = id;
  renderApp();
}

function openMailSettings() {
  const settings = S.mail.settings;
  showSheet({
    title: "信件设置",
    body: `
      <div class="field">
        <label class="field-label">回信时间（小时）</label>
        <div class="range-pair">
          <input class="input" id="mailDelayMin" type="number" min="1" max="999" value="${settings.delayMin}">
          <span>至</span>
          <input class="input" id="mailDelayMax" type="number" min="1" max="999" value="${settings.delayMax}">
        </div>
      </div>
      <div class="field">
        <label class="field-label">回信条数</label>
        <div class="range-pair">
          <input class="input" id="mailCountMin" type="number" min="1" max="8" value="${settings.replyCountMin}">
          <span>至</span>
          <input class="input" id="mailCountMax" type="number" min="1" max="8" value="${settings.replyCountMax}">
        </div>
      </div>
      <div class="toggle-row">
        <div class="toggle-copy"><div class="toggle-title">主动写信</div></div>
        <button class="toggle ${settings.proactiveEnabled ? "on" : ""}" id="mailProactiveToggle"></button>
      </div>
      <div class="field" id="mailProactiveFields" style="${settings.proactiveEnabled ? "" : "opacity:.45"}">
        <label class="field-label">主动写信间隔（小时）</label>
        <div class="range-pair">
          <input class="input" id="mailProactiveMin" type="number" min="1" max="9999" value="${settings.proactiveMin}">
          <span>至</span>
          <input class="input" id="mailProactiveMax" type="number" min="1" max="9999" value="${settings.proactiveMax}">
        </div>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveMailSettings">保存</button>`,
    onMount(host) {
      let proactive = Boolean(settings.proactiveEnabled);
      const toggle = host.querySelector("#mailProactiveToggle");
      toggle.addEventListener("click", () => {
        proactive = !proactive;
        toggle.classList.toggle("on", proactive);
        host.querySelector("#mailProactiveFields").style.opacity = proactive ? "1" : ".45";
      });

      host.querySelector("#saveMailSettings").addEventListener("click", () => {
        const delayMin = clamp(Number(host.querySelector("#mailDelayMin").value) || 1, 1, 999);
        const delayMax = clamp(Number(host.querySelector("#mailDelayMax").value) || 6, delayMin, 999);
        const countMin = clamp(Number(host.querySelector("#mailCountMin").value) || 1, 1, 8);
        const countMax = clamp(Number(host.querySelector("#mailCountMax").value) || 2, countMin, 8);
        const proactiveMin = clamp(Number(host.querySelector("#mailProactiveMin").value) || 3, 1, 9999);
        const proactiveMax = clamp(Number(host.querySelector("#mailProactiveMax").value) || 12, proactiveMin, 9999);
        settings.delayMin = delayMin;
        settings.delayMax = delayMax;
        settings.replyCountMin = countMin;
        settings.replyCountMax = countMax;
        settings.proactiveEnabled = proactive;
        settings.proactiveMin = proactiveMin;
        settings.proactiveMax = proactiveMax;
        if (proactive && !S.mail.nextProactiveAt) S.mail.nextProactiveAt = nextMailProactiveTimestamp();
        if (!proactive) S.mail.nextProactiveAt = null;
        saveState();
        closeSheet();
        scheduleMailTimers();
        toast("已保存");
      });
    },
  });
}

function nextMailProactiveTimestamp() {
  const settings = S.mail.settings;
  const min = Math.max(1, Number(settings.proactiveMin) || 3);
  const max = Math.max(min, Number(settings.proactiveMax) || 12);
  return Date.now() + randInt(min * 3600000, max * 3600000);
}

function scheduleMailTimers() {
  clearTimeout(ui.mailTimer);
  if (S.mail.settings.proactiveEnabled && !S.mail.nextProactiveAt) {
    S.mail.nextProactiveAt = nextMailProactiveTimestamp();
    saveState();
  }
  if (!S.mail.settings.proactiveEnabled) S.mail.nextProactiveAt = null;

  const times = [];
  if (S.mail.pending.length) times.push(Math.min(...S.mail.pending.map((item) => item.dueAt)));
  if (S.mail.settings.proactiveEnabled && S.mail.nextProactiveAt) times.push(S.mail.nextProactiveAt);
  if (!times.length) return;
  const next = Math.min(...times);
  ui.mailTimer = setTimeout(processMailTimers, Math.max(700, next - Date.now()));
}

function processMailTimers() {
  const now = Date.now();
  let changed = false;
  const due = S.mail.pending.filter((item) => item.dueAt <= now);
  if (due.length) {
    for (const pending of due) {
      const original = S.mail.letters.find((letter) => letter.id === pending.letterId);
      const reply = createMailReply(original);
      S.mail.letters.push(reply);
      maybePartnerSave("letter", reply.id, { content: reply.body, subject: reply.subject, author: "partner", createdAt: reply.createdAt });
      if (currentApp() !== "mail") addBadge("mail");
      changed = true;
    }
    S.mail.pending = S.mail.pending.filter((item) => item.dueAt > now);
  }

  if (S.mail.settings.proactiveEnabled && S.mail.nextProactiveAt && S.mail.nextProactiveAt <= now) {
    if (isQuietNow(now)) {
      S.mail.nextProactiveAt = nextQuietEnd(now) + randInt(5, 20) * 60000;
    } else {
      const letter = createProactiveMail();
      S.mail.letters.push(letter);
      maybePartnerSave("letter", letter.id, { content: letter.body, subject: letter.subject, author: "partner", createdAt: letter.createdAt });
      if (currentApp() !== "mail") addBadge("mail");
      S.mail.nextProactiveAt = nextMailProactiveTimestamp();
      changed = true;
    }
  }

  if (!S.mail.settings.proactiveEnabled) S.mail.nextProactiveAt = null;
  saveState();
  if (changed) refreshApp("mail");
  scheduleMailTimers();
}

function createMailReply(original) {
  const settings = S.mail.settings;
  const cards = availableCards();
  const min = clamp(Number(settings.replyCountMin) || 1, 1, 8);
  const max = clamp(Number(settings.replyCountMax) || 2, min, 8);
  const chosen = sample(cards, Math.min(randInt(min, max), cards.length));
  const body = chosen.length ? chosen.map((card) => card.text.trim()).join("\n\n") : "见字如面。";
  const letter = {
    id: uid("l"),
    sender: "partner",
    subject: original?.subject ? `回信 · ${original.subject}` : "回信",
    body,
    createdAt: Date.now(),
    read: false,
  };
  notifyPartner({ type: "text", text: `寄来一封信：${letter.subject}` });
  return letter;
}

function createProactiveMail() {
  const cards = availableCards();
  const chosen = sample(cards, Math.min(randInt(1, 2), cards.length));
  const body = chosen.length ? chosen.map((card) => card.text.trim()).join("\n\n") : "见字如面。";
  const letter = {
    id: uid("l"),
    sender: "partner",
    subject: pick(["见字如面", "今天想起你", "夜里的信", "随手写给你"]),
    body,
    createdAt: Date.now(),
    read: false,
  };
  notifyPartner({ type: "text", text: `寄来一封信：${letter.subject}` });
  return letter;
}

/* =========================================================
   Ledger
   ========================================================= */

function renderLedgerApp() {
  const transactions = S.ledger.transactions.slice().sort((a, b) => {
    if (a.date === b.date) return b.createdAt - a.createdAt;
    return a.date < b.date ? 1 : -1;
  });
  const monthPrefix = dateKey().slice(0, 7);
  const monthTransactions = transactions.filter((item) => item.date.startsWith(monthPrefix));
  const monthExpense = monthTransactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const monthIncome = monthTransactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);

  const expenseByCategory = CATEGORIES.map((category) => ({
    ...category,
    total: monthTransactions.filter((item) => item.type === "expense" && item.category === category.key).reduce((sum, item) => sum + item.amount, 0),
  })).filter((item) => item.total > 0).sort((a, b) => b.total - a.total);
  const maxCategory = expenseByCategory[0]?.total || 1;

  const groups = {};
  transactions.forEach((item) => {
    if (!groups[item.date]) groups[item.date] = [];
    groups[item.date].push(item);
  });

  return `
    <div class="app ledger-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">记账</div></div>
        <div class="header-actions"><button class="icon-btn filled" id="ledgerAddBtn" aria-label="记一笔">${icon("plus", 19)}</button></div>
      </header>
      <div class="app-body">
        <div class="balance-card">
          <button class="balance-edit" id="ledgerBalanceEdit" aria-label="调整存款">${icon("edit", 14)}</button>
          <div class="balance-label">存款</div>
          <div class="balance-amount"><small>¥</small>${formatMoney(S.ledger.balance)}</div>
          <div class="balance-foot">
            <span>本月支出 <strong>¥${formatMoney(monthExpense)}</strong></span>
            <span>收入 <strong>¥${formatMoney(monthIncome)}</strong></span>
          </div>
        </div>

        <div class="ledger-quick">
          <button id="ledgerExpenseBtn">${icon("minus", 15)}记支出</button>
          <button id="ledgerIncomeBtn">${icon("plus", 15)}记收入</button>
        </div>

        <div class="stats-card">
          <div class="stats-head">
            <div class="stats-title">本月支出</div>
            <div class="stats-total">¥${formatMoney(monthExpense)}</div>
          </div>
          ${expenseByCategory.length ? expenseByCategory.map((item) => `
            <div class="stat-row">
              <span>${item.label}</span>
              <div class="stat-track"><i style="width:${Math.max(4, (item.total / maxCategory) * 100)}%"></i></div>
              <span style="text-align:right">¥${formatMoney(item.total)}</span>
            </div>
          `).join("") : '<div class="muted" style="font-size:11px;padding:4px 0">还没有支出记录</div>'}
        </div>

        <div class="transactions">
          ${Object.keys(groups).length ? Object.entries(groups).map(([date, items]) => `
            <div class="transaction-date">${formatShortDate(parseDateKey(date).getTime())} · ${weekdayCN(parseDateKey(date))}</div>
            ${items.map((item) => {
              const category = CATEGORY_MAP[item.category] || CATEGORY_MAP.other;
              return `
                <div class="transaction-row" data-transaction="${item.id}">
                  <div class="transaction-icon">${icon(category.icon, 16)}</div>
                  <div class="transaction-main">
                    <div class="transaction-note">${escapeHTML(item.note || category.label)}</div>
                    <div class="transaction-cat">${category.label}</div>
                  </div>
                  <div class="transaction-amount ${item.type}">${item.type === "expense" ? "−" : "+"} ¥${formatMoney(item.amount)}</div>
                </div>
              `;
            }).join("")}
          `).join("") : `<div class="empty">${icon("ledger", 34)}<p>还没有记录</p></div>`}
        </div>
      </div>
    </div>
  `;
}

function bindLedgerApp() {
  $("#ledgerAddBtn")?.addEventListener("click", () => openTransactionSheet("expense"));
  $("#ledgerExpenseBtn")?.addEventListener("click", () => openTransactionSheet("expense"));
  $("#ledgerIncomeBtn")?.addEventListener("click", () => openTransactionSheet("income"));
  $("#ledgerBalanceEdit")?.addEventListener("click", openBalanceSheet);
  $$("[data-transaction]").forEach((row) => {
    row.addEventListener("click", () => {
      const transaction = S.ledger.transactions.find((item) => item.id === row.dataset.transaction);
      if (!transaction) return;
      openTransactionActions(transaction);
    });
  });
}

function openBalanceSheet() {
  showSheet({
    title: "存款",
    body: `<div class="field"><label class="field-label">当前存款</label><input class="input" id="balanceInput" type="number" step="0.01" inputmode="decimal" value="${S.ledger.balance}"></div>`,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveBalance">保存</button>`,
    onMount(host) {
      host.querySelector("#saveBalance").addEventListener("click", () => {
        const value = Number(host.querySelector("#balanceInput").value);
        if (!Number.isFinite(value)) return;
        S.ledger.balance = Number(value.toFixed(2));
        saveState();
        closeSheet();
        refreshApp("ledger");
      });
    },
  });
}

function openTransactionSheet(type = "expense") {
  let currentType = type;
  let currentCategory = "food";
  showSheet({
    title: "记一笔",
    body: `
      <div class="segmented" id="transactionType">
        <button class="${currentType === "expense" ? "active" : ""}" data-transaction-type="expense">支出</button>
        <button class="${currentType === "income" ? "active" : ""}" data-transaction-type="income">收入</button>
      </div>
      <div class="field">
        <label class="field-label">金额</label>
        <input class="input" id="transactionAmount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0.00">
      </div>
      <div class="field">
        <label class="field-label">分类</label>
        <div class="chip-row" id="transactionCategories">
          ${CATEGORIES.map((category) => `<button class="chip soft ${category.key === currentCategory ? "active" : ""}" data-category="${category.key}">${category.label}</button>`).join("")}
        </div>
      </div>
      <div class="field">
        <label class="field-label">备注</label>
        <input class="input" id="transactionNote" type="text" maxlength="40" placeholder="写点什么">
      </div>
      <div class="field">
        <label class="field-label">日期</label>
        <input class="input" id="transactionDate" type="date" value="${dateKey()}">
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveTransaction">保存</button>`,
    onMount(host) {
      host.querySelectorAll("[data-transaction-type]").forEach((button) => {
        button.addEventListener("click", () => {
          currentType = button.dataset.transactionType;
          host.querySelectorAll("[data-transaction-type]").forEach((item) => item.classList.toggle("active", item === button));
        });
      });
      host.querySelectorAll("[data-category]").forEach((button) => {
        button.addEventListener("click", () => {
          currentCategory = button.dataset.category;
          host.querySelectorAll("[data-category]").forEach((item) => item.classList.toggle("active", item === button));
        });
      });
      host.querySelector("#saveTransaction").addEventListener("click", () => {
        const amount = Number(host.querySelector("#transactionAmount").value);
        if (!amount || amount <= 0) {
          toast("输入一个金额");
          return;
        }
        const transaction = {
          id: uid("t"),
          type: currentType,
          amount: Number(amount.toFixed(2)),
          category: currentCategory,
          note: host.querySelector("#transactionNote").value.trim(),
          date: host.querySelector("#transactionDate").value || dateKey(),
          createdAt: Date.now(),
        };
        S.ledger.transactions.push(transaction);
        S.ledger.balance += currentType === "expense" ? -transaction.amount : transaction.amount;
        S.ledger.balance = Number(S.ledger.balance.toFixed(2));
        saveState();
        closeSheet();
        refreshApp("ledger");
      });
    },
  });
}

function openTransactionActions(transaction) {
  showSheet({
    title: "记录",
    body: `
      <div class="soft-panel" style="display:flex;align-items:center;justify-content:space-between">
        <span style="font-size:12px">${escapeHTML(transaction.note || (CATEGORY_MAP[transaction.category]?.label || "其他"))}</span>
        <span style="font-size:16px;font-variant-numeric:tabular-nums">${transaction.type === "expense" ? "−" : "+"} ¥${formatMoney(transaction.amount)}</span>
      </div>
      <div class="action-list">
        <button class="action-item danger" data-action="delete">${icon("trash", 17)}删除记录</button>
      </div>
    `,
    onMount(host) {
      host.querySelector('[data-action="delete"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => {
          showConfirm("删除记录", "这笔记录会从账本中移除，存款会同步还原。", "删除", () => {
            S.ledger.transactions = S.ledger.transactions.filter((item) => item.id !== transaction.id);
            S.ledger.balance += transaction.type === "expense" ? transaction.amount : -transaction.amount;
            S.ledger.balance = Number(S.ledger.balance.toFixed(2));
            saveState();
            refreshApp("ledger");
          }, true);
        }, 100);
      });
    },
  });
}

/* =========================================================
   Calendar
   ========================================================= */

function ensureCalendarEntry(key) {
  if (!S.calendar.entries[key]) {
    S.calendar.entries[key] = {
      period: false,
      schedules: [],
      mood: "",
      partnerMood: "",
    };
  }
  const entry = S.calendar.entries[key];
  if (!Array.isArray(entry.schedules)) entry.schedules = [];
  if (!entry.partnerMood) {
    const date = parseDateKey(key);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const firstKey = dateKey(new Date(S.createdAt || Date.now()));
    if (date.getTime() <= today.getTime() && key >= firstKey) {
      const pool = moodCards();
      entry.partnerMood = pool.length ? pool[hashString(key) % pool.length].id : MOODS[hashString(key) % MOODS.length].key;
    }
  }
  return entry;
}

function ensurePartnerMoods(cursor) {
  let changed = false;
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const firstKey = dateKey(new Date(S.createdAt || Date.now()));
  const days = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= days; day += 1) {
    const date = new Date(year, month, day);
    if (date.getTime() > today.getTime()) continue;
    const key = dateKey(date);
    if (key < firstKey) continue;
    const before = S.calendar.entries[key]?.partnerMood;
    ensureCalendarEntry(key);
    if (S.calendar.entries[key].partnerMood !== before) changed = true;
  }
  return changed;
}

function anniversariesOn(key) {
  const date = parseDateKey(key);
  return (S.calendar.anniversaries || []).filter((item) => {
    if (!item?.date) return false;
    const start = parseDateKey(item.date);
    if (item.yearly === false) return item.date === key;
    return start.getMonth() === date.getMonth() && start.getDate() === date.getDate();
  });
}

function periodRanges() {
  if (!Array.isArray(S.calendar.periods)) S.calendar.periods = [];
  return S.calendar.periods.filter((range) => range && typeof range.start === "string");
}

function activePeriodRange() {
  const open = periodRanges()
    .filter((range) => !range.end)
    .sort((a, b) => a.start.localeCompare(b.start));
  return open[open.length - 1] || null;
}

function keysBetween(startKey, endKey) {
  const keys = [];
  let cursor = parseDateKey(startKey);
  const end = parseDateKey(endKey);
  let guard = 0;
  while (cursor <= end && guard < 400) {
    keys.push(dateKey(cursor));
    cursor = addDays(cursor, 1);
    guard += 1;
  }
  return keys;
}

function isPeriodKey(key) {
  if (!key) return false;
  const today = dateKey();
  let hasRange = false;
  for (const range of periodRanges()) {
    if (!range.start) continue;
    hasRange = true;
    const end = range.end || today;
    if (key >= range.start && key <= end) return true;
  }
  // 只要存在经期记录，就以区间为准，避免结束后的旧标记继续显示“经期中”。
  if (hasRange) return false;
  return Boolean(S.calendar.entries[key]?.period);
}

function periodKeys() {
  const keys = new Set();
  const today = dateKey();
  let hasRange = false;
  for (const range of periodRanges()) {
    if (!range.start) continue;
    hasRange = true;
    const end = range.end || today;
    for (const key of keysBetween(range.start, end)) keys.add(key);
  }
  if (!hasRange) {
    for (const [key, entry] of Object.entries(S.calendar.entries)) {
      if (entry?.period) keys.add(key);
    }
  }
  return Array.from(keys).sort();
}

function periodStartKeys() {
  const starts = periodRanges().map((range) => range.start).filter(Boolean);
  if (starts.length) return Array.from(new Set(starts)).sort();
  const result = [];
  let previous = "";
  for (const key of periodKeys()) {
    if (!previous || key > dateKey(addDays(parseDateKey(previous), 1))) result.push(key);
    previous = key;
  }
  return result;
}

function syncPeriodFlags() {
  const covered = new Set();
  const today = dateKey();
  for (const range of periodRanges()) {
    if (!range.start) continue;
    const end = range.end || today;
    for (const key of keysBetween(range.start, end)) covered.add(key);
  }
  for (const [key, entry] of Object.entries(S.calendar.entries)) {
    if (!entry || typeof entry !== "object") continue;
    entry.period = covered.has(key);
  }
  for (const key of covered) ensureCalendarEntry(key).period = true;
}

function normalizePeriodRanges() {
  let ranges = periodRanges().map((range) => ({
    id: range.id || uid("p"),
    start: range.start,
    end: typeof range.end === "string" ? range.end : "",
  })).sort((a, b) => a.start.localeCompare(b.start));

  if (!ranges.length) {
    const legacy = Object.keys(S.calendar.entries)
      .filter((key) => S.calendar.entries[key]?.period)
      .sort();
    let current = null;
    for (const key of legacy) {
      if (current && key <= dateKey(addDays(parseDateKey(current.end), 1))) {
        current.end = key;
      } else {
        current = { id: uid("p"), start: key, end: key };
        ranges.push(current);
      }
    }
    const today = dateKey();
    if (current && current.end >= today) current.end = "";
  }

  for (const range of ranges) {
    if (range.end && range.end < range.start) range.end = range.start;
  }
  const open = ranges.filter((range) => !range.end).sort((a, b) => a.start.localeCompare(b.start));
  for (let index = 0; index < open.length - 1; index += 1) {
    open[index].end = dateKey(addDays(parseDateKey(open[index + 1].start), -1));
  }
  S.calendar.periods = ranges;
  syncPeriodFlags();
}

function predictedPeriodKeys() {
  const dates = periodStartKeys();
  if (!dates.length) return new Set();
  let cycle = 28;
  if (dates.length >= 2) {
    const intervals = [];
    for (let index = 1; index < dates.length; index += 1) {
      const gap = Math.round((parseDateKey(dates[index]) - parseDateKey(dates[index - 1])) / 86400000);
      if (gap >= 18 && gap <= 40) intervals.push(gap);
    }
    if (intervals.length) cycle = Math.round(intervals.reduce((sum, value) => sum + value, 0) / intervals.length);
  }
  let next = addDays(parseDateKey(dates[dates.length - 1]), cycle);
  const floor = addDays(new Date(), -6);
  while (next < floor) next = addDays(next, cycle);
  const keys = new Set();
  for (let index = 0; index < 5; index += 1) keys.add(dateKey(addDays(next, index)));
  return keys;
}

function todayCalendarEvents() {
  const key = dateKey();
  const entry = ensureCalendarEntry(key);
  const events = [];
  const anniversaries = anniversariesOn(key);
  anniversaries.forEach((item) => events.push(`纪念日 · ${item.title || "纪念日"}`));
  if (isPeriodKey(key)) events.push("经期");
  if (predictedPeriodKeys().has(key)) events.push("预测经期");
  (entry.schedules || []).forEach((schedule) => events.push(`日程 · ${schedule.text}`));
  return events;
}

function syncCalendarToChat(text) {
  S.chat.messages.push({
    id: uid("m"),
    sender: "me",
    type: "note",
    text,
    timestamp: Date.now(),
    read: false,
    quote: null,
  });
  saveState();
  setTimeout(() => queuePartnerReply("calendar", {
    delay: randInt(1600, 3600),
    count: 1,
    quote: false,
    transfer: false,
  }), 800);
}

function checkCalendarProactive() {
  if (!S.calendar) return;
  const key = dateKey();
  S.calendar.notified = S.calendar.notified || {};
  if (S.calendar.notified[key]) return;
  const anniversary = anniversariesOn(key).length > 0;
  const periodStart = periodStartKeys().includes(key);
  const periodEnd = periodRanges().some((range) => range.end === key);
  const period = periodStart || periodEnd;
  if (!anniversary && !period) return;
  S.calendar.notified[key] = true;
  const cards = replyCards();
  const text = anniversary
    ? pick(["今天是我们的纪念日。", "记得今天吗？我一直记得。", "纪念日快乐，明年也一起。"])
    : periodEnd
      ? pick(["这次辛苦你了。", "经期结束了，也别一下子累到。", "记下了，接下来也要好好休息。"])
      : pick(["经期开始了，这几天我在。", "记下了。热水和毯子都给你留着。", "别逞强，难受就靠过来。"]);
  S.chat.messages.push({
    id: uid("m"),
    sender: "partner",
    type: "text",
    text: !anniversary && !period && cards.length ? pick(cards).text : text,
    timestamp: Date.now(),
    read: true,
    quote: null,
  });
  saveState();
  addBadge("chat");
  notifyPartner({ type: "text", text });
}

function showDailyReminder() {
  const key = dateKey();
  if (S.reminders.lastShownDate === key) return;
  S.reminders.lastShownDate = key;
  saveState();
  const events = todayCalendarEvents();
  const entry = ensureCalendarEntry(key);
  const partnerMood = moodEmoji(entry.partnerMood);
  showSheet({
    title: "今天",
    body: `
      <div class="daily-note">
        <div class="daily-date">${new Date().getMonth() + 1}月${new Date().getDate()}日 · ${weekdayCN(new Date())}</div>
        <div class="daily-line">${partnerMood ? `${escapeHTML(S.profile.partnerName || "他")} 今天的心情 ${partnerMood}` : ""}</div>
        ${events.length ? `<div class="daily-events">${events.map((text) => `<span>${escapeHTML(text)}</span>`).join("")}</div>` : `<div class="daily-line muted">今天没有特别的事。</div>`}
      </div>
    `,
    actions: `<button class="btn primary" data-sheet-close>知道了</button>`,
  });
}

function renderCalendarApp() {
  const cursor = ui.calendarCursor;
  if (ensurePartnerMoods(cursor)) saveState();
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);
  const todayKey = dateKey();
  const predicted = predictedPeriodKeys();
  const cells = [];

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = dateKey(date);
    const outside = date.getMonth() !== month;
    const entry = S.calendar.entries[key] || {};
    const userMood = entry.mood ? moodEmoji(entry.mood) : "";
    const partnerMood = entry.partnerMood ? moodEmoji(entry.partnerMood) : "";
    const dots = [];
    if (isPeriodKey(key)) dots.push('<i class="dot-period"></i>');
    if (predicted.has(key)) dots.push('<i class="dot-predict"></i>');
    if (anniversariesOn(key).length) dots.push('<i class="dot-anniv"></i>');
    if (entry.schedules?.length) dots.push('<i class="dot-plan"></i>');
    cells.push(`
      <button class="cal-cell ${outside ? "outside" : ""} ${key === todayKey ? "today" : ""} ${predicted.has(key) ? "predicted" : ""}" data-calendar-day="${key}">
        <span class="cal-num">${date.getDate()}</span>
        <span class="cal-moods">
          ${userMood ? `<span class="cal-mood">${escapeHTML(userMood)}</span>` : ""}
          ${partnerMood ? `<span class="cal-mood partner">${escapeHTML(partnerMood)}</span>` : ""}
        </span>
        <span class="cal-dots">${dots.join("")}</span>
      </button>
    `);
  }

  const upcoming = (S.calendar.anniversaries || [])
    .map((item) => {
      const start = parseDateKey(item.date);
      let next = new Date(year, start.getMonth(), start.getDate());
      if (next < first && item.yearly !== false) next = new Date(year + 1, start.getMonth(), start.getDate());
      return { ...item, next };
    })
    .sort((a, b) => a.next - b.next)
    .slice(0, 3);

  return `
    <div class="app calendar-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">日历手账</div></div>
        <div class="header-actions">
          <button class="icon-btn" id="calendarJumpTop" aria-label="跳转年月">${icon("sort", 18)}</button>
          <button class="icon-btn" id="calendarToday" aria-label="回到今天">${icon("today", 18)}</button>
        </div>
      </header>
      <div class="app-body">
        <div class="calendar-top">
          <button class="calendar-month" id="calendarJumpBtn">${month + 1}<small>${year}</small></button>
          <div class="calendar-nav">
            <button id="calendarPrev" aria-label="上个月">${icon("chevronLeft", 16)}</button>
            <button id="calendarNext" aria-label="下个月">${icon("chevronRight", 16)}</button>
          </div>
        </div>
        <div class="calendar-weekdays">${["一", "二", "三", "四", "五", "六", "日"].map((day) => `<span>${day}</span>`).join("")}</div>
        <div class="calendar-grid">${cells.join("")}</div>
        <div class="calendar-foot">
          <span><i class="dot-period"></i>经期</span>
          <span><i class="dot-predict"></i>预测</span>
          <span><i class="dot-anniv"></i>纪念日</span>
          <span><i class="dot-plan"></i>日程</span>
        </div>
        ${upcoming.length ? `
          <div class="section">
            <div class="section-head"><div class="section-title">纪念日</div></div>
            <div class="anniversary-list">
              ${upcoming.map((item) => `
                <button class="anniversary-row" data-calendar-day="${dateKey(item.next)}">
                  <span class="anniversary-dot"></span>
                  <span class="anniversary-title">${escapeHTML(item.title || "纪念日")}</span>
                  <span class="anniversary-date">${item.next.getMonth() + 1}月${item.next.getDate()}日</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function bindCalendarApp() {
  const shiftMonth = (delta) => {
    ui.calendarCursor = new Date(ui.calendarCursor.getFullYear(), ui.calendarCursor.getMonth() + delta, 1);
    refreshApp("calendar");
  };
  $("#calendarPrev")?.addEventListener("click", () => shiftMonth(-1));
  $("#calendarNext")?.addEventListener("click", () => shiftMonth(1));
  $("#calendarToday")?.addEventListener("click", () => {
    const now = new Date();
    ui.calendarCursor = new Date(now.getFullYear(), now.getMonth(), 1);
    refreshApp("calendar");
  });
  $("#calendarJumpBtn")?.addEventListener("click", openCalendarJumpSheet);
  $("#calendarJumpTop")?.addEventListener("click", openCalendarJumpSheet);

  const grid = $(".calendar-grid");
  let swipe = null;
  grid?.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipe = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  });
  grid?.addEventListener("pointerup", (event) => {
    if (!swipe) return;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      ui.calendarSwipeAt = Date.now();
      shiftMonth(dx < 0 ? 1 : -1);
    }
  });
  grid?.addEventListener("pointercancel", () => { swipe = null; });

  $$("[data-calendar-day]").forEach((button) => {
    button.addEventListener("click", () => {
      if (Date.now() - (ui.calendarSwipeAt || 0) < 360) return;
      openDaySheet(button.dataset.calendarDay);
    });
  });
}

function openCalendarJumpSheet() {
  let year = ui.calendarCursor.getFullYear();
  const selectedMonth = ui.calendarCursor.getMonth();
  showSheet({
    title: "跳转年月",
    body: `
      <div class="jump-quick">
        <button data-jump-year-offset="-5">−5年</button>
        <button data-jump-year-offset="-1">−1年</button>
        <button data-jump-year-now="1">今年</button>
        <button data-jump-year-offset="1">+1年</button>
        <button data-jump-year-offset="5">+5年</button>
      </div>
      <div class="jump-year">
        <button id="jumpYearPrev" aria-label="上一年">${icon("chevronLeft", 16)}</button>
        <input class="jump-year-input" id="jumpYearInput" type="number" min="1900" max="2200" value="${year}" aria-label="年份">
        <button id="jumpYearNext" aria-label="下一年">${icon("chevronRight", 16)}</button>
      </div>
      <div class="jump-months" id="jumpMonths">
        ${Array.from({ length: 12 }, (_, index) => `<button class="${index === selectedMonth ? "active" : ""}" data-jump-month="${index}">${index + 1}月</button>`).join("")}
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="jumpTodayBtn">回到今天</button>`,
    onMount(host) {
      const input = host.querySelector("#jumpYearInput");
      const paint = () => {
        year = clamp(Math.round(Number(input.value) || year), 1900, 2200);
        input.value = String(year);
        host.querySelectorAll("[data-jump-month]").forEach((button) => {
          button.classList.toggle("active", Number(button.dataset.jumpMonth) === selectedMonth && year === ui.calendarCursor.getFullYear());
        });
      };
      host.querySelector("#jumpYearPrev").addEventListener("click", () => { year -= 1; paint(); });
      host.querySelector("#jumpYearNext").addEventListener("click", () => { year += 1; paint(); });
      input.addEventListener("change", paint);
      input.addEventListener("input", paint);
      host.querySelectorAll("[data-jump-year-offset]").forEach((button) => {
        button.addEventListener("click", () => {
          year += Number(button.dataset.jumpYearOffset) || 0;
          paint();
        });
      });
      host.querySelector("[data-jump-year-now]")?.addEventListener("click", () => {
        year = new Date().getFullYear();
        paint();
      });
      host.querySelectorAll("[data-jump-month]").forEach((button) => {
        button.addEventListener("click", () => {
          ui.calendarCursor = new Date(year, Number(button.dataset.jumpMonth), 1);
          closeSheet();
          setTimeout(() => refreshApp("calendar"), 80);
        });
      });
      host.querySelector("#jumpTodayBtn").addEventListener("click", () => {
        const now = new Date();
        ui.calendarCursor = new Date(now.getFullYear(), now.getMonth(), 1);
        closeSheet();
        setTimeout(() => refreshApp("calendar"), 80);
      });
    },
  });
}

function refreshCalendarViews(key) {
  saveState();
  refreshApp("calendar");
  openDaySheet(key);
}

function openDaySheet(key) {
  const entry = ensureCalendarEntry(key);
  const date = parseDateKey(key);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isPastOrToday = date.getTime() <= today.getTime();
  const partnerMood = entry.partnerMood ? moodEmoji(entry.partnerMood) : "";
  const moodPool = moodCards();
  const anniversaries = anniversariesOn(key);
  const predicted = predictedPeriodKeys().has(key);
  const activeRange = activePeriodRange();
  const inPeriod = isPeriodKey(key);
  let periodLabel = "经期开始";
  let periodHint = "第一次记录会标记经期开始。";
  if (activeRange) {
    if (key === activeRange.start) {
      periodLabel = "经期开始 · 已记录";
      periodHint = "选择后面的日期，再点一次记录经期结束。";
    } else if (key > activeRange.start) {
      periodLabel = "经期结束";
      periodHint = `这一天会作为 ${formatMonthDay(activeRange.start)} 开始的经期结束日。`;
    } else {
      periodLabel = "经期中";
      periodHint = `本次经期从 ${formatMonthDay(activeRange.start)} 开始。`;
    }
  } else if (inPeriod) {
    periodLabel = "经期";
    periodHint = "这一天已经在经期记录里。";
  }

  const moodOptions = moodPool.length
    ? moodPool.map((card) => ({ id: card.id, emoji: card.text, label: card.note || "" }))
    : MOODS.map((mood) => ({ id: mood.key, emoji: mood.emoji, label: mood.label }));

  showSheet({
    title: `${date.getMonth() + 1}月${date.getDate()}日`,
    body: `
      ${isPastOrToday ? `
        <div class="day-partner-mood">
          <span class="mood-emoji">${partnerMood || "—"}</span>
          <span>${escapeHTML(S.profile.partnerName || "他")}今天的心情</span>
        </div>
      ` : ""}
      ${predicted ? `<div class="predicted-note">预测经期 · 记得对自己温柔一点</div>` : ""}
      <div class="field">
        <label class="field-label">我的心情</label>
        <div class="mood-picker">
          <button class="mood-option ${!entry.mood ? "active" : ""}" data-mood="">
            <span class="mood-emoji">·</span><span>未记</span>
          </button>
          ${moodOptions.map((mood) => `
            <button class="mood-option ${entry.mood === mood.id ? "active" : ""}" data-mood="${escapeAttr(mood.id)}" title="${escapeAttr(mood.label)}">
              <span class="mood-emoji">${escapeHTML(mood.emoji)}</span>
            </button>
          `).join("")}
        </div>
      </div>
      <div class="day-flags single">
        <button class="flag-btn ${inPeriod || activeRange ? "active" : ""}" data-flag="period"><i></i>${periodLabel}</button>
      </div>
      <div class="period-hint">${escapeHTML(periodHint)}</div>
      <div class="field">
        <label class="field-label">纪念日</label>
        <div class="schedule-list">
          ${anniversaries.length ? anniversaries.map((item) => `
            <div class="schedule-row">
              <span>${escapeHTML(item.title || "纪念日")}${item.yearly !== false ? " · 每年" : ""}</span>
              <button data-delete-anniversary="${item.id}" aria-label="删除纪念日">${icon("close", 12)}</button>
            </div>
          `).join("") : '<div class="muted" style="font-size:11px">还没有纪念日</div>'}
        </div>
        <div class="schedule-add">
          <input class="input" id="anniversaryInput" type="text" maxlength="24" placeholder="纪念日名称">
          <button class="btn sm primary" id="addAnniversaryBtn">添加</button>
        </div>
      </div>
      <div class="field">
        <label class="field-label">日程</label>
        <div class="schedule-list" id="scheduleList">
          ${entry.schedules.length ? entry.schedules.map((schedule) => `
            <div class="schedule-row">
              <span>${escapeHTML(schedule.text)}</span>
              <button data-delete-schedule="${schedule.id}" aria-label="删除日程">${icon("close", 12)}</button>
            </div>
          `).join("") : '<div class="muted" style="font-size:11px">还没有日程</div>'}
        </div>
        <div class="schedule-add">
          <input class="input" id="scheduleInput" type="text" maxlength="40" placeholder="添加一条日程">
          <button class="btn sm primary" id="addScheduleBtn">添加</button>
        </div>
      </div>
    `,
    onMount(host) {
      host.querySelectorAll("[data-mood]").forEach((button) => {
        button.addEventListener("click", () => {
          entry.mood = button.dataset.mood;
          refreshCalendarViews(key);
        });
      });
      host.querySelectorAll("[data-flag]").forEach((button) => {
        button.addEventListener("click", () => {
          const flag = button.dataset.flag;
          if (flag !== "period") return;
          if (key > dateKey()) {
            toast("还没到这一天");
            return;
          }
          const current = activePeriodRange();
          if (current) {
            if (key <= current.start) {
              toast("经期开始已记录，请选择后面的日期结束");
              return;
            }
            current.end = key;
            syncPeriodFlags();
            syncCalendarToChat(`在日历里记下了：${formatMonthDay(key)} 经期结束。`);
            refreshCalendarViews(key);
            return;
          }
          if (isPeriodKey(key)) {
            toast("这一天已经在经期记录里");
            return;
          }
          S.calendar.periods.push({ id: uid("p"), start: key, end: "" });
          syncPeriodFlags();
          syncCalendarToChat(`在日历里记下了：${formatMonthDay(key)} 经期开始。`);
          refreshCalendarViews(key);
        });
      });
      host.querySelector("#addScheduleBtn").addEventListener("click", () => {
        const input = host.querySelector("#scheduleInput");
        const text = input.value.trim();
        if (!text) return;
        entry.schedules.push({ id: uid("s"), text });
        syncCalendarToChat(`在日历里记下了：${date.getMonth() + 1}月${date.getDate()}日 ${text}。`);
        refreshCalendarViews(key);
      });
      host.querySelector("#scheduleInput").addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          host.querySelector("#addScheduleBtn").click();
        }
      });
      host.querySelector("#addAnniversaryBtn").addEventListener("click", () => {
        const input = host.querySelector("#anniversaryInput");
        const title = input.value.trim();
        if (!title) return;
        S.calendar.anniversaries.push({ id: uid("a"), date: key, title, yearly: true });
        syncCalendarToChat(`在日历里记下了纪念日：${title}。`);
        refreshCalendarViews(key);
      });
      host.querySelector("#anniversaryInput").addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          host.querySelector("#addAnniversaryBtn").click();
        }
      });
      host.querySelectorAll("[data-delete-schedule]").forEach((button) => {
        button.addEventListener("click", () => {
          entry.schedules = entry.schedules.filter((item) => item.id !== button.dataset.deleteSchedule);
          refreshCalendarViews(key);
        });
      });
      host.querySelectorAll("[data-delete-anniversary]").forEach((button) => {
        button.addEventListener("click", () => {
          S.calendar.anniversaries = S.calendar.anniversaries.filter((item) => item.id !== button.dataset.deleteAnniversary);
          refreshCalendarViews(key);
        });
      });
    },
  });
}

/* =========================================================
   Moments
   ========================================================= */

function renderMomentsApp() {
  const posts = S.moments.posts.slice().sort((a, b) => b.createdAt - a.createdAt);
  const coverStyle = S.moments.background ? `background-image:url("${escapeAttr(S.moments.background)}")` : "";
  const name = S.profile.userName || "我";
  const showName = S.appearance.showUserName;
  const showAvatar = S.appearance.showUserAvatar;

  return `
    <div class="app moments-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">朋友圈</div></div>
        <div class="header-actions">
          <button class="icon-btn" id="momentsBgBtn" aria-label="更换封面">${icon("image", 18)}</button>
          <button class="icon-btn filled" id="momentsComposeBtn" aria-label="发朋友圈">${icon("plus", 19)}</button>
        </div>
      </header>
      <div class="app-body">
        <div class="moments-cover" style="${coverStyle}">
          <button class="moments-cover-edit" id="momentsCoverEdit" aria-label="更换封面">${icon("image", 15)}</button>
          <div class="moments-cover-info">
            ${showAvatar ? avatarHTML("me", "sm") : ""}
            <div>
              ${showName ? `<div class="moments-cover-name">${escapeHTML(name)}</div>` : ""}
              <div class="moments-cover-sub">MY MOMENTS</div>
            </div>
          </div>
        </div>
        <div class="moments-feed">
          <button class="moment-compose" id="momentsComposeBar">
            ${avatarHTML("me", "sm")}
            <span class="compose-fake">这一刻的想法…</span>
            <span class="compose-btn">${icon("edit", 15)}</span>
          </button>
          ${posts.length ? posts.map((post) => momentPostHTML(post)).join("") : `<div class="empty">${icon("moments", 34)}<p>还没有动态</p></div>`}
        </div>
      </div>
    </div>
  `;
}

function momentPostHTML(post) {
  const partnerName = S.profile.partnerName || "他";
  const userName = S.profile.userName || "我";
  const author = post.author === "partner" ? "partner" : "me";
  const authorName = author === "partner" ? partnerName : userName;
  const images = Array.isArray(post.images) ? post.images : [];
  const saved = S.memories.items.some((item) => item.kind === "moment" && item.refId === post.id && item.by === "me");
  return `
    <div class="moment-post" data-postid="${post.id}">
      ${avatarHTML(author, "sm")}
      <div class="moment-body">
        <div class="moment-name">${escapeHTML(authorName)}</div>
        ${post.content ? `<div class="moment-content">${escapeHTML(post.content)}</div>` : ""}
        ${images.length ? `<div class="moment-images count-${Math.min(images.length, 3)}">${images.map((image) => `<button class="moment-image" data-moment-image="${escapeAttr(image)}"><img src="${escapeAttr(image)}" alt=""></button>`).join("")}</div>` : ""}
        <div class="moment-time">${formatRelative(post.createdAt)}</div>
        ${post.comments?.length ? `
          <div class="moment-comments">
            ${post.comments.map((comment) => {
              const commentAuthor = comment.author === "partner" ? partnerName : userName;
              const replyTo = comment.replyTo ? `<span class="reply-to">回复 ${escapeHTML(comment.replyTo)}：</span>` : "";
              return `
                <div class="moment-comment">
                  <strong>${escapeHTML(commentAuthor)}</strong>：${replyTo}${escapeHTML(comment.text)}
                  ${comment.author === "partner" ? `<button class="comment-reply-btn" data-reply-comment="${comment.id}" data-post="${post.id}">回复</button>` : ""}
                </div>
              `;
            }).join("")}
          </div>
        ` : ""}
        <div class="moment-actions">
          <button data-comment-post="${post.id}">评论</button>
          <button data-save-moment="${post.id}">${saved ? "已收藏" : "收藏"}</button>
          <button data-delete-post="${post.id}">删除</button>
        </div>
      </div>
    </div>
  `;
}

function bindMomentsApp() {
  $("#momentsBgBtn")?.addEventListener("click", uploadMomentsBackground);
  $("#momentsCoverEdit")?.addEventListener("click", uploadMomentsBackground);
  $("#momentsComposeBtn")?.addEventListener("click", openMomentCompose);
  $("#momentsComposeBar")?.addEventListener("click", openMomentCompose);

  $$("[data-comment-post]").forEach((button) => {
    button.addEventListener("click", () => {
      const post = S.moments.posts.find((item) => item.id === button.dataset.commentPost);
      if (post) openMomentCommentSheet(post);
    });
  });

  $$("[data-reply-comment]").forEach((button) => {
    button.addEventListener("click", () => {
      const post = S.moments.posts.find((item) => item.id === button.dataset.post);
      const comment = post?.comments?.find((item) => item.id === button.dataset.replyComment);
      if (post && comment) openMomentReplySheet(post, comment);
    });
  });

  $$("[data-save-moment]").forEach((button) => {
    button.addEventListener("click", () => {
      const post = S.moments.posts.find((item) => item.id === button.dataset.saveMoment);
      if (!post) return;
      const saved = toggleMemory("moment", post.id, {
        content: post.content,
        images: (post.images || []).slice(),
        author: post.author || "me",
        createdAt: post.createdAt,
      }, "me");
      toast(saved ? "已收藏到回忆" : "已取消收藏");
      refreshApp("moments");
    });
  });

  $$("[data-delete-post]").forEach((button) => {
    button.addEventListener("click", () => {
      const post = S.moments.posts.find((item) => item.id === button.dataset.deletePost);
      if (!post) return;
      showConfirm("删除动态", "这条动态和下面的评论会一起消失。", "删除", () => {
        S.moments.posts = S.moments.posts.filter((item) => item.id !== post.id);
        S.moments.pending = S.moments.pending.filter((item) => item.postId !== post.id);
        saveState();
        refreshApp("moments");
      }, true);
    });
  });

  $$("[data-moment-image]").forEach((button) => {
    button.addEventListener("click", () => {
      showSheet({
        title: "",
        className: "image-sheet",
        body: `<div class="image-viewer"><img src="${escapeAttr(button.dataset.momentImage)}" alt=""></div>`,
      });
    });
  });
}

function uploadMomentsBackground() {
  pickFile("image/*", (file) => {
    readImageFile(file, (dataUrl) => {
      S.moments.background = dataUrl;
      saveState();
      refreshApp("moments");
      toast("封面已更换");
    }, 1400);
  });
}

function openMomentCompose() {
  let images = [];
  showSheet({
    title: "这一刻",
    body: `
      <div class="field"><label class="field-label">内容</label><textarea class="textarea tall" id="momentContent" placeholder="写下这一刻"></textarea></div>
      <div class="field">
        <label class="field-label">图片</label>
        <button class="sticker-drop" id="momentImagePick">${icon("image", 22)}<span>添加图片</span></button>
        <div class="sticker-preview-grid" id="momentImagePreview"></div>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="publishMoment">发布</button>`,
    onMount(host) {
      const preview = host.querySelector("#momentImagePreview");
      const paint = () => {
        preview.innerHTML = images.map((image, index) => `
          <div class="sticker-preview"><img src="${escapeAttr(image)}" alt=""><button data-moment-image-remove="${index}" aria-label="移除">${icon("close", 11)}</button></div>
        `).join("");
        preview.querySelectorAll("[data-moment-image-remove]").forEach((button) => {
          button.addEventListener("click", () => {
            images.splice(Number(button.dataset.momentImageRemove), 1);
            paint();
          });
        });
      };
      host.querySelector("#momentImagePick").addEventListener("click", () => {
        pickFiles("image/*", (files) => {
          files.slice(0, 9).forEach((file) => {
            readImageFile(file, (dataUrl) => {
              images.push(dataUrl);
              paint();
            }, 1200);
          });
        });
      });
      host.querySelector("#publishMoment").addEventListener("click", () => {
        const content = host.querySelector("#momentContent").value.trim();
        if (!content && !images.length) {
          toast("还没有内容");
          return;
        }
        const post = {
          id: uid("p"),
          author: "me",
          content,
          images: images.slice(),
          createdAt: Date.now(),
          comments: [],
        };
        S.moments.posts.push(post);
        maybePartnerSave("moment", post.id, {
          content: post.content,
          images: post.images.slice(),
          author: "me",
          createdAt: post.createdAt,
        });
        if (Math.random() * 100 < clamp(Number(S.settings.momentCommentChance) || 0, 0, 100)) {
          S.moments.pending.push({
            id: uid("mop"),
            postId: post.id,
            kind: "comment",
            dueAt: Date.now() + randInt(4200, 9000),
          });
        }
        saveState();
        closeSheet();
        refreshApp("moments");
        scheduleMomentTimers();
        toast("已发布");
      });
    },
  });
}

function openMomentCommentSheet(post) {
  const partnerName = S.profile.partnerName || "他";
  showSheet({
    title: post.author === "partner" ? `给${partnerName}评论` : "评论",
    body: `
      ${post.content ? `<div class="soft-panel" style="font-size:11px;line-height:1.6;color:var(--muted)">${escapeHTML(post.content)}</div>` : ""}
      <div class="field"><label class="field-label">说点什么</label><textarea class="textarea" id="momentCommentText" placeholder="写一句评论"></textarea></div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="sendMomentComment">发送</button>`,
    onMount(host) {
      host.querySelector("#sendMomentComment").addEventListener("click", () => {
        const text = host.querySelector("#momentCommentText").value.trim();
        if (!text) return;
        if (!Array.isArray(post.comments)) post.comments = [];
        const comment = {
          id: uid("cm"),
          author: "me",
          text,
          replyTo: post.author === "partner" ? partnerName : "",
          createdAt: Date.now(),
        };
        post.comments.push(comment);
        S.moments.pending.push({
          id: uid("mop"),
          postId: post.id,
          kind: "reply",
          parentCommentId: comment.id,
          dueAt: Date.now() + randInt(3800, 9000),
        });
        saveState();
        closeSheet();
        refreshApp("moments");
        scheduleMomentTimers();
        toast("已评论");
      });
    },
  });
}

function openMomentReplySheet(post, comment) {
  showSheet({
    title: "回复",
    body: `
      <div class="soft-panel" style="font-size:11px;line-height:1.6;color:var(--muted)">${escapeHTML(comment.text)}</div>
      <div class="field"><label class="field-label">回复</label><textarea class="textarea" id="momentReplyText" placeholder="说点什么"></textarea></div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="sendMomentReply">发送</button>`,
    onMount(host) {
      host.querySelector("#sendMomentReply").addEventListener("click", () => {
        const text = host.querySelector("#momentReplyText").value.trim();
        if (!text) return;
        const reply = {
          id: uid("cm"),
          author: "me",
          text,
          replyTo: S.profile.partnerName || "他",
          createdAt: Date.now(),
        };
        post.comments.push(reply);
        S.moments.pending.push({
          id: uid("mop"),
          postId: post.id,
          kind: "reply",
          parentCommentId: comment.id,
          dueAt: Date.now() + randInt(3200, 7000),
        });
        saveState();
        closeSheet();
        refreshApp("moments");
        scheduleMomentTimers();
      });
    },
  });
}

function scheduleMomentTimers() {
  clearTimeout(ui.momentTimer);
  if (!S.moments.pending.length) return;
  const next = Math.min(...S.moments.pending.map((item) => item.dueAt));
  ui.momentTimer = setTimeout(processMomentTimers, Math.max(700, next - Date.now()));
}

function processMomentTimers() {
  const now = Date.now();
  const due = S.moments.pending.filter((item) => item.dueAt <= now);
  if (!due.length) {
    scheduleMomentTimers();
    return;
  }
  let changed = false;
  for (const pending of due) {
    const post = S.moments.posts.find((item) => item.id === pending.postId);
    if (!post) continue;
    if (!Array.isArray(post.comments)) post.comments = [];
    if (pending.kind === "reply") {
      const cards = replyCards();
      const text = cards.length ? pick(cards).text.trim() : "嗯，我在。";
      post.comments.push({
        id: uid("cm"),
        author: "partner",
        text,
        replyTo: S.profile.userName || "我",
        createdAt: Date.now(),
      });
      notifyPartner({ type: "text", text: `回复了你的评论：${text}` });
    } else {
      const cards = replyCards();
      let text = "看到了。";
      if (cards.length) {
        const count = randInt(1, Math.min(3, cards.length));
        const chosen = sample(cards, count);
        text = chosen.map((card) => card.text.trim()).filter(Boolean).join("。");
      }
      post.comments.push({
        id: uid("cm"),
        author: "partner",
        text,
        replyTo: "",
        createdAt: Date.now(),
      });
      notifyPartner({ type: "text", text: `评论了你的朋友圈：${text}` });
    }
    if (currentApp() !== "moments") addBadge("moments");
    changed = true;
  }
  S.moments.pending = S.moments.pending.filter((item) => item.dueAt > now);
  saveState();
  if (changed) refreshApp("moments");
  scheduleMomentTimers();
}

function nextPartnerMomentTimestamp() {
  return Date.now() + randInt(40, 150) * 60000;
}

function schedulePartnerMoments() {
  clearTimeout(ui.partnerMomentTimer);
  const chance = clamp(Number(S.settings.partnerMomentChance) || 0, 0, 100);
  if (chance <= 0) {
    S.moments.nextPartnerAt = null;
    return;
  }
  if (!S.moments.nextPartnerAt) {
    S.moments.nextPartnerAt = nextPartnerMomentTimestamp();
    saveState();
  }
  ui.partnerMomentTimer = setTimeout(firePartnerMoment, Math.max(2000, S.moments.nextPartnerAt - Date.now()));
}

function firePartnerMoment() {
  const chance = clamp(Number(S.settings.partnerMomentChance) || 0, 0, 100);
  if (chance <= 0) {
    S.moments.nextPartnerAt = null;
    saveState();
    return;
  }
  if (isQuietNow()) {
    S.moments.nextPartnerAt = nextQuietEnd() + randInt(20, 80) * 60000;
    saveState();
    schedulePartnerMoments();
    return;
  }
  if (Math.random() * 100 < chance) {
    createPartnerMoment();
  }
  S.moments.nextPartnerAt = nextPartnerMomentTimestamp();
  saveState();
  schedulePartnerMoments();
}

function createPartnerMoment() {
  const textPool = textCards().length ? textCards() : replyCards();
  if (!textPool.length) return null;
  const count = clamp(Math.round(Number(S.settings.partnerMomentSentences) || 2), 1, 3);
  const chosen = sample(textPool, Math.min(count, textPool.length));
  const content = chosen
    .map((card) => card.text.trim().replace(/[。！？!?…\s]+$/g, ""))
    .filter(Boolean)
    .join("。") + "。";
  if (!content) return null;
  const post = {
    id: uid("p"),
    author: "partner",
    content,
    images: [],
    createdAt: Date.now(),
    comments: [],
  };
  S.moments.posts.push(post);
  saveState();
  if (currentApp() !== "moments") addBadge("moments");
  notifyPartner({ type: "text", text: `发了一条朋友圈：${content}` });
  return post;
}

function renderSettingsApp() {
  const settings = S.settings;
  const storage = storageStats();
  return `
    <div class="app settings-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">设置</div></div>
      </header>
      <div class="app-body">
        <div class="settings-profile">
          <button class="avatar-upload" data-avatar="partner" aria-label="更换对方头像">
            ${avatarHTML("partner", "lg")}
            <span class="upload-mark">${icon("plus", 10)}</span>
          </button>
          <div class="settings-profile-main">
            <div class="settings-profile-name">${escapeHTML(S.profile.partnerName || "他")}</div>
            <div class="settings-profile-sub">与 ${escapeHTML(S.profile.userName || "我")}</div>
          </div>
          <button class="avatar-upload" data-avatar="me" aria-label="更换我的头像">
            ${avatarHTML("me", "lg")}
            <span class="upload-mark">${icon("plus", 10)}</span>
          </button>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">资料</div></div>
          <div class="section-body">
            <div class="field">
              <label class="field-label">对方名称</label>
              <input class="input" id="partnerNameInput" type="text" maxlength="16" value="${escapeAttr(S.profile.partnerName)}">
            </div>
            <div class="field">
              <label class="field-label">我的名称</label>
              <input class="input" id="userNameInput" type="text" maxlength="16" value="${escapeAttr(S.profile.userName)}">
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">对话</div></div>
          <div class="setting-list">
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">连句</div></div>
              <button class="toggle ${settings.multiSentence ? "on" : ""}" data-settings-toggle="multiSentence"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">已读不回</div></div>
              <button class="toggle ${settings.readIgnoreEnabled ? "on" : ""}" data-settings-toggle="readIgnoreEnabled"></button>
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">不回概率</span><span class="range-value" id="readIgnoreChanceValue">${settings.readIgnoreChance}%</span></div>
              <input class="range" id="readIgnoreChanceRange" type="range" min="0" max="100" step="1" value="${settings.readIgnoreChance}">
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">消息时间</div></div>
              <button class="toggle ${S.appearance.showTimestamps ? "on" : ""}" id="settingsTimestampToggle"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">系统通知</div></div>
              <button class="toggle ${settings.notify ? "on" : ""}" id="notifyToggle"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">主动发消息</div></div>
              <button class="toggle ${settings.proactiveEnabled ? "on" : ""}" data-settings-toggle="proactiveEnabled"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">安静时间</div></div>
              <button class="toggle ${settings.quietEnabled ? "on" : ""}" data-settings-toggle="quietEnabled"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">随机转账</div></div>
              <button class="toggle ${settings.transferEnabled ? "on" : ""}" data-settings-toggle="transferEnabled"></button>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">回复</div></div>
          <div class="setting-list">
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">回复延迟（秒）</span></div>
              <div class="range-pair">
                <input class="input" data-setting-number="replyDelayMin" type="number" min="0" max="120" value="${settings.replyDelayMin}">
                <span>至</span>
                <input class="input" data-setting-number="replyDelayMax" type="number" min="0" max="120" value="${settings.replyDelayMax}">
              </div>
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">便签回应（分钟）</span></div>
              <div class="range-pair">
                <input class="input" data-setting-number="noteReplyDelayMin" type="number" min="0" max="1440" value="${settings.noteReplyDelayMin}">
                <span>至</span>
                <input class="input" data-setting-number="noteReplyDelayMax" type="number" min="0" max="1440" value="${settings.noteReplyDelayMax}">
              </div>
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">回复条数</span></div>
              <div class="range-pair">
                <input class="input" data-setting-number="replyCountMin" type="number" min="1" max="8" value="${settings.replyCountMin}">
                <span>至</span>
                <input class="input" data-setting-number="replyCountMax" type="number" min="1" max="8" value="${settings.replyCountMax}">
              </div>
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">引用概率</span><span class="range-value" id="quoteChanceValue">${settings.quoteChance}%</span></div>
              <input class="range" id="quoteChanceRange" type="range" min="0" max="100" step="1" value="${settings.quoteChance}">
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">让他发送语音条的概率</span><span class="range-value" id="voiceChanceValue">${settings.voiceChance}%</span></div>
              <input class="range" id="voiceChanceRange" type="range" min="0" max="100" step="1" value="${settings.voiceChance}">
            </div>
            <div class="setting-field-row">
              <span class="row-label">输入文案</span>
              <input class="input wide" id="typingTextInput" type="text" maxlength="20" value="${escapeAttr(settings.typingText)}">
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">主动</div></div>
          <div class="setting-list">
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">主动间隔（分钟）</span></div>
              <div class="range-pair">
                <input class="input" data-setting-number="proactiveMin" type="number" min="1" max="9999" value="${settings.proactiveMin}">
                <span>至</span>
                <input class="input" data-setting-number="proactiveMax" type="number" min="1" max="9999" value="${settings.proactiveMax}">
              </div>
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">安静时间</span></div>
              <div class="range-pair">
                <input class="input" id="quietStartInput" type="time" value="${settings.quietStart}">
                <span>至</span>
                <input class="input" id="quietEndInput" type="time" value="${settings.quietEnd}">
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">互动</div></div>
          <div class="setting-list">
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">拍一拍概率</span><span class="range-value" id="patChanceValue">${settings.patChance}%</span></div>
              <input class="range" id="patChanceRange" type="range" min="0" max="100" step="1" value="${settings.patChance}">
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">朋友圈评论概率</span><span class="range-value" id="momentChanceValue">${settings.momentCommentChance}%</span></div>
              <input class="range" id="momentChanceRange" type="range" min="0" max="100" step="1" value="${settings.momentCommentChance}">
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">对方发朋友圈概率</span><span class="range-value" id="partnerMomentChanceValue">${settings.partnerMomentChance}%</span></div>
              <input class="range" id="partnerMomentChanceRange" type="range" min="0" max="100" step="1" value="${settings.partnerMomentChance}">
            </div>
            <div class="setting-field-row">
              <span class="row-label">朋友圈句数</span>
              <input class="input wide" id="partnerMomentSentencesInput" type="number" min="1" max="3" value="${settings.partnerMomentSentences}">
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">对方收藏概率</span><span class="range-value" id="memoryChanceValue">${settings.memoryChance}%</span></div>
              <input class="range" id="memoryChanceRange" type="range" min="0" max="100" step="1" value="${settings.memoryChance}">
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">对方购物概率</span><span class="range-value" id="partnerShopChanceValue">${settings.partnerShopChance}%</span></div>
              <input class="range" id="partnerShopChanceRange" type="range" min="0" max="100" step="1" value="${settings.partnerShopChance}">
            </div>
            <div class="setting-field-row">
              <span class="row-label">在一起</span>
              <input class="input wide" id="togetherSinceInput" type="date" value="${escapeAttr(S.profile.togetherSince || dateKey())}">
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">转账</div></div>
          <div class="setting-list">
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">转账概率</span><span class="range-value" id="transferChanceValue">${settings.transferChance}%</span></div>
              <input class="range" id="transferChanceRange" type="range" min="0" max="100" step="1" value="${settings.transferChance}">
            </div>
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">金额范围</span></div>
              <div class="range-pair">
                <input class="input" data-setting-number="transferMin" type="number" min="0.01" max="99999" step="0.01" value="${settings.transferMin}">
                <span>至</span>
                <input class="input" data-setting-number="transferMax" type="number" min="0.01" max="99999" step="0.01" value="${settings.transferMax}">
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">存储</div></div>
          <div class="setting-list">
            <div class="setting-field-row">
              <span class="row-label">已用空间</span>
              <span class="row-value">${formatBytes(storage.totalBytes)}</span>
            </div>
            <div class="setting-field-row">
              <span class="row-label">图片</span>
              <span class="row-value">${formatBytes(storage.imageBytes)} · ${storage.imageCount} 张</span>
            </div>
            <div class="setting-field-row">
              <span class="row-label">图片占比</span>
              <span class="row-value">${storage.imagePercent}%</span>
            </div>
            <div class="setting-field-row">
              <span class="row-label">备用存储</span>
              <span class="row-value">IndexedDB 自动备份</span>
            </div>
            <button class="btn" id="compressImagesBtn">${icon("image", 16)}压缩图片</button>
            <div class="data-actions" style="margin-top:10px">
              <button class="btn" id="backupNowBtn">${icon("download", 16)}立即备份</button>
              <button class="btn" id="restoreBackupBtn">${icon("upload", 16)}从备用恢复</button>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">数据</div></div>
          <div class="data-actions">
            <button class="btn" id="exportAllBtn">${icon("download", 16)}导出全部</button>
            <button class="btn" id="importAllBtn">${icon("upload", 16)}导入全部</button>
          </div>
          <div class="danger-zone" style="margin-top:12px">
            <button class="btn danger" id="resetAllBtn">${icon("refresh", 16)}重置所有数据</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindSettingsApp() {
  $("#partnerNameInput")?.addEventListener("input", (event) => {
    S.profile.partnerName = event.target.value;
    saveState();
    updateHomeInfo();
  });
  $("#partnerNameInput")?.addEventListener("change", () => {
    renderHome();
    saveState();
  });
  $("#userNameInput")?.addEventListener("input", (event) => {
    S.profile.userName = event.target.value;
    saveState();
  });

  $$("[data-avatar]").forEach((button) => {
    button.addEventListener("click", () => {
      const who = button.dataset.avatar;
      pickFile("image/*", (file) => {
        readImageFile(file, (dataUrl) => {
          if (who === "partner") S.profile.partnerAvatar = dataUrl;
          else S.profile.userAvatar = dataUrl;
          saveState();
          refreshApp("settings");
          renderHome();
          toast("头像已更换");
        }, 500);
      });
    });
  });

  $$("[data-settings-toggle]").forEach((button) => {
    const key = button.dataset.settingsToggle;
    bindToggle(button, S.settings[key], (value) => {
      S.settings[key] = value;
      if (key === "proactiveEnabled") {
        if (value && !S.chat.nextProactiveAt) S.chat.nextProactiveAt = nextProactiveTimestamp();
        if (!value) {
          S.chat.nextProactiveAt = null;
          clearTimeout(ui.proactiveTimer);
        }
        scheduleProactiveChat();
      }
      saveState();
    });
  });

  const timestampToggle = $("#settingsTimestampToggle");
  if (timestampToggle) {
    timestampToggle.addEventListener("click", () => {
      S.appearance.showTimestamps = !S.appearance.showTimestamps;
      timestampToggle.classList.toggle("on", S.appearance.showTimestamps);
      saveState();
    });
  }

  const notifyToggle = $("#notifyToggle");
  if (notifyToggle) {
    notifyToggle.classList.toggle("on", S.settings.notify);
    notifyToggle.addEventListener("click", async () => {
      if (!S.settings.notify) {
        const granted = await requestNotificationPermission();
        if (!granted) return;
        S.settings.notify = true;
      } else {
        S.settings.notify = false;
      }
      notifyToggle.classList.toggle("on", S.settings.notify);
      saveState();
      if (S.settings.notify) registerNotificationWorker();
      syncProactiveNotification();
    });
  }

  $$("[data-setting-number]").forEach((input) => {
    input.addEventListener("change", () => {
      const key = input.dataset.settingNumber;
      let value = Number(input.value);
      if (!Number.isFinite(value)) return;
      if (["replyDelayMin", "replyDelayMax"].includes(key)) value = clamp(value, 0, 120);
      else if (["noteReplyDelayMin", "noteReplyDelayMax"].includes(key)) value = clamp(Math.round(value), 0, 1440);
      else if (["replyCountMin", "replyCountMax"].includes(key)) value = clamp(Math.round(value), 1, 8);
      else if (["proactiveMin", "proactiveMax"].includes(key)) value = clamp(Math.round(value), 1, 9999);
      else if (["transferMin", "transferMax"].includes(key)) value = clamp(value, 0.01, 99999);
      S.settings[key] = value;
      if (S.settings.replyDelayMin > S.settings.replyDelayMax) {
        if (key === "replyDelayMin") S.settings.replyDelayMax = value;
        else S.settings.replyDelayMin = value;
      }
      if (S.settings.noteReplyDelayMin > S.settings.noteReplyDelayMax) {
        if (key === "noteReplyDelayMin") S.settings.noteReplyDelayMax = value;
        else S.settings.noteReplyDelayMin = value;
      }
      if (S.settings.replyCountMin > S.settings.replyCountMax) {
        if (key === "replyCountMin") S.settings.replyCountMax = value;
        else S.settings.replyCountMin = value;
      }
      if (S.settings.proactiveMin > S.settings.proactiveMax) {
        if (key === "proactiveMin") S.settings.proactiveMax = value;
        else S.settings.proactiveMin = value;
      }
      if (S.settings.transferMin > S.settings.transferMax) {
        if (key === "transferMin") S.settings.transferMax = value;
        else S.settings.transferMin = value;
      }
      if (["noteReplyDelayMin", "noteReplyDelayMax"].includes(key)) {
        for (const note of blackboardNotes()) {
          if (!note.emoji) note.replyAt = Date.now() + noteReplyDelayMs();
        }
      }
      saveState();
      scheduleProactiveChat();
      refreshApp("settings");
    });
  });

  const quoteRange = $("#quoteChanceRange");
  if (quoteRange) {
    setRangeFill(quoteRange);
    quoteRange.addEventListener("input", () => {
      S.settings.quoteChance = Number(quoteRange.value);
      const label = $("#quoteChanceValue");
      if (label) label.textContent = `${quoteRange.value}%`;
      setRangeFill(quoteRange);
      saveState();
    });
  }

  const voiceRange = $("#voiceChanceRange");
  if (voiceRange) {
    setRangeFill(voiceRange);
    voiceRange.addEventListener("input", () => {
      S.settings.voiceChance = Number(voiceRange.value);
      const label = $("#voiceChanceValue");
      if (label) label.textContent = `${voiceRange.value}%`;
      setRangeFill(voiceRange);
      saveState();
    });
  }

  const readIgnoreRange = $("#readIgnoreChanceRange");  if (readIgnoreRange) {
    setRangeFill(readIgnoreRange);
    readIgnoreRange.addEventListener("input", () => {
      S.settings.readIgnoreChance = Number(readIgnoreRange.value);
      const label = $("#readIgnoreChanceValue");
      if (label) label.textContent = `${readIgnoreRange.value}%`;
      setRangeFill(readIgnoreRange);
      saveState();
    });
  }

  const transferRange = $("#transferChanceRange");
  if (transferRange) {
    setRangeFill(transferRange);
    transferRange.addEventListener("input", () => {
      S.settings.transferChance = Number(transferRange.value);
      const label = $("#transferChanceValue");
      if (label) label.textContent = `${transferRange.value}%`;
      setRangeFill(transferRange);
      saveState();
    });
  }

  const patRange = $("#patChanceRange");
  if (patRange) {
    setRangeFill(patRange);
    patRange.addEventListener("input", () => {
      S.settings.patChance = Number(patRange.value);
      const label = $("#patChanceValue");
      if (label) label.textContent = `${patRange.value}%`;
      setRangeFill(patRange);
      saveState();
    });
    patRange.addEventListener("change", () => {
      if (Number(patRange.value) > 0 && !S.chat.nextPatAt) S.chat.nextPatAt = Date.now() + randInt(28, 95) * 60000;
      saveState();
      schedulePatTimer();
    });
  }

  const momentRange = $("#momentChanceRange");
  if (momentRange) {
    setRangeFill(momentRange);
    momentRange.addEventListener("input", () => {
      S.settings.momentCommentChance = Number(momentRange.value);
      const label = $("#momentChanceValue");
      if (label) label.textContent = `${momentRange.value}%`;
      setRangeFill(momentRange);
      saveState();
    });
  }

  const partnerMomentRange = $("#partnerMomentChanceRange");
  if (partnerMomentRange) {
    setRangeFill(partnerMomentRange);
    partnerMomentRange.addEventListener("input", () => {
      S.settings.partnerMomentChance = Number(partnerMomentRange.value);
      const label = $("#partnerMomentChanceValue");
      if (label) label.textContent = `${partnerMomentRange.value}%`;
      setRangeFill(partnerMomentRange);
      saveState();
    });
    partnerMomentRange.addEventListener("change", () => {
      if (Number(partnerMomentRange.value) > 0 && !S.moments.nextPartnerAt) S.moments.nextPartnerAt = nextPartnerMomentTimestamp();
      saveState();
      schedulePartnerMoments();
    });
  }

  $("#partnerMomentSentencesInput")?.addEventListener("change", (event) => {
    S.settings.partnerMomentSentences = clamp(Math.round(Number(event.target.value) || 2), 1, 3);
    event.target.value = S.settings.partnerMomentSentences;
    saveState();
  });

  const memoryRange = $("#memoryChanceRange");
  if (memoryRange) {
    setRangeFill(memoryRange);
    memoryRange.addEventListener("input", () => {
      S.settings.memoryChance = Number(memoryRange.value);
      const label = $("#memoryChanceValue");
      if (label) label.textContent = `${memoryRange.value}%`;
      setRangeFill(memoryRange);
      saveState();
    });
  }

  const partnerShopRange = $("#partnerShopChanceRange");
  if (partnerShopRange) {
    setRangeFill(partnerShopRange);
    partnerShopRange.addEventListener("input", () => {
      S.settings.partnerShopChance = Number(partnerShopRange.value);
      const label = $("#partnerShopChanceValue");
      if (label) label.textContent = `${partnerShopRange.value}%`;
      setRangeFill(partnerShopRange);
      saveState();
    });
    partnerShopRange.addEventListener("change", () => {
      if (Number(partnerShopRange.value) > 0 && !S.shop.nextPartnerAt) S.shop.nextPartnerAt = Date.now() + randInt(45, 160) * 60000;
      saveState();
      scheduleShopPartner();
    });
  }

  $("#togetherSinceInput")?.addEventListener("change", (event) => {
    S.profile.togetherSince = event.target.value || dateKey();
    saveState();
    renderHome();
  });

  $("#typingTextInput")?.addEventListener("change", (event) => {
    S.settings.typingText = event.target.value.trim() || "正在输入…";
    saveState();
  });

  $("#quietStartInput")?.addEventListener("change", (event) => {
    S.settings.quietStart = event.target.value || "23:30";
    saveState();
    scheduleProactiveChat();
  });
  $("#quietEndInput")?.addEventListener("change", (event) => {
    S.settings.quietEnd = event.target.value || "07:30";
    saveState();
    scheduleProactiveChat();
  });

  $("#compressImagesBtn")?.addEventListener("click", async () => {
    const button = $("#compressImagesBtn");
    if (button) button.disabled = true;
    await compressAllImages();
    if (button) button.disabled = false;
    refreshApp("settings");
  });
  $("#backupNowBtn")?.addEventListener("click", async () => {
    const button = $("#backupNowBtn");
    if (button) button.disabled = true;
    saveState();
    const ok = await flushIdbBackup();
    if (button) button.disabled = false;
    toast(ok ? "已备份到备用存储" : "备份失败，请检查浏览器存储空间");
  });
  $("#restoreBackupBtn")?.addEventListener("click", () => {
    showConfirm("从备用存储恢复", "会使用 IndexedDB 中的最近备份覆盖当前本地数据。", "恢复", async () => {
      const changed = await restoreFromIndexedDb({ force: true });
      if (!changed) {
        toast("没有找到可用备份");
        return;
      }
      saveState({ force: true });
      applyAppearance();
      renderHome();
      if (currentApp()) renderApp();
      closeSheet();
      toast("已从备用存储恢复");
    });
  });
  $("#exportAllBtn")?.addEventListener("click", openExportDataSheet);
  $("#importAllBtn")?.addEventListener("click", importAllData);
  $("#resetAllBtn")?.addEventListener("click", resetAllData);
}

/* =========================================================
   Appearance
   ========================================================= */

function renderAppearanceApp() {
  const appearance = S.appearance;
  const fontPresets = [
    ["宋体", '"Songti SC", "STSong", "SimSun", serif'],
    ["楷体", '"KaiTi", "STKaiti", "Kaiti SC", serif'],
    ["仿宋", '"FangSong", "STFangsong", serif'],
    ["黑体", '"PingFang SC", "Microsoft YaHei", sans-serif'],
  ];
  const bubblePresets = [
    ["跟随系统", ""],
    ["宋体", '"Songti SC", "STSong", "SimSun", serif'],
    ["楷体", '"KaiTi", "STKaiti", "Kaiti SC", serif'],
    ["黑体", '"PingFang SC", "Microsoft YaHei", sans-serif'],
  ];
  const bubbleStyles = [
    ["paper", "纸感"],
    ["line", "描边"],
    ["mist", "柔雾"],
    ["minimal", "极简"],
  ];

  return `
    <div class="app appearance-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">外观</div></div>
      </header>
      <div class="app-body">
        <div class="section">
          <div class="section-head"><div class="section-title">主题</div></div>
          <div class="theme-options">
            ${[
              ["auto", "跟随系统"],
              ["light", "日间"],
              ["dark", "夜间"],
            ].map(([key, label]) => `
              <button class="theme-option ${appearance.theme === key ? "active" : ""}" data-theme-choice="${key}">
                <span class="theme-swatch">
                  <i class="${key === "dark" ? "swatch-dark" : key === "light" ? "swatch-light" : "swatch-light"}"></i>
                  <i class="${key === "auto" ? "swatch-dark" : key === "dark" ? "swatch-dark" : "swatch-light"}"></i>
                </span>
                <span>${label}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">背景</div></div>
          <div class="section-body">
            <div class="image-setting">
              <div class="image-thumb" style="${appearance.homeBg ? `background-image:url('${escapeAttr(appearance.homeBg)}')` : ""}">${appearance.homeBg ? "" : icon("home", 20)}</div>
              <div class="image-setting-main">
                <div class="image-setting-title">主屏幕</div>
                <div class="image-setting-actions">
                  <button class="btn sm" id="uploadHomeBg">${icon("image", 14)}更换</button>
                  ${appearance.homeBg ? `<button class="btn sm ghost" id="removeHomeBg">移除</button>` : ""}
                </div>
              </div>
            </div>
            <div class="image-setting">
              <div class="image-thumb" style="${appearance.chatBg ? `background-image:url('${escapeAttr(appearance.chatBg)}')` : ""}">${appearance.chatBg ? "" : icon("chat", 20)}</div>
              <div class="image-setting-main">
                <div class="image-setting-title">聊天背景</div>
                <div class="image-setting-actions">
                  <button class="btn sm" id="uploadChatBg">${icon("image", 14)}更换</button>
                  ${appearance.chatBg ? `<button class="btn sm ghost" id="removeChatBg">移除</button>` : ""}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">开屏爱心</div></div>
          <div class="section-body">
            <p class="hint-text">点击方块可以为它设置一张图片，开屏时会聚成爱心。</p>
            <div class="heart-editor" id="heartEditor">${introHeartSlotsHTML()}</div>
            ${normalizeIntroHeart().some(Boolean) ? `<button class="btn sm ghost" id="clearHeartImages">清除全部图片</button>` : ""}
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">字体</div></div>
          <div class="section-body">
            <div class="range-block">
              <div class="range-block-head"><span class="row-label">字号</span><span class="range-value" id="fontSizeValue">${appearance.fontSize}px</span></div>
              <input class="range" id="fontSizeRange" type="range" min="12" max="20" step="1" value="${appearance.fontSize}">
            </div>
            <div class="field">
              <label class="field-label">系统字体</label>
              <div class="font-presets" id="uiFontPresets">
                ${fontPresets.map(([label, value]) => `<button class="font-preset ${appearance.uiFont === value ? "active" : ""}" data-ui-font="${escapeAttr(value)}">${label}</button>`).join("")}
              </div>
              <input class="input" id="uiFontCustom" type="text" value="${escapeAttr(appearance.uiFont)}" placeholder="CSS font-family">
            </div>
            <div class="field">
              <label class="field-label">字体文件 URL</label>
              <input class="input" id="fontUrlInput" type="url" value="${escapeAttr(appearance.fontUrl || "")}" placeholder="https://…">
            </div>
            <div class="field">
              <label class="field-label">气泡字体</label>
              <div class="font-presets" id="bubbleFontPresets">
                ${bubblePresets.map(([label, value]) => `<button class="font-preset ${appearance.bubbleFont === value ? "active" : ""}" data-bubble-font="${escapeAttr(value)}">${label}</button>`).join("")}
              </div>
              <input class="input" id="bubbleFontCustom" type="text" value="${escapeAttr(appearance.bubbleFont || "")}" placeholder="CSS font-family">
            </div>
            <div class="font-preview" id="fontPreview">梦里收到一条消息。</div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">气泡</div></div>
          <div class="section-body">
            <div class="bubble-presets">
              ${bubbleStyles.map(([key, label]) => `
                <button class="bubble-preset ${key} ${appearance.bubbleStyle === key ? "active" : ""}" data-bubble-style="${key}">
                  <div class="bubble-preview"><i></i><i></i></div>
                  <span>${label}</span>
                </button>
              `).join("")}
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">自定义颜色</div></div>
              <button class="toggle ${appearance.bubbleCustom ? "on" : ""}" data-appearance-toggle="bubbleCustom"></button>
            </div>
            <div class="color-swatches" style="${appearance.bubbleCustom ? "" : "opacity:.45"}">
              <label class="color-swatch" style="background:${appearance.bubbleMe}" title="我的气泡">
                <input class="color-input" id="bubbleMeColor" type="color" value="${appearance.bubbleMe}" style="opacity:0;width:100%;height:100%">
              </label>
              <label class="color-swatch" style="background:${appearance.bubbleThem}" title="对方气泡">
                <input class="color-input" id="bubbleThemColor" type="color" value="${appearance.bubbleThem}" style="opacity:0;width:100%;height:100%">
              </label>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">点缀</div></div>
          <div class="color-swatches">
            ${ACCENTS.map((color) => `<button class="color-swatch ${appearance.accent === color ? "active" : ""}" data-accent="${color}" style="background:${color}" aria-label="${color}"></button>`).join("")}
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">显示</div></div>
          <div class="setting-list">
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">对方名称</div></div>
              <button class="toggle ${appearance.showPartnerName ? "on" : ""}" data-appearance-toggle="showPartnerName"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">对方头像</div></div>
              <button class="toggle ${appearance.showPartnerAvatar ? "on" : ""}" data-appearance-toggle="showPartnerAvatar"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">我的名称</div></div>
              <button class="toggle ${appearance.showUserName ? "on" : ""}" data-appearance-toggle="showUserName"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">我的头像</div></div>
              <button class="toggle ${appearance.showUserAvatar ? "on" : ""}" data-appearance-toggle="showUserAvatar"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">时间戳</div></div>
              <button class="toggle ${appearance.showTimestamps ? "on" : ""}" data-appearance-toggle="showTimestamps"></button>
            </div>
            <div class="toggle-row">
              <div class="toggle-copy"><div class="toggle-title">已读</div></div>
              <button class="toggle ${appearance.showRead ? "on" : ""}" data-appearance-toggle="showRead"></button>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><div class="section-title">已读样式</div></div>
          <div class="read-style-grid">
            ${[
              ["text", "文字"],
              ["checks", "双勾"],
              ["dots", "圆点"],
            ].map(([key, label]) => `
              <button class="read-style-option ${appearance.readStyle === key ? "active" : ""}" data-read-style="${key}">
                ${key === "checks" ? `<svg viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m1 8 4 4L13 3"/><path d="m9 10 2 2L21 3"/></svg>` : key === "dots" ? '<span class="dot-demo"><i></i><i></i><i></i></span>' : "已读"}
                <span>${label}</span>
              </button>
            `).join("")}
          </div>
          <div class="field" style="margin-top:12px">
            <label class="field-label">文字</label>
            <input class="input" id="readTextInput" type="text" maxlength="8" value="${escapeAttr(appearance.readText || "已读")}">
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindAppearanceApp() {
  $$("[data-theme-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      S.appearance.theme = button.dataset.themeChoice;
      applyAppearance();
      $$("[data-theme-choice]").forEach((item) => item.classList.toggle("active", item === button));
      saveState();
    });
  });

  $("#uploadHomeBg")?.addEventListener("click", () => {
    pickFile("image/*", (file) => {
      readImageFile(file, (dataUrl) => {
        S.appearance.homeBg = dataUrl;
        saveState();
        renderHome();
        refreshApp("appearance");
        toast("壁纸已更换");
      }, 1800);
    });
  });
  $("#uploadChatBg")?.addEventListener("click", () => {
    pickFile("image/*", (file) => {
      readImageFile(file, (dataUrl) => {
        S.appearance.chatBg = dataUrl;
        saveState();
        refreshApp("appearance");
        toast("聊天背景已更换");
      }, 1800);
    });
  });
  $("#removeHomeBg")?.addEventListener("click", () => {
    S.appearance.homeBg = "";
    saveState();
    renderHome();
    refreshApp("appearance");
  });
  $("#removeChatBg")?.addEventListener("click", () => {
    S.appearance.chatBg = "";
    saveState();
    refreshApp("appearance");
  });

  $$("[data-heart-index]").forEach((slot) => {
    slot.addEventListener("click", (event) => {
      if (event.target.closest("[data-heart-clear]")) return;
      const index = Number(slot.dataset.heartIndex);
      pickFile("image/*", (file) => {
        readImageFile(file, (dataUrl) => {
          normalizeIntroHeart()[index] = dataUrl;
          saveState();
          refreshApp("appearance");
          toast("已设置方块图片");
        }, 420);
      });
    });
  });
  $$("[data-heart-clear]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      normalizeIntroHeart()[Number(button.dataset.heartClear)] = "";
      saveState();
      refreshApp("appearance");
    });
  });
  $("#clearHeartImages")?.addEventListener("click", () => {
    S.appearance.introHeart = INTRO_HEART_BLOCKS.map(() => "");
    saveState();
    refreshApp("appearance");
    toast("已清除爱心图片");
  });

  const fontSizeRange = $("#fontSizeRange");
  if (fontSizeRange) {
    setRangeFill(fontSizeRange);
    fontSizeRange.addEventListener("input", () => {
      S.appearance.fontSize = Number(fontSizeRange.value);
      const label = $("#fontSizeValue");
      if (label) label.textContent = `${fontSizeRange.value}px`;
      setRangeFill(fontSizeRange);
      applyAppearance();
      saveState();
    });
  }

  $$("[data-ui-font]").forEach((button) => {
    button.addEventListener("click", () => {
      S.appearance.uiFont = button.dataset.uiFont;
      applyAppearance();
      $$("[data-ui-font]").forEach((item) => item.classList.toggle("active", item === button));
      const input = $("#uiFontCustom");
      if (input) input.value = S.appearance.uiFont;
      saveState();
    });
  });
  $("#uiFontCustom")?.addEventListener("change", (event) => {
    S.appearance.uiFont = event.target.value.trim() || '"Songti SC", "STSong", "SimSun", serif';
    applyAppearance();
    saveState();
  });
  $("#fontUrlInput")?.addEventListener("change", (event) => {
    S.appearance.fontUrl = event.target.value.trim();
    applyAppearance();
    saveState();
  });

  $$("[data-bubble-font]").forEach((button) => {
    button.addEventListener("click", () => {
      S.appearance.bubbleFont = button.dataset.bubbleFont;
      applyAppearance();
      $$("[data-bubble-font]").forEach((item) => item.classList.toggle("active", item === button));
      const input = $("#bubbleFontCustom");
      if (input) input.value = S.appearance.bubbleFont;
      saveState();
    });
  });
  $("#bubbleFontCustom")?.addEventListener("change", (event) => {
    S.appearance.bubbleFont = event.target.value.trim();
    applyAppearance();
    saveState();
  });

  $$("[data-bubble-style]").forEach((button) => {
    button.addEventListener("click", () => {
      S.appearance.bubbleStyle = button.dataset.bubbleStyle;
      $$("[data-bubble-style]").forEach((item) => item.classList.toggle("active", item === button));
      saveState();
    });
  });

  $$("[data-accent]").forEach((button) => {
    button.addEventListener("click", () => {
      S.appearance.accent = button.dataset.accent;
      applyAppearance();
      $$("[data-accent]").forEach((item) => item.classList.toggle("active", item === button));
      saveState();
    });
  });

  $$("[data-appearance-toggle]").forEach((button) => {
    const key = button.dataset.appearanceToggle;
    bindToggle(button, S.appearance[key], (value) => {
      S.appearance[key] = value;
      if (["showPartnerName", "showPartnerAvatar"].includes(key)) renderHome();
      if (key === "bubbleCustom") {
        const swatches = button.closest(".section-body")?.querySelector(".color-swatches");
        if (swatches) swatches.style.opacity = value ? "1" : ".45";
      }
      saveState();
    });
  });

  $("#bubbleMeColor")?.addEventListener("input", (event) => {
    S.appearance.bubbleMe = event.target.value;
    event.target.closest(".color-swatch").style.background = event.target.value;
    saveState();
  });
  $("#bubbleThemColor")?.addEventListener("input", (event) => {
    S.appearance.bubbleThem = event.target.value;
    event.target.closest(".color-swatch").style.background = event.target.value;
    saveState();
  });

  $$("[data-read-style]").forEach((button) => {
    button.addEventListener("click", () => {
      S.appearance.readStyle = button.dataset.readStyle;
      $$("[data-read-style]").forEach((item) => item.classList.toggle("active", item === button));
      saveState();
    });
  });
  $("#readTextInput")?.addEventListener("change", (event) => {
    S.appearance.readText = event.target.value.trim() || "已读";
    saveState();
  });
}

/* =========================================================
   Data import / export / reset
   ========================================================= */

function cleanCalendarEntries(entries) {
  const out = {};
  if (!isObject(entries)) return out;
  for (const [key, entry] of Object.entries(entries)) {
    if (!isObject(entry)) continue;
    const schedules = Array.isArray(entry.schedules)
      ? entry.schedules.filter((item) => item && typeof item.text === "string")
      : [];
    const mood = typeof entry.mood === "string" ? entry.mood : "";
    if (!schedules.length && !mood) continue;
    out[key] = { schedules, mood };
  }
  return out;
}

function cardSignature(card) {
  const type = card?.type || "text";
  const groupKey = card?.groupId || "";
  if (type === "sticker") return `sticker::${groupKey}::${stickerImageValue(card)}`;
  return `${type}::${groupKey}::${normalizeText(card?.text)}`;
}

function builtinCardSignatures() {
  return new Set(makeDefaultState().cards.cards.map(cardSignature));
}

function isBuiltinCard(card, signatures) {
  if (!card) return true;
  if (card.builtin === true) return true;
  if (String(card.id || "").startsWith(DEFAULT_CARD_ID_PREFIX)) return true;
  return (signatures || builtinCardSignatures()).has(cardSignature(card));
}

function isBuiltinGroup(group) {
  if (!group) return true;
  if (group.builtin === true) return true;
  if (DEFAULT_CARD_GROUPS.has(group.id)) return true;
  const scope = group.scope || "text";
  return GROUPED_CARD_TYPES.has(scope) && BUILTIN_GROUP_NAMES.has(normalizeText(group.name));
}

const DATA_MODULES = [
  { key: "cards", label: "字卡库", hint: "字卡与分组", present: (data) => isObject(data.cards) },
  { key: "chat", label: "微信聊天记录", hint: "对话与引用", present: (data) => isObject(data.chat) },
  { key: "memories", label: "回忆", hint: "收藏的回忆", present: (data) => isObject(data.memories) },
  { key: "homeRoom", label: "小家", hint: "房间配色与状态", present: (data) => isObject(data.homeRoom) && (isObject(data.homeRoom.colors) || isObject(data.homeRoom.stats)) },
  { key: "whispers", label: "密语", hint: "密语列表", present: (data) => isObject(data.homeRoom) && Array.isArray(data.homeRoom.whispers) },
  { key: "deepChat", label: "深度交流", hint: "深度交流记录", present: (data) => isObject(data.homeRoom) && Array.isArray(data.homeRoom.deepChat) },
  { key: "blackboard", label: "黑板便签", hint: "首页便签", present: (data) => isObject(data.blackboard) },
  { key: "profile", label: "资料", hint: "名称与头像", present: (data) => isObject(data.profile) },
  { key: "appearance", label: "外观", hint: "主题与字体", present: (data) => isObject(data.appearance) },
  { key: "settings", label: "偏好设置", hint: "回复与主动", present: (data) => isObject(data.settings) },
  { key: "home", label: "首页布局", hint: "图标与模块", present: (data) => isObject(data.home) },
  { key: "mail", label: "邮箱", hint: "信件", present: (data) => isObject(data.mail) },
  { key: "ledger", label: "记账", hint: "余额与流水", present: (data) => isObject(data.ledger) },
  { key: "calendar", label: "日历手账", hint: "手账与经期", present: (data) => isObject(data.calendar) },
  { key: "gifts", label: "礼物柜", hint: "礼物", present: (data) => isObject(data.gifts) },
  { key: "moments", label: "朋友圈", hint: "动态", present: (data) => isObject(data.moments) },
  { key: "entertainment", label: "娱乐", hint: "测试与问卷", present: (data) => isObject(data.entertainment) },
  { key: "shop", label: "商城", hint: "购物车与订单", present: (data) => isObject(data.shop) },
];

function dataModulesIn(source) {
  if (!isObject(source)) return [];
  return DATA_MODULES.filter((module) => {
    try {
      return module.present(source);
    } catch (error) {
      return false;
    }
  }).map((module) => module.key);
}

function collectUserData(modules = null) {
  const selected = Array.isArray(modules) ? new Set(modules) : null;
  const has = (key) => !selected || selected.has(key);
  const data = {};
  if (has("profile")) data.profile = { ...S.profile };
  if (has("appearance")) data.appearance = { ...S.appearance };
  if (has("settings")) {
    const settings = { ...S.settings };
    delete settings.notify;
    delete settings.keepAlive;
    data.settings = settings;
  }
  if (has("home")) {
    data.home = {
      order: S.home.order,
      pages: S.home.pages,
      page: S.home.page,
      modulePage: S.home.modulePage,
      moduleOrder: S.home.moduleOrder,
      phrase: S.home.phrase,
    };
  }
  if (has("blackboard")) data.blackboard = { notes: S.blackboard.notes };
  if (has("cards")) {
    const builtinSignatures = builtinCardSignatures();
    data.cards = {
      groups: (S.cards.groups || []).filter((group) => !isBuiltinGroup(group)),
      cards: (S.cards.cards || [])
        .filter((card) => !isBuiltinCard(card, builtinSignatures))
        .map((card) => {
          if (card.type !== "sticker") return card;
          const { mediaKey, ...rest } = card;
          return { ...rest, image: cardImageSrc(card) };
        }),
    };
  }
  if (has("chat")) {
    data.chat = {
      messages: (S.chat.messages || []).map((message) => {
        if (message.type === "sticker" && message.mediaKey) {
          return { ...message, image: cardImageSrc(message), mediaKey: undefined };
        }
        if (message.type === "voice" && message.mediaKey) {
          return { ...message, audio: voiceAudioSrc(message), mediaKey: undefined };
        }
        return message;
      }),
    };
  }
  if (has("mail")) {
    data.mail = {
      letters: S.mail.letters,
      settings: S.mail.settings,
    };
  }
  if (has("ledger")) {
    data.ledger = {
      balance: S.ledger.balance,
      transactions: S.ledger.transactions,
    };
  }
  if (has("calendar")) {
    data.calendar = {
      entries: cleanCalendarEntries(S.calendar.entries),
      anniversaries: S.calendar.anniversaries,
      periods: S.calendar.periods,
    };
  }
  if (has("gifts")) data.gifts = { items: S.gifts.items };
  if (has("entertainment")) {
    data.entertainment = {
      tests: S.entertainment.tests,
      surveys: S.entertainment.surveys,
    };
  }
  if (has("moments")) {
    data.moments = {
      background: S.moments.background,
      posts: S.moments.posts,
    };
  }
  if (has("memories")) data.memories = { items: S.memories.items };
  if (has("shop")) {
    data.shop = {
      custom: S.shop.custom,
      cart: S.shop.cart,
      orders: S.shop.orders,
    };
  }
  if (has("homeRoom") || has("whispers") || has("deepChat")) {
    const homeRoom = {};
    if (has("homeRoom")) {
      homeRoom.colors = S.homeRoom.colors;
      homeRoom.stats = S.homeRoom.stats;
    }
    if (has("whispers")) {
      homeRoom.whispers = (S.homeRoom.whispers || []).filter((item) => !String(item.id || "").startsWith(DEFAULT_WHISPER_PREFIX));
      const usedGroupIds = new Set(homeRoom.whispers.map((item) => item.groupId).filter(Boolean));
      homeRoom.whisperGroups = (S.homeRoom.whisperGroups || []).filter((group) => usedGroupIds.has(group.id));
    }
    if (has("deepChat")) {
      homeRoom.deepChat = (S.homeRoom.deepChat || []).map((message) => {
        if (message.type === "voice" && message.mediaKey) {
          return { ...message, audio: voiceAudioSrc(message), mediaKey: undefined };
        }
        return message;
      });
    }
    data.homeRoom = homeRoom;
  }
  return data;
}

function buildImportedState(source, modules = null) {
  const selected = Array.isArray(modules) ? new Set(modules) : null;
  const has = (key) => !selected || selected.has(key);
  // 只导入勾选的内容时，未勾选的部分保留当前数据。
  const next = selected ? deepMerge(makeDefaultState(), S) : makeDefaultState();
  const builtinSignatures = has("cards") ? builtinCardSignatures() : null;
  if (has("profile") && isObject(source.profile)) next.profile = deepMerge(next.profile, source.profile);
  if (has("appearance") && isObject(source.appearance)) next.appearance = deepMerge(next.appearance, source.appearance);
  if (has("settings") && isObject(source.settings)) {
    next.settings = deepMerge(next.settings, source.settings);
    delete next.settings.notify;
    delete next.settings.keepAlive;
  }
  if (has("home") && isObject(source.home)) {
    const home = {};
    for (const key of ["order", "pages", "page", "modulePage", "moduleOrder", "phrase"]) {
      if (key in source.home) home[key] = source.home[key];
    }
    next.home = deepMerge(next.home, home);
  }
  if (has("blackboard") && isObject(source.blackboard) && Array.isArray(source.blackboard.notes)) {
    next.blackboard.notes = source.blackboard.notes;
  }
  if (has("cards") && isObject(source.cards)) {
    if (Array.isArray(source.cards.groups)) {
      const existingGroups = new Set(next.cards.groups.map((group) => group.id));
      source.cards.groups
        .filter((group) => group && group.id && !isBuiltinGroup(group) && !existingGroups.has(group.id))
        .forEach((group) => {
          next.cards.groups.push(group);
          existingGroups.add(group.id);
        });
    }
    if (Array.isArray(source.cards.cards)) {
      const existingCards = new Set(next.cards.cards.map((card) => card.id));
      source.cards.cards
        .filter((card) => card && card.id && !isBuiltinCard(card, builtinSignatures) && !existingCards.has(card.id))
        .forEach((card) => {
          next.cards.cards.push(card);
          existingCards.add(card.id);
        });
    }
  }
  if (has("chat") && isObject(source.chat) && Array.isArray(source.chat.messages)) {
    next.chat.messages = source.chat.messages;
  }
  if (has("mail") && isObject(source.mail)) {
    if (Array.isArray(source.mail.letters)) next.mail.letters = source.mail.letters;
    if (isObject(source.mail.settings)) next.mail.settings = deepMerge(next.mail.settings, source.mail.settings);
  }
  if (has("ledger") && isObject(source.ledger)) {
    if (Number.isFinite(Number(source.ledger.balance))) next.ledger.balance = Number(source.ledger.balance);
    if (Array.isArray(source.ledger.transactions)) next.ledger.transactions = source.ledger.transactions;
  }
  if (has("calendar") && isObject(source.calendar)) {
    next.calendar.entries = cleanCalendarEntries(source.calendar.entries);
    if (Array.isArray(source.calendar.anniversaries)) next.calendar.anniversaries = source.calendar.anniversaries;
    if (Array.isArray(source.calendar.periods)) next.calendar.periods = source.calendar.periods;
  }
  if (has("gifts") && isObject(source.gifts) && Array.isArray(source.gifts.items)) next.gifts.items = source.gifts.items;
  if (has("entertainment") && isObject(source.entertainment)) {
    if (Array.isArray(source.entertainment.tests)) next.entertainment.tests = source.entertainment.tests;
    if (Array.isArray(source.entertainment.surveys)) next.entertainment.surveys = source.entertainment.surveys;
  }
  if (has("moments") && isObject(source.moments)) {
    if (typeof source.moments.background === "string") next.moments.background = source.moments.background;
    if (Array.isArray(source.moments.posts)) next.moments.posts = source.moments.posts;
  }
  if (has("memories") && isObject(source.memories) && Array.isArray(source.memories.items)) next.memories.items = source.memories.items;
  if (has("shop") && isObject(source.shop)) {
    if (Array.isArray(source.shop.custom)) next.shop.custom = source.shop.custom;
    if (Array.isArray(source.shop.cart)) next.shop.cart = source.shop.cart;
    if (Array.isArray(source.shop.orders)) next.shop.orders = source.shop.orders;
  }
  if (isObject(source.homeRoom)) {
    if (has("homeRoom")) {
      if (isObject(source.homeRoom.colors)) next.homeRoom.colors = deepMerge(next.homeRoom.colors, source.homeRoom.colors);
      if (isObject(source.homeRoom.stats)) next.homeRoom.stats = deepMerge(next.homeRoom.stats, source.homeRoom.stats);
    }
    if (has("whispers") && Array.isArray(source.homeRoom.whispers)) {
      const ensureNextWhisperGroup = (name) => {
        const clean = String(name || "").trim();
        if (!clean) return null;
        let group = next.homeRoom.whisperGroups.find((item) => item.name === clean);
        if (!group) {
          group = { id: uid("wg"), name: clean, order: next.homeRoom.whisperGroups.length, createdAt: Date.now() };
          next.homeRoom.whisperGroups.push(group);
        }
        return group;
      };
      const groupIdMap = new Map();
      if (Array.isArray(source.homeRoom.whisperGroups)) {
        for (const group of source.homeRoom.whisperGroups) {
          if (!group || !group.name) continue;
          const target = ensureNextWhisperGroup(group.name);
          if (target && group.id) groupIdMap.set(group.id, target.id);
        }
      }
      const existingWhispers = new Set(next.homeRoom.whispers.map((item) => `${item.groupId || ""}::${normalizeText(item.text)}`));
      source.homeRoom.whispers
        .filter((item) => item && item.id && !String(item.id).startsWith(DEFAULT_WHISPER_PREFIX))
        .forEach((item) => {
          const text = String(item.text || "").trim();
          if (!text) return;
          let groupId = "";
          if (item.groupId && groupIdMap.has(item.groupId)) groupId = groupIdMap.get(item.groupId);
          else if (typeof item.groupId === "string" && next.homeRoom.whisperGroups.some((group) => group.id === item.groupId)) groupId = item.groupId;
          const key = `${groupId}::${normalizeText(text)}`;
          if (existingWhispers.has(key)) return;
          existingWhispers.add(key);
          next.homeRoom.whispers.push({ ...item, text, groupId });
        });
    }
    if (has("deepChat") && Array.isArray(source.homeRoom.deepChat)) next.homeRoom.deepChat = source.homeRoom.deepChat;
  }
  return next;
}

function openExportDataSheet() {
  const selected = new Set(DATA_MODULES.map((module) => module.key));
  showSheet({
    title: "导出用户数据",
    body: `
      <p class="hint-text">勾选要导出的内容，没勾选的不会写进文件。</p>
      <div class="export-types">
        ${DATA_MODULES.map((module) => `
          <label class="export-type">
            <input type="checkbox" data-data-module="${module.key}" checked>
            <span>${module.label}</span>
            <b>${module.hint}</b>
          </label>
        `).join("")}
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="doExportData">导出所选</button>`,
    onMount(host) {
      host.querySelectorAll("[data-data-module]").forEach((input) => {
        input.addEventListener("change", () => {
          if (input.checked) selected.add(input.dataset.dataModule);
          else selected.delete(input.dataset.dataModule);
        });
      });
      host.querySelector("#doExportData")?.addEventListener("click", () => {
        const chosen = DATA_MODULES.map((module) => module.key).filter((key) => selected.has(key));
        if (!chosen.length) {
          toast("至少选一项");
          return;
        }
        closeSheet();
        setTimeout(() => exportAllData(chosen), 80);
      });
    },
  });
}

function exportAllData(modules = null) {
  const data = collectUserData(modules);
  const payload = {
    format: "mengjian-user-data",
    version: 4,
    exportedAt: new Date().toISOString(),
    source: "梦间",
    modules: Array.isArray(modules) ? modules : dataModulesIn(data),
    data,
  };
  downloadFile(`梦间-用户数据-${dateKey()}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  toast("已导出用户数据");
}

function openImportDataSheet(source) {
  const available = dataModulesIn(source);
  if (!available.length) {
    toast("文件里没有可导入的内容");
    return;
  }
  const selected = new Set(available);
  showSheet({
    title: "导入用户数据",
    body: `
      <p class="hint-text">勾选要恢复的内容，没勾选的部分会保留当前数据。</p>
      <div class="export-types">
        ${DATA_MODULES.filter((module) => available.includes(module.key)).map((module) => `
          <label class="export-type">
            <input type="checkbox" data-data-module="${module.key}" checked>
            <span>${module.label}</span>
            <b>${module.hint}</b>
          </label>
        `).join("")}
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="doImportData">导入所选</button>`,
    onMount(host) {
      host.querySelectorAll("[data-data-module]").forEach((input) => {
        input.addEventListener("change", () => {
          if (input.checked) selected.add(input.dataset.dataModule);
          else selected.delete(input.dataset.dataModule);
        });
      });
      host.querySelector("#doImportData")?.addEventListener("click", () => {
        const chosen = available.filter((key) => selected.has(key));
        if (!chosen.length) {
          toast("至少选一项");
          return;
        }
        showConfirm("导入用户数据", "只会覆盖勾选的内容，其余保持当前数据。", "导入", async () => {
          const merged = buildImportedState(source, chosen);
          merged.savedAt = Date.now();
          S = merged;
          ensureState();
          // 导入进来的表情包图片放进 IndexedDB，避免主状态再次被图片撑爆。
          await prepareStickerMedia();
          seedUnratedRatings();
          saveState({ force: true });
          ui.draft = "";
          ui.quoteId = null;
          applyAppearance();
          renderHome();
          if (currentApp()) renderApp();
          closeSheet();
          toast("已导入用户数据");
        });
      });
    },
  });
}

function importAllData() {
  pickFile(".json,application/json", (file) => {
    readFileText(file, (text) => {
      try {
        const parsed = JSON.parse(text);
        if (!isObject(parsed)) throw new Error("invalid");
        const source = isObject(parsed.data) ? parsed.data : parsed;
        openImportDataSheet(source);
      } catch (error) {
        toast("文件无法读取");
      }
    });
  });
}

function resetAllData() {
  showConfirm("重置所有数据", "字卡、消息、信件、账本和手账都会被清空。", "重置", async () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_META_KEY);
      localStorage.removeItem(CHAT_STORAGE_KEY);
      localStorage.removeItem(STORAGE_CORRUPT_KEY);
    } catch (error) {}
    await closeStateDB();
    stateDB = null;
    stateDBPromise = null;
    idbRestored = false;
    idbLastQueued = null;
    lastIdbStamp = 0;
    await deleteStateDB();
    // 重置后本次页面就是唯一数据源，避免稍后又被“空本地”判定为需要恢复。
    bootHadLocalState = true;
    S = makeDefaultState();
    ensureState();
    saveState();
    baseStamp = Number(S.savedAt) || 0;
    ui.appStack = [];
    ui.draft = "";
    ui.quoteId = null;
    clearSessionUi();
    $("#appLayer")?.classList.remove("active");
    const layer = $("#appLayer");
    if (layer) layer.innerHTML = "";
    closeSheet();
    applyAppearance();
    renderHome();
    toast("已重置所有数据");
  }, true);
}

/* =========================================================
   Proactive chat
   ========================================================= */

function scheduleProactiveChat() {
  clearTimeout(ui.proactiveTimer);
  if (!S.settings.proactiveEnabled) {
    S.chat.nextProactiveAt = null;
    syncProactiveNotification();
    return;
  }
  if (!S.chat.nextProactiveAt) {
    S.chat.nextProactiveAt = nextProactiveTimestamp();
    saveState();
  }
  const wait = Math.max(900, S.chat.nextProactiveAt - Date.now());
  ui.proactiveTimer = setTimeout(fireProactiveChat, wait);
  syncProactiveNotification();
}

function proactiveNotificationBodies() {
  const cards = availableCards()
    .map((card) => normalizeText(card.text).slice(0, 90))
    .filter(Boolean);
  if (!cards.length) return ["想你了，等你回来。"];
  return sample(cards, Math.min(4, cards.length));
}

function syncProactiveNotification() {
  const bridge = window.DreamNotify;
  if (!bridge) return;
  const enabled = S.settings.notify
    && S.settings.proactiveEnabled
    && ("Notification" in window)
    && Notification.permission === "granted";
  if (!enabled || document.visibilityState !== "hidden" || !S.chat.nextProactiveAt) {
    bridge.clear();
    return;
  }
  let dueAt = Number(S.chat.nextProactiveAt) + 3 * 60000;
  if (!Number.isFinite(dueAt)) {
    bridge.clear();
    return;
  }
  if (isQuietNow(dueAt)) dueAt = nextQuietEnd(dueAt) + randInt(5, 15) * 60000;
  if (dueAt <= Date.now()) {
    bridge.clear();
    return;
  }
  const bodies = proactiveNotificationBodies();
  bridge.schedule({
    at: dueAt,
    title: S.profile.partnerName || "他",
    body: bodies[0],
    bodies,
    minMinutes: Math.max(1, Number(S.settings.proactiveMin) || 25),
    maxMinutes: Math.max(1, Number(S.settings.proactiveMax) || 70),
    quietEnabled: Boolean(S.settings.quietEnabled),
    quietStart: S.settings.quietStart || "23:30",
    quietEnd: S.settings.quietEnd || "07:30",
  });
}

function fireProactiveChat() {
  if (!S.settings.proactiveEnabled) return;
  if (isQuietNow()) {
    S.chat.nextProactiveAt = nextQuietEnd() + randInt(4, 18) * 60000;
    saveState();
    scheduleProactiveChat();
    return;
  }
  if (S.chat.pendingReply) {
    S.chat.nextProactiveAt = Date.now() + randInt(2, 6) * 60000;
    saveState();
    scheduleProactiveChat();
    return;
  }
  if (!availableCards().length && !stickerCards().length) {
    S.chat.nextProactiveAt = Date.now() + randInt(10, 30) * 60000;
    saveState();
    scheduleProactiveChat();
    return;
  }
  S.chat.pendingReply = {
    dueAt: Date.now() + randInt(1300, 3200),
    source: "proactive",
    count: null,
    quote: true,
    transfer: true,
  };
  ui.typing = true;
  saveState();
  refreshApp("chat");
  scheduleReplyTimer();
}

function formatDateFull(key) {
  const date = parseDateKey(key);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatMonthDay(key) {
  const date = parseDateKey(key);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

const SHOP_CATEGORIES = [
  { key: "clothing", name: "服饰", mode: "mall", icon: "bag", variants: ["S", "M", "L", "XL"], items: ["雾灰针织开衫", "白色棉质衬衫", "垂感阔腿裤", "羊绒围巾", "柔软家居服", "复古牛仔外套", "黑色吊带裙", "轻羽绒马甲", "亚麻长裙", "情侣卫衣", "羊毛袜", "贝雷帽"] },
  { key: "daily", name: "日用", mode: "mall", icon: "box", variants: ["标准", "加厚"], items: ["香氛洗衣液", "云朵纸巾", "陶瓷马克杯", "亚麻抱枕", "木质梳子", "暖光小夜灯", "收纳藤篮", "香薰蜡烛", "柔软浴巾", "玻璃花瓶", "桌面日历", "长柄雨伞"] },
  { key: "digital", name: "数码", mode: "mall", icon: "monitor", variants: ["雾白", "曜黑", "雾灰"], items: ["无线耳机", "便携音箱", "电子阅读器", "拍立得相机", "桌面加湿器", "智能手环", "机械键盘", "复古游戏机", "充电宝", "蓝牙麦克风", "迷你投影仪", "像素闹钟"] },
  { key: "intimate", name: "私密", mode: "mall", icon: "heart", variants: ["玫瑰", "白茶", "雪松"], items: ["真丝睡裙", "蕾丝眼罩", "香氛身体乳", "丝质发带", "情侣睡衣", "温水按摩油", "柔软毛毯", "香氛浴盐", "丝绸枕套", "晨袍"] },
  { key: "jewelry", name: "首饰", mode: "mall", icon: "sparkle", variants: ["银色", "金色", "玫瑰金"], items: ["细银项链", "珍珠耳钉", "月光石手链", "素圈戒指", "锁骨链", "小雏菊胸针", "银质脚链", "情侣手绳", "琥珀吊坠", "星形耳线"] },
  { key: "home", name: "家居", mode: "mall", icon: "home", variants: ["奶油白", "原木色", "雾灰"], items: ["奶油风地毯", "落地灯", "床品四件套", "原木床头柜", "全身镜", "香樟木衣柜", "梳妆台", "遮光窗帘", "懒人沙发", "壁挂画", "绿植盆栽", "床边小桌"] },
  { key: "drink", name: "饮品", mode: "food", icon: "cup", variants: ["常温", "少冰", "热饮"], items: ["桂花乌龙", "生椰拿铁", "草莓奶昔", "青提气泡水", "热可可", "柠檬蜂蜜茶", "芋泥波波", "冷萃咖啡", "白桃苏打", "杨枝甘露"] },
  { key: "snack", name: "零食", mode: "food", icon: "box", variants: ["小份", "大份"], items: ["海盐薯片", "黄油曲奇", "芒果干", "焦糖瓜子", "黑巧克力", "肉松小贝", "芝士条", "辣味豆干", "蜂蜜坚果", "爆米花"] },
  { key: "fruit", name: "水果", mode: "food", icon: "leaf", variants: ["一份", "双份"], items: ["阳光玫瑰", "草莓盒", "蓝莓", "车厘子", "芒果", "蜜瓜", "柚子", "无花果", "水蜜桃", "菠萝"] },
  { key: "dessert", name: "甜品", mode: "food", icon: "gift", variants: ["单份", "双份"], items: ["提拉米苏", "巴斯克", "草莓蛋糕", "抹茶千层", "可颂", "蛋挞", "泡芙", "布丁", "马卡龙", "冰淇淋"] },
  { key: "breakfast", name: "早餐", mode: "food", icon: "sun", variants: ["标准", "加量"], items: ["豆浆油条", "小笼包", "三明治", "燕麦粥", "煎蛋吐司", "皮蛋瘦肉粥", "饭团", "牛奶麦片", "红糖馒头", "肠粉"] },
  { key: "lunch", name: "午餐", mode: "food", icon: "cup", variants: ["标准", "加量"], items: ["番茄牛腩饭", "照烧鸡腿饭", "麻辣香锅", "咖喱饭", "牛肉面", "轻食沙拉", "寿司拼盘", "煲仔饭", "螺蛳粉", "手工饺子"] },
  { key: "dinner", name: "晚餐", mode: "food", icon: "moon", variants: ["标准", "加量"], items: ["火锅双人餐", "烤肉拼盘", "清蒸鱼", "家常小炒", "寿喜锅", "海鲜粥", "奶油意面", "烤鸡", "酸菜鱼", "小碗菜"] },
  { key: "bbq", name: "烧烤", mode: "food", icon: "sparkle", variants: ["微辣", "中辣", "不辣"], items: ["羊肉串", "烤五花", "烤鸡翅", "烤茄子", "烤玉米", "烤韭菜", "烤生蚝", "烤年糕", "烤馒头片", "烤香肠"] },
];

function shopCategory(key) {
  return SHOP_CATEGORIES.find((item) => item.key === key) || SHOP_CATEGORIES[0];
}

function shopBaseProducts() {
  const list = [];
  for (const category of SHOP_CATEGORIES) {
    category.items.forEach((name, index) => {
      const food = category.mode === "food";
      const price = food ? 8 + (hashString(name) % 520) / 10 : 39 + (hashString(name) % 8600) / 10;
      list.push({
        id: `base-${category.key}-${index}`,
        name,
        category: category.key,
        price: Math.round(price * 10) / 10,
        tags: [category.name, index % 4 === 0 ? "热卖" : index % 3 === 0 ? "新品" : "精选"],
        detail: food ? "热腾腾地送到你手里。" : "给日常添一点温柔。",
        custom: false,
      });
    });
  }
  return list;
}

function shopProducts() {
  return shopBaseProducts().concat(S.shop.custom || []);
}

function shopProductById(id) {
  return shopProducts().find((product) => product.id === id);
}

function shopCartCount() {
  return (S.shop.cart || []).reduce((sum, item) => sum + item.qty, 0);
}

function shopCartTotal() {
  return (S.shop.cart || []).reduce((sum, item) => sum + item.price * item.qty, 0);
}

function shopModeCategories(mode) {
  return SHOP_CATEGORIES.filter((category) => category.mode === mode);
}

function shopVisibleProducts() {
  const query = normalizeText(ui.shopSearch).toLowerCase();
  const modeCategories = new Set(shopModeCategories(ui.shopMode).map((category) => category.key));
  return shopProducts().filter((product) => {
    if (!modeCategories.has(product.category)) return false;
    if (ui.shopCategory !== "all" && product.category !== ui.shopCategory) return false;
    if (query) {
      const haystack = `${product.name} ${product.tags.join(" ")} ${shopCategory(product.category).name}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

function renderShopApp() {
  const tab = ["mall", "cart", "orders"].includes(ui.shopTab) ? ui.shopTab : "mall";
  const pending = (S.shop.orders || []).filter((order) => !["已完成", "已取消"].includes(order.status)).length;
  return `
    <div class="app shop-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">商城</div></div>
        <div class="header-actions">
          <button class="icon-btn" id="shopCreateBtn" aria-label="创建商品">${icon("plus", 18)}</button>
        </div>
      </header>
      <div class="app-body shop-body">
        ${tab === "mall" ? shopMallHTML() : tab === "cart" ? shopCartHTML() : shopOrdersHTML()}
      </div>
      <nav class="shop-bottom-tabs">
        <button class="${tab === "mall" ? "active" : ""}" data-shop-tab="mall">
          ${icon("bag", 19)}<span>商城</span>
        </button>
        <button class="${tab === "cart" ? "active" : ""}" data-shop-tab="cart">
          ${icon("cart", 19)}<span>购物车</span>
          ${shopCartCount() ? `<i class="shop-tab-badge">${shopCartCount() > 99 ? "99+" : shopCartCount()}</i>` : ""}
        </button>
        <button class="${tab === "orders" ? "active" : ""}" data-shop-tab="orders">
          ${icon("box", 19)}<span>订单</span>
          ${pending ? `<i class="shop-tab-badge">${pending > 99 ? "99+" : pending}</i>` : ""}
        </button>
      </nav>
    </div>
  `;
}

function shopMallHTML() {
  const modeCategories = shopModeCategories(ui.shopMode);
  return `
    <div class="shop-search">
      ${icon("search", 16)}
      <input class="shop-search-input" id="shopSearchInput" type="text" value="${escapeAttr(ui.shopSearch)}" placeholder="搜一件想要的东西">
      ${ui.shopSearch ? `<button class="shop-search-clear" id="shopSearchClear" aria-label="清空">${icon("close", 13)}</button>` : ""}
    </div>
    <div class="segmented shop-mode">
      <button class="${ui.shopMode === "mall" ? "active" : ""}" data-shop-mode="mall">商城</button>
      <button class="${ui.shopMode === "food" ? "active" : ""}" data-shop-mode="food">外卖</button>
    </div>
    <div class="chip-row shop-categories">
      <button class="chip ${ui.shopCategory === "all" ? "active" : ""}" data-shop-category="all">全部</button>
      ${modeCategories.map((category) => `<button class="chip ${ui.shopCategory === category.key ? "active" : ""}" data-shop-category="${category.key}">${category.name}</button>`).join("")}
    </div>
    <div id="shopProductArea">${shopProductsAreaHTML()}</div>
  `;
}

function shopProductsAreaHTML() {
  const products = shopVisibleProducts();
  if (!products.length) {
    return `
      <div class="empty shop-empty">
        ${icon("bag", 34)}
        <p>没有找到这件东西</p>
        <button class="btn primary sm" id="shopCreateFromSearch">把它加进商城</button>
      </div>
    `;
  }
  return `
    <div class="shop-grid">
      ${products.map((product) => {
        const category = shopCategory(product.category);
        return `
          <button class="shop-product" data-shop-product="${product.id}">
            <span class="shop-product-art tone-${product.custom ? "rose" : "stone"}">${icon(category.icon, 28)}</span>
            <span class="shop-product-body">
              <span class="shop-product-tags">${product.tags.slice(0, 2).map((tag) => `<i>${escapeHTML(tag)}</i>`).join("")}</span>
              <span class="shop-product-name">${escapeHTML(product.name)}</span>
              <span class="shop-product-cat">${category.name}</span>
              <span class="shop-product-foot">
                <span class="shop-price">¥${formatMoney(product.price)}</span>
                <span class="shop-add">${icon("plus", 14)}</span>
              </span>
            </span>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function shopCartHTML() {
  const cart = S.shop.cart || [];
  if (!cart.length) {
    return `<div class="empty">${icon("cart", 34)}<p>购物车还是空的</p></div>`;
  }
  return `
    <div class="shop-cart-list">
      ${cart.map((item) => `
        <div class="shop-cart-item">
          <span class="shop-product-art tone-stone">${icon(shopCategory(item.category).icon, 22)}</span>
          <div class="shop-cart-main">
            <div class="shop-cart-name">${escapeHTML(item.name)}</div>
            <div class="shop-cart-meta">${escapeHTML(item.variant || "标准")} · ¥${formatMoney(item.price)}</div>
            <div class="shop-qty">
              <button data-cart-minus="${item.id}" aria-label="减少">${icon("minus", 13)}</button>
              <span>${item.qty}</span>
              <button data-cart-plus="${item.id}" aria-label="增加">${icon("plus", 13)}</button>
            </div>
          </div>
          <button class="shop-cart-remove" data-cart-remove="${item.id}" aria-label="移除">${icon("trash", 15)}</button>
        </div>
      `).join("")}
    </div>
    <div class="shop-checkout-bar">
      <div class="shop-total"><span>合计</span><strong>¥${formatMoney(shopCartTotal())}</strong></div>
      <button class="btn primary" id="shopCheckoutBtn">结算</button>
    </div>
  `;
}

function ensureOrderTimers(order) {
  if (!order || order.status === "已取消") return order;
  if (!order.createdAt) order.createdAt = Date.now();
  if (!order.shipAt) order.shipAt = order.createdAt + (order.kind === "food" ? 0 : randInt(2, 8) * 60000);
  if (!order.deliverAt) order.deliverAt = order.kind === "food"
    ? order.createdAt + randInt(15, 35) * 60000
    : order.shipAt + randInt(18, 40) * 60000;
  if (!order.partnerConfirmAt) order.partnerConfirmAt = order.deliverAt + randInt(2, 7) * 60000;
  return order;
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours > 0) return `${hours}小时${minutes}分`;
  if (minutes > 0) return `${minutes}分${String(seconds).padStart(2, "0")}秒`;
  return `${seconds}秒`;
}

function orderCountdownText(order) {
  const now = Date.now();
  if (order.status === "待发货") return `预计 ${formatCountdown(order.shipAt - now)} 后发货`;
  if (order.status === "待送达") return `${formatCountdown(order.deliverAt - now)} 后送达`;
  if (order.status === "已送达") return "已送达 · 等待确认收货";
  if (order.status === "已完成") return "已确认收货";
  return "";
}

function checkShopDeliveries() {
  let changed = false;
  let delivered = false;
  let confirmed = false;
  for (const order of S.shop.orders || []) {
    if (order.status === "已取消" || order.status === "已完成") continue;
    ensureOrderTimers(order);
    const now = Date.now();
    if (order.status === "待发货" && now >= order.shipAt) {
      order.status = "待送达";
      changed = true;
    }
    if (order.status === "待送达" && now >= order.deliverAt) {
      order.status = "已送达";
      order.deliveredAt = now;
      changed = true;
      delivered = true;
    }
    if (order.status === "已送达" && now >= order.partnerConfirmAt) {
      order.status = "已完成";
      order.confirmedBy = "partner";
      changed = true;
      confirmed = true;
    }
  }
  if (changed) {
    saveState();
    if (currentApp() === "shop") {
      refreshApp("shop");
      if (delivered) toast("包裹已送达");
      else if (confirmed) toast(`${S.profile.partnerName || "他"}已确认收货`);
    } else {
      addBadge("shop");
    }
  }
  return changed;
}

function tickShopCountdowns() {
  if (currentApp() !== "shop") return;
  if (checkShopDeliveries()) return;
  $$("[data-order-countdown]").forEach((el) => {
    const order = S.shop.orders.find((entry) => entry.id === el.dataset.orderCountdown);
    if (!order) return;
    el.textContent = orderCountdownText(order);
  });
}

function shopOrdersHTML() {
  const filters = [
    { key: "all", label: "全部" },
    { key: "待发货", label: "待发货" },
    { key: "待送达", label: "待送达" },
    { key: "已送达", label: "待收货" },
    { key: "已完成", label: "已完成" },
    { key: "已取消", label: "已取消" },
  ];
  const filter = filters.some((item) => item.key === ui.shopOrderFilter) ? ui.shopOrderFilter : "all";
  const orders = (S.shop.orders || []).slice().sort((a, b) => b.createdAt - a.createdAt)
    .filter((order) => filter === "all" || order.status === filter);
  return `
    <div class="chip-row shop-order-filters">
      ${filters.map((item) => `<button class="chip ${filter === item.key ? "active" : ""}" data-shop-order-filter="${item.key}">${item.label}</button>`).join("")}
    </div>
    ${orders.length ? `
      <div class="shop-order-list">
        ${orders.map((order) => {
          ensureOrderTimers(order);
          const payer = order.paidBy === "partner" ? (S.profile.partnerName || "他") : (S.profile.userName || "我");
          const countdown = orderCountdownText(order);
          return `
            <div class="shop-order">
              <div class="shop-order-head">
                <span class="shop-order-status status-${order.status}">${order.status}</span>
                <span class="shop-order-time">${formatRelative(order.createdAt)}</span>
              </div>
              <div class="shop-order-items">
                ${order.items.map((item) => `
                  <div class="shop-order-item">
                    <span>${escapeHTML(item.name)}</span>
                    <span class="shop-order-item-meta">${escapeHTML(item.variant || "标准")} × ${item.qty}</span>
                  </div>
                `).join("")}
              </div>
              <div class="shop-order-foot">
                <span class="shop-order-total">¥${formatMoney(order.total)}</span>
                <span class="shop-order-payer">由${escapeHTML(payer)}购买</span>
              </div>
              ${countdown ? `<div class="shop-order-countdown ${order.status === "待送达" ? "arriving" : ""}" data-order-countdown="${order.id}">${countdown}</div>` : ""}
              <div class="shop-order-actions">
                ${order.status === "待发货" ? `<button class="btn sm" data-order-cancel="${order.id}">取消订单</button>` : ""}
                ${order.status === "已送达" ? `<button class="btn sm primary" data-order-done="${order.id}">确认收货</button>` : ""}
                ${order.status === "已完成" || order.status === "已取消" ? `<button class="btn sm" data-order-rebuy="${order.id}">再来一单</button>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    ` : `<div class="empty">${icon("box", 34)}<p>还没有订单</p></div>`}
  `;
}

function bindShopApp() {
  $$("[data-shop-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.shopTab = button.dataset.shopTab;
      renderApp();
    });
  });
  $$("[data-shop-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.shopMode = button.dataset.shopMode;
      ui.shopCategory = "all";
      renderApp();
    });
  });
  $$("[data-shop-category]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.shopCategory = button.dataset.shopCategory;
      renderApp();
    });
  });
  $$("[data-shop-product]").forEach((button) => {
    button.addEventListener("click", () => {
      const product = shopProductById(button.dataset.shopProduct);
      if (product) openShopProductSheet(product);
    });
  });
  $("#shopCreateBtn")?.addEventListener("click", () => openShopCreateSheet(ui.shopSearch));
  $("#shopCreateFromSearch")?.addEventListener("click", () => openShopCreateSheet(ui.shopSearch));
  $("#shopSearchInput")?.addEventListener("input", (event) => {
    ui.shopSearch = event.target.value;
    const area = $("#shopProductArea");
    if (area) {
      area.innerHTML = shopProductsAreaHTML();
      bindShopProductButtons();
    }
    const clear = $("#shopSearchClear");
    if (clear) clear.hidden = !ui.shopSearch;
  });
  $("#shopSearchClear")?.addEventListener("click", () => {
    ui.shopSearch = "";
    renderApp();
  });

  $$("[data-cart-plus]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = S.shop.cart.find((entry) => entry.id === button.dataset.cartPlus);
      if (!item) return;
      item.qty = clamp(item.qty + 1, 1, 99);
      saveState();
      renderApp();
    });
  });
  $$("[data-cart-minus]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = S.shop.cart.find((entry) => entry.id === button.dataset.cartMinus);
      if (!item) return;
      item.qty = clamp(item.qty - 1, 1, 99);
      saveState();
      renderApp();
    });
  });
  $$("[data-cart-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      S.shop.cart = S.shop.cart.filter((entry) => entry.id !== button.dataset.cartRemove);
      saveState();
      renderApp();
    });
  });
  $("#shopCheckoutBtn")?.addEventListener("click", openShopCheckoutSheet);
  $$("[data-shop-order-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.shopOrderFilter = button.dataset.shopOrderFilter;
      renderApp();
    });
  });
  $$("[data-order-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      const order = S.shop.orders.find((entry) => entry.id === button.dataset.orderCancel);
      if (!order) return;
      order.status = "已取消";
      saveState();
      renderApp();
      toast("订单已取消");
    });
  });
  $$("[data-order-done]").forEach((button) => {
    button.addEventListener("click", () => {
      const order = S.shop.orders.find((entry) => entry.id === button.dataset.orderDone);
      if (!order) return;
      order.status = "已完成";
      order.confirmedBy = "me";
      order.confirmedAt = Date.now();
      saveState();
      renderApp();
      toast("已确认收货");
    });
  });
  $$("[data-order-rebuy]").forEach((button) => {
    button.addEventListener("click", () => {
      const order = S.shop.orders.find((entry) => entry.id === button.dataset.orderRebuy);
      if (!order) return;
      order.items.forEach((item) => addShopCartItem(item));
      saveState();
      ui.shopTab = "cart";
      renderApp();
      toast("已放回购物车");
    });
  });

  if (S.shop.pendingPay?.length) setTimeout(maybeShowPartnerPayPrompt, 420);
}

function bindShopProductButtons() {
  $$("[data-shop-product]").forEach((button) => {
    button.addEventListener("click", () => {
      const product = shopProductById(button.dataset.shopProduct);
      if (product) openShopProductSheet(product);
    });
  });
  $("#shopCreateFromSearch")?.addEventListener("click", () => openShopCreateSheet(ui.shopSearch));
}

function addShopCartItem(item) {
  const existing = S.shop.cart.find((entry) => entry.productId === item.productId && entry.variant === item.variant);
  if (existing) {
    existing.qty = clamp(existing.qty + item.qty, 1, 99);
    return;
  }
  S.shop.cart.push({ ...item, id: uid("ci") });
}

function openShopProductSheet(product) {
  const category = shopCategory(product.category);
  const variants = category.variants || ["标准"];
  let variant = variants[0];
  let qty = 1;
  showSheet({
    title: product.name,
    body: `
      <div class="shop-detail">
        <div class="shop-detail-art">${icon(category.icon, 46)}</div>
        <div class="shop-detail-price">¥${formatMoney(product.price)}</div>
        <div class="shop-detail-tags">${product.tags.map((tag) => `<i>${escapeHTML(tag)}</i>`).join("")}</div>
        <p class="shop-detail-desc">${escapeHTML(product.detail || "给日常添一点温柔。")}</p>
        <div class="shop-detail-label">${category.name === "服饰" ? "尺码" : category.key === "intimate" ? "香型" : "规格"}</div>
        <div class="chip-row" id="shopVariants">
          ${variants.map((item, index) => `<button class="chip ${index === 0 ? "active" : ""}" data-shop-variant="${escapeAttr(item)}">${escapeHTML(item)}</button>`).join("")}
        </div>
        <div class="shop-detail-label">数量</div>
        <div class="shop-qty big">
          <button id="shopQtyMinus" aria-label="减少">${icon("minus", 14)}</button>
          <span id="shopQtyValue">1</span>
          <button id="shopQtyPlus" aria-label="增加">${icon("plus", 14)}</button>
        </div>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="shopAddCart">加入购物车</button>`,
    onMount(host) {
      host.querySelectorAll("[data-shop-variant]").forEach((button) => {
        button.addEventListener("click", () => {
          variant = button.dataset.shopVariant;
          host.querySelectorAll("[data-shop-variant]").forEach((item) => item.classList.toggle("active", item === button));
        });
      });
      const paintQty = () => {
        host.querySelector("#shopQtyValue").textContent = qty;
      };
      host.querySelector("#shopQtyMinus").addEventListener("click", () => {
        qty = clamp(qty - 1, 1, 99);
        paintQty();
      });
      host.querySelector("#shopQtyPlus").addEventListener("click", () => {
        qty = clamp(qty + 1, 1, 99);
        paintQty();
      });
      host.querySelector("#shopAddCart").addEventListener("click", () => {
        addShopCartItem({
          productId: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          variant,
          qty,
        });
        saveState();
        closeSheet();
        toast("已加入购物车");
      });
    },
  });
}

function openShopCheckoutSheet() {
  if (!S.shop.cart.length) {
    toast("购物车还是空的");
    return;
  }
  const total = shopCartTotal();
  const kind = ui.shopMode === "food" ? "food" : "mall";
  showSheet({
    title: "结算",
    body: `
      <div class="shop-checkout-summary">
        <span>共 ${shopCartCount()} 件</span>
        <strong>¥${formatMoney(total)}</strong>
      </div>
      <div class="action-list">
        <button class="action-item" data-pay="me">${icon("bag", 17)}自己支付</button>
        <button class="action-item" data-pay="partner">${icon("heart", 17)}让对方支付</button>
      </div>
    `,
    onMount(host) {
      host.querySelectorAll("[data-pay]").forEach((button) => {
        button.addEventListener("click", () => {
          const paidBy = button.dataset.pay;
          const order = {
            id: uid("order"),
            items: S.shop.cart.map((item) => ({ ...item })),
            total,
            kind,
            paidBy,
            status: kind === "food" ? "待送达" : "待发货",
            createdAt: Date.now(),
          };
          ensureOrderTimers(order);
          S.shop.orders.push(order);
          S.shop.cart = [];
          saveState();
          closeSheet();
          ui.shopTab = "orders";
          renderApp();
          toast(paidBy === "partner" ? "对方已经替你付好" : "下单成功");
        });
      });
    },
  });
}

function openShopCreateSheet(initialName = "") {
  let mode = ui.shopMode;
  const categories = shopModeCategories(mode);
  showSheet({
    title: "创建商品",
    body: `
      <div class="field">
        <label class="field-label">名称</label>
        <input class="input" id="customProductName" type="text" maxlength="30" value="${escapeAttr(initialName)}" placeholder="想要的东西">
      </div>
      <div class="field">
        <label class="field-label">分类</label>
        <select class="select" id="customProductCategory">
          ${categories.map((category) => `<option value="${category.key}">${category.name}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label class="field-label">价格</label>
        <input class="input" id="customProductPrice" type="number" min="0" step="0.1" placeholder="0">
      </div>
      <div class="field">
        <label class="field-label">描述</label>
        <textarea class="textarea" id="customProductDetail" placeholder="关于它的一点说明"></textarea>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveCustomProduct">放进商城</button>`,
    onMount(host) {
      host.querySelector("#saveCustomProduct").addEventListener("click", () => {
        const name = host.querySelector("#customProductName").value.trim();
        if (!name) {
          toast("给它起个名字");
          return;
        }
        const category = host.querySelector("#customProductCategory").value;
        const price = Math.max(0, Number(host.querySelector("#customProductPrice").value) || 0);
        S.shop.custom.push({
          id: uid("prod"),
          name,
          category,
          price,
          tags: [shopCategory(category).name, "自定义"],
          detail: host.querySelector("#customProductDetail").value.trim() || "只属于你的选择。",
          custom: true,
        });
        ui.shopMode = shopCategory(category).mode;
        ui.shopCategory = category;
        ui.shopSearch = "";
        saveState();
        closeSheet();
        ui.shopTab = "mall";
        renderApp();
        toast("已放进商城");
      });
    },
  });
}

function nextShopPartnerTimestamp() {
  return Date.now() + randInt(45, 170) * 60000;
}

function scheduleShopPartner() {
  clearTimeout(ui.shopPartnerTimer);
  const chance = clamp(Number(S.settings.partnerShopChance) || 0, 0, 100);
  if (chance <= 0) {
    S.shop.nextPartnerAt = null;
    return;
  }
  if (!S.shop.nextPartnerAt) {
    S.shop.nextPartnerAt = nextShopPartnerTimestamp();
    saveState();
  }
  ui.shopPartnerTimer = setTimeout(fireShopPartner, Math.max(2000, S.shop.nextPartnerAt - Date.now()));
}

function fireShopPartner() {
  const chance = clamp(Number(S.settings.partnerShopChance) || 0, 0, 100);
  if (chance <= 0) {
    S.shop.nextPartnerAt = null;
    saveState();
    return;
  }
  if (isQuietNow()) {
    S.shop.nextPartnerAt = nextQuietEnd() + randInt(20, 70) * 60000;
    saveState();
    scheduleShopPartner();
    return;
  }
  if (Math.random() * 100 < chance) partnerShopEvent();
  S.shop.nextPartnerAt = nextShopPartnerTimestamp();
  saveState();
  scheduleShopPartner();
}

function partnerShopEvent() {
  const products = shopProducts().filter((product) => !product.custom);
  if (!products.length) return;
  const product = pick(products);
  const qty = randInt(1, 2);
  const item = {
    productId: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    variant: pick(shopCategory(product.category).variants || ["标准"]),
    qty,
  };
  if (Math.random() < 0.5) {
    const order = {
      id: uid("order"),
      items: [item],
      total: product.price * qty,
      kind: shopCategory(product.category).mode === "food" ? "food" : "mall",
      paidBy: "partner",
      status: shopCategory(product.category).mode === "food" ? "待送达" : "待发货",
      createdAt: Date.now(),
    };
    ensureOrderTimers(order);
    S.shop.orders.push(order);
    saveState();
    if (currentApp() !== "shop") addBadge("shop");
    else refreshApp("shop");
    toast(`${S.profile.partnerName || "他"}买下了${product.name}`);
    return;
  }
  S.shop.pendingPay.push({
    id: uid("pay"),
    item,
    total: product.price * qty,
    createdAt: Date.now(),
  });
  saveState();
  if (currentApp() === "shop") maybeShowPartnerPayPrompt();
  else {
    addBadge("shop");
    notifyPartner({ type: "text", text: `想让你帮他付 ${product.name}` });
  }
}

function maybeShowPartnerPayPrompt() {
  if (!S.shop.pendingPay?.length) return;
  const pending = S.shop.pendingPay[0];
  showSheet({
    title: "帮他付一下",
    body: `
      <div class="shop-detail">
        <div class="shop-detail-art">${icon(shopCategory(pending.item.category).icon, 46)}</div>
        <div class="shop-detail-name">${escapeHTML(pending.item.name)}</div>
        <div class="shop-detail-price">¥${formatMoney(pending.total)}</div>
        <p class="shop-detail-desc">${escapeHTML(S.profile.partnerName || "他")}把喜欢的东西放进了购物车，等你来付。</p>
      </div>
    `,
    actions: `<button class="btn ghost" id="partnerPayDecline">拒绝</button><button class="btn primary" id="partnerPayAccept">我来付</button>`,
    onMount(host) {
      host.querySelector("#partnerPayDecline").addEventListener("click", () => {
        S.shop.pendingPay = S.shop.pendingPay.filter((entry) => entry.id !== pending.id);
        saveState();
        closeSheet();
        toast("已拒绝");
      });
      host.querySelector("#partnerPayAccept").addEventListener("click", () => {
        S.shop.orders.push({
          id: uid("order"),
          items: [{ ...pending.item }],
          total: pending.total,
          kind: shopCategory(pending.item.category).mode === "food" ? "food" : "mall",
          paidBy: "me",
          status: shopCategory(pending.item.category).mode === "food" ? "待送达" : "待发货",
          createdAt: Date.now(),
        });
        S.shop.pendingPay = S.shop.pendingPay.filter((entry) => entry.id !== pending.id);
        saveState();
        closeSheet();
        refreshApp("shop");
        toast("已经付好了");
      });
    },
  });
}

const ROOM_DIALOGUES = {
  window: [
    "窗帘被风掀起一点，光落在床沿。",
    "外面好像在慢慢变亮，今天也不错。",
    "要不要一起站到窗边看一会儿。",
  ],
  bed: [
    "被子还有一点温度，像刚离开不久。",
    "枕头上有你留下的浅痕。",
    "再躺五分钟吧，我陪你。",
  ],
  nightstand: [
    "床头柜上放着水杯和没看完的书。",
    "抽屉里塞着一些舍不得丢的小东西。",
    "把你常用的东西放在这一侧，伸手就能拿到。",
  ],
  lamp: [
    "暖黄的灯亮着，房间一下子柔软了。",
    "这盏灯总会留到你回来。",
    "要不要调暗一点，适合说悄悄话。",
  ],
  bookshelf: [
    "书架上的书按颜色排得乱七八糟。",
    "有一本被翻到一半，夹着你的书签。",
    "最上层放着一只旧相机和几颗玻璃弹珠。",
  ],
  beanbagPink: [
    "粉色的懒人沙发陷下去一小块。",
    "坐在这里刚好可以靠着你。",
    "给你留了位置，靠垫也拍松了。",
  ],
  beanbagBlue: [
    "蓝色的那只更大一点，坐着更稳。",
    "我常在这里等你坐下。",
    "两个人面对面发呆也很舒服。",
  ],
  rug: [
    "圆地毯踩上去很软，像一小片云。",
    "边角有一点卷起来了。",
    "光脚踩上去，会被绒毛轻轻蹭到。",
  ],
  wardrobe: [
    "衣柜里一半是你的衣服，一半是我的。",
    "最左边那件外套还带着外面的味道。",
    "要不要一起挑一件明天穿的。",
  ],
  vanity: [
    "梳妆台的镜子里映着半间房。",
    "你的发圈又落在桌角了。",
    "镜子里的人看起来心情不错。",
  ],
  plush: [
    "一粉一蓝两只小雪人靠在一起。",
    "蓝色那只稍微大一点，像在护着粉色那只。",
    "捏了捏雪人的帽子，软软的。",
  ],
  slippers: [
    "两双拖鞋并排放在床边。",
    "粉色那双小一点，蓝色那双大一点。",
    "把你的拖鞋往床边挪了挪。",
  ],
  cups: [
    "两只杯子放在桌上，一粉一蓝。",
    "蓝色杯子里还剩一点温水。",
    "碰一下杯沿，声音很轻。",
  ],
  table: [
    "桌面上有一圈浅浅的杯印，像日子留下的痕迹。",
    "两只杯子并排放在桌上，靠得很近。",
    "桌子不大，但刚好够两个人面对面坐着。",
  ],
  plant: [
    "窗边的绿植又冒出一片新叶子。",
    "叶子上还挂着一点水汽，刚浇过水。",
    "它慢慢长，我们也慢慢过。",
  ],
  notes: [
    "墙上贴着两张便签，粉色和蓝色。",
    "蓝色的那张比粉色大一圈，写着晚安。",
    "便签边角翘起来，像在等谁读。",
  ],
};

const ROOM_STAT_KEYS = ["clean", "userMood", "partnerMood", "userEnergy", "partnerEnergy"];
const ROOM_INTERACTIONS = [
  { text: "把毯子往你那边拉了拉。", effect: { userMood: 2, partnerMood: 1 } },
  { text: "给你倒了杯温水，放在手边。", effect: { userEnergy: 3, partnerMood: 2 } },
  { text: "从背后轻轻抱住你，没说话。", effect: { userMood: 4, partnerMood: 3 } },
  { text: "把窗帘拉开一点，让风吹进来。", effect: { clean: 2, userMood: 1 } },
  { text: "把你的拖鞋摆正，鞋尖朝床。", effect: { clean: 3, partnerMood: 1 } },
  { text: "靠在门边看你，笑了一下。", effect: { userMood: 3, partnerMood: 2 } },
  { text: "把灯调暗，只留下床头那一盏。", effect: { userEnergy: 2, partnerEnergy: 2 } },
];

const ROOM_INVITES = {
  casual: [
    {
      activity: "打扫房间",
      done: "好呀，一起把房间收拾干净了。",
      effect: { clean: 14, userMood: 4, partnerMood: 4, userEnergy: -3, partnerEnergy: -3 },
    },
    {
      activity: "煮点东西",
      done: "好呀，一起煮了点热的。",
      effect: { clean: -3, userMood: 5, partnerMood: 5, userEnergy: 3, partnerEnergy: 3 },
    },
    {
      activity: "看一集剧",
      done: "好呀，靠在一起看完了一集。",
      effect: { userMood: 6, partnerMood: 6, userEnergy: -2, partnerEnergy: -2 },
    },
    {
      activity: "发一会儿呆",
      done: "好呀，就这样安静地待了一会儿。",
      effect: { userMood: 4, partnerMood: 5, userEnergy: 2, partnerEnergy: 2 },
    },
    {
      activity: "整理书架",
      done: "好呀，书架一下子整齐了。",
      effect: { clean: 9, userMood: 3, partnerMood: 3, userEnergy: -2, partnerEnergy: -2 },
    },
    {
      activity: "泡两杯热茶",
      done: "好呀，两杯热茶都冒着热气。",
      effect: { userMood: 4, partnerMood: 4, userEnergy: 2, partnerEnergy: 2 },
    },
    {
      activity: "把被子晒一晒",
      done: "好呀，被子变得蓬松又暖。",
      effect: { clean: 7, userMood: 2, partnerMood: 3, userEnergy: -1, partnerEnergy: -1 },
    },
  ],
  deep: [
    "对方悄悄靠近你，试图发出深度交流邀请",
    "对方把声音放轻，想和你深度聊一会儿",
    "对方关掉了灯，只留下床头的一盏，想和你深度交流",
  ],
};

function roomPhase() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 8) return "dawn";
  if (hour >= 8 && hour < 17) return "day";
  if (hour >= 17 && hour < 20) return "dusk";
  return "night";
}

function roomSVG() {
  return `
    <svg class="room-svg" viewBox="0 0 360 340" fill="none" aria-label="卧室" role="img">
      <defs>
        <pattern id="roomFloor" width="48" height="24" patternUnits="userSpaceOnUse">
          <rect width="48" height="24" fill="#d8b78c"/>
          <rect y="0" width="48" height="2" fill="#e5c99e"/>
          <rect y="22" width="48" height="2" fill="#c7a274"/>
          <rect x="0" y="10" width="21" height="1" fill="#ccaa7c"/>
          <rect x="27" y="16" width="14" height="1" fill="#cfae80"/>
          <rect x="6" y="4" width="2" height="1" fill="#c19c6f"/>
          <rect x="35" y="6" width="1" height="1" fill="#b99467"/>
          <rect x="16" y="18" width="1" height="1" fill="#b99467"/>
        </pattern>
        <pattern id="roomRug" width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#ead9ba"/>
          <rect x="3" y="4" width="7" height="7" rx="2" fill="#e2b6bd"/>
          <rect x="5" y="6" width="3" height="3" rx="1" fill="#f2d5d8"/>
          <rect x="17" y="15" width="6" height="6" rx="2" fill="#b7c8dd"/>
          <rect x="11" y="20" width="2" height="2" fill="#d3bb95"/>
          <rect x="22" y="5" width="2" height="2" fill="#d3bb95"/>
        </pattern>
        <pattern id="roomQuilt" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#c8d8e6"/>
          <rect x="4" y="3" width="5" height="2" rx="1" fill="#e9b2bc"/>
          <rect x="13" y="12" width="5" height="2" rx="1" fill="#f4d7dc"/>
          <rect x="3" y="15" width="2" height="2" fill="#a6bdd4"/>
          <rect x="17" y="4" width="2" height="2" fill="#eef4fa"/>
        </pattern>
        <pattern id="roomWood" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#c59a70"/>
          <rect y="4" width="20" height="1" fill="#d4ab80"/>
          <rect y="15" width="20" height="1" fill="#b2865c"/>
          <rect x="9" y="5" width="1" height="9" fill="#bb8e63"/>
        </pattern>
      </defs>

      <rect width="360" height="340" fill="#b98960"/>
      <rect x="14" y="38" width="332" height="288" fill="url(#roomFloor)"/>

      <rect x="0" y="0" width="360" height="38" fill="#7c5038"/>
      <rect x="0" y="33" width="360" height="5" fill="#a97a56"/>
      <rect x="0" y="0" width="360" height="2" fill="#96654a"/>
      <rect x="0" y="0" width="14" height="340" fill="#8a5a40"/>
      <rect x="14" y="38" width="3" height="302" fill="#a97a56"/>
      <rect x="346" y="38" width="14" height="302" fill="#8a5a40"/>
      <rect x="343" y="38" width="3" height="288" fill="#a97a56"/>
      <rect x="14" y="326" width="332" height="14" fill="#8a5a40"/>
      <rect x="14" y="326" width="332" height="3" fill="#a97a56"/>
      <rect x="18" y="41" width="324" height="6" fill="#7a543d" opacity="0.12"/>

      <g class="room-furniture" data-furniture="window">
        <rect x="70" y="1" width="124" height="36" rx="4" fill="#5f3d2c"/>
        <rect x="75" y="5" width="114" height="27" rx="2" fill="#bfe4ef"/>
        <rect x="75" y="22" width="114" height="10" fill="#8fba93"/>
        <rect x="88" y="12" width="24" height="8" rx="2" fill="#f4d7a6" opacity="0.8"/>
        <rect x="132" y="5" width="4" height="27" fill="#8a5a40"/>
        <rect x="75" y="17" width="114" height="3" fill="#8a5a40"/>
        <rect x="78" y="5" width="12" height="27" rx="4" fill="#e8a7b4" opacity="0.92"/>
        <rect x="170" y="5" width="12" height="27" rx="4" fill="#e8a7b4" opacity="0.92"/>
        <rect x="82" y="7" width="3" height="22" fill="#f3c2ca" opacity="0.7"/>
        <rect x="174" y="7" width="3" height="22" fill="#f3c2ca" opacity="0.7"/>
      </g>
      <polygon points="78,38 184,38 226,212 112,212" fill="#fff3c4" opacity="0.1"/>

      <g class="room-furniture" data-furniture="notes">
        <rect x="204" y="7" width="15" height="15" rx="2" transform="rotate(-3 211 14)" fill="#b56f7a"/>
        <rect x="205" y="8" width="13" height="13" rx="1" transform="rotate(-3 211 14)" fill="#e8a7b4"/>
        <rect x="207" y="11" width="7" height="2" fill="#fff4f6"/>
        <rect x="207" y="15" width="5" height="2" fill="#fff4f6"/>
        <rect x="224" y="5" width="19" height="19" rx="2" transform="rotate(4 233 14)" fill="#67819f"/>
        <rect x="225" y="6" width="17" height="17" rx="1" transform="rotate(4 233 14)" fill="#8fa9cc"/>
        <rect x="228" y="10" width="10" height="2" fill="#e8f4f6"/>
        <rect x="228" y="15" width="7" height="2" fill="#e8f4f6"/>
      </g>

      <ellipse cx="182" cy="214" rx="106" ry="63" fill="#7f5a3f" opacity="0.16"/>
      <ellipse cx="180" cy="210" rx="104" ry="61" fill="#d9bf98"/>
      <ellipse cx="180" cy="210" rx="100" ry="57" fill="url(#roomRug)"/>
      <ellipse cx="180" cy="210" rx="96" ry="53" fill="none" stroke="#c7a87f" stroke-width="2"/>
      <ellipse cx="180" cy="210" rx="80" ry="41" fill="none" stroke="#e0c9a4" stroke-width="1"/>

      <g class="room-furniture" data-furniture="bed">
        <ellipse cx="94" cy="173" rx="70" ry="8" fill="#6b4a34" opacity="0.18"/>
        <rect x="28" y="50" width="132" height="124" rx="14" fill="#6f4636"/>
        <rect x="32" y="54" width="124" height="116" rx="12" fill="#8f5c46"/>
        <rect x="32" y="54" width="124" height="10" rx="5" fill="#b07b63"/>
        <rect x="39" y="63" width="110" height="100" rx="9" fill="#f8f1e6"/>
        <rect x="39" y="63" width="110" height="7" rx="3" fill="#fffaf2"/>
        <rect x="45" y="66" width="47" height="29" rx="12" fill="#fffaf2" stroke="#e7d8c7" stroke-width="1.5"/>
        <rect x="49" y="71" width="38" height="4" rx="2" fill="#f1e5d5"/>
        <rect x="97" y="66" width="47" height="29" rx="12" fill="#edf4fa" stroke="#c5d4e2" stroke-width="1.5"/>
        <rect x="101" y="71" width="38" height="4" rx="2" fill="#dbe7f0"/>
        <rect x="39" y="100" width="110" height="63" rx="9" fill="url(#roomQuilt)"/>
        <rect x="39" y="100" width="110" height="7" rx="3" fill="#e7aeb8"/>
        <rect x="39" y="100" width="110" height="2" fill="#f3c2ca"/>
        <rect x="46" y="109" width="96" height="3" rx="1" fill="#b6c8d8"/>
        <rect x="46" y="156" width="96" height="4" rx="2" fill="#a9bed2" opacity="0.7"/>
        <rect x="32" y="54" width="124" height="6" rx="3" fill="#c4936b" opacity="0.5"/>
      </g>

      <g class="room-furniture" data-furniture="nightstand">
        <ellipse cx="184" cy="101" rx="24" ry="5" fill="#6b4a34" opacity="0.16"/>
        <rect x="161" y="55" width="45" height="42" rx="8" fill="#7c4f38"/>
        <rect x="164" y="58" width="39" height="36" rx="6" fill="#c39a70"/>
        <rect x="164" y="58" width="39" height="4" rx="2" fill="#e0bb91"/>
        <rect x="168" y="66" width="31" height="10" rx="3" fill="#d9b48b"/>
        <rect x="181" y="70" width="5" height="2" rx="1" fill="#7c4f38"/>
        <rect x="168" y="80" width="31" height="9" rx="3" fill="#b9855f"/>
        <rect x="181" y="83" width="5" height="2" rx="1" fill="#7c4f38"/>
      </g>

      <g class="room-furniture" data-furniture="lamp">
        <circle cx="184" cy="76" r="17" fill="#ffe9a8" opacity="0.22"/>
        <circle cx="184" cy="76" r="12" fill="#ffe9a8" opacity="0.28"/>
        <circle cx="184" cy="76" r="7" fill="#d9a95c"/>
        <circle cx="184" cy="76" r="5" fill="#f7d98f"/>
        <circle cx="182" cy="74" r="2" fill="#fff3c6"/>
      </g>

      <g class="room-furniture" data-furniture="bookshelf">
        <ellipse cx="288" cy="89" rx="53" ry="6" fill="#6b4a34" opacity="0.14"/>
        <rect x="235" y="46" width="104" height="42" rx="7" fill="#7c4f38"/>
        <rect x="238" y="49" width="98" height="36" rx="5" fill="#c39a70"/>
        <rect x="243" y="53" width="6" height="27" rx="2" fill="#b35d5d"/>
        <rect x="251" y="55" width="6" height="25" rx="2" fill="#6d8a68"/>
        <rect x="259" y="51" width="8" height="29" rx="2" fill="#c6a049"/>
        <rect x="269" y="56" width="6" height="24" rx="2" fill="#6a7d9c"/>
        <rect x="277" y="53" width="7" height="27" rx="2" fill="#a46870"/>
        <rect x="286" y="57" width="6" height="23" rx="2" fill="#7a877a"/>
        <rect x="295" y="52" width="8" height="28" rx="2" fill="#b35d5d"/>
        <rect x="305" y="56" width="6" height="24" rx="2" fill="#c6a049"/>
        <rect x="313" y="54" width="7" height="26" rx="2" fill="#6a7d9c"/>
        <rect x="322" y="58" width="6" height="22" rx="2" fill="#a46870"/>
        <rect x="238" y="49" width="98" height="3" rx="1" fill="#e0bb91"/>
      </g>

      <g class="room-furniture" data-furniture="wardrobe">
        <ellipse cx="295" cy="178" rx="45" ry="6" fill="#6b4a34" opacity="0.16"/>
        <rect x="250" y="96" width="88" height="82" rx="9" fill="#6f4636"/>
        <rect x="254" y="100" width="80" height="74" rx="7" fill="#b9855f"/>
        <rect x="254" y="100" width="80" height="5" rx="2" fill="#d1a077"/>
        <rect x="294" y="102" width="2" height="70" fill="#7c4f38"/>
        <rect x="258" y="106" width="32" height="62" rx="4" fill="#c39a70"/>
        <rect x="300" y="106" width="30" height="62" rx="4" fill="#c39a70"/>
        <circle cx="289" cy="137" r="2.5" fill="#6d4535"/>
        <circle cx="301" cy="137" r="2.5" fill="#6d4535"/>
        <rect x="264" y="112" width="20" height="2" rx="1" fill="#dbb489"/>
        <rect x="306" y="112" width="18" height="2" rx="1" fill="#dbb489"/>
      </g>

      <g class="room-furniture" data-furniture="vanity">
        <ellipse cx="298" cy="254" rx="42" ry="6" fill="#6b4a34" opacity="0.15"/>
        <rect x="255" y="190" width="84" height="58" rx="10" fill="#7c4f38"/>
        <rect x="259" y="194" width="76" height="50" rx="8" fill="#c59a70"/>
        <ellipse cx="318" cy="204" rx="15" ry="9" fill="#b98a52"/>
        <ellipse cx="318" cy="204" rx="12" ry="6.5" fill="#cfe2e6"/>
        <ellipse cx="318" cy="204" rx="10" ry="5" fill="#eaf6f7"/>
        <path d="M312 202c3-3 7-3 10-1" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
        <rect x="264" y="202" width="20" height="20" rx="4" fill="#b9855f"/>
        <circle cx="270" cy="209" r="4" fill="#d98fa0"/>
        <rect x="275" y="211" width="3" height="10" rx="1" fill="#e8f4f6"/>
        <rect x="288" y="206" width="14" height="10" rx="3" fill="#a46870"/>
        <rect x="290" y="208" width="10" height="3" rx="1" fill="#f3c2ca"/>
        <rect x="286" y="230" width="30" height="8" rx="3" fill="#8a5c3d"/>
      </g>

      <g class="room-furniture" data-furniture="table" transform="translate(-113 47)">
        <ellipse cx="204" cy="265" rx="50" ry="7" fill="#6b4a34" opacity="0.18"/>
        <rect x="154" y="192" width="100" height="68" rx="17" fill="#6f4636"/>
        <rect x="158" y="196" width="92" height="60" rx="14" fill="url(#roomWood)"/>
        <rect x="164" y="202" width="80" height="48" rx="10" fill="#d2a97d"/>
        <rect x="168" y="206" width="72" height="40" rx="8" fill="#dfb98e"/>
        <rect x="172" y="214" width="42" height="2" rx="1" fill="#c59a70"/>
        <rect x="172" y="225" width="54" height="2" rx="1" fill="#c89e73"/>
        <rect x="172" y="236" width="34" height="2" rx="1" fill="#c59a70"/>
        <rect x="160" y="198" width="88" height="4" rx="2" fill="#e7c79e" opacity="0.6"/>
      </g>

      <g class="room-furniture" data-furniture="cups" transform="translate(-113 47)">
        <ellipse cx="186" cy="220" rx="13" ry="12" fill="#f7ecdf"/>
        <circle cx="186" cy="220" r="9" fill="#e8a7b4"/>
        <circle cx="186" cy="220" r="5.5" fill="#9a5f52"/>
        <rect x="194" y="217" width="6" height="6" rx="3" fill="#d98fa0"/>
        <ellipse cx="218" cy="234" rx="12" ry="11" fill="#f2f6f8"/>
        <circle cx="218" cy="234" r="8" fill="#8fa9cc"/>
        <circle cx="218" cy="234" r="5" fill="#6d8a68"/>
        <rect x="209" y="231" width="5" height="6" rx="2.5" fill="#7f98bb"/>
        <rect x="199" y="241" width="20" height="9" rx="2" fill="#a46870"/>
        <rect x="201" y="243" width="16" height="2" rx="1" fill="#f3c2ca"/>
        <path d="M182 209c-2-3 2-4 0-7" stroke="#fffaf2" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
        <path d="M215 225c-2-3 2-4 0-7" stroke="#fffaf2" stroke-width="1.4" stroke-linecap="round" opacity="0.6"/>
      </g>

      <g class="room-furniture" data-furniture="slippers">
        <ellipse cx="84" cy="185" rx="25" ry="5" fill="#6b4a34" opacity="0.1"/>
        <rect x="63" y="178" width="22" height="13" rx="6" fill="#c07a86" transform="rotate(-8 74 184)"/>
        <rect x="65" y="179" width="18" height="6" rx="3" fill="#eeb4bd" transform="rotate(-8 74 184)"/>
        <rect x="87" y="180" width="24" height="14" rx="7" fill="#67819f" transform="rotate(7 99 187)"/>
        <rect x="89" y="181" width="20" height="6" rx="3" fill="#9fb7d6" transform="rotate(7 99 187)"/>
      </g>

      <g class="room-furniture" data-furniture="plush">
        <circle cx="124" cy="205" r="12" fill="#f3e8e0"/>
        <circle cx="124" cy="196" r="8" fill="#f8f1ea"/>
        <rect x="119" y="190" width="3" height="4" rx="1.5" fill="#f3e8e0"/>
        <rect x="126" y="190" width="3" height="4" rx="1.5" fill="#f3e8e0"/>
        <rect x="120" y="195" width="2" height="2" fill="#6b5b52"/>
        <rect x="126" y="195" width="2" height="2" fill="#6b5b52"/>
        <rect x="122" y="201" width="4" height="2" rx="1" fill="#e4a3ae"/>
        <circle cx="146" cy="216" r="14" fill="#dfe8f2"/>
        <circle cx="146" cy="205" r="9" fill="#edf3f9"/>
        <rect x="140" y="199" width="3" height="4" rx="1.5" fill="#dfe8f2"/>
        <rect x="148" y="199" width="3" height="4" rx="1.5" fill="#dfe8f2"/>
        <rect x="141" y="204" width="2" height="2" fill="#4d5c6d"/>
        <rect x="148" y="204" width="2" height="2" fill="#4d5c6d"/>
        <rect x="142" y="211" width="7" height="2" rx="1" fill="#9fb7d6"/>
      </g>

      <g class="room-furniture" data-furniture="beanbagPink" transform="translate(22 -15)">
        <ellipse cx="168" cy="307" rx="23" ry="20" fill="#c07a86"/>
        <ellipse cx="168" cy="304" rx="21" ry="18" fill="#e8a7b4"/>
        <ellipse cx="166" cy="300" rx="13" ry="10" fill="#f0bcc4"/>
        <path d="M154 310c8 6 20 6 28 0" stroke="#d1909c" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      </g>

      <g class="room-furniture" data-furniture="beanbagBlue" transform="translate(-13 1)">
        <ellipse cx="257" cy="294" rx="25" ry="21" fill="#67819f"/>
        <ellipse cx="257" cy="291" rx="23" ry="19" fill="#8fa9cc"/>
        <ellipse cx="255" cy="287" rx="14" ry="11" fill="#b9cbe2"/>
        <path d="M242 298c9 6 21 6 30 0" stroke="#7189ab" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      </g>

      <g class="room-furniture" data-furniture="plant">
        <ellipse cx="318" cy="322" rx="18" ry="5" fill="#6b4a34" opacity="0.16"/>
        <circle cx="313" cy="301" r="9" fill="#6d8a68"/>
        <circle cx="323" cy="305" r="10" fill="#7fa178"/>
        <circle cx="309" cy="311" r="8" fill="#7a9a70"/>
        <circle cx="321" cy="314" r="9" fill="#8fb487"/>
        <circle cx="316" cy="308" r="6" fill="#9dc393"/>
        <rect x="306" y="313" width="24" height="14" rx="6" fill="#a46870"/>
        <rect x="306" y="313" width="24" height="4" rx="2" fill="#c98a92"/>
      </g>

      <rect x="154" y="315" width="62" height="16" rx="4" fill="#b98a63"/>
      <rect x="157" y="317" width="56" height="12" rx="3" fill="#c9a476"/>
      <rect x="160" y="319" width="50" height="2" rx="1" fill="#dbb489"/>
      <rect x="160" y="324" width="50" height="2" rx="1" fill="#ad8058"/>
    </svg>
  `;
}

function roomStatTone(value) {
  if (value > 60) return "good";
  if (value >= 30) return "mid";
  return "low";
}

function roomStatHTML(key, label, value) {
  const tone = roomStatTone(value);
  const filled = Math.round(clamp(value, 0, 100) / 10);
  return `
    <div class="room-stat room-stat-${key}">
      <div class="room-stat-head"><span>${label}</span><b>${Math.round(value)}</b></div>
      <div class="room-stat-track">${Array.from({ length: 10 }, (_, index) => `<i class="${index < filled ? `on ${tone}` : ""}"></i>`).join("")}</div>
    </div>
  `;
}

function roomDeepLocked() {
  if (isPeriodKey(dateKey())) return true;
  const stats = S.homeRoom.stats;
  return ["userMood", "partnerMood", "userEnergy", "partnerEnergy"].some((key) => Number(stats[key]) < 20);
}

function roomPeriodReminder() {
  toast("当前是经期，为了身体健康，等经期结束再邀请他吧。");
}

function renderHomeRoomApp() {
  if (ui.homeRoomView === "whispers") return renderWhisperLibrary();
  if (ui.homeRoomView === "deep") return renderDeepChat();
  const stats = S.homeRoom.stats;
  const partnerName = S.profile.partnerName || "他";
  const deepLocked = roomDeepLocked();
  return `
    <div class="app home-room-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">小家</div></div>
        <div class="header-actions">
          <button class="icon-btn" id="roomCardsBtn" aria-label="字卡">${icon("cards", 18)}</button>
          <button class="icon-btn" id="roomWhispersBtn" aria-label="密语">${icon("whisper", 18)}</button>
        </div>
      </header>
      <div class="app-body">
        <div class="room-stage">${roomSVG()}</div>
        <div class="room-stats">
          <div class="room-stat-full">${roomStatHTML("clean", "卧室整洁度", stats.clean)}</div>
          <div class="room-stat-grid">
            ${roomStatHTML("userMood", "我的心情", stats.userMood)}
            ${roomStatHTML("partnerMood", `${partnerName}的心情`, stats.partnerMood)}
            ${roomStatHTML("userEnergy", "我的精力", stats.userEnergy)}
            ${roomStatHTML("partnerEnergy", `${partnerName}的精力`, stats.partnerEnergy)}
          </div>
        </div>
        <div class="room-actions">
          <button class="room-action" data-room-action="rest">${icon("bed", 22)}<span>休息</span></button>
          <button class="room-action" data-room-action="clean">${icon("broom", 22)}<span>打扫</span></button>
          <button class="room-action" data-room-action="talk">${icon("chat", 22)}<span>聊天</span></button>
          <button class="room-action" data-room-action="read">${icon("book", 22)}<span>看书</span></button>
          <button class="room-action" data-room-action="work">${icon("monitor", 22)}<span>工作</span></button>
          <button class="room-action" data-room-action="play">${icon("entertainment", 22)}<span>娱乐</span></button>
          <button class="room-action ${deepLocked ? "disabled" : ""}" data-room-action="deep" ${deepLocked ? 'aria-disabled="true"' : ""}>${icon("heart", 22)}<span>深度交流</span></button>
          <button class="room-action" data-room-action="whisper">${icon("whisper", 22)}<span>密语</span></button>
        </div>
      </div>
    </div>
  `;
}

function openRoomCardsSheet() {
  const total = (S.cards.cards || []).length;
  const emojiCount = (S.cards.cards || []).filter((card) => card.type === "emoji").length;
  showSheet({
    title: "小家的字卡",
    body: `
      <p class="hint-text">字卡会参与小家里的回应和便签表情。当前共 ${total} 张，其中表情 ${emojiCount} 张。</p>
      <div class="setting-field-row"><span class="row-label">导入文件</span><span class="row-value">JSON / TXT</span></div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>关闭</button><button class="btn primary" id="roomImportCardsBtn">${icon("upload", 15)}导入字卡</button>`,
    onMount(host) {
      host.querySelector("#roomImportCardsBtn")?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => {
          importCardsFile(() => {
            if (currentApp() === "homeRoom") renderApp();
          });
        }, 100);
      });
    },
  });
}

function whisperGroupsSorted() {
  return (S.homeRoom.whisperGroups || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
}

function ensureWhisperGroup(name) {
  const clean = String(name || "").trim();
  if (!clean) return null;
  const existing = (S.homeRoom.whisperGroups || []).find((group) => group.name === clean);
  if (existing) return existing;
  const group = { id: uid("wg"), name: clean, order: (S.homeRoom.whisperGroups || []).length, createdAt: Date.now() };
  S.homeRoom.whisperGroups.push(group);
  return group;
}

function renderWhisperLibrary() {
  const groups = whisperGroupsSorted();
  const groupMap = Object.fromEntries(groups.map((group) => [group.id, group]));
  if (ui.whisperGroup !== "all" && ui.whisperGroup !== "none" && ui.whisperGroup !== "__bad" && !groupMap[ui.whisperGroup]) ui.whisperGroup = "all";
  const badCount = S.homeRoom.whispers.filter((item) => item.rating === "bad").length;
  let whispers = S.homeRoom.whispers.slice().sort((a, b) => b.createdAt - a.createdAt);
  if (ui.whisperGroup === "__bad") {
    whispers = whispers.filter((item) => item.rating === "bad");
  } else if (ui.whisperGroup === "none") {
    whispers = whispers.filter((item) => !item.groupId || !groupMap[item.groupId]);
  } else if (ui.whisperGroup !== "all") {
    whispers = whispers.filter((item) => item.groupId === ui.whisperGroup);
  }
  const chips = [
    { id: "all", name: "全部" },
    { id: "__bad", name: `不妥${badCount ? ` ${badCount}` : ""}` },
    ...groups.map((group) => ({ id: group.id, name: group.name })),
    { id: "none", name: "未分组" },
  ];
  return `
    <div class="app home-room-app">
      <header class="app-header">
        <button class="icon-btn" id="roomBack" aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">${ui.whisperSelectMode ? `已选 ${ui.selectedWhispers.size}` : "密语"}</div></div>
        <div class="header-actions">
          ${ui.whisperSelectMode
            ? `<button class="icon-btn" id="whisperSelectAll" aria-label="全选">${icon("check", 18)}</button><button class="icon-btn" id="whisperCancelSelect" aria-label="取消">${icon("close", 18)}</button>`
            : `<button class="icon-btn" id="whisperManageBtn" aria-label="管理密语">${icon("more", 18)}</button><button class="icon-btn" id="whisperExportBtn" aria-label="导出密语">${icon("download", 18)}</button><button class="icon-btn filled" id="whisperAddBtn" aria-label="添加密语">${icon("plus", 18)}</button>`}
        </div>
      </header>
      <div class="app-body">
        <div class="chip-scroll whisper-filter">
          ${chips.map((chip) => `<button class="chip ${ui.whisperGroup === chip.id ? "active" : ""}" data-whisper-group-filter="${chip.id}">${escapeHTML(chip.name)}</button>`).join("")}
        </div>
        <div class="whisper-list">
          ${whispers.length ? whispers.map((item) => {
            const selected = ui.selectedWhispers.has(item.id);
            const group = item.groupId ? groupMap[item.groupId] : null;
            return `
              <div class="whisper-item ${ui.whisperSelectMode ? "selectable" : ""} ${selected ? "selected" : ""}" data-whisper-row="${item.id}">
                ${ui.whisperSelectMode ? `<span class="card-check ${selected ? "on" : ""}">${icon("check", 12)}</span>` : ""}
                <div class="whisper-main">
                  <span class="whisper-text">${escapeHTML(item.text)}</span>
                  ${group ? `<span class="whisper-group-tag">${escapeHTML(group.name)}</span>` : ""}
                </div>
                ${ui.whisperSelectMode ? "" : `
                  ${ratingBadgeHTML(item.rating)}
                  <button class="icon-btn" data-whisper-edit="${item.id}" aria-label="编辑">${icon("edit", 15)}</button>
                  <button class="icon-btn" data-whisper-delete="${item.id}" aria-label="删除">${icon("trash", 15)}</button>
                `}
              </div>
            `;
          }).join("") : `<div class="empty">${icon("whisper", 32)}<p>还没有密语</p></div>`}
        </div>
        ${ui.whisperSelectMode ? `
          <div class="bulk-bar">
            <span class="bulk-count">已选 ${ui.selectedWhispers.size}</span>
            <button data-whisper-bulk="all">全选</button>
            <button data-whisper-bulk="rate">重新评价</button>
            <button data-whisper-bulk="move">分组</button>
            <button data-whisper-bulk="delete">删除</button>
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function renderDeepChat() {
  const messages = S.homeRoom.deepChat || [];
  const locked = roomDeepLocked();
  return `
    <div class="app home-room-app deep-app">
      <header class="app-header">
        <button class="icon-btn" id="roomBack" aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">深度交流</div></div>
        <div class="header-actions"><button class="icon-btn" id="deepWhispersBtn" aria-label="密语">${icon("whisper", 18)}</button></div>
      </header>
      <div class="app-body deep-body">
        <div class="deep-messages" id="deepMessages">
          ${messages.length ? messages.map((message) => {
            const isMe = message.sender === "me";
            const isVoice = message.type === "voice";
            return `
              <div class="deep-row ${isMe ? "me" : "them"}">
                ${isVoice
                  ? `<div class="deep-voice ${isMe ? "me" : "them"}">${voiceBarHTML(message, isMe)}${voiceTranscriptHTML(message)}</div>`
                  : `<div class="deep-bubble">${escapeHTML(message.text)}</div>`}
              </div>
            `;
          }).join("") : `<div class="empty">${icon("heart", 30)}<p>${locked ? "现在先休息一会儿" : "说一点真心话吧"}</p></div>`}
        </div>
        <div class="deep-composer" id="deepComposer">
          <input class="deep-input" id="deepInput" type="text" maxlength="200" value="${escapeAttr(ui.deepDraft || "")}" placeholder="${locked ? "现在不太适合深聊" : "说点什么"}" ${locked ? "disabled" : ""}>
          <button class="deep-voice-btn" id="deepVoiceBtn" aria-label="按住说话" ${locked ? "disabled" : ""}>${icon("mic", 18)}</button>
          <button class="deep-send" id="deepSendBtn" aria-label="发送" ${locked ? "disabled" : ""}>${icon("send", 18)}</button>
        </div>
      </div>
    </div>
  `;
}

function bindHomeRoomApp() {
  if (ui.homeRoomView === "whispers") {
    $("#roomBack")?.addEventListener("click", () => {
      if (ui.whisperSelectMode) {
        ui.whisperSelectMode = false;
        ui.selectedWhispers.clear();
        renderApp();
        return;
      }
      ui.homeRoomView = "room";
      renderApp();
    });
    $("#whisperAddBtn")?.addEventListener("click", () => openWhisperSheet());
    $("#whisperExportBtn")?.addEventListener("click", exportWhispersJSON);
    $("#whisperManageBtn")?.addEventListener("click", openWhisperManagerSheet);
    $("#whisperCancelSelect")?.addEventListener("click", () => {
      ui.whisperSelectMode = false;
      ui.selectedWhispers.clear();
      renderApp();
    });
    $("#whisperSelectAll")?.addEventListener("click", () => {
      const ids = $$("[data-whisper-row]").map((node) => node.dataset.whisperRow);
      const allSelected = ids.length > 0 && ids.every((id) => ui.selectedWhispers.has(id));
      ui.selectedWhispers.clear();
      if (!allSelected) ids.forEach((id) => ui.selectedWhispers.add(id));
      renderApp();
    });
    $$("[data-whisper-group-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        ui.whisperGroup = button.dataset.whisperGroupFilter;
        ui.selectedWhispers.clear();
        renderApp();
      });
    });
    $$("[data-whisper-row]").forEach((row) => {
      row.addEventListener("click", (event) => {
        if (event.target.closest("button")) return;
        const id = row.dataset.whisperRow;
        if (ui.whisperSelectMode) {
          if (ui.selectedWhispers.has(id)) ui.selectedWhispers.delete(id);
          else ui.selectedWhispers.add(id);
          renderApp();
          return;
        }
        const item = S.homeRoom.whispers.find((entry) => entry.id === id);
        if (item) openWhisperActions(item);
      });
    });
    $$("[data-whisper-bulk]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.whisperBulk === "all") {
          const ids = $$("[data-whisper-row]").map((node) => node.dataset.whisperRow);
          const allSelected = ids.length > 0 && ids.every((id) => ui.selectedWhispers.has(id));
          ui.selectedWhispers.clear();
          if (!allSelected) ids.forEach((id) => ui.selectedWhispers.add(id));
          renderApp();
          return;
        }
        if (!ui.selectedWhispers.size) {
          toast("还没有选择");
          return;
        }
        if (button.dataset.whisperBulk === "rate") {
          const items = S.homeRoom.whispers.filter((item) => ui.selectedWhispers.has(item.id));
          ui.selectedWhispers.clear();
          ui.whisperSelectMode = false;
          requestRerating(items, `已让他重新评价 ${items.length} 条`);
          renderApp();
          return;
        }
        if (button.dataset.whisperBulk === "move") {
          openWhisperMoveSheet();
          return;
        }
        const count = ui.selectedWhispers.size;
        S.homeRoom.whispers = S.homeRoom.whispers.filter((entry) => !ui.selectedWhispers.has(entry.id));
        ui.selectedWhispers.clear();
        ui.whisperSelectMode = false;
        saveState();
        renderApp();
        toast(`已删除 ${count} 条密语`);
      });
    });
    $$("[data-whisper-edit]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = S.homeRoom.whispers.find((entry) => entry.id === button.dataset.whisperEdit);
        if (item) openWhisperSheet(item);
      });
    });
    $$("[data-whisper-delete]").forEach((button) => {
      button.addEventListener("click", () => {
        S.homeRoom.whispers = S.homeRoom.whispers.filter((entry) => entry.id !== button.dataset.whisperDelete);
        ui.selectedWhispers.delete(button.dataset.whisperDelete);
        saveState();
        renderApp();
      });
    });
    return;
  }

  if (ui.homeRoomView === "deep") {
    $("#roomBack")?.addEventListener("click", () => {
      ui.homeRoomView = "room";
      ui.roomEnteredAt = Date.now();
      ui.roomNextEventAt = Date.now() + randInt(45, 90) * 1000;
      renderApp();
    });
    $("#deepWhispersBtn")?.addEventListener("click", () => {
      ui.whisperSelectMode = false;
      ui.selectedWhispers.clear();
      ui.homeRoomView = "whispers";
      renderApp();
    });
    $("#deepSendBtn")?.addEventListener("click", sendDeepChat);
    bindHoldToTalk($("#deepComposer") || $("#deepVoiceBtn"), "deep");
    bindVoiceBars($("#deepMessages"), "deep");
    $("#deepInput")?.addEventListener("input", (event) => {
      ui.deepDraft = event.target.value;
    });
    $("#deepInput")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        sendDeepChat();
      }
    });
    const list = $("#deepMessages");
    if (list) list.scrollTop = list.scrollHeight;
    return;
  }

  $$("[data-furniture]").forEach((node) => {
    node.addEventListener("click", () => tapFurniture(node.dataset.furniture));
  });
  $$("[data-room-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.roomAction;
      if (action === "deep") {
        if (isPeriodKey(dateKey())) {
          roomPeriodReminder();
          return;
        }
        if (roomDeepLocked()) {
          toast("有一方心情或精力太低了");
          return;
        }
        ui.homeRoomView = "deep";
        renderApp();
        return;
      }
      if (action === "whisper") {
        ui.whisperSelectMode = false;
        ui.selectedWhispers.clear();
        ui.homeRoomView = "whispers";
        renderApp();
        return;
      }
      openRoomActionSheet(action);
    });
  });
  $("#roomWhispersBtn")?.addEventListener("click", () => {
    ui.whisperSelectMode = false;
    ui.selectedWhispers.clear();
    ui.homeRoomView = "whispers";
    renderApp();
  });
  $("#roomCardsBtn")?.addEventListener("click", openRoomCardsSheet);
}

function showRoomBubble(text) {
  const stage = $(".room-stage");
  if (!stage || !text) return;
  let bubble = stage.querySelector(".room-bubble");
  if (!bubble) {
    bubble = document.createElement("div");
    bubble.className = "room-bubble";
    stage.appendChild(bubble);
  }
  bubble.textContent = text;
  requestAnimationFrame(() => bubble.classList.add("show"));
  clearTimeout(ui.roomBubbleTimer);
  ui.roomBubbleTimer = setTimeout(() => {
    bubble.classList.remove("show");
  }, 4200);
}

function tapFurniture(key) {
  const lines = ROOM_DIALOGUES[key];
  if (!lines?.length) return;
  showRoomBubble(pick(lines));
}

function roomStatDrift(now = Date.now()) {
  if (!S.homeRoom) return false;
  const last = Number(S.homeRoom.lastDriftAt) || 0;
  if (now - last < 45000) return false;
  S.homeRoom.lastDriftAt = now;
  const keys = ["clean", "userMood", "partnerMood", "userEnergy", "partnerEnergy"];
  let changed = false;
  for (const key of sample(keys, randInt(1, 3))) {
    const drift = randInt(-2, 2);
    if (!drift) continue;
    S.homeRoom.stats[key] = clamp((S.homeRoom.stats[key] || 0) + drift, 0, 100);
    changed = true;
  }
  return changed;
}

function roomDayTick() {
  if (!S.homeRoom) return false;
  const today = dateKey();
  if (!S.homeRoom.lastDay) {
    S.homeRoom.lastDay = today;
    S.homeRoom.lastDriftAt = Date.now();
    return false;
  }
  if (S.homeRoom.lastDay === today) return roomStatDrift();
  for (const key of ["clean", "userMood", "partnerMood", "userEnergy", "partnerEnergy"]) {
    const drift = randInt(-14, 14);
    S.homeRoom.stats[key] = clamp((S.homeRoom.stats[key] || 0) + drift, 0, 100);
  }
  S.homeRoom.lastDay = today;
  S.homeRoom.lastDriftAt = Date.now();
  syncPeriodFlags();
  return true;
}

function roomPartnerInteraction() {
  if (currentApp() !== "homeRoom" || ui.homeRoomView !== "room") return;
  const item = pick(ROOM_INTERACTIONS);
  for (const [key, delta] of Object.entries(item.effect)) {
    S.homeRoom.stats[key] = clamp((S.homeRoom.stats[key] || 0) + delta, 0, 100);
  }
  saveState();
  renderApp();
  setTimeout(() => showRoomBubble(item.text), 80);
}

function roomPartnerWhisperBurst(count = 1) {
  if (isPeriodKey(dateKey())) return;
  const pool = S.homeRoom.whispers || [];
  if (!pool.length) return;
  const total = clamp(count, 1, 5);
  for (let index = 0; index < total; index += 1) {
    setTimeout(() => {
      const whisper = pick(pool);
      S.homeRoom.deepChat.push({ id: uid("dc"), sender: "partner", text: whisper.text, timestamp: Date.now() });
      S.homeRoom.stats.partnerMood = clamp(S.homeRoom.stats.partnerMood + 1, 0, 100);
      saveState();
      if (currentApp() === "homeRoom" && ui.homeRoomView === "deep") {
        renderApp();
        const list = $("#deepMessages");
        if (list) list.scrollTop = list.scrollHeight;
      } else if (currentApp() === "homeRoom") {
        showRoomBubble(whisper.text);
      } else {
        addBadge("homeRoom");
      }
    }, 900 + index * randInt(900, 1700));
  }
}

function openRoomInviteSheet(kind = "casual") {
  if (kind === "deep" && isPeriodKey(dateKey())) {
    roomPeriodReminder();
    return;
  }
  if (kind === "deep" && roomDeepLocked()) return;
  const partnerName = S.profile.partnerName || "他";
  const isDeep = kind === "deep";
  const invite = pick(ROOM_INVITES[kind] || ROOM_INVITES.casual);
  const inviteText = isDeep ? invite : `想邀请你一起${invite.activity}`;
  showSheet({
    title: "",
    className: "room-invite-sheet",
    body: `
      <div class="room-invite">
        ${avatarHTML("partner", "md")}
        <div class="room-invite-copy">
          <div class="room-invite-name">${escapeHTML(partnerName)}</div>
          <div class="room-invite-text">${escapeHTML(inviteText)}</div>
        </div>
      </div>
    `,
    actions: `<button class="btn ghost" id="roomInviteBusy">现在在忙</button><button class="btn primary" id="roomInviteOk">好呀</button>`,
    onMount(host) {
      host.querySelector("#roomInviteBusy").addEventListener("click", () => {
        closeSheet();
        S.homeRoom.stats.partnerMood = clamp(S.homeRoom.stats.partnerMood - 2, 0, 100);
        saveState();
        renderApp();
        setTimeout(() => showRoomBubble("那我等你。"), 80);
      });
      host.querySelector("#roomInviteOk").addEventListener("click", () => {
        closeSheet();
        if (isDeep) {
          if (isPeriodKey(dateKey())) {
            roomPeriodReminder();
            renderApp();
            return;
          }
          S.homeRoom.stats.userMood = clamp(S.homeRoom.stats.userMood + 3, 0, 100);
          S.homeRoom.stats.partnerMood = clamp(S.homeRoom.stats.partnerMood + 3, 0, 100);
          saveState();
          ui.homeRoomView = "deep";
          renderApp();
          roomPartnerWhisperBurst(randInt(2, 4));
          return;
        }
        for (const [key, delta] of Object.entries(invite.effect || {})) {
          S.homeRoom.stats[key] = clamp((S.homeRoom.stats[key] || 0) + delta, 0, 100);
        }
        saveState();
        renderApp();
        setTimeout(() => showRoomBubble(invite.done || "好呀，一起。"), 80);
      });
    },
  });
}

function roomTickStay() {
  if (currentApp() !== "homeRoom" || ui.homeRoomView !== "room") return;
  const now = Date.now();
  if (!ui.roomEnteredAt) {
    ui.roomEnteredAt = now;
    ui.roomNextEventAt = now + randInt(40, 85) * 1000;
    return;
  }
  if (now < (ui.roomNextEventAt || 0)) return;
  ui.roomNextEventAt = now + randInt(45, 95) * 1000;
  if ($("#sheetHost")?.classList.contains("open")) return;
  if (roomDayTick()) saveState();
  const stayed = now - ui.roomEnteredAt;
  const roll = Math.random();
  if (stayed > 180000 && roll < 0.24 && !roomDeepLocked() && now - (ui.lastDeepInviteAt || 0) > 180000) {
    ui.lastDeepInviteAt = now;
    openRoomInviteSheet("deep");
    return;
  }
  if (roll < 0.58) roomPartnerInteraction();
  else if (roll < 0.86) openRoomInviteSheet("casual");
  else if (stayed > 120000 && !roomDeepLocked()) openRoomInviteSheet("deep");
}


function roomActionOptions(action) {
  if (action === "rest") {
    return [
      { name: "小憩一会儿", desc: "精力 +8 · 整洁 -2", effect: { userEnergy: 8, partnerEnergy: 4, clean: -2 } },
      { name: "睡一觉", desc: "双方精力 +18 · 整洁 -4", effect: { userEnergy: 18, partnerEnergy: 18, clean: -4 } },
      { name: "赖床", desc: "精力 +10 · 心情 +6 · 整洁 -6", effect: { userEnergy: 10, partnerEnergy: 6, userMood: 6, partnerMood: 4, clean: -6 } },
    ];
  }
  if (action === "clean") {
    return [
      { name: "简单整理", desc: "整洁 +10 · 精力 -3", effect: { clean: 10, userEnergy: -3 } },
      { name: "大扫除", desc: "整洁 +24 · 心情 +4 · 精力 -12", effect: { clean: 24, userMood: 4, partnerMood: 3, userEnergy: -12, partnerEnergy: -4 } },
      { name: "一起收拾", desc: "整洁 +18 · 双方心情 +6 · 精力 -6", effect: { clean: 18, userMood: 6, partnerMood: 6, userEnergy: -6, partnerEnergy: -6 } },
    ];
  }
  if (action === "read") {
    return [
      { name: "翻几页书", desc: "心情 +5 · 精力 -2", effect: { userMood: 5, partnerMood: 3, userEnergy: -2 } },
      { name: "读同一本书", desc: "双方心情 +8 · 精力 -3", effect: { userMood: 8, partnerMood: 8, userEnergy: -3, partnerEnergy: -3 } },
      { name: "念给你听", desc: "对方心情 +10 · 我的精力 -4", effect: { partnerMood: 10, userMood: 3, userEnergy: -4 } },
    ];
  }
  if (action === "work") {
    return [
      { name: "安静做事", desc: "整洁 +4 · 精力 -6", effect: { clean: 4, userEnergy: -6 } },
      { name: "一起赶进度", desc: "双方精力 -8 · 心情 +4", effect: { userEnergy: -8, partnerEnergy: -8, userMood: 4, partnerMood: 4 } },
      { name: "认真一小会儿", desc: "整洁 +10 · 精力 -10 · 心情 +3", effect: { clean: 10, userEnergy: -10, partnerEnergy: -5, userMood: 3 } },
    ];
  }
  if (action === "play") {
    return [
      { name: "玩一局游戏", desc: "双方心情 +7 · 精力 -3", effect: { userMood: 7, partnerMood: 7, userEnergy: -3, partnerEnergy: -3 } },
      { name: "听一张唱片", desc: "心情 +6 · 精力 +3", effect: { userMood: 6, partnerMood: 6, userEnergy: 3, partnerEnergy: 3 } },
      { name: "闹一会儿", desc: "心情 +9 · 整洁 -4", effect: { userMood: 9, partnerMood: 9, clean: -4 } },
    ];
  }
  return [
    { name: "聊聊天", desc: "双方心情 +6", effect: { userMood: 6, partnerMood: 6 } },
    { name: "说心事", desc: "双方心情 +12 · 精力 -2", effect: { userMood: 12, partnerMood: 12, userEnergy: -2, partnerEnergy: -2 } },
    { name: "一起发呆", desc: "心情 +8 · 精力 +4", effect: { userMood: 8, partnerMood: 8, userEnergy: 4, partnerEnergy: 4 } },
  ];
}

function openRoomActionSheet(action) {
  const titles = { rest: "休息", clean: "打扫", talk: "聊天", read: "看书", work: "工作", play: "娱乐" };
  const options = roomActionOptions(action);
  showSheet({
    title: titles[action] || "一起",
    body: `<div class="action-list">${options.map((option, index) => `
      <button class="action-item room-action-option" data-room-option="${index}">
        <span class="room-option-main">
          <span>${option.name}</span>
          <small>${option.desc}</small>
        </span>
      </button>
    `).join("")}</div>`,
    onMount(host) {
      host.querySelectorAll("[data-room-option]").forEach((button) => {
        button.addEventListener("click", () => {
          const option = options[Number(button.dataset.roomOption)];
          if (!option) return;
          for (const [key, delta] of Object.entries(option.effect)) {
            S.homeRoom.stats[key] = clamp((S.homeRoom.stats[key] || 0) + delta, 0, 100);
          }
          saveState();
          closeSheet();
          renderApp();
          toast(option.name);
        });
      });
    },
  });
}

function openWhisperActions(item) {
  showSheet({
    title: "密语",
    body: `
      <div class="soft-panel" style="font-size:13px;line-height:1.7;white-space:pre-wrap">${escapeHTML(item.text)}</div>
      ${ratingLineHTML(item.rating)}
      <div class="action-list">
        <button class="action-item" data-action="rerate">${icon("heart", 17)}让他重新评价</button>
        <button class="action-item" data-action="edit">${icon("edit", 17)}编辑</button>
        <button class="action-item danger" data-action="delete">${icon("trash", 17)}删除</button>
      </div>
    `,
    onMount(host) {
      host.querySelector('[data-action="rerate"]')?.addEventListener("click", () => {
        requestRerating([item], "他会重新看的");
        closeSheet();
      });
      host.querySelector('[data-action="edit"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openWhisperSheet(item), 120);
      });
      host.querySelector('[data-action="delete"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => {
          showConfirm("删除密语", "这条密语会从列表里消失。", "删除", () => {
            S.homeRoom.whispers = S.homeRoom.whispers.filter((entry) => entry.id !== item.id);
            ui.selectedWhispers.delete(item.id);
            saveState();
            renderApp();
          }, true);
        }, 100);
      });
    },
  });
}

function openWhisperSheet(item = null) {
  const groups = whisperGroupsSorted();
  const currentGroup = item?.groupId || "";
  showSheet({
    title: item ? "编辑密语" : "新的密语",
    body: `
      <div class="field">
        <label class="field-label">只说给彼此听</label>
        <textarea class="textarea" id="whisperText" maxlength="60" placeholder="写一句很轻的话">${item ? escapeHTML(item.text) : ""}</textarea>
      </div>
      <div class="field">
        <label class="field-label">分组</label>
        <select class="select" id="whisperGroupSelect">
          <option value="" ${!currentGroup ? "selected" : ""}>无分组</option>
          ${groups.map((group) => `<option value="${group.id}" ${group.id === currentGroup ? "selected" : ""}>${escapeHTML(group.name)}</option>`).join("")}
        </select>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveWhisper">保存</button>`,
    onMount(host) {
      host.querySelector("#saveWhisper").addEventListener("click", () => {
        const text = host.querySelector("#whisperText").value.trim();
        const groupId = host.querySelector("#whisperGroupSelect").value;
        if (!text) {
          toast("还没有写");
          return;
        }
        const key = `${groupId || ""}::${normalizeText(text)}`;
        const duplicate = S.homeRoom.whispers.some((entry) => entry.id !== item?.id && `${entry.groupId || ""}::${normalizeText(entry.text)}` === key);
        if (duplicate) {
          toast("这个分组里已经有这句密语了");
          return;
        }
        if (item) {
          item.text = text;
          item.groupId = groupId;
        } else {
          const created = { id: uid("w"), text, groupId, createdAt: Date.now(), rating: "", ratedAt: 0, ratingDueAt: 0 };
          S.homeRoom.whispers.push(created);
          queueRating(created);
        }
        saveState();
        closeSheet();
        renderApp();
        toast("已保存");
      });
    },
  });
}

function sendDeepChat() {
  if (isPeriodKey(dateKey())) {
    roomPeriodReminder();
    return;
  }
  if (roomDeepLocked()) {
    toast("有一方心情或精力太低了");
    return;
  }
  const input = $("#deepInput");
  const text = (input ? input.value : ui.deepDraft || "").trim();
  if (!text) {
    // 和微信一样，语音先发出去，再按发送才等到回应。
    const last = S.homeRoom.deepChat[S.homeRoom.deepChat.length - 1];
    if (last && last.sender === "me" && last.type === "voice") triggerDeepPartnerReplies();
    return;
  }
  S.homeRoom.deepChat.push({ id: uid("dc"), sender: "me", type: "text", text, timestamp: Date.now() });
  ui.deepDraft = "";
  saveState();
  renderApp();
  const list = $("#deepMessages");
  if (list) list.scrollTop = list.scrollHeight;

  triggerDeepPartnerReplies();
}

function triggerDeepPartnerReplies() {
  const pool = (S.homeRoom.whispers || []).filter((item) => normalizeText(item.text));
  if (!pool.length) return;
  const min = clamp(Number(S.settings.replyCountMin) || 1, 1, 8);
  const max = clamp(Number(S.settings.replyCountMax) || 3, min, 8);
  const count = randInt(min, max);
  const replies = sample(pool, Math.min(count, pool.length));
  const voiceChance = clamp(Number(S.settings.voiceChance) || 0, 0, 100);
  replies.forEach((whisper, index) => {
    setTimeout(() => {
      const asVoice = voiceChance > 0 && Math.random() * 100 < voiceChance;
      S.homeRoom.deepChat.push({
        id: uid("dc"),
        sender: "partner",
        type: asVoice ? "voice" : "text",
        text: whisper.text,
        transcript: asVoice ? whisper.text : "",
        duration: asVoice ? voiceDurationForText(whisper.text) : 0,
        timestamp: Date.now(),
      });
      S.homeRoom.stats.userMood = clamp(S.homeRoom.stats.userMood + 1, 0, 100);
      S.homeRoom.stats.partnerMood = clamp(S.homeRoom.stats.partnerMood + 2, 0, 100);
      saveState();
      if (currentApp() === "homeRoom" && ui.homeRoomView === "deep") {
        renderApp();
        const view = $("#deepMessages");
        if (view) view.scrollTop = view.scrollHeight;
      }
    }, 750 + index * randInt(850, 1600));
  });
}

const MEMORY_ALBUMS = [
  { key: "chat", name: "聊天", icon: "chat" },
  { key: "moment", name: "朋友圈", icon: "moments" },
  { key: "letter", name: "信件", icon: "mail" },
  { key: "gift", name: "礼物柜", icon: "gift" },
  { key: "blackboard", name: "黑板", icon: "edit" },
];

function memoryOwnerName(by) {
  return by === "partner" ? (S.profile.partnerName || "他") : (S.profile.userName || "我");
}

function renderMemoriesApp() {
  const album = MEMORY_ALBUMS.some((item) => item.key === ui.memoryAlbum) ? ui.memoryAlbum : "chat";
  const all = S.memories.items.slice().sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  const items = all.filter((item) => item.kind === album);
  return `
    <div class="app memories-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">回忆</div></div>
      </header>
      <div class="app-body">
        <div class="memory-albums">
          ${MEMORY_ALBUMS.map((entry) => {
            const count = all.filter((item) => item.kind === entry.key).length;
            return `
              <button class="memory-album ${album === entry.key ? "active" : ""}" data-memory-album="${entry.key}">
                <span class="memory-album-icon">${icon(entry.icon, 26)}</span>
                <span class="memory-album-name">${entry.name}</span>
                <span class="memory-album-count">${count}</span>
              </button>
            `;
          }).join("")}
        </div>
        <div class="memory-list">
          ${items.length ? items.map((item) => {
            const owner = memoryOwnerName(item.by);
            if (item.kind === "gift") {
              const gift = S.gifts.items.find((entry) => entry.id === item.refId);
              const image = item.image || gift?.image || "";
              return `
                <button class="memory-card gift" data-memory-gift="${item.refId}">
                  <span class="memory-gift-image">${image ? `<img src="${escapeAttr(image)}" alt="">` : icon("gift", 28)}</span>
                  <span class="memory-main">
                    <span class="memory-title">${escapeHTML(item.content || gift?.name || "礼物")}</span>
                    <span class="memory-sub">来自${escapeHTML(S.profile.partnerName || "他")}的爱意</span>
                  </span>
                  <span class="memory-owner">${escapeHTML(owner)}收藏</span>
                </button>
              `;
            }
            if (item.kind === "moment") {
              const images = Array.isArray(item.images) ? item.images : [];
              return `
                <div class="memory-card moment">
                  <div class="memory-main">
                    <div class="memory-title">${escapeHTML(item.content || "一条动态")}</div>
                    ${images.length ? `<div class="memory-thumbs">${images.slice(0, 3).map((image) => `<img src="${escapeAttr(image)}" alt="">`).join("")}</div>` : ""}
                    <div class="memory-sub">${escapeHTML(memoryOwnerName(item.author))} · ${formatRelative(item.createdAt)}</div>
                  </div>
                  <span class="memory-owner">${escapeHTML(owner)}收藏</span>
                </div>
              `;
            }
            if (item.kind === "letter") {
              return `
                <div class="memory-card letter">
                  <div class="memory-main">
                    <div class="memory-title">${escapeHTML(item.subject || "无题")}</div>
                    <div class="memory-text">${escapeHTML(item.content || "")}</div>
                    <div class="memory-sub">${escapeHTML(memoryOwnerName(item.author))} · ${formatRelative(item.createdAt)}</div>
                  </div>
                  <span class="memory-owner">${escapeHTML(owner)}收藏</span>
                </div>
              `;
            }
            if (item.kind === "blackboard") {
              return `
                <div class="memory-card blackboard" style="--note-color:${escapeAttr(item.color || "#f0dfae")}">
                  <div class="memory-main">
                    <div class="memory-text">${escapeHTML(item.content || "")}</div>
                    <div class="memory-sub">黑板 · ${formatRelative(item.createdAt)}</div>
                  </div>
                  <span class="memory-owner">${escapeHTML(owner)}收录</span>
                </div>
              `;
            }
            return `
              <div class="memory-card chat">
                <div class="memory-main">
                  <div class="memory-text">${escapeHTML(item.content || "")}</div>
                  <div class="memory-sub">${escapeHTML(memoryOwnerName(item.author))} · ${formatRelative(item.createdAt)}</div>
                </div>
                <span class="memory-owner">${escapeHTML(owner)}收藏</span>
              </div>
            `;
          }).join("") : `<div class="empty">${icon("album", 32)}<p>这里还是空的</p></div>`}
        </div>
      </div>
    </div>
  `;
}

function bindMemoriesApp() {
  $$("[data-memory-album]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.memoryAlbum = button.dataset.memoryAlbum;
      renderApp();
    });
  });
  $$("[data-memory-gift]").forEach((button) => {
    button.addEventListener("click", () => {
      const gift = S.gifts.items.find((item) => item.id === button.dataset.memoryGift);
      if (gift) {
        openGiftActions(gift);
        return;
      }
      const item = S.memories.items.find((entry) => entry.kind === "gift" && entry.refId === button.dataset.memoryGift);
      if (item) openGiftActions({
        id: item.refId,
        name: item.content || "礼物",
        category: item.category || "",
        message: item.note || "",
        image: item.image || "",
        createdAt: item.createdAt,
      });
    });
  });
}

/* =========================================================
   Gift cabinet
   ========================================================= */

const GIFT_CATEGORIES = ["饮食", "娱乐", "服装", "手工制品", "饰品", "物品", "玩具", "其他"];
const GIFT_BOX_COLORS = [
  ["rose", "雾粉"],
  ["ink", "墨黑"],
  ["gold", "暖金"],
  ["sage", "青灰"],
  ["mist", "月白"],
];

function renderGiftsApp() {
  const gifts = S.gifts.items.slice().sort((a, b) => b.createdAt - a.createdAt);
  return `
    <div class="app gifts-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">礼物柜</div></div>
        <div class="header-actions"><button class="icon-btn filled" id="giftAddBtn" aria-label="添加礼物">${icon("plus", 19)}</button></div>
      </header>
      <div class="app-body">
        ${gifts.length ? `
          <div class="gift-grid">
            ${gifts.map((gift) => `
              <div class="gift-item" data-gift-id="${gift.id}">
                <button class="gift-item-main" data-gift-open="${gift.id}">
                  <div class="gift-item-image">${gift.image ? `<img src="${escapeAttr(gift.image)}" alt="">` : icon("gift", 34)}</div>
                  <div class="gift-item-name">${escapeHTML(gift.name)}</div>
                  <div class="gift-item-cat">${escapeHTML(gift.category || "物品")}</div>
                  ${gift.message ? `<div class="gift-item-msg">${escapeHTML(gift.message)}</div>` : ""}
                </button>
                <div class="gift-item-actions">
                  <button class="btn sm primary" data-gift-send="${gift.id}">送出</button>
                  <button class="icon-btn" data-gift-more="${gift.id}" aria-label="礼物操作">${icon("more", 16)}</button>
                </div>
              </div>
            `).join("")}
          </div>
        ` : `<div class="empty">${icon("gift", 34)}<p>礼物柜还是空的</p></div>`}
      </div>
    </div>
  `;
}

function bindGiftsApp() {
  $("#giftAddBtn")?.addEventListener("click", openGiftCompose);
  $$("[data-gift-open]").forEach((button) => {
    button.addEventListener("click", () => {
      const gift = S.gifts.items.find((item) => item.id === button.dataset.giftOpen);
      if (gift) openGiftActions(gift);
    });
  });
  $$("[data-gift-send]").forEach((button) => {
    button.addEventListener("click", () => {
      const gift = S.gifts.items.find((item) => item.id === button.dataset.giftSend);
      if (gift) openGiftSendSheet(gift);
    });
  });
  $$("[data-gift-more]").forEach((button) => {
    button.addEventListener("click", () => {
      const gift = S.gifts.items.find((item) => item.id === button.dataset.giftMore);
      if (gift) openGiftActions(gift);
    });
  });
}

function openGiftCompose() {
  let image = "";
  showSheet({
    title: "添加礼物",
    body: `
      <div class="field">
        <label class="field-label">名称</label>
        <input class="input" id="giftName" type="text" maxlength="24" placeholder="礼物名称">
      </div>
      <div class="field">
        <label class="field-label">分类</label>
        <select class="select" id="giftCategory">
          ${GIFT_CATEGORIES.map((item) => `<option value="${item}">${item}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label class="field-label">想说的话</label>
        <textarea class="textarea" id="giftMessage" placeholder="写一句放在礼物里的话"></textarea>
      </div>
      <div class="field">
        <label class="field-label">图片</label>
        <button class="sticker-drop" id="giftImagePick">${icon("image", 22)}<span>选择图片</span></button>
        <div class="sticker-preview-grid" id="giftImagePreview"></div>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveGift">保存</button>`,
    onMount(host) {
      const preview = host.querySelector("#giftImagePreview");
      host.querySelector("#giftImagePick").addEventListener("click", () => {
        pickFile("image/*", (file) => {
          readImageFile(file, (dataUrl) => {
            image = dataUrl;
            preview.innerHTML = `<div class="sticker-preview"><img src="${escapeAttr(image)}" alt=""></div>`;
          }, 900);
        });
      });
      host.querySelector("#saveGift").addEventListener("click", () => {
        const name = host.querySelector("#giftName").value.trim();
        if (!name) {
          toast("给礼物起个名字");
          return;
        }
        const gift = {
          id: uid("gift"),
          name,
          category: host.querySelector("#giftCategory").value,
          message: host.querySelector("#giftMessage").value.trim(),
          image,
          createdAt: Date.now(),
        };
        S.gifts.items.push(gift);
        if (!memoryExists("gift", gift.id, "partner")) {
          S.memories.items.push({
            id: uid("mem"),
            kind: "gift",
            refId: gift.id,
            by: "partner",
            savedAt: Date.now(),
            content: gift.name,
            image: gift.image,
            category: gift.category,
            note: gift.message,
            createdAt: gift.createdAt,
          });
        }
        saveState();
        closeSheet();
        refreshApp("gifts");
        toast("已放进礼物柜");
      });
    },
  });
}

function openGiftActions(gift) {
  showSheet({
    title: "礼物",
    body: `<div class="gift-detail">
      ${gift.image ? `<div class="gift-detail-image"><img src="${escapeAttr(gift.image)}" alt=""></div>` : `<div class="gift-detail-image placeholder">${icon("gift", 40)}</div>`}
      <div class="gift-detail-name">${escapeHTML(gift.name)}</div>
      <div class="gift-detail-cat">${escapeHTML(gift.category || "物品")}</div>
      ${gift.message ? `<div class="gift-detail-message">${escapeHTML(gift.message)}</div>` : ""}
    </div>
    <div class="action-list">
      <button class="action-item" data-action="favorite">${icon("album", 17)}${memoryExists("gift", gift.id, "me") ? "取消收藏" : "收藏到回忆"}</button>
      <button class="action-item" data-action="send">${icon("send", 17)}送给对方</button>
      <button class="action-item danger" data-action="delete">${icon("trash", 17)}删除</button>
    </div>`,
    onMount(host) {
      host.querySelector('[data-action="favorite"]')?.addEventListener("click", () => {
        const saved = toggleMemory("gift", gift.id, {
          content: gift.name,
          image: gift.image,
          category: gift.category,
          note: gift.message,
          createdAt: gift.createdAt,
        }, "me");
        toast(saved ? "已收藏到回忆" : "已取消收藏");
        closeSheet();
        refreshApp("gifts");
      });
      host.querySelector('[data-action="send"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => openGiftSendSheet(gift), 100);
      });
      host.querySelector('[data-action="delete"]')?.addEventListener("click", () => {
        closeSheet();
        setTimeout(() => {
          showConfirm("删除礼物", "它会从礼物柜里消失。", "删除", () => {
            S.gifts.items = S.gifts.items.filter((item) => item.id !== gift.id);
            saveState();
            refreshApp("gifts");
          }, true);
        }, 100);
      });
    },
  });
}

function openGiftSendSheet(gift) {
  let color = "rose";
  showSheet({
    title: "送出礼物",
    body: `
      <div class="gift-detail">
        ${gift.image ? `<div class="gift-detail-image"><img src="${escapeAttr(gift.image)}" alt=""></div>` : `<div class="gift-detail-image placeholder">${icon("gift", 40)}</div>`}
        <div class="gift-detail-name">${escapeHTML(gift.name)}</div>
        ${gift.message ? `<div class="gift-detail-message">${escapeHTML(gift.message)}</div>` : ""}
      </div>
      <div class="field">
        <label class="field-label">礼物盒颜色</label>
        <div class="box-colors">
          ${GIFT_BOX_COLORS.map(([key, label]) => `<button class="box-color box-${key} ${key === color ? "active" : ""}" data-box-color="${key}" aria-label="${label}"><i></i><span>${label}</span></button>`).join("")}
        </div>
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="sendGiftBtn">送出去</button>`,
    onMount(host) {
      host.querySelectorAll("[data-box-color]").forEach((button) => {
        button.addEventListener("click", () => {
          color = button.dataset.boxColor;
          host.querySelectorAll("[data-box-color]").forEach((item) => item.classList.toggle("active", item === button));
        });
      });
      host.querySelector("#sendGiftBtn").addEventListener("click", () => {
        S.chat.messages.push({
          id: uid("m"),
          sender: "me",
          type: "gift",
          giftName: gift.name,
          giftImage: gift.image,
          giftMessage: gift.message,
          giftCategory: gift.category,
          boxColor: color,
          opened: false,
          timestamp: Date.now(),
          read: false,
          quote: null,
        });
        saveState();
        closeSheet();
        refreshApp("gifts");
        setTimeout(() => queuePartnerReply("gift", {
          delay: randInt(1800, 3600),
          count: 1,
          quote: false,
          transfer: false,
        }), 900);
        toast("礼物已经送出");
        setTimeout(() => openApp("chat"), 260);
      });
    },
  });
}

/* =========================================================
   Entertainment
   ========================================================= */

function computeOverlap(test) {
  if (!test?.userAnswers || !test?.partnerAnswers) return 0;
  const total = test.questions.length || 1;
  let same = 0;
  test.questions.forEach((question, index) => {
    if (test.userAnswers[index] === test.partnerAnswers[index]) same += 1;
  });
  return Math.round((same / total) * 100);
}

function renderEntertainmentApp() {
  const tab = ui.entertainmentTab === "survey" ? "survey" : "soul";
  const tests = S.entertainment.tests.slice().sort((a, b) => b.createdAt - a.createdAt);
  const surveys = S.entertainment.surveys.slice().sort((a, b) => b.createdAt - a.createdAt);

  return `
    <div class="app entertainment-app">
      <header class="app-header">
        <button class="icon-btn" data-back aria-label="返回">${icon("back", 20)}</button>
        <div class="header-main"><div class="app-title">娱乐</div></div>
        <div class="header-actions">
          ${tab === "soul" ? `<button class="icon-btn filled" id="testAddBtn" aria-label="创建测试">${icon("plus", 19)}</button>` : ""}
        </div>
      </header>
      <div class="app-body">
        <div class="segmented ent-tabs">
          <button class="${tab === "soul" ? "active" : ""}" data-ent-tab="soul">灵魂默契</button>
          <button class="${tab === "survey" ? "active" : ""}" data-ent-tab="survey">问卷</button>
        </div>
        ${tab === "soul" ? `
          ${tests.length ? tests.map((test) => {
            const revealed = Boolean(test.revealed);
            const status = revealed ? "已揭晓" : test.userAnswers ? "等待对方" : "待作答";
            return `
              <button class="test-list-item" data-open-test="${test.id}">
                <span class="test-list-main">
                  <span class="test-list-title">${escapeHTML(test.title)}</span>
                  <span class="test-list-sub">${test.questions.length} 个问题 · ${status}</span>
                </span>
                ${revealed ? `<span class="test-overlap">${computeOverlap(test)}<small>%</small></span>` : `<span class="test-list-arrow">${icon("chevronRight", 16)}</span>`}
              </button>
            `;
          }).join("") : `<div class="empty">${icon("dice", 34)}<p>还没有默契测试</p></div>`}
        ` : `
          ${surveys.length ? surveys.map((survey) => `
            <div class="survey-archive" data-survey-id="${survey.id}">
              <div class="survey-archive-title">${escapeHTML(survey.question)}</div>
              <div class="survey-archive-answer">${escapeHTML((survey.selected || []).join("、") || "未回答")}</div>
              <div class="survey-archive-foot">
                <span>${formatShortDate(survey.createdAt)}</span>
                <button data-delete-survey="${survey.id}">删除</button>
              </div>
            </div>
          `).join("") : `<div class="empty">${icon("survey", 34)}<p>还没有发过问卷</p></div>`}
        `}
      </div>
    </div>
  `;
}

function bindEntertainmentApp() {
  $$("[data-ent-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      ui.entertainmentTab = button.dataset.entTab;
      refreshApp("entertainment");
    });
  });
  $("#testAddBtn")?.addEventListener("click", openTestCompose);
  $$("[data-open-test]").forEach((button) => {
    button.addEventListener("click", () => openTestById(button.dataset.openTest));
  });
  $$("[data-delete-survey]").forEach((button) => {
    button.addEventListener("click", () => {
      S.entertainment.surveys = S.entertainment.surveys.filter((item) => item.id !== button.dataset.deleteSurvey);
      saveState();
      refreshApp("entertainment");
    });
  });
}

function testQuestionBlockHTML() {
  return `
    <div class="test-q" data-q>
      <div class="test-q-head">
        <span class="test-q-index">问题</span>
        <button data-remove-q aria-label="删除问题">${icon("close", 12)}</button>
      </div>
      <input class="input test-q-text" type="text" maxlength="60" placeholder="问一个问题">
      <div class="test-q-options">
        <input class="input" type="text" maxlength="30" placeholder="选项一">
        <input class="input" type="text" maxlength="30" placeholder="选项二">
      </div>
      <button class="btn sm ghost" data-add-option>${icon("plus", 13)}选项</button>
    </div>
  `;
}

function openTestCompose() {
  showSheet({
    title: "默契测试",
    body: `
      <div class="field">
        <label class="field-label">标题</label>
        <input class="input" id="testTitle" type="text" maxlength="30" placeholder="测试的名字">
      </div>
      <div class="test-questions" id="testQuestions">${testQuestionBlockHTML()}</div>
      <button class="btn sm ghost" id="addTestQuestion">${icon("plus", 14)}添加问题</button>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="saveTest">保存</button>`,
    onMount(host) {
      const container = host.querySelector("#testQuestions");
      const bindQuestion = (block) => {
        block.querySelector("[data-remove-q]").addEventListener("click", () => {
          if (container.querySelectorAll("[data-q]").length <= 1) {
            toast("至少保留一个问题");
            return;
          }
          block.remove();
        });
        block.querySelector("[data-add-option]").addEventListener("click", () => {
          const options = block.querySelector(".test-q-options");
          if (options.children.length >= 6) {
            toast("最多六个选项");
            return;
          }
          const input = document.createElement("input");
          input.className = "input";
          input.type = "text";
          input.maxLength = 30;
          input.placeholder = `选项${options.children.length + 1}`;
          options.appendChild(input);
          input.focus();
        });
      };
      container.querySelectorAll("[data-q]").forEach(bindQuestion);
      host.querySelector("#addTestQuestion").addEventListener("click", () => {
        if (container.querySelectorAll("[data-q]").length >= 10) {
          toast("最多十个问题");
          return;
        }
        const wrapper = document.createElement("div");
        wrapper.innerHTML = testQuestionBlockHTML();
        const block = wrapper.firstElementChild;
        container.appendChild(block);
        bindQuestion(block);
        block.querySelector(".test-q-text").focus();
      });
      host.querySelector("#saveTest").addEventListener("click", () => {
        const title = host.querySelector("#testTitle").value.trim();
        if (!title) {
          toast("先写下标题");
          return;
        }
        const questions = [];
        container.querySelectorAll("[data-q]").forEach((block) => {
          const text = block.querySelector(".test-q-text").value.trim();
          const options = Array.from(block.querySelectorAll(".test-q-options input"))
            .map((input) => input.value.trim())
            .filter(Boolean);
          const unique = Array.from(new Set(options));
          if (text && unique.length >= 2) {
            questions.push({ id: uid("q"), text, options: unique.slice(0, 6) });
          }
        });
        if (!questions.length) {
          toast("至少写一个完整的问题");
          return;
        }
        S.entertainment.tests.push({
          id: uid("test"),
          title,
          questions,
          userAnswers: null,
          partnerAnswers: null,
          revealed: false,
          sent: false,
          createdAt: Date.now(),
        });
        saveState();
        closeSheet();
        ui.entertainmentTab = "soul";
        refreshApp("entertainment");
        toast("测试已创建");
      });
    },
  });
}

function openTestById(id) {
  const test = S.entertainment.tests.find((item) => item.id === id);
  if (test) openTestSheet(test);
}

function openTestSheet(test) {
  if (test.revealed) {
    const overlap = computeOverlap(test);
    showSheet({
      title: test.title,
      body: `
        <div class="overlap-hero">
          <div class="overlap-number">${overlap}<small>%</small></div>
          <div class="overlap-label">灵魂默契</div>
        </div>
        <div class="test-result-list">
          ${test.questions.map((question, index) => {
            const mine = test.userAnswers?.[index];
            const theirs = test.partnerAnswers?.[index];
            const match = mine === theirs;
            return `
              <div class="test-result-item ${match ? "match" : ""}">
                <div class="test-result-q">${escapeHTML(question.text)}</div>
                <div class="test-result-answers">
                  <span>你 · ${escapeHTML(question.options[mine] ?? "—")}</span>
                  <span>${escapeHTML(S.profile.partnerName || "他")} · ${escapeHTML(question.options[theirs] ?? "—")}</span>
                </div>
                ${match ? `<div class="test-result-mark">${icon("check", 12)}一致</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `,
      actions: `<button class="btn ghost" id="sendTestChat">发到聊天</button><button class="btn primary" data-sheet-close>收好</button>`,
      onMount(host) {
        host.querySelector("#sendTestChat").addEventListener("click", () => {
          sendTestToChat(test);
          closeSheet();
        });
      },
    });
    return;
  }

  if (test.userAnswers) {
    showSheet({
      title: test.title,
      body: `
        <div class="test-waiting">
          <span class="test-waiting-dot"></span>
          <p>已经作答，等对方也答完就能看见结果。</p>
        </div>
      `,
      actions: `<button class="btn primary" data-sheet-close>好</button>`,
    });
    return;
  }

  const answers = new Array(test.questions.length).fill(-1);
  showSheet({
    title: test.title,
    body: `
      <div class="test-answer-list">
        ${test.questions.map((question, qIndex) => `
          <div class="test-answer-q">
            <div class="test-answer-title">${qIndex + 1}. ${escapeHTML(question.text)}</div>
            <div class="test-answer-options">
              ${question.options.map((option, oIndex) => `
                <button class="test-answer-option" data-answer-q="${qIndex}" data-answer-o="${oIndex}">${escapeHTML(option)}</button>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `,
    actions: `<button class="btn ghost" data-sheet-close>取消</button><button class="btn primary" id="submitTest">提交</button>`,
    onMount(host) {
      host.querySelectorAll("[data-answer-q]").forEach((button) => {
        button.addEventListener("click", () => {
          const qIndex = Number(button.dataset.answerQ);
          answers[qIndex] = Number(button.dataset.answerO);
          host.querySelectorAll(`[data-answer-q="${qIndex}"]`).forEach((item) => item.classList.toggle("active", item === button));
        });
      });
      host.querySelector("#submitTest").addEventListener("click", () => {
        if (answers.some((value) => value < 0)) {
          toast("每一题都要选一个");
          return;
        }
        test.userAnswers = answers.slice();
        saveState();
        closeSheet();
        refreshApp("entertainment");
        toast("已提交，等对方作答");
        setTimeout(() => {
          test.partnerAnswers = test.questions.map((question) => randInt(0, question.options.length - 1));
          test.revealed = true;
          saveState();
          refreshApp("entertainment");
          toast(`${S.profile.partnerName || "他"}也答完了`);
        }, randInt(2600, 6000));
      });
    },
  });
}

function sendTestToChat(test) {
  if (!test) return;
  S.chat.messages.push({
    id: uid("m"),
    sender: "me",
    type: "test",
    testId: test.id,
    title: test.title,
    timestamp: Date.now(),
    read: false,
    quote: null,
  });
  test.sent = true;
  saveState();
  toast("已发到聊天");
  setTimeout(() => openApp("chat"), 240);
}

/* =========================================================
   Keep alive & status ticker
   ========================================================= */

function catchUpTimers() {
  const now = Date.now();
  if (S.chat.pendingReply && Number(S.chat.pendingReply.dueAt) <= now) {
    deliverPendingReply();
  }
  if (S.settings.proactiveEnabled && S.chat.nextProactiveAt && S.chat.nextProactiveAt <= now && !S.chat.pendingReply) {
    fireProactiveChat();
  }
  if (
    S.mail.pending.some((item) => Number(item.dueAt) <= now)
    || (S.mail.settings.proactiveEnabled && S.mail.nextProactiveAt && S.mail.nextProactiveAt <= now)
  ) {
    processMailTimers();
  }
  if (S.moments.pending.some((item) => Number(item.dueAt) <= now)) {
    processMomentTimers();
  }
  if (S.moments.nextPartnerAt && S.moments.nextPartnerAt <= now) {
    firePartnerMoment();
  }
  if (S.shop.nextPartnerAt && S.shop.nextPartnerAt <= now) {
    fireShopPartner();
  }
  processBlackboardReplies();
  processRatingQueue();
  checkCalendarProactive();
}

async function init() {
  if (ui.booted) return;
  ui.booted = true;
  const restored = await restoreFromIndexedDb();
  if (restored) ensureState();
  // 表情包图片单独存在 IndexedDB，先把缓存读回来再渲染，避免打开后一片空白。
  await prepareStickerMedia();
  baseStamp = Number(S.savedAt) || 0;
  applyAppearance();
  renderHome();
  bindHomeEvents();
  startIntro();
  saveState();
  restoreSessionUi();

  // 本地数据损坏时只提示一次异常；正常自动恢复保持静默，不弹提示。
  if (loadStateError) {
    setTimeout(() => toast(restored ? "本地数据读取异常，已从备用存储恢复" : "本地数据读取失败，已使用默认数据"), 900);
  }

  if (navigator.storage?.persist) {
    navigator.storage.persist().catch(() => {});
  }

  // 每 6 秒静默检查一次，有变化就备份到 IndexedDB，不打扰用户。
  if (autoBackupTimer) clearInterval(autoBackupTimer);
  autoBackupTimer = setInterval(autoBackupTick, 6000);

  window.addEventListener("resize", () => requestAnimationFrame(syncBlackboardHeight));
  document.fonts?.ready?.then(() => syncBlackboardHeight()).catch(() => {});

  setInterval(updateHomeInfo, 30000);
  setInterval(() => {
    if (currentApp() === "chat") refreshChatStatusLine();
    catchUpTimers();
    if (roomDayTick()) {
      saveState();
      if (currentApp() === "homeRoom" && ui.homeRoomView === "room" && !$("#sheetHost")?.classList.contains("open")) {
        renderApp();
      }
    }
    roomTickStay();
  }, 15000);
  setInterval(tickShopCountdowns, 1000);

  if (S.chat.pendingReply) {
    ui.typing = !S.chat.pendingReply.readIgnore;
    scheduleReplyTimer();
  }
  scheduleProactiveChat();
  scheduleMailTimers();
  scheduleMomentTimers();
  schedulePatTimer();
  schedulePartnerMoments();
  scheduleShopPartner();
  seedUnratedRatings();
  scheduleRatingCheck();
  checkCalendarProactive();
  if (S.settings.notify) registerNotificationWorker();

  setTimeout(showDailyReminder, 1500);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      syncFromStorageIfNewer({ render: false });
      saveState();
      flushIdbBackup();
    } else {
      syncFromStorageIfNewer();
      catchUpTimers();
      if (currentApp() === "chat") refreshChatStatusLine();
    }
    syncProactiveNotification();
  });

  window.addEventListener("storage", (event) => {
    if (!event.key || ![STORAGE_KEY, STORAGE_META_KEY, CHAT_STORAGE_KEY].includes(event.key)) return;
    if (storageSyncTimer) clearTimeout(storageSyncTimer);
    storageSyncTimer = setTimeout(() => {
      storageSyncTimer = null;
      if (syncFromStorageIfNewer()) toast("已同步另一个页面的更新");
    }, 250);
  });

  if (window.matchMedia) {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => {
      if (S.appearance.theme === "auto") {
        applyAppearance();
        renderHome();
      }
    };
    if (media.addEventListener) media.addEventListener("change", listener);
    else if (media.addListener) media.addListener(listener);
  }

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    syncFromStorageIfNewer();
    applyAppearance();
    renderHome();
    if (currentApp()) renderApp();
    catchUpTimers();
  });

  const persistBeforeExit = () => {
    syncFromStorageIfNewer({ render: false });
    if (!skipSaveOnUnload) saveState();
    flushIdbBackup();
  };
  window.addEventListener("beforeunload", persistBeforeExit);
  window.addEventListener("pagehide", persistBeforeExit);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}


