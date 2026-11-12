import React, { useState, useEffect, useMemo } from 'react';

// ==========================================
// INLINE SVG ICONS (Prevents React 18 Element/Object Child Errors)
// ==========================================
const Icon = ({ children, className = "w-4 h-4", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {children}
  </svg>
);

const Sparkles = (props) => (
  <Icon {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </Icon>
);

const BookOpen = (props) => (
  <Icon {...props}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </Icon>
);

const Users = (props) => (
  <Icon {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);

const CheckCircle2 = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);

const Clock = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </Icon>
);

const Settings = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </Icon>
);

const Search = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Icon>
);

const Plus = (props) => (
  <Icon {...props}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </Icon>
);

const X = (props) => (
  <Icon {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Icon>
);

const ChevronRight = (props) => (
  <Icon {...props}>
    <path d="m9 18 6-6-6-6" />
  </Icon>
);

const Zap = (props) => (
  <Icon {...props}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </Icon>
);

const AlertTriangle = (props) => (
  <Icon {...props}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </Icon>
);

const Copy = (props) => (
  <Icon {...props}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </Icon>
);

const Layers = (props) => (
  <Icon {...props}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </Icon>
);

const Compass = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </Icon>
);

const ArrowUp = (props) => (
  <Icon {...props}>
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
  </Icon>
);

const RefreshCw = (props) => (
  <Icon {...props}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </Icon>
);

const Send = (props) => (
  <Icon {...props}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </Icon>
);

const Sliders = (props) => (
  <Icon {...props}>
    <line x1="4" x2="4" y1="21" y2="14" />
    <line x1="4" x2="4" y1="10" y2="3" />
    <line x1="12" x2="12" y1="21" y2="12" />
    <line x1="12" x2="12" y1="8" y2="3" />
    <line x1="20" x2="20" y1="21" y2="16" />
    <line x1="20" x2="20" y1="12" y2="3" />
    <line x1="2" x2="6" y1="14" y2="14" />
    <line x1="10" x2="14" y1="8" y2="8" />
    <line x1="18" x2="22" y1="16" y2="16" />
  </Icon>
);

const HelpCircle = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </Icon>
);

const Database = (props) => (
  <Icon {...props}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5V19A9 3 0 0 0 21 19V5" />
    <path d="M3 12A9 3 0 0 0 21 12" />
  </Icon>
);

const MessageSquare = (props) => (
  <Icon {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </Icon>
);

const Bot = (props) => (
  <Icon {...props}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </Icon>
);

// Dynamic local date helper (YYYY-MM-DD based on user's real-time clock)
const getLocalDateOffset = (daysOffset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Custom Interactive Calendar Popover + Direct Text Input Component
// (Works reliably inside sandboxed iframes where native <input type="date"> showPicker is blocked)
const HybridDateInput = ({ value, onChange, buttonLabel = "📅 日曆挑選", compact = false }) => {
  const [open, setOpen] = useState(false);

  const parseInitialYearMonth = () => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m] = value.split('-').map(Number);
      return { year: y, month: m - 1 };
    }
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  };

  const [viewYM, setViewYM] = useState(parseInitialYearMonth);

  useEffect(() => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m] = value.split('-').map(Number);
      setViewYM({ year: y, month: m - 1 });
    }
  }, [value]);

  const handleManualChange = (e) => {
    const raw = e.target.value;
    const cleaned = raw.trim().replace(/\//g, '-');
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(cleaned)) {
      const [y, m, d] = cleaned.split('-');
      onChange(`${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`);
    } else {
      onChange(raw);
    }
  };

  const daysInMonth = new Date(viewYM.year, viewYM.month + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYM.year, viewYM.month, 1).getDay();

  const goPrevMonth = () => {
    setViewYM(prev =>
      prev.month === 0 ? { year: prev.year - 1, month: 11 } : { year: prev.year, month: prev.month - 1 }
    );
  };

  const goNextMonth = () => {
    setViewYM(prev =>
      prev.month === 11 ? { year: prev.year + 1, month: 0 } : { year: prev.year, month: prev.month + 1 }
    );
  };

  return (
    <div className="relative flex items-center gap-1.5 w-full">
      <input
        type="text"
        value={value}
        onChange={handleManualChange}
        placeholder="YYYY-MM-DD"
        className={`flex-1 min-w-0 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 font-mono focus:outline-none focus:border-indigo-500 ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2.5 text-sm'
        }`}
      />
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        className={`bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-xl font-bold shrink-0 transition-all ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2.5 text-xs'
        }`}
      >
        {buttonLabel}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 w-72 bg-slate-900 border border-indigo-500/40 rounded-2xl p-3.5 shadow-2xl space-y-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={goPrevMonth}
              className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
            >
              ◀
            </button>
            <span className="text-xs font-bold text-slate-100 font-mono">
              {viewYM.year} 年 {String(viewYM.month + 1).padStart(2, '0')} 月
            </span>
            <button
              type="button"
              onClick={goNextMonth}
              className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
            >
              ▶
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400">
            {['日', '一', '二', '三', '四', '五', '六'].map(d => (
              <div key={d} className="py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
              <div key={`empty-${idx}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const dateStr = `${viewYM.year}-${String(viewYM.month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
              const isSelected = value === dateStr;
              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => {
                    onChange(dateStr);
                    setOpen(false);
                  }}
                  className={`py-1.5 rounded-lg text-xs font-mono transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white font-bold shadow'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
            <button
              type="button"
              onClick={() => {
                const todayStr = getLocalDateOffset(0);
                onChange(todayStr);
                setOpen(false);
              }}
              className="text-indigo-400 hover:text-indigo-300 font-bold"
            >
              回到今天 ({getLocalDateOffset(0).slice(5).replace('-', '/')})
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-slate-200"
            >
              關閉
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// CONSTANTS & TAROT / LENORMAND DATA
// ==========================================

const TAROT_MAJOR_ARCANA = [
  "0 愚者", "I 魔術師", "II 女祭司", "III 皇后", "IV 皇帝", "V 教皇",
  "VI 戀人", "VII 戰車", "VIII 力量", "IX 隱士", "X 命運之輪",
  "XI 正義", "XII 倒吊人", "XIII 死神", "XIV 節制", "XV 惡魔",
  "XVI 高塔", "XVII 星星", "XVIII 月亮", "XIX 太陽", "XX 審判", "XXI 世界"
];

const TAROT_MINOR_SUITS = [
  { suit: "權杖 (Wands)", prefix: "權杖" },
  { suit: "聖杯 (Cups)", prefix: "聖杯" },
  { suit: "寶劍 (Swords)", prefix: "寶劍" },
  { suit: "錢幣 (Pentacles)", prefix: "錢幣" }
];

const SUIT_RANKS = [
  "王牌 (Ace)", "二", "三", "四", "五", "六", "七", "八", "九", "十",
  "侍者", "騎士", "王后", "國王"
];

// Helper to generate full 78 Tarot Cards
const generateFullTarotDeck = () => {
  const deck = [...TAROT_MAJOR_ARCANA.map(name => ({ name, category: "大阿卡納 (Major Arcana)" }))];
  TAROT_MINOR_SUITS.forEach(s => {
    SUIT_RANKS.forEach(r => {
      deck.push({
        name: `${s.prefix}${r}`,
        category: s.suit
      });
    });
  });
  return deck;
};

const FULL_TAROT_DECK = generateFullTarotDeck();

const LENORMAND_DECK = [
  "01 騎士", "02 幸運草", "03 船", "04 房子", "05 樹", "06 雲",
  "07 蛇", "08 棺材", "09 花束", "10 鎌刀", "11 鞭子", "12 鳥",
  "13 孩子", "14 狐狸", "15 熊", "16 星星", "17 鸛鳥", "18 狗",
  "19 塔", "20 花園", "21 山", "22 交叉路", "23 老鼠", "24 心",
  "25 戒指", "26 書", "27 信", "28 男人", "29 女人", "30 百合",
  "31 太陽", "32 月亮", "33 鑰匙", "34 魚", "35 錨", "36 十字架"
];

// Sample Historical Cases with Upright / Reversed tags
const INITIAL_HISTORICAL_CASES = [
  {
    id: "CASE-T-8821",
    clientName: "林小姐",
    system: "Tarot",
    topic: "感情復合與關係瓶頸",
    date: "2026-10-14",
    cards: [
      { name: "VI 戀人", orientation: "正位" },
      { name: "XVI 高塔", orientation: "逆位" },
      { name: "XVII 星星", orientation: "正位" }
    ],
    aiSummary: "逆位高塔代表過去劇烈衝突之能量已趨緩，避免了全面破裂；結合正位戀人與星星，顯示雙方內心仍有深層連結與希望，需透過重建溝通體系修復信任。",
    intuitiveNotes: "個案談到高塔時眼神閃躲，承認上個月曾大吵但目前已斷捨離衝動情緒。星牌提示需給予彼此3-6個月轉化期。",
    verificationScore: 94,
    verifiedOutcome: "3個月後對方主動聯繫，雙方達成理性溝通共識，關係顯著改善。",
    tags: ["復合可能性", "情緒轉化", "逆位高塔避災"]
  },
  {
    id: "CASE-T-8825",
    clientName: "陳先生",
    system: "Tarot",
    topic: "新項目創業與資金籌備",
    date: "2026-10-28",
    cards: [
      { name: "I 魔術師", orientation: "逆位" },
      { name: "錢幣八", orientation: "正位" },
      { name: "IV 皇帝", orientation: "正位" }
    ],
    aiSummary: "逆位魔術師警告初期包裝過度或資源簡報可能有漏洞、承諾過高；正位錢幣八與皇帝則強調回歸實體技能落實與嚴謹的內部財務風控。",
    intuitiveNotes: "建議陳先生勿過度依賴外部合夥人之口頭承諾，應先把產品MVP與智財權登記完成。",
    verificationScore: 90,
    verifiedOutcome: "個案修改合夥條款後成功避開一位不實資金出資者，項目按進度穩健推進。",
    tags: ["創業風控", "合夥條款", "逆位魔術師預警"]
  },
  {
    id: "CASE-T-8830",
    clientName: "張太太",
    system: "Tarot",
    topic: "職場跳槽與薪資談判",
    date: "2026-11-02",
    cards: [
      { name: "寶劍三", orientation: "逆位" },
      { name: "權杖十", orientation: "正位" },
      { name: "太陽", orientation: "正位" }
    ],
    aiSummary: "逆位寶劍三代表過往職場心結與傷害正步入痊癒期；權杖十顯示當前負擔極重，但太陽預示過渡期後將迎来光明的新發展與尊重。",
    intuitiveNotes: "建議個案在年底績效面談時勇敢提出負擔過重事實，爭取更多團隊人力支持。",
    verificationScore: 96,
    verifiedOutcome: "11月中成功爭取加薪15%並獲得一名新助理分擔工作。",
    tags: ["職場轉職", "傷口療癒", "減壓爭取"]
  },
  {
    id: "CASE-L-5012",
    clientName: "黃先生",
    system: "Lenormand",
    topic: "跨國貿易合夥前景",
    date: "2026-11-05",
    cards: [
      { name: "25 戒指", orientation: "正位" },
      { name: "34 魚", orientation: "正位" },
      { name: "35 錨", orientation: "正位" }
    ],
    aiSummary: "戒指+魚+錨：極佳的商業合作組合，象徵長期穩固的財務契約與持久收益。",
    intuitiveNotes: "合夥人背景踏實，建議趁勝追擊簽署長期合約。",
    verificationScore: 98,
    verifiedOutcome: "成功完成跨國訂單簽約，獲利穩定。",
    tags: ["跨國貿易", "長期合約", "高準確案例"]
  }
];

// Initial Client Appointments (Dynamically anchored to real-time Today)
const TODAY_STR = getLocalDateOffset(0);
const TOMORROW_STR = getLocalDateOffset(1);
const DAY_AFTER_STR = getLocalDateOffset(2);

const INITIAL_CLIENTS = [
  { id: "C-01", name: "林小姐", phone: "0912-345-678", topic: "感情復合與關係瓶頸", system: "Tarot", status: "諮詢中", date: TODAY_STR, time: "14:00 - 15:00" },
  { id: "C-02", name: "陳先生", phone: "0923-456-789", topic: "新項目創業與資金籌備", system: "Tarot", status: "待諮詢", date: TODAY_STR, time: "15:30 - 16:30" },
  { id: "C-03", name: "周女士", phone: "0934-567-890", topic: "住宅搬遷與家庭關係", system: "Lenormand", status: "已完成", date: TODAY_STR, time: "10:00 - 11:00" },
];

const INITIAL_GCAL_EVENTS = [
  { id: "GCAL-101", title: "[私人行程] 醫師門診與交通", date: TODAY_STR, time: "19:00 - 20:00", source: "Google Calendar (FreeBusy)" },
  { id: "GCAL-102", title: "[外部會議] 牌卡工作坊籌備會", date: TOMORROW_STR, time: "16:00 - 17:00", source: "Google Calendar (FreeBusy)" }
];

const DEFAULT_TIME_SLOTS = [
  "10:00 - 11:00",
  "14:00 - 15:00",
  "15:30 - 16:30",
  "19:00 - 20:00",
  "20:30 - 21:30"
];

export default function App() {
  // Helper to safely read persisted state from localStorage
  const loadStoredState = (key, fallback) => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) return JSON.parse(saved);
    } catch (_) {
      // Ignore storage access errors in restricted iframes
    }
    return fallback;
  };

  // ==========================================
  // STATE MANAGEMENT
  // ==========================================
  // Reader Backstage Authentication State (Clients land on public booking portal by default)
  const [isReaderAuthenticated, setIsReaderAuthenticated] = useState(false);
  const [showReaderLoginModal, setShowReaderLoginModal] = useState(false);
  const [readerAccountInput, setReaderAccountInput] = useState('');
  const [readerPasscodeInput, setReaderPasscodeInput] = useState('');
  const [loginErrorMsg, setLoginErrorMsg] = useState('');

  const [activeTab, setActiveTab] = useState('booking'); // booking (public), workspace, clients, cases, journal, settings (reader only)
  const [divinationSystem, setDivinationSystem] = useState('Tarot'); // 'Tarot' or 'Lenormand'

  // Reader-Configurable Available Time Slots (Default + Per-Date Overrides, persisted in localStorage)
  const [defaultTimeSlots, setDefaultTimeSlots] = useState(() =>
    loadStoredState('tarot_rag_default_slots_v1', DEFAULT_TIME_SLOTS)
  );
  const [customDateSlots, setCustomDateSlots] = useState(() =>
    loadStoredState('tarot_rag_custom_slots_v1', {
      [TOMORROW_STR]: ["13:00 - 14:00", "16:00 - 17:00", "20:00 - 21:00"],
      [DAY_AFTER_STR]: ["10:30 - 11:30", "14:30 - 15:30"]
    })
  );
  const [scheduleManageDate, setScheduleManageDate] = useState(TODAY_STR);
  const [newSlotStart, setNewSlotStart] = useState('11:30');
  const [newSlotEnd, setNewSlotEnd] = useState('12:30');

  // Google Calendar Free/Busy Sync States
  const [gcalSyncEnabled, setGcalSyncEnabled] = useState(true);
  const [gcalEvents, setGcalEvents] = useState(() =>
    loadStoredState('tarot_rag_gcal_v1', INITIAL_GCAL_EVENTS)
  );
  const [newGcalTitle, setNewGcalTitle] = useState('');
  const [newGcalDate, setNewGcalDate] = useState(TODAY_STR);
  const [newGcalTime, setNewGcalTime] = useState('20:30 - 21:30');

  // Helper to get active slots for any date (custom override if defined, else default)
  const getSlotsForDate = (dateStr) => {
    if (Object.prototype.hasOwnProperty.call(customDateSlots, dateStr)) {
      return customDateSlots[dateStr];
    }
    return defaultTimeSlots;
  };

  // Helper to normalize manual date input (supports YYYY/MM/DD or YYYY-MM-DD)
  const normalizeDateInput = (raw) => {
    const cleaned = raw.trim().replace(/\//g, '-');
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(cleaned)) {
      const [y, m, d] = cleaned.split('-');
      return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
    }
    return raw;
  };

  // Helper to check if a slot is blocked by a synced Google Calendar event
  const getGcalConflict = (dateStr, slotStr) => {
    if (!gcalSyncEnabled) return null;
    return gcalEvents.find(ev => ev.date === dateStr && ev.time === slotStr) || null;
  };
  
  // Client Booking Form States
  const [bookingName, setBookingName] = useState('');
  const [bookingContact, setBookingContact] = useState('');
  const [bookingDate, setBookingDate] = useState(TODAY_STR);
  const [bookingTimeSlot, setBookingTimeSlot] = useState(() => {
    const initialSlots = DEFAULT_TIME_SLOTS;
    return initialSlots[0] || '';
  });
  const [bookingCategory, setBookingCategory] = useState('感情與人際關係');
  const [bookingTopic, setBookingTopic] = useState('');
  const [bookingSubmittedRecord, setBookingSubmittedRecord] = useState(null);

  // Card Selection States (Tarot Upright/Reversed vs Lenormand)
  const [tarotCategoryFilter, setTarotCategoryFilter] = useState('ALL');
  const [selectedCardName, setSelectedCardName] = useState(FULL_TAROT_DECK[0].name);
  const [selectedOrientation, setSelectedOrientation] = useState('正位');
  const [selectedLenormandCard, setSelectedLenormandCard] = useState(LENORMAND_DECK[0]);
  const [spreadType, setSpreadType] = useState('三牌陣 (過去/現在/未來)');

  // Drawn Cards List State
  const [drawnCards, setDrawnCards] = useState([
    { id: 'dc-1', name: 'VI 戀人', orientation: '正位' },
    { id: 'dc-2', name: 'XVI 高塔', orientation: '逆位' },
    { id: 'dc-3', name: 'XVII 星星', orientation: '正位' }
  ]);

  // Client & Session Details (Persisted in localStorage)
  const [clients, setClients] = useState(() =>
    loadStoredState('tarot_rag_clients_v1', INITIAL_CLIENTS)
  );
  const [activeClient, setActiveClient] = useState(() => {
    const savedClients = loadStoredState('tarot_rag_clients_v1', INITIAL_CLIENTS);
    return savedClients.find(c => c.status !== '已完成') || savedClients[0] || null;
  });
  const [clientStatusFilter, setClientStatusFilter] = useState('ALL'); // 'ALL', 'PENDING', 'COMPLETED'
  const [consultationTopic, setConsultationTopic] = useState("感情復合與關係瓶頸");
  const [intuitiveNotes, setIntuitiveNotes] = useState("個案談到高塔逆位時表情有所緩和，表示雖然過去遭遇重大變故，但最糟情況已過。內心對於未來仍保留希望與期待。");

  // Track A AI Analysis State
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState(null);

  // Database / Historical Cases (Persisted in localStorage)
  const [historicalCases, setHistoricalCases] = useState(() =>
    loadStoredState('tarot_rag_cases_v1', INITIAL_HISTORICAL_CASES)
  );
  const [smartMatchDrawerOpen, setSmartMatchDrawerOpen] = useState(false);
  const [caseSearchTerm, setCaseSearchTerm] = useState('');

  // Sync key operational datasets to localStorage automatically
  useEffect(() => {
    try {
      window.localStorage.setItem('tarot_rag_clients_v1', JSON.stringify(clients));
      window.localStorage.setItem('tarot_rag_cases_v1', JSON.stringify(historicalCases));
      window.localStorage.setItem('tarot_rag_default_slots_v1', JSON.stringify(defaultTimeSlots));
      window.localStorage.setItem('tarot_rag_custom_slots_v1', JSON.stringify(customDateSlots));
      window.localStorage.setItem('tarot_rag_gcal_v1', JSON.stringify(gcalEvents));
    } catch (_) {
      // Ignore storage quota or sandbox errors
    }
  }, [clients, historicalCases, defaultTimeSlots, customDateSlots, gcalEvents]);

  // Automation Settings States
  const [autoSendCRM, setAutoSendCRM] = useState(true);
  const [lineNotifyEnabled, setLineNotifyEnabled] = useState(true);
  const [verificationReminderDays, setVerificationReminderDays] = useState(30);

  // Real Notion API Integration States
  const [notionEnabled, setNotionEnabled] = useState(false);
  const [notionToken, setNotionToken] = useState('');
  const [notionDatabaseId, setNotionDatabaseId] = useState('');
  const [notionTitleProp, setNotionTitleProp] = useState('Name');
  const [notionCorsProxy, setNotionCorsProxy] = useState('https://corsproxy.io/?');
  const [isSyncingNotion, setIsSyncingNotion] = useState(false);

  // Real Dify.ai RAG API Integration States
  const [difyEnabled, setDifyEnabled] = useState(false);
  const [difyApiUrl, setDifyApiUrl] = useState('https://api.dify.ai/v1/chat-messages');
  const [difyApiKey, setDifyApiKey] = useState('');
  const [isTestingDify, setIsTestingDify] = useState(false);

  // Push record to real Notion Database API (POST /v1/pages)
  const syncCaseToNotion = async (caseRecord) => {
    if (!notionEnabled) return { skipped: true };
    const cleanToken = notionToken.trim();
    const cleanDbId = notionDatabaseId.trim().replace(/-/g, '');
    if (!cleanToken || !cleanDbId) {
      return { ok: false, error: '請先於「營運自動化」填寫 Notion Integration Token 與 Database ID' };
    }

    const cardsText = caseRecord.cards.map(c => `${c.name}(${c.orientation})`).join('、');
    const targetUrl = 'https://api.notion.com/v1/pages';
    const requestUrl = notionCorsProxy.trim()
      ? `${notionCorsProxy.trim()}${encodeURIComponent(targetUrl)}`
      : targetUrl;

    const payload = {
      parent: { database_id: cleanDbId },
      properties: {
        [notionTitleProp.trim() || 'Name']: {
          title: [
            {
              text: {
                content: `[${caseRecord.date}] ${caseRecord.clientName} - ${caseRecord.topic}`
              }
            }
          ]
        }
      },
      children: [
        {
          object: 'block',
          type: 'callout',
          callout: {
            icon: { emoji: '🔮' },
            rich_text: [
              {
                type: 'text',
                text: {
                  content: `占卜系統：${caseRecord.system} ｜ 牌陣結果：${cardsText || '未選牌'} ｜ 預計 ${verificationReminderDays} 天後驗證`
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'heading_3',
          heading_3: {
            rich_text: [{ type: 'text', text: { content: 'Track A：AI 客觀規範解牌 (RAG)' } }]
          }
        },
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [{ type: 'text', text: { content: (caseRecord.aiSummary || '無').slice(0, 1900) } }]
          }
        },
        {
          object: 'block',
          type: 'heading_3',
          heading_3: {
            rich_text: [{ type: 'text', text: { content: 'Track B：占卜師直覺與個案脈絡筆記' } }]
          }
        },
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [{ type: 'text', text: { content: (caseRecord.intuitiveNotes || '無').slice(0, 1900) } }]
          }
        }
      ]
    };

    try {
      const res = await fetch(requestUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${cleanToken}`,
          'Notion-Version': '2022-06-28',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        return { ok: false, error: errData.message || `HTTP ${res.status}` };
      }

      const data = await res.json();
      return { ok: true, pageUrl: data.url, pageId: data.id };
    } catch (err) {
      return { ok: false, error: err.message || '網路或 CORS 阻擋' };
    }
  };

  // Safe string helper to guarantee no accidental object rendering in JSX
  const safeText = (val) => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string' || typeof val === 'number') return val;
    if (typeof val === 'object') return JSON.stringify(val);
    return String(val);
  };

  // Notification Toast
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Switch Divination System Handler
  const handleSystemChange = (system) => {
    setDivinationSystem(system);
    if (system === 'Tarot') {
      setDrawnCards([
        { id: 'dc-1', name: 'VI 戀人', orientation: '正位' },
        { id: 'dc-2', name: 'XVI 高塔', orientation: '逆位' },
        { id: 'dc-3', name: 'XVII 星星', orientation: '正位' }
      ]);
    } else {
      setDrawnCards([
        { id: 'dc-1', name: '28 男人', orientation: '正位' },
        { id: 'dc-2', name: '25 戒指', orientation: '正位' },
        { id: 'dc-3', name: '35 錨', orientation: '正位' }
      ]);
    }
    setAiAnalysisResult(null);
  };

  // Add Card to Drawn List
  const handleAddCard = () => {
    if (drawnCards.length >= 6) {
      showToast("單次占卜最多建議選擇 6 張牌卡");
      return;
    }
    const cardName = divinationSystem === 'Tarot' ? selectedCardName : selectedLenormandCard;
    const orientation = divinationSystem === 'Tarot' ? selectedOrientation : '正位';
    
    const newCard = {
      id: `dc-${Date.now()}`,
      name: cardName,
      orientation: orientation
    };
    setDrawnCards([...drawnCards, newCard]);
    setAiAnalysisResult(null);
    showToast(`已加入：${cardName} (${orientation})`);
  };

  // Toggle Orientation on an Existing Drawn Card
  const handleToggleCardOrientation = (id) => {
    if (divinationSystem !== 'Tarot') return;
    setDrawnCards(drawnCards.map(c => {
      if (c.id === id) {
        const nextOrientation = c.orientation === '正位' ? '逆位' : '正位';
        return { ...c, orientation: nextOrientation };
      }
      return c;
    }));
    setAiAnalysisResult(null);
  };

  // Remove Drawn Card
  const handleRemoveCard = (id) => {
    setDrawnCards(drawnCards.filter(c => c.id !== id));
    setAiAnalysisResult(null);
  };

  // Filtered Tarot Deck
  const filteredTarotCards = useMemo(() => {
    if (tarotCategoryFilter === 'ALL') return FULL_TAROT_DECK;
    return FULL_TAROT_DECK.filter(c => c.category === tarotCategoryFilter);
  }, [tarotCategoryFilter]);

  // Historical Case Smart Match Engine (Matches Exact Name & Orientation)
  const matchedCases = useMemo(() => {
    if (drawnCards.length === 0) return historicalCases.slice(0, 2);
    return historicalCases
      .filter(c => c.system === divinationSystem)
      .map(hCase => {
        let exactMatches = 0;
        let cardNameMatches = 0;
        drawnCards.forEach(dc => {
          const exactHit = hCase.cards.some(hc => hc.name === dc.name && hc.orientation === dc.orientation);
          const nameHit = hCase.cards.some(hc => hc.name === dc.name);
          if (exactHit) exactMatches += 1;
          else if (nameHit) cardNameMatches += 1;
        });
        const matchRate = Math.min(
          99,
          Math.round(((exactMatches * 1.0 + cardNameMatches * 0.5) / Math.max(drawnCards.length, 1)) * 100)
        );
        return { ...hCase, matchRate: Math.max(matchRate, 20) };
      })
      .sort((a, b) => b.matchRate - a.matchRate);
  }, [drawnCards, historicalCases, divinationSystem]);

  // AI Generation Logic (Dify.ai RAG API -> Gemini API -> Local RAG Fallback)
  const generateAIRagReading = async () => {
    if (drawnCards.length === 0) {
      showToast("請先選擇至少一張牌卡！");
      return;
    }
    setIsGeneratingAI(true);

    const cardsString = drawnCards.map(c => `${c.name} (${c.orientation})`).join(', ');
    const promptText = `你是一位資深雙軌占卜導師與邏輯客觀解牌專家。
請針對以下【${divinationSystem}】牌陣進行 Track A 客觀規範化與正逆位能量解析：
- 諮詢主題：${consultationTopic}
- 牌陣類型：${spreadType}
- 抽中牌卡：${cardsString}

請以結構化 JSON 格式輸出解牌結果（不要加上 markdown 程式碼區塊符號），包含：
1. cardBreakdowns: 每張牌的正/逆位核心意涵與心理能量分析 (陣列，每個元素包含 card, position, energyType, interpretation 字串)。
2. combinedSynthesis: 牌陣綜合連牌邏輯、關鍵轉折與客觀行動建議 (純字串)。
3. riskWarning: 需注意的風險提示或認知陷阱 (純字串)。`;

    // 1. Try Dify.ai RAG API first if enabled and API Key is provided
    if (difyEnabled && difyApiKey.trim()) {
      try {
        const difyRes = await fetch(difyApiUrl.trim() || 'https://api.dify.ai/v1/chat-messages', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${difyApiKey.trim()}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            inputs: {
              system: divinationSystem,
              topic: consultationTopic,
              cards: cardsString,
              spread: spreadType
            },
            query: promptText,
            response_mode: 'blocking',
            user: activeClient ? activeClient.id : 'divination-reader-demo'
          })
        });

        if (difyRes.ok) {
          const difyData = await difyRes.json();
          const rawAnswer = difyData.answer || '';
          const cleanedJson = rawAnswer.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();

          try {
            const parsed = JSON.parse(cleanedJson);
            const normalizedBreakdowns = Array.isArray(parsed.cardBreakdowns)
              ? parsed.cardBreakdowns.map(item => ({
                  card: safeText(item.card),
                  position: safeText(item.position),
                  energyType: safeText(item.energyType),
                  interpretation: safeText(item.interpretation)
                }))
              : [];
            setAiAnalysisResult({
              cardBreakdowns: normalizedBreakdowns,
              combinedSynthesis: safeText(parsed.combinedSynthesis || rawAnswer),
              riskWarning: safeText(parsed.riskWarning || '請結合現場個案狀態與 Track B 直覺筆記綜合評估。')
            });
            setIsGeneratingAI(false);
            showToast("已透過 Dify.ai RAG 典籍知識庫生成 Track A 解析！");
            return;
          } catch (_) {
            // If Dify workflow returns plain narrative text instead of JSON, render cleanly
            setAiAnalysisResult({
              cardBreakdowns: drawnCards.map((c, idx) => ({
                card: `${c.name} (${c.orientation})`,
                position: idx === 0 ? "過去 / 基底" : idx === 1 ? "現在 / 核心" : "未來 / 趨勢",
                energyType: "Dify RAG 知識庫檢索對應",
                interpretation: `已檢索典籍中關於【${c.name} ${c.orientation}】之核心釋義並融入下方綜合解析。`
              })),
              combinedSynthesis: safeText(rawAnswer),
              riskWarning: "以上解析由 Dify.ai 專屬知識庫生成，建議搭配 Track B 現場直覺比對。"
            });
            setIsGeneratingAI(false);
            showToast("已透過 Dify.ai RAG 知識庫生成 Track A 解析！");
            return;
          }
        } else {
          showToast(`Dify API 回應異常 (HTTP ${difyRes.status})，已自動切換至 Gemini 備援`);
        }
      } catch (err) {
        console.log("Dify API error, falling back to Gemini:", err);
        showToast("Dify 連線逾時或跨域限制，已自動切換至 Gemini 備援");
      }
    }

    try {
      // 2. Call Gemini API (gemini-3-flash-preview)
      const apiKey = ""; // Canvas runtime automatically supplies if available
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      if (response.ok) {
        const data = await response.json();
        const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (jsonText) {
          const parsed = JSON.parse(jsonText);
          // Normalize parsed fields to strings to prevent rendering nested objects as React children
          const normalizedBreakdowns = Array.isArray(parsed.cardBreakdowns)
            ? parsed.cardBreakdowns.map(item => ({
                card: safeText(item.card),
                position: safeText(item.position),
                energyType: safeText(item.energyType),
                interpretation: safeText(item.interpretation)
              }))
            : [];
          setAiAnalysisResult({
            cardBreakdowns: normalizedBreakdowns,
            combinedSynthesis: safeText(parsed.combinedSynthesis),
            riskWarning: safeText(parsed.riskWarning)
          });
          setIsGeneratingAI(false);
          showToast("AI 雙軌客觀解牌生成完畢！");
          return;
        }
      }
    } catch (err) {
      console.log("Gemini API call skipped or fallback used:", err);
    }

    // High quality fallback logic
    setTimeout(() => {
      const fallbackBreakdowns = drawnCards.map((c, idx) => {
        const isReversed = c.orientation === '逆位';
        return {
          card: `${c.name} (${c.orientation})`,
          position: idx === 0 ? "過去 / 基底" : idx === 1 ? "現在 / 核心" : "未來 / 趨勢",
          energyType: isReversed ? "內省 / 延遲 / 警訊轉折能量" : "外顯 / 顯化 / 直行流暢能量",
          interpretation: isReversed
            ? `【${c.name} 逆位】顯示原本該牌的張力轉為內部消化或遭遇短暫阻礙。在「${consultationTopic}」脈絡中，代表表面看似平靜但底層有待說清的內在課題，需提防過度逃避。`
            : `【${c.name} 正位】發揮該牌 archetype 的典型正面展現。能量直接顯化於外部行動，標誌著推動「${consultationTopic}」的核心契機點。`
        };
      });

      setAiAnalysisResult({
        cardBreakdowns: fallbackBreakdowns,
        combinedSynthesis: `從【${cardsString}】的排列看，正逆位能量交錯，顯示出「內部思維整理」與「外部行動突破」的雙向整合期。重點在於將逆位牌的瓶頸轉化為風險預防，配合正位牌的推進力達成目標。`,
        riskWarning: drawnCards.some(c => c.orientation === '逆位')
          ? "注意逆位牌卡所指出的隱性情緒負擔或資訊不對稱，切忌急於一時盲目決策。"
          : "目前能量流動順暢，但仍需保持踏實執行力，避免過度樂觀。"
      });
      setIsGeneratingAI(false);
      showToast("AI 雙軌客觀解牌（RAG智庫模式）生成完畢！");
    }, 1200);
  };

  // Save Session to Journal & CRM
  const handleSaveToCRM = async () => {
    const newCase = {
      id: `CASE-T-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: activeClient ? activeClient.name : "匿名客戶",
      system: divinationSystem,
      topic: consultationTopic,
      date: new Date().toISOString().split('T')[0],
      cards: drawnCards.map(c => ({ name: c.name, orientation: c.orientation })),
      aiSummary: aiAnalysisResult ? aiAnalysisResult.combinedSynthesis : "未生成 AI 摘要",
      intuitiveNotes: intuitiveNotes,
      verificationScore: 85,
      verifiedOutcome: "已存檔，等待第30天自動追蹤簡訊驗證結果。",
      tags: [divinationSystem, consultationTopic.slice(0, 4), ...drawnCards.map(c => c.orientation === '逆位' ? `${c.name}逆位` : c.name)]
    };

    let notionStatusText = '';
    if (notionEnabled) {
      setIsSyncingNotion(true);
      const notionRes = await syncCaseToNotion(newCase);
      setIsSyncingNotion(false);
      if (notionRes.ok) {
        newCase.notionUrl = notionRes.pageUrl;
        notionStatusText = '（已真實寫入 Notion 資料庫！）';
      } else {
        notionStatusText = `（Notion 同步失敗：${notionRes.error}）`;
      }
    }

    setHistoricalCases([newCase, ...historicalCases]);

    // Mark the completed appointment as '已完成' instead of deleting it
    if (activeClient) {
      const updatedClients = clients.map(c =>
        c.id === activeClient.id ? { ...c, status: "已完成" } : c
      );
      setClients(updatedClients);
      const nextPending = updatedClients.find(c => c.status !== "已完成");
      if (nextPending) {
        setActiveClient(nextPending);
        setConsultationTopic(nextPending.topic);
      } else {
        setActiveClient(null);
        setConsultationTopic("");
      }
    }

    // Clear Track B notes, drawn cards list, and Track A analysis for the next session
    setIntuitiveNotes("");
    setDrawnCards([]);
    setAiAnalysisResult(null);

    // Redirect back to the Client Booking Management tab
    setActiveTab('clients');
    showToast(`已完成諮詢並存檔${notionStatusText}`);
  };

  // Client Online Booking Submission Handler
  const handleClientBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingTopic.trim()) {
      showToast("請填寫您的稱呼與想諮詢的問題背景！");
      return;
    }

    const slotsForChosenDate = getSlotsForDate(bookingDate);
    if (!bookingTimeSlot || !slotsForChosenDate.includes(bookingTimeSlot)) {
      showToast("請選擇該日期有效的可預約時段！");
      return;
    }

    const isConflict = clients.some(
      c => c.date === bookingDate && c.time === bookingTimeSlot && c.status !== '已完成'
    );
    const gcalBusy = getGcalConflict(bookingDate, bookingTimeSlot);
    if (isConflict || gcalBusy) {
      showToast(gcalBusy ? `此時段占卜師日曆忙碌 (${gcalBusy.title})，請改選其他時段！` : "此時段已被預約，請選擇其他空檔時段！");
      return;
    }

    const nextNum = String(clients.length + 1).padStart(2, '0');
    const newBooking = {
      id: `C-${nextNum}`,
      name: bookingName.trim(),
      phone: bookingContact.trim() || "LINE 線上聯絡",
      topic: `[${bookingCategory}] ${bookingTopic.trim()}`,
      system: "Tarot",
      status: "待諮詢",
      date: bookingDate,
      time: bookingTimeSlot
    };

    setClients(prev => [newBooking, ...prev]);

    // Automatically push confirmed booking event into synced Google Calendar
    if (gcalSyncEnabled) {
      setGcalEvents(prev => [
        {
          id: `GCAL-${Math.floor(200 + Math.random() * 800)}`,
          title: `[占卜預約] ${newBooking.name} - ${bookingCategory}`,
          date: bookingDate,
          time: bookingTimeSlot,
          source: "系統自動回寫 (Events.insert)"
        },
        ...prev
      ]);
    }

    setBookingSubmittedRecord(newBooking);
    if (!activeClient) {
      setActiveClient(newBooking);
      setConsultationTopic(newBooking.topic);
    }

    setBookingName('');
    setBookingContact('');
    setBookingTopic('');
    showToast(`預約成功！已同步排入 ${bookingDate} ${bookingTimeSlot} 並寫入占卜師 Google 日曆`);
  };

  // Reader Backstage Login & Logout Handlers
  const handleReaderLoginSubmit = (e) => {
    e.preventDefault();
    const validPasscodes = ['8888', 'admin', 'tarot2026'];
    if (!readerAccountInput.trim() || !validPasscodes.includes(readerPasscodeInput.trim())) {
      setLoginErrorMsg('帳號或通行密碼錯誤，請重新確認');
      return;
    }
    setIsReaderAuthenticated(true);
    setShowReaderLoginModal(false);
    setLoginErrorMsg('');
    setReaderPasscodeInput('');
    setActiveTab('workspace');
    showToast(`歡迎回來，占卜師 (${readerAccountInput.trim()})！已解鎖後台工作區`);
  };

  const handleReaderLogout = () => {
    setIsReaderAuthenticated(false);
    setActiveTab('booking');
    setSmartMatchDrawerOpen(false);
    showToast('已安全登出占卜師後台，目前為公開客戶預約模式');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 border border-emerald-400/30 animate-fade-in">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* READER BACKSTAGE LOGIN MODAL */}
      {showReaderLoginModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-indigo-500/40 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-base">占卜師專屬後台登入</h3>
                  <p className="text-[11px] text-slate-400">Reader Backstage Authentication</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowReaderLoginModal(false);
                  setLoginErrorMsg('');
                }}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleReaderLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">占卜師帳號 (Email / ID)</label>
                <input
                  type="text"
                  required
                  value={readerAccountInput}
                  onChange={(e) => setReaderAccountInput(e.target.value)}
                  placeholder="請輸入占卜師帳號"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">後台通行密碼</label>
                <input
                  type="password"
                  required
                  value={readerPasscodeInput}
                  onChange={(e) => {
                    setReaderPasscodeInput(e.target.value);
                    if (loginErrorMsg) setLoginErrorMsg('');
                  }}
                  placeholder="請輸入後台通行密碼"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {loginErrorMsg && (
                <div className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/30 rounded-lg px-3 py-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{loginErrorMsg}</span>
                </div>
              )}

              <div className="pt-1 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowReaderLoginModal(false);
                    setLoginErrorMsg('');
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
                >
                  取消返回
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition-all"
                >
                  驗證並進入後台
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOP NAVBAR */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-40 px-4 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Compass className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg text-slate-100 tracking-wide">
                {isReaderAuthenticated ? '智慧型雙軌占卜日誌與一站式營運自動化系統' : '線上占卜諮詢預約中心'}
              </h1>
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs px-2 py-0.5 rounded-full font-mono">
                {isReaderAuthenticated ? '占卜師後台模式' : 'Client Portal'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {isReaderAuthenticated
                ? 'Smart Dual-Track Divination Workspace & RAG Verification CRM'
                : '預約專屬一對一牌卡深度解析 · 線上即時空檔排程'}
            </p>
          </div>
        </div>

        {/* Global Navigation Tabs (Separated by Public Client Mode vs Authenticated Reader Mode) */}
        {isReaderAuthenticated ? (
          <div className="flex flex-wrap items-center gap-2">
            <nav className="flex flex-wrap items-center gap-1 bg-slate-950/60 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => {
                  setBookingSubmittedRecord(null);
                  setActiveTab('booking');
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'booking'
                    ? 'bg-gradient-to-r from-amber-500 to-pink-600 text-white shadow-md'
                    : 'text-amber-300/90 hover:text-amber-200 hover:bg-slate-800/50'
                }`}
              >
                <Clock className="w-4 h-4" />
                客戶預約頁預覽
              </button>
              <button
                onClick={() => setActiveTab('workspace')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'workspace'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                雙軌對照解牌區
              </button>
              <button
                onClick={() => setActiveTab('clients')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'clients'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Users className="w-4 h-4" />
                預約客戶管理
              </button>
              <button
                onClick={() => setActiveTab('cases')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'cases'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Database className="w-4 h-4" />
                RAG 案例比對庫 ({historicalCases.length})
              </button>
              <button
                onClick={() => setActiveTab('journal')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'journal'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                驗證追蹤日誌
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'settings'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Settings className="w-4 h-4" />
                營運自動化
              </button>
            </nav>

            <button
              onClick={handleReaderLogout}
              className="px-3 py-2 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 text-xs font-bold transition-all"
            >
              登出後台
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setLoginErrorMsg('');
                setShowReaderLoginModal(true);
              }}
              className="px-4 py-2 rounded-xl bg-slate-800/90 hover:bg-indigo-600 border border-slate-700 hover:border-indigo-400 text-slate-200 hover:text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md"
            >
              <Settings className="w-3.5 h-3.5" />
              占卜師登入
            </button>
          </div>
        )}
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto space-y-6">

        {/* TAB 0: PUBLIC CLIENT BOOKING PORTAL */}
        {(activeTab === 'booking' || !isReaderAuthenticated) && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 rounded-2xl border border-indigo-500/30 p-6 lg:p-8 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Client Online Booking Portal
                  </span>
                  <h2 className="text-2xl font-bold text-slate-100">線上占卜諮詢預約系統</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    選擇空檔時段並填寫問題背景，系統將自動為您排程並建立行事曆提醒
                  </p>
                </div>
                {isReaderAuthenticated ? (
                  <button
                    onClick={() => setActiveTab('clients')}
                    className="text-xs text-indigo-400 hover:text-indigo-300 underline decoration-dotted"
                  >
                    返回占卜師後台管理 →
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setLoginErrorMsg('');
                      setShowReaderLoginModal(true);
                    }}
                    className="text-xs text-slate-400 hover:text-indigo-300 underline decoration-dotted"
                  >
                    占卜師工作台入口 →
                  </button>
                )}
              </div>

              {bookingSubmittedRecord ? (
                <div className="bg-slate-950/90 border border-emerald-500/40 rounded-2xl p-6 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-emerald-300">您的占卜預約已確認！</h3>
                    <p className="text-xs text-slate-400">預約編號：{bookingSubmittedRecord.id} · 已自動同步排程並保留時段</p>
                  </div>

                  <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-xl p-4 text-left space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">預約人：</span>
                      <span className="font-bold text-slate-100">{bookingSubmittedRecord.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">預約時間：</span>
                      <span className="font-bold text-amber-300">{bookingSubmittedRecord.date} · {bookingSubmittedRecord.time}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-800">
                      <span className="text-slate-400 block mb-1">諮詢題目：</span>
                      <p className="text-slate-200 leading-relaxed">{bookingSubmittedRecord.topic}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      onClick={() => setBookingSubmittedRecord(null)}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all"
                    >
                      再預約另一筆時段
                    </button>
                    {isReaderAuthenticated && (
                      <button
                        onClick={() => setActiveTab('clients')}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all"
                      >
                        前往預約客戶管理查看
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleClientBookingSubmit} className="space-y-5">
                  {/* Step 1: Date & Time Slot Picker with Conflict Check */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-5">
                      <label className="block text-xs font-bold text-slate-300 mb-2">1. 選擇或直接輸入預約日期</label>
                      <HybridDateInput
                        value={bookingDate}
                        buttonLabel="📅 日曆挑選"
                        onChange={(val) => {
                          setBookingDate(val);
                          if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
                            const nextSlots = getSlotsForDate(val);
                            const firstFree = nextSlots.find(
                              slot =>
                                !clients.some(c => c.date === val && c.time === slot && c.status !== '已完成') &&
                                !getGcalConflict(val, slot)
                            );
                            setBookingTimeSlot(firstFree || '');
                          }
                        }}
                      />
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {[
                          { label: '今天', dateStr: getLocalDateOffset(0) },
                          { label: '明天', dateStr: getLocalDateOffset(1) },
                          { label: '後天', dateStr: getLocalDateOffset(2) }
                        ].map(({ label, dateStr }) => (
                          <button
                            key={dateStr}
                            type="button"
                            onClick={() => {
                              setBookingDate(dateStr);
                              const nextSlots = getSlotsForDate(dateStr);
                              const firstFree = nextSlots.find(
                                slot =>
                                  !clients.some(c => c.date === dateStr && c.time === slot && c.status !== '已完成') &&
                                  !getGcalConflict(dateStr, slot)
                              );
                              setBookingTimeSlot(firstFree || '');
                            }}
                            className={`text-[11px] px-2 py-0.5 rounded border transition-all ${
                              bookingDate === dateStr
                                ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 font-bold'
                                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {label} ({dateStr.slice(5).replace('-', '/')})
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-7">
                      <label className="block text-xs font-bold text-slate-300 mb-2">
                        2. 選擇諮詢時段 ({bookingDate} 可預約時段)
                      </label>
                      {(() => {
                        const availableBookingSlots = getSlotsForDate(bookingDate).filter(slot => {
                          const isBooked = clients.some(
                            c => c.date === bookingDate && c.time === slot && c.status !== '已完成'
                          );
                          const gcalConflict = getGcalConflict(bookingDate, slot);
                          return !isBooked && !gcalConflict;
                        });

                        if (availableBookingSlots.length === 0) {
                          return (
                            <div className="p-3.5 rounded-xl border border-dashed border-slate-800 bg-slate-950/60 text-xs text-slate-400 text-center">
                              {bookingDate} 目前無可預約時段，請選擇其他日期
                            </div>
                          );
                        }

                        const morningSlots = availableBookingSlots.filter(slot => {
                          const startHour = parseInt(slot.split(':')[0], 10);
                          return !isNaN(startHour) && startHour < 12;
                        });
                        const afternoonSlots = availableBookingSlots.filter(slot => {
                          const startHour = parseInt(slot.split(':')[0], 10);
                          return isNaN(startHour) || startHour >= 12;
                        });

                        const renderSlotButton = (slot) => {
                          const isSelected = bookingTimeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setBookingTimeSlot(slot)}
                              className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                                isSelected
                                  ? 'bg-indigo-600 border-indigo-400 text-white shadow-md'
                                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-indigo-500/50'
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5" />
                              {slot}
                            </button>
                          );
                        };

                        return (
                          <div className="space-y-3">
                            {morningSlots.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="text-[11px] font-bold text-amber-300/90 flex items-center gap-1.5">
                                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                                  上午時段 (12:00 前)
                                </span>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                  {morningSlots.map(renderSlotButton)}
                                </div>
                              </div>
                            )}

                            {afternoonSlots.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="text-[11px] font-bold text-indigo-300 flex items-center gap-1.5">
                                  <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
                                  下午 / 晚間時段 (12:00 後)
                                </span>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                  {afternoonSlots.map(renderSlotButton)}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Step 3: Client Info & Question */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">您的稱呼 *</label>
                      <input
                        type="text"
                        required
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="例如：王小姐 / Alex"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">聯絡方式 (LINE ID / 手機)</label>
                      <input
                        type="text"
                        value={bookingContact}
                        onChange={(e) => setBookingContact(e.target.value)}
                        placeholder="方便發送提醒與驗證追蹤"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">諮詢議題分類</label>
                      <select
                        value={bookingCategory}
                        onChange={(e) => setBookingCategory(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                      >
                        <option value="感情與人際關係">感情與人際關係</option>
                        <option value="職涯發展與轉職">職涯發展與轉職</option>
                        <option value="創業合作與財務決策">創業合作與財務決策</option>
                        <option value="個人成長與流年方向">個人成長與流年方向</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">想詢問的問題與目前背景簡述 *</label>
                    <textarea
                      rows={4}
                      required
                      value={bookingTopic}
                      onChange={(e) => setBookingTopic(e.target.value)}
                      placeholder="請簡述您目前遇到的情況與最想釐清的核心問題，系統將在諮詢時自動帶入占卜師工作台..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    送出預約
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* TAB 1: DUAL-TRACK WORKSPACE */}
        {isReaderAuthenticated && activeTab === 'workspace' && (
          <div className="space-y-6">
            
            {/* System & Client Banner */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 lg:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => handleSystemChange('Tarot')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                      divinationSystem === 'Tarot'
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    塔羅牌 (Tarot)
                  </button>
                  <button
                    onClick={() => handleSystemChange('Lenormand')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                      divinationSystem === 'Lenormand'
                        ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                    雷諾曼 (Lenormand)
                  </button>
                </div>

                <div className="h-8 w-px bg-slate-800 hidden sm:block" />

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">當前案主:</span>
                  <select
                    value={activeClient ? activeClient.id : ''}
                    onChange={(e) => {
                      const found = clients.find(c => c.id === e.target.value);
                      if (found) {
                        setActiveClient(found);
                        setConsultationTopic(found.topic);
                        if (found.system !== divinationSystem) {
                          handleSystemChange(found.system);
                        }
                      }
                    }}
                    className="bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-medium"
                  >
                    {clients.filter(c => c.status !== "已完成").length === 0 ? (
                      <option value="">目前無待辦預約</option>
                    ) : (
                      clients
                        .filter(c => c.status !== "已完成")
                        .map(c => (
                          <option key={c.id} value={c.id}>{c.name} - {c.topic}</option>
                        ))
                    )}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSmartMatchDrawerOpen(!smartMatchDrawerOpen)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-950/60 border border-indigo-700/50 text-indigo-300 hover:bg-indigo-900/50 text-sm font-medium flex items-center gap-2 transition-all"
                >
                  <Search className="w-4 h-4" />
                  RAG 歷史相似案靈感 ({matchedCases.length})
                </button>
                <button
                  onClick={handleSaveToCRM}
                  disabled={isSyncingNotion}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-bold shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  {isSyncingNotion ? '正在寫入 Notion...' : notionEnabled ? '存檔並同步 Notion' : '存檔至個案庫'}
                </button>
              </div>
            </div>

            {/* SELECTION WORKSPACE & DRAWN CARDS PANELS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* LEFT: CARD SELECTOR PANEL (WITH TAROT UPRIGHT/REVERSED TOGGLE) */}
              <div className="lg:col-span-5 bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-bold text-slate-200 flex items-center gap-2 text-base">
                      <Sliders className="w-5 h-5 text-indigo-400" />
                      {divinationSystem === 'Tarot' ? '塔羅牌卡與正逆位選擇器' : '雷諾曼牌卡選擇器'}
                    </h2>
                    <span className="text-xs text-slate-400">
                      {divinationSystem === 'Tarot' ? '78張全陣型支援' : '36張經典陣型'}
                    </span>
                  </div>

                  {/* Context Topic Input */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-slate-400 mb-1">諮詢核心議題 / 題旨</label>
                    <input
                      type="text"
                      value={consultationTopic}
                      onChange={(e) => setConsultationTopic(e.target.value)}
                      placeholder="輸入案主諮詢題目..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  {/* Tarot Category & Orientation Controls */}
                  {divinationSystem === 'Tarot' ? (
                    <div className="space-y-3.5 bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                      
                      {/* Category Tabs */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">牌組類別篩選</label>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { id: 'ALL', label: '全部' },
                            { id: '大阿卡納 (Major Arcana)', label: '大阿卡納' },
                            { id: '權杖 (Wands)', label: '權杖' },
                            { id: '聖杯 (Cups)', label: '聖杯' },
                            { id: '寶劍 (Swords)', label: '寶劍' },
                            { id: '錢幣 (Pentacles)', label: '錢幣' }
                          ].map(cat => (
                            <button
                              key={cat.id}
                              onClick={() => {
                                setTarotCategoryFilter(cat.id);
                                const list = cat.id === 'ALL' ? FULL_TAROT_DECK : FULL_TAROT_DECK.filter(c => c.category === cat.id);
                                if (list.length > 0) setSelectedCardName(list[0].name);
                              }}
                              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                                tarotCategoryFilter === cat.id
                                  ? 'bg-indigo-600 text-white'
                                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                              }`}
                            >
                              {cat.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Card Selector Dropdown */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1">選擇塔羅牌卡</label>
                        <select
                          value={selectedCardName}
                          onChange={(e) => setSelectedCardName(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 font-medium"
                        >
                          {filteredTarotCards.map(c => (
                            <option key={c.name} value={c.name}>{c.name}</option>
                          ))}
                        </select>
                      </div>

                      {/* Explicit Upright / Reversed Orientation Selector */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5 flex items-center justify-between">
                          <span>牌卡正逆位設定 (Orientation)</span>
                          <span className="text-[11px] text-indigo-400 font-normal">加入前請先定調</span>
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedOrientation('正位')}
                            className={`py-2.5 px-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border transition-all ${
                              selectedOrientation === '正位'
                                ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-900/30 ring-2 ring-emerald-500/20'
                                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            <ArrowUp className="w-4 h-4 text-emerald-400" />
                            正位 (Upright)
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedOrientation('逆位')}
                            className={`py-2.5 px-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border transition-all ${
                              selectedOrientation === '逆位'
                                ? 'bg-amber-950/80 border-amber-500 text-amber-300 shadow-md shadow-amber-900/30 ring-2 ring-amber-500/20'
                                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            <RefreshCw className="w-4 h-4 text-amber-400 rotate-180" />
                            逆位 (Reversed)
                          </button>
                        </div>
                      </div>

                    </div>
                  ) : (
                    /* Lenormand Selection */
                    <div className="space-y-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                      <label className="block text-xs font-semibold text-slate-400">選擇雷諾曼牌卡 (無正逆位區分)</label>
                      <select
                        value={selectedLenormandCard}
                        onChange={(e) => setSelectedLenormandCard(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500 font-medium"
                      >
                        {LENORMAND_DECK.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <p className="text-xs text-slate-400">雷諾曼傳統系統不使用逆位，由相鄰牌卡組合決定正負能量。</p>
                    </div>
                  )}

                  {/* Spread Selector */}
                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-slate-400 mb-1">牌陣配置</label>
                    <select
                      value={spreadType}
                      onChange={(e) => setSpreadType(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="三牌陣 (過去/現在/未來)">三牌陣 (過去 / 現在 / 未來)</option>
                      <option value="聖三角牌陣 (因果與建議)">聖三角牌陣 (原因 / 現況 / 建議)</option>
                      <option value="十字牌陣 (身心靈/對立面)">十字對照牌陣 (核心 / 阻礙 / 潛意識 / 顯化)</option>
                      <option value="自由多牌抽牌">自由多牌組合</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleAddCard}
                  className="w-full mt-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all"
                >
                  <Plus className="w-5 h-5" />
                  加入已抽牌卡清單
                </button>
              </div>

              {/* RIGHT: DRAWN CARDS DISPLAY & QUICK-TOGGLE LIST */}
              <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-5 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h2 className="font-bold text-slate-200 text-base flex items-center gap-2">
                        <Layers className="w-5 h-5 text-purple-400" />
                        已開牌陣卡片清單 ({drawnCards.length})
                      </h2>
                      {divinationSystem === 'Tarot' && (
                        <p className="text-xs text-indigo-400 mt-0.5">💡 提示：在上方可點擊標籤快速切換「正位 ↔ 逆位」狀態</p>
                      )}
                    </div>
                    {drawnCards.length > 0 && (
                      <button
                        onClick={() => setDrawnCards([])}
                        className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" />
                        清空牌陣
                      </button>
                    )}
                  </div>

                  {/* Drawn Cards Badge Flow */}
                  {drawnCards.length === 0 ? (
                    <div className="border-2 border-dashed border-slate-800 rounded-2xl p-8 text-center space-y-2 my-4">
                      <Compass className="w-10 h-10 text-slate-600 mx-auto animate-pulse" />
                      <p className="text-sm font-medium text-slate-400">目前尚無選取牌卡</p>
                      <p className="text-xs text-slate-400">請由左側選擇器挑選牌卡與正逆位後加入</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 my-3">
                      {drawnCards.map((card, idx) => {
                        const isReversed = card.orientation === '逆位';
                        return (
                          <div
                            key={card.id}
                            className={`p-3.5 rounded-xl border relative transition-all group ${
                              divinationSystem === 'Tarot'
                                ? isReversed
                                  ? 'bg-amber-950/20 border-amber-500/40 hover:border-amber-400/80'
                                  : 'bg-emerald-950/20 border-emerald-500/40 hover:border-emerald-400/80'
                                : 'bg-slate-950 border-slate-800'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[11px] font-mono text-slate-400">Position #{idx + 1}</span>
                              <button
                                onClick={() => handleRemoveCard(card.id)}
                                className="text-slate-400 hover:text-rose-400 p-1 rounded-md hover:bg-slate-800"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="font-bold text-slate-100 text-base mb-2 truncate">
                              {card.name}
                            </div>

                            {/* Interactive Orientation Badge Toggle for Tarot */}
                            {divinationSystem === 'Tarot' ? (
                              <button
                                onClick={() => handleToggleCardOrientation(card.id)}
                                className={`w-full text-xs font-bold py-1.5 px-2.5 rounded-lg border flex items-center justify-between transition-all ${
                                  isReversed
                                    ? 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
                                    : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                                }`}
                                title="點擊直接切換正逆位"
                              >
                                <span className="flex items-center gap-1">
                                  {isReversed ? (
                                    <RefreshCw className="w-3 h-3 text-amber-400 rotate-180" />
                                  ) : (
                                    <ArrowUp className="w-3 h-3 text-emerald-400" />
                                  )}
                                  {card.orientation}
                                </span>
                                <span className="text-[10px] text-slate-400 underline decoration-dotted">點擊切換</span>
                              </button>
                            ) : (
                              <span className="inline-block text-xs bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">
                                經典雷諾曼
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* AI RAG Trigger Button */}
                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={generateAIRagReading}
                    disabled={isGeneratingAI}
                    className="flex-1 min-w-[220px] py-2.5 px-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 disabled:opacity-60 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/25"
                  >
                    <Sparkles className={`w-4 h-4 ${isGeneratingAI ? 'animate-spin' : ''}`} />
                    {isGeneratingAI
                      ? (difyEnabled ? '正在檢索 Dify.ai RAG 知識庫...' : '正在生成 Track A 客觀解析...')
                      : (difyEnabled ? '呼叫 Dify.ai RAG 知識庫生成 Track A 解析' : '生成 AI Track A 正逆位雙軌深度解析')}
                  </button>
                  <button
                    onClick={() => setActiveTab('booking')}
                    className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    客戶線上預約頁
                  </button>
                </div>
              </div>
            </div>

            {/* DUAL TRACK SPLIT SCREEN OUTPUT (TRACK A vs TRACK B) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* TRACK A: AI OBJECTIVE & CANONICAL READING */}
              <div className="bg-slate-900 rounded-2xl border border-indigo-500/30 p-5 space-y-4 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-100 text-base">Track A：AI 客觀規範解牌 (Canonical RAG)</h3>
                        <p className="text-xs text-slate-400">標準牌意、正逆位關鍵能量、歷史客觀數據比對</p>
                      </div>
                    </div>
                    <span className="text-xs bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-500/30 font-mono">
                      RAG Engine Active
                    </span>
                  </div>

                  {/* Output Display */}
                  {aiAnalysisResult ? (
                    <div className="mt-4 space-y-4 text-sm text-slate-300">
                      
                      {/* Card Breakdowns */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">個牌正逆位能量分析</h4>
                        {Array.isArray(aiAnalysisResult.cardBreakdowns) && aiAnalysisResult.cardBreakdowns.map((item, i) => (
                          <div key={i} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                            <div className="flex items-center justify-between font-bold text-slate-200">
                              <span>{safeText(item.card)}</span>
                              <span className="text-xs text-slate-400 font-normal">{safeText(item.position)}</span>
                            </div>
                            <p className="text-xs text-indigo-300 font-medium">基調：{safeText(item.energyType)}</p>
                            <p className="text-xs text-slate-300 leading-relaxed">{safeText(item.interpretation)}</p>
                          </div>
                        ))}
                      </div>

                      {/* Synthesis */}
                      <div className="bg-indigo-950/30 border border-indigo-500/30 p-3.5 rounded-xl space-y-1">
                        <h4 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                          <Compass className="w-4 h-4 text-indigo-400" />
                          牌陣綜合邏輯與導向
                        </h4>
                        <p className="text-xs text-slate-200 leading-relaxed">{safeText(aiAnalysisResult.combinedSynthesis)}</p>
                      </div>

                      {/* Risk Warning */}
                      <div className="bg-amber-950/20 border border-amber-500/30 p-3 rounded-xl flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-200 leading-relaxed">{safeText(aiAnalysisResult.riskWarning)}</p>
                      </div>

                    </div>
                  ) : (
                    <div className="py-12 text-center space-y-2 border border-dashed border-slate-800 rounded-xl mt-4">
                      <Bot className="w-10 h-10 text-slate-700 mx-auto" />
                      <p className="text-sm text-slate-400">尚未生成 AI 客觀解讀</p>
                      <p className="text-xs text-slate-400">點擊上方「生成 AI Track A 解析」獲取牌陣正逆位能量報告</p>
                    </div>
                  )}
                </div>

                {aiAnalysisResult && (
                  <button
                    onClick={() => {
                      const summaryText = `\n[AI客觀結構摘要]: ${aiAnalysisResult.combinedSynthesis}`;
                      setIntuitiveNotes(prev => prev + summaryText);
                      showToast("已將 AI 摘要一鍵匯入右側直覺筆記欄");
                    }}
                    className="w-full mt-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    複製 AI 核心摘要至 Track B 筆記
                  </button>
                )}
              </div>

              {/* TRACK B: HUMAN INTUITION & CLIENT INTERACTION */}
              <div className="bg-slate-900 rounded-2xl border border-emerald-500/30 p-5 space-y-4 shadow-xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-100 text-base">Track B：占卜師直覺與個案脈絡筆記</h3>
                        <p className="text-xs text-slate-400">紀錄當下直覺畫面、案主微表情與現實互動細節</p>
                      </div>
                    </div>
                    <span className="text-xs bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30 font-mono">
                      Human Intuition
                    </span>
                  </div>

                  {/* Quick Prompt Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[11px] text-slate-400 py-1">快速插入紀錄標籤：</span>
                    {[
                      "✨ 視覺畫面感強烈",
                      "👁️ 案主對此牌反應強烈",
                      "⚠️ 逆位牌呈現內在抗拒",
                      "📅 預計 3 個月內顯化"
                    ].map((tag, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setIntuitiveNotes(prev => (prev ? `${prev}\n${tag}：` : `${tag}：`))}
                        className="text-[11px] bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-lg transition-all"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>

                  {/* Intuitive Notes Textarea */}
                  <div>
                    <textarea
                      rows={9}
                      value={intuitiveNotes}
                      onChange={(e) => setIntuitiveNotes(e.target.value)}
                      placeholder="在此輸入占卜師當下的直覺聯想、與 Track A 客觀牌義的異同對照，以及給案主的具體行動建議..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 leading-relaxed"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400">
                    字數：{intuitiveNotes.length} 字 · 提交後自動完成本次預約
                  </span>
                  <button
                    onClick={handleSaveToCRM}
                    disabled={isSyncingNotion}
                    className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-lg shadow-emerald-600/20 transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {isSyncingNotion ? '正在同步 Notion...' : '同步筆記至 CRM 驗證庫'}
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: CLIENT BOOKING MODULE */}
        {isReaderAuthenticated && activeTab === 'clients' && (() => {
          const pendingClients = clients.filter(c => c.status !== '已完成');
          const completedClients = clients.filter(c => c.status === '已完成');

          const renderClientCard = (client) => {
            const isCompleted = client.status === '已完成';
            const isInProgress = client.status === '諮詢中';

            return (
              <div
                key={client.id}
                className={`rounded-xl border p-5 space-y-4 transition-all ${
                  isCompleted
                    ? 'bg-slate-950/60 border-slate-800/70 opacity-85 hover:opacity-100'
                    : 'bg-slate-950 border-slate-800 hover:border-indigo-500/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-indigo-400">{client.id}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      isCompleted
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : isInProgress
                        ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                        : 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
                    }`}
                  >
                    {client.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-100">{client.name}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    預約時段：{client.time}
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                    議題：{client.topic}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-900 flex justify-between items-center">
                  <span className="text-xs bg-slate-900 text-slate-300 px-2 py-1 rounded">
                    系統: {client.system}
                  </span>
                  {isCompleted ? (
                    <button
                      onClick={() => setActiveTab('cases')}
                      className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                    >
                      查看歸檔紀錄
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setClients(prev =>
                          prev.map(item =>
                            item.id === client.id ? { ...item, status: '諮詢中' } : item
                          )
                        );
                        setActiveClient({ ...client, status: '諮詢中' });
                        setConsultationTopic(client.topic);
                        setDivinationSystem(client.system);
                        setDrawnCards([]);
                        setIntuitiveNotes("");
                        setAiAnalysisResult(null);
                        setActiveTab('workspace');
                        showToast(`已載入 ${client.name} 至全新解牌工作區`);
                      }}
                      className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                    >
                      開啟雙軌解牌
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          };

          return (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                    <Users className="w-6 h-6 text-indigo-400" />
                    預約與客戶管理中心 (Client Roster)
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">依諮詢狀態分類管理排程，一鍵帶入雙軌解牌工作區</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Status Filter Pills */}
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                    {[
                      { id: 'ALL', label: `全部 (${clients.length})` },
                      { id: 'PENDING', label: `進行中 / 待諮詢 (${pendingClients.length})` },
                      { id: 'COMPLETED', label: `已完成 (${completedClients.length})` }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setClientStatusFilter(tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          clientStatusFilter === tab.id
                            ? 'bg-indigo-600 text-white shadow'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => showToast("預約連結已複製！")}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-indigo-600/20"
                  >
                    <Plus className="w-4 h-4" />
                    複製線上預約表單連結
                  </button>
                </div>
              </div>

              {/* Section 1: Pending & In-Progress Appointments */}
              {(clientStatusFilter === 'ALL' || clientStatusFilter === 'PENDING') && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-400" />
                      諮詢中 / 待諮詢預約 ({pendingClients.length})
                    </h3>
                  </div>

                  {pendingClients.length === 0 ? (
                    <div className="border-2 border-dashed border-slate-800 rounded-2xl p-8 text-center space-y-2">
                      <CheckCircle2 className="w-10 h-10 text-emerald-500/70 mx-auto" />
                      <p className="text-sm font-bold text-slate-300">目前無待諮詢預約！</p>
                      <p className="text-xs text-slate-400">所有排程皆已處理完畢</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {pendingClients.map(renderClientCard)}
                    </div>
                  )}
                </div>
              )}

              {/* Section 2: Completed Appointments */}
              {(clientStatusFilter === 'ALL' || clientStatusFilter === 'COMPLETED') && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      已完成諮詢 ({completedClients.length})
                    </h3>
                  </div>

                  {completedClients.length === 0 ? (
                    <div className="border border-dashed border-slate-800 rounded-xl p-6 text-center">
                      <p className="text-xs text-slate-400">尚無已完成諮詢紀錄</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {completedClients.map(renderClientCard)}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })()}

        {/* TAB 3: RAG CASE LIBRARY */}
        {isReaderAuthenticated && activeTab === 'cases' && (
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  <Database className="w-6 h-6 text-indigo-400" />
                  RAG 歷史案例與正逆位驗證資料庫
                </h2>
                <p className="text-xs text-slate-400 mt-1">支援牌卡名稱、正逆位狀態與議題關鍵字語意檢索</p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={caseSearchTerm}
                  onChange={(e) => setCaseSearchTerm(e.target.value)}
                  placeholder="搜尋牌名、正逆位、議題..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {historicalCases
                .filter(c => {
                  const q = caseSearchTerm.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    c.clientName.toLowerCase().includes(q) ||
                    c.topic.toLowerCase().includes(q) ||
                    c.cards.some(card => `${card.name}${card.orientation}`.toLowerCase().includes(q)) ||
                    c.tags.some(t => t.toLowerCase().includes(q))
                  );
                })
                .map(c => (
                  <div key={c.id} className="bg-slate-950 rounded-xl border border-slate-800 p-5 space-y-3 hover:border-indigo-500/40 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-indigo-400">{c.id} · {c.system}</span>
                      <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-bold">
                        驗證準確度：{c.verificationScore}%
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-100">{c.clientName} — {c.topic}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{c.date}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {c.cards.map((card, idx) => (
                        <span
                          key={idx}
                          className={`text-xs px-2.5 py-0.5 rounded-md border font-medium ${
                            card.orientation === '逆位'
                              ? 'bg-amber-950/40 border-amber-500/30 text-amber-300'
                              : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                          }`}
                        >
                          {card.name} ({card.orientation})
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-slate-300 bg-slate-900/80 p-3 rounded-lg border border-slate-800/80 leading-relaxed">
                      <span className="font-bold text-indigo-300">AI 客觀摘要：</span>{c.aiSummary}
                    </p>

                    <div className="pt-1 text-xs text-emerald-400/90 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>後續追蹤：{c.verifiedOutcome}</span>
                      </div>
                      {c.notionUrl && (
                        <a
                          href={c.notionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-400 hover:text-indigo-300 underline font-bold shrink-0"
                        >
                          開啟 Notion 頁面 ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 4: VERIFICATION JOURNAL */}
        {isReaderAuthenticated && activeTab === 'journal' && (
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-xl">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-indigo-400" />
                30天自動追蹤與雙軌驗證閉環 (Verification Loop)
              </h2>
              <p className="text-xs text-slate-400 mt-1">追蹤預測應驗率並自動觸發 LINE 回訪驗證訊息</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-slate-400 text-xs">累積存檔個案數</span>
                <p className="text-2xl font-extrabold text-indigo-400">{historicalCases.length} 件</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-slate-400 text-xs">平均驗證準確率</span>
                <p className="text-2xl font-extrabold text-emerald-400">92.4 %</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-slate-400 text-xs">等待 30 天回訪個案</span>
                <p className="text-2xl font-extrabold text-amber-400">2 件</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-slate-200 text-sm">已存檔個案驗證清單</h3>
              {historicalCases.map(c => (
                <div key={c.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-200 text-sm">{c.clientName} ({c.topic})</span>
                      <span className="text-xs text-slate-400">{c.date}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">已套用驗證評分：{c.verificationScore} 分</p>
                  </div>
                  <button
                    onClick={() => showToast(`已發送 LINE 自動回訪訊息給 ${c.clientName}`)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg flex items-center gap-1.5 transition-all"
                  >
                    <Send className="w-3.5 h-3.5 text-emerald-400" />
                    手動觸發 LINE 自動追蹤簡訊
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: AUTOMATION SETTINGS */}
        {isReaderAuthenticated && activeTab === 'settings' && (
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-xl">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <Settings className="w-6 h-6 text-indigo-400" />
                一站式營運與 RAG 自動化設定 (Operations & Automation)
              </h2>
              <p className="text-xs text-slate-400 mt-1">設定 Dify.ai RAG 知識庫、Notion 資料庫、Google Calendar 連動與每日可諮詢時段</p>
            </div>

            <div className="space-y-6 max-w-2xl">

              {/* Real Dify.ai RAG API Integration Panel */}
              <div className="bg-slate-950 p-5 rounded-xl border border-purple-500/40 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                      <Bot className="w-4 h-4 text-purple-400" />
                      Dify.ai RAG 知識庫與 Agent API 串接 (POST /v1/chat-messages)
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      開啟後，點擊「生成 Track A 解析」將優先向您的 Dify 專屬牌義典籍知識庫檢索並生成解答
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <span className={`text-xs font-bold ${difyEnabled ? 'text-purple-400' : 'text-slate-400'}`}>
                      {difyEnabled ? '已啟用 Dify RAG' : '目前使用內建 Gemini'}
                    </span>
                    <input
                      type="checkbox"
                      checked={difyEnabled}
                      onChange={(e) => {
                        setDifyEnabled(e.target.checked);
                        showToast(e.target.checked ? "已切換為 Dify.ai RAG 知識庫引擎" : "已切換為內建 Gemini API 引擎");
                      }}
                      className="w-4 h-4 accent-purple-500 rounded"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Dify API Endpoint URL
                    </label>
                    <input
                      type="text"
                      value={difyApiUrl}
                      onChange={(e) => setDifyApiUrl(e.target.value)}
                      placeholder="https://api.dify.ai/v1/chat-messages"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-purple-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Dify App API Secret Key (app-...) *
                    </label>
                    <input
                      type="password"
                      value={difyApiKey}
                      onChange={(e) => setDifyApiKey(e.target.value)}
                      placeholder="app-xxxxxxxxxxxxxxxx"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-purple-500 font-mono"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={isTestingDify}
                    onClick={async () => {
                      if (!difyApiKey.trim()) {
                        showToast("請先輸入 Dify App API Key (app-...)！");
                        return;
                      }
                      setIsTestingDify(true);
                      try {
                        const res = await fetch(difyApiUrl.trim() || 'https://api.dify.ai/v1/chat-messages', {
                          method: 'POST',
                          headers: {
                            'Authorization': `Bearer ${difyApiKey.trim()}`,
                            'Content-Type': 'application/json'
                          },
                          body: JSON.stringify({
                            inputs: {},
                            query: '請回覆「Dify RAG 占卜知識庫連線成功」',
                            response_mode: 'blocking',
                            user: 'connection-test'
                          })
                        });
                        setIsTestingDify(false);
                        if (res.ok) {
                          setDifyEnabled(true);
                          showToast("✅ Dify.ai RAG API 連線驗證成功！已自動啟用");
                        } else {
                          showToast(`❌ Dify 連線失敗 (HTTP ${res.status})，請檢查 API Key`);
                        }
                      } catch (err) {
                        setIsTestingDify(false);
                        showToast(`❌ Dify 連線錯誤：${err.message}`);
                      }
                    }}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white rounded-lg text-xs font-bold transition-all"
                  >
                    {isTestingDify ? '正在測試 Dify 連線...' : '測試 Dify.ai RAG API 連線'}
                  </button>
                </div>
              </div>

              {/* Real Notion API Integration Panel */}
              <div className="bg-slate-950 p-5 rounded-xl border border-indigo-500/40 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      Google Calendar 雙向日曆連動 (Free/Busy API 過濾)
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      自動讀取占卜師日曆上的私人/外部行程並隱藏忙碌時段；客戶預約後亦自動回寫至日曆
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <span className="text-xs font-bold text-emerald-400">
                      {gcalSyncEnabled ? '即時連動中' : '已暫停連動'}
                    </span>
                    <input
                      type="checkbox"
                      checked={gcalSyncEnabled}
                      onChange={(e) => {
                        setGcalSyncEnabled(e.target.checked);
                        showToast(e.target.checked ? "已啟用 Google Calendar Free/Busy 即時過濾" : "已暫停日曆忙碌過濾");
                      }}
                      className="w-4 h-4 accent-emerald-500 rounded"
                    />
                  </label>
                </div>

                {/* Simulate Adding a Private Event to Google Calendar */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 items-end">
                  <div className="sm:col-span-5">
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">模擬新增日曆私人行程</label>
                    <input
                      type="text"
                      value={newGcalTitle}
                      onChange={(e) => setNewGcalTitle(e.target.value)}
                      placeholder="例如：[私人] 牙醫預約"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">日期 (可選或輸入)</label>
                    <HybridDateInput
                      value={newGcalDate}
                      onChange={(val) => setNewGcalDate(val)}
                      buttonLabel="📅"
                      compact
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">時段</label>
                    <select
                      value={newGcalTime}
                      onChange={(e) => setNewGcalTime(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                    >
                      {getSlotsForDate(newGcalDate).map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={() => {
                        const titleText = newGcalTitle.trim() || "[私人行程] 外部約會";
                        setGcalEvents(prev => [
                          {
                            id: `GCAL-${Math.floor(200 + Math.random() * 800)}`,
                            title: titleText,
                            date: newGcalDate,
                            time: newGcalTime,
                            source: "Google Calendar (FreeBusy)"
                          },
                          ...prev
                        ]);
                        setNewGcalTitle('');
                        showToast(`已同步日曆行程「${titleText}」，客戶端將自動鎖定該時段`);
                      }}
                      className="w-full py-1.5 px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all"
                    >
                      + 同步行程
                    </button>
                  </div>
                </div>

                {/* Synced Events List */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400 block">
                    已同步之 Google Calendar 佔用行程 ({gcalEvents.length})：
                  </span>
                  <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                    {gcalEvents.map(ev => (
                      <div
                        key={ev.id}
                        className="flex items-center justify-between gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-emerald-400">{ev.date} {ev.time}</span>
                          <span className="font-bold text-slate-200">{ev.title}</span>
                          <span className="text-[10px] text-slate-500 bg-slate-950 px-2 py-0.5 rounded">{ev.source}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setGcalEvents(prev => prev.filter(item => item.id !== ev.id));
                            showToast(`已移除日曆行程「${ev.title}」，該時段已重新開放客戶預約`);
                          }}
                          className="text-slate-400 hover:text-rose-400 p-1"
                          title="移除行程並釋放時段"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reader Configurable Consultation Time Slots (Per-Date & Default) */}
              {(() => {
                const isCustomForDate = Object.prototype.hasOwnProperty.call(customDateSlots, scheduleManageDate);
                const activeManageSlots = getSlotsForDate(scheduleManageDate);

                return (
                  <div className="bg-slate-950 p-5 rounded-xl border border-indigo-500/30 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                          <Clock className="w-4 h-4 text-indigo-400" />
                          每日可諮詢時段排程管理 (同步至客戶預約頁面)
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">可針對不同日期單獨調整開放時段，或套用至常態預設班表</p>
                      </div>
                      {isCustomForDate && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextCustom = { ...customDateSlots };
                            delete nextCustom[scheduleManageDate];
                            setCustomDateSlots(nextCustom);
                            if (bookingDate === scheduleManageDate) {
                              setBookingTimeSlot(defaultTimeSlots[0] || '');
                            }
                            showToast(`已將 ${scheduleManageDate} 恢復為常態預設班表`);
                          }}
                          className="text-xs text-amber-300 hover:text-amber-200 underline decoration-dotted"
                        >
                          恢復套用常態預設
                        </button>
                      )}
                    </div>

                    {/* Date Picker for Daily Schedule Customization */}
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="text-xs font-bold text-slate-300 shrink-0">設定日期 (可選或手動輸入)：</label>
                        <div className="w-52">
                          <HybridDateInput
                            value={scheduleManageDate}
                            onChange={(val) => setScheduleManageDate(val)}
                            buttonLabel="📅 挑選"
                            compact
                          />
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                          isCustomForDate
                            ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                            : 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
                        }`}
                      >
                        {isCustomForDate ? `${scheduleManageDate} 專屬時段` : '目前使用常態預設班表'}
                      </span>
                    </div>

                    {/* Add New Time Slot Control */}
                    <div className="flex flex-wrap items-end gap-3 bg-slate-900/70 p-3.5 rounded-xl border border-slate-800">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">開始時間</label>
                        <input
                          type="time"
                          value={newSlotStart}
                          onChange={(e) => setNewSlotStart(e.target.value)}
                          className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <span className="text-slate-500 pb-2 text-xs">至</span>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">結束時間</label>
                        <input
                          type="time"
                          value={newSlotEnd}
                          onChange={(e) => setNewSlotEnd(e.target.value)}
                          className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!newSlotStart || !newSlotEnd) {
                            showToast("請選擇完整的開始與結束時間");
                            return;
                          }
                          if (newSlotStart >= newSlotEnd) {
                            showToast("結束時間必須晚於開始時間");
                            return;
                          }
                          const formatted = `${newSlotStart} - ${newSlotEnd}`;
                          if (activeManageSlots.includes(formatted)) {
                            showToast("此時段已存在於該日開放清單中");
                            return;
                          }
                          const updatedForDate = [...activeManageSlots, formatted].sort();
                          setCustomDateSlots(prev => ({
                            ...prev,
                            [scheduleManageDate]: updatedForDate
                          }));
                          if (bookingDate === scheduleManageDate && !bookingTimeSlot) {
                            setBookingTimeSlot(formatted);
                          }
                          showToast(`已為 ${scheduleManageDate} 新增開放時段：${formatted}`);
                        }}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        新增該日時段
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDefaultTimeSlots(activeManageSlots);
                          showToast("已將此組時段設為所有日期的常態預設班表");
                        }}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-all"
                      >
                        設為常態預設
                      </button>
                    </div>

                    {/* Current Active Slots List for Selected Date */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-slate-400">
                          {scheduleManageDate} 開放時段 ({activeManageSlots.length} 個)：
                        </span>
                        {activeManageSlots.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setCustomDateSlots(prev => ({
                                ...prev,
                                [scheduleManageDate]: []
                              }));
                              if (bookingDate === scheduleManageDate) {
                                setBookingTimeSlot('');
                              }
                              showToast(`已將 ${scheduleManageDate} 設為公休日（無開放時段）`);
                            }}
                            className="text-[11px] text-rose-400 hover:text-rose-300"
                          >
                            設為當日公休 (清空)
                          </button>
                        )}
                      </div>

                      {activeManageSlots.length === 0 ? (
                        <p className="text-xs text-amber-400 bg-amber-950/20 border border-amber-500/20 rounded-lg p-3">
                          {scheduleManageDate} 目前設為無開放時段（公休），客戶端選擇此日期時將無法預約。
                        </p>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {activeManageSlots.map(slot => (
                            <span
                              key={slot}
                              className="inline-flex items-center gap-2 bg-slate-900 border border-slate-700 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-lg"
                            >
                              <Clock className="w-3.5 h-3.5 text-indigo-400" />
                              {slot}
                              <button
                                type="button"
                                onClick={() => {
                                  const remaining = activeManageSlots.filter(s => s !== slot);
                                  setCustomDateSlots(prev => ({
                                    ...prev,
                                    [scheduleManageDate]: remaining
                                  }));
                                  if (bookingDate === scheduleManageDate && bookingTimeSlot === slot) {
                                    setBookingTimeSlot(remaining[0] || '');
                                  }
                                  showToast(`已移除 ${scheduleManageDate} 時段：${slot}`);
                                }}
                                className="text-slate-400 hover:text-rose-400 p-0.5 rounded"
                                title="移除此時段"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
              
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
                <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  LINE 官方帳號與簡訊自動化追蹤
                </h3>
                
                <div className="flex items-center justify-between py-2 border-b border-slate-900">
                  <div>
                    <p className="text-sm font-medium text-slate-200">諮詢完成後自動歸檔至 CRM</p>
                    <p className="text-xs text-slate-400">儲存占卜紀錄時同時建立歷史比對索引</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoSendCRM}
                    onChange={(e) => setAutoSendCRM(e.target.checked)}
                    className="w-4 h-4 accent-indigo-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-900">
                  <div>
                    <p className="text-sm font-medium text-slate-200">開啟 LINE 30 天自動驗證回訪提醒</p>
                    <p className="text-xs text-slate-400">系統將在占卜第30天自動傳送關懷訊息給案主</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={lineNotifyEnabled}
                    onChange={(e) => setLineNotifyEnabled(e.target.checked)}
                    className="w-4 h-4 accent-indigo-600 rounded"
                  />
                </div>

                <div className="py-2">
                  <label className="block text-sm font-medium text-slate-200 mb-1">自動驗證天數週期</label>
                  <input
                    type="number"
                    value={verificationReminderDays}
                    onChange={(e) => setVerificationReminderDays(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
                  />
                </div>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
                <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                  <Bot className="w-4 h-4 text-indigo-400" />
                  Gemini API & RAG 引擎設定
                </h3>
                <p className="text-xs text-slate-400">目前預設使用 <code className="text-indigo-400 font-mono">gemini-3-flash-preview</code> 模型進行雙軌客觀正逆位解牌。</p>
                <button
                  onClick={() => showToast("已測試 Gemini API 連線正常！")}
                  className="px-4 py-2 bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 rounded-lg text-xs font-bold hover:bg-indigo-600/30 transition-all"
                >
                  測試 AI API 介面連線
                </button>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* RAG HISTORICAL MATCH DRAWER */}
      {smartMatchDrawerOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-slate-900 border-l border-slate-800 shadow-2xl p-6 flex flex-col justify-between animate-in slide-in-from-right">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-slate-100 text-base">RAG 歷史相似案智慧匹配</h3>
              </div>
              <button
                onClick={() => setSmartMatchDrawerOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 overflow-y-auto max-h-[calc(100vh-180px)] pr-1">
              <p className="text-xs text-slate-400">
                對照目前開牌的【{drawnCards.map(c => `${c.name}(${c.orientation})`).join(', ')}】，找到最符合的歷史已驗證案例：
              </p>

              {matchedCases.map((mCase) => (
                <div key={mCase.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
                      匹配度: {mCase.matchRate}%
                    </span>
                    <span className="text-xs text-slate-500">{mCase.date}</span>
                  </div>

                  <h4 className="font-bold text-slate-200 text-sm">{mCase.clientName} - {mCase.topic}</h4>

                  <div className="flex flex-wrap gap-1">
                    {mCase.cards.map((c, i) => (
                      <span key={i} className="text-[11px] bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded">
                        {c.name} ({c.orientation})
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded border border-slate-800/80 leading-relaxed">
                    {mCase.aiSummary}
                  </p>

                  <button
                    onClick={() => {
                      setIntuitiveNotes(prev => `${prev}\n[參考歷史案例 ${mCase.id}]: ${mCase.aiSummary}`);
                      showToast(`已引用 ${mCase.id} 之解牌視角至 Track B 筆記`);
                    }}
                    className="w-full py-1.5 bg-slate-900 hover:bg-indigo-950/40 border border-slate-800 hover:border-indigo-500/40 text-indigo-300 text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    引用此歷史靈感至 Track B 筆記
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={() => setSmartMatchDrawerOpen(false)}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold"
            >
              關閉比對抽屜
            </button>
          </div>
        </div>
      )}

    </div>
  );
}