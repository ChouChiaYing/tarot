import React, { useState, useEffect, useMemo, useRef } from 'react';

// ==========================================
// 1. CONSTANTS & MOCK INITIAL DATA
// ==========================================

const TAROT_CARDS = [
  // Major Arcana (22)
  { id: 't-0', name: '0 愚者 (The Fool)', type: 'Major', element: '風' },
  { id: 't-1', name: 'I 魔術師 (The Magician)', type: 'Major', element: '風' },
  { id: 't-2', name: 'II 女祭司 (The High Priestess)', type: 'Major', element: '水' },
  { id: 't-3', name: 'III 皇后 (The Empress)', type: 'Major', element: '金' },
  { id: 't-4', name: 'IV 皇帝 (The Emperor)', type: 'Major', element: '火' },
  { id: 't-5', name: 'V 教皇 (The Hierophant)', type: 'Major', element: '土' },
  { id: 't-6', name: 'VI 戀人 (The Lovers)', type: 'Major', element: '風' },
  { id: 't-7', name: 'VII 戰車 (The Chariot)', type: 'Major', element: '水' },
  { id: 't-8', name: 'VIII 力量 (Strength)', type: 'Major', element: '火' },
  { id: 't-9', name: 'IX 隱者 (The Hermit)', type: 'Major', element: '土' },
  { id: 't-10', name: 'X 命運之輪 (Wheel of Fortune)', type: 'Major', element: '火' },
  { id: 't-11', name: 'XI 正義 (Justice)', type: 'Major', element: '風' },
  { id: 't-12', name: 'XII 吊人 (The Hanged Man)', type: 'Major', element: '水' },
  { id: 't-13', name: 'XIII 死神 (Death)', type: 'Major', element: '水' },
  { id: 't-14', name: 'XIV 節制 (Temperance)', type: 'Major', element: '火' },
  { id: 't-15', name: 'XV 惡魔 (The Devil)', type: 'Major', element: '土' },
  { id: 't-16', name: 'XVI 塔 (The Tower)', type: 'Major', element: '火' },
  { id: 't-17', name: 'XVII 星星 (The Star)', type: 'Major', element: '風' },
  { id: 't-18', name: 'XVIII 月亮 (The Moon)', type: 'Major', element: '水' },
  { id: 't-19', name: 'XIX 太陽 (The Sun)', type: 'Major', element: '火' },
  { id: 't-20', name: 'XX 審判 (Judgement)', type: 'Major', element: '火' },
  { id: 't-21', name: 'XXI 世界 (The World)', type: 'Major', element: '土' },

  // Wands (14)
  { id: 'w-1', name: '權杖 Ace', type: 'Wands', element: '火' },
  { id: 'w-2', name: '權杖 2', type: 'Wands', element: '火' },
  { id: 'w-3', name: '權杖 3', type: 'Wands', element: '火' },
  { id: 'w-4', name: '權杖 4', type: 'Wands', element: '火' },
  { id: 'w-5', name: '權杖 5', type: 'Wands', element: '火' },
  { id: 'w-6', name: '權杖 6', type: 'Wands', element: '火' },
  { id: 'w-7', name: '權杖 7', type: 'Wands', element: '火' },
  { id: 'w-8', name: '權杖 8', type: 'Wands', element: '火' },
  { id: 'w-9', name: '權杖 9', type: 'Wands', element: '火' },
  { id: 'w-10', name: '權杖 10', type: 'Wands', element: '火' },
  { id: 'w-11', name: '權杖侍從', type: 'Wands', element: '火' },
  { id: 'w-12', name: '權杖騎士', type: 'Wands', element: '火' },
  { id: 'w-13', name: '權杖皇后', type: 'Wands', element: '火' },
  { id: 'w-14', name: '權杖國王', type: 'Wands', element: '火' },

  // Cups (14)
  { id: 'c-1', name: '聖杯 Ace', type: 'Cups', element: '水' },
  { id: 'c-2', name: '聖杯 2', type: 'Cups', element: '水' },
  { id: 'c-3', name: '聖杯 3', type: 'Cups', element: '水' },
  { id: 'c-4', name: '聖杯 4', type: 'Cups', element: '水' },
  { id: 'c-5', name: '聖杯 5', type: 'Cups', element: '水' },
  { id: 'c-6', name: '聖杯 6', type: 'Cups', element: '水' },
  { id: 'c-7', name: '聖杯 7', type: 'Cups', element: '水' },
  { id: 'c-8', name: '聖杯 8', type: 'Cups', element: '水' },
  { id: 'c-9', name: '聖杯 9', type: 'Cups', element: '水' },
  { id: 'c-10', name: '聖杯 10', type: 'Cups', element: '水' },
  { id: 'c-11', name: '聖杯侍從', type: 'Cups', element: '水' },
  { id: 'c-12', name: '聖杯騎士', type: 'Cups', element: '水' },
  { id: 'c-13', name: '聖杯皇后', type: 'Cups', element: '水' },
  { id: 'c-14', name: '聖杯國王', type: 'Cups', element: '水' },

  // Swords (14)
  { id: 's-1', name: '寶劍 Ace', type: 'Swords', element: '風' },
  { id: 's-2', name: '寶劍 2', type: 'Swords', element: '風' },
  { id: 's-3', name: '寶劍 3', type: 'Swords', element: '風' },
  { id: 's-4', name: '寶劍 4', type: 'Swords', element: '風' },
  { id: 's-5', name: '寶劍 5', type: 'Swords', element: '風' },
  { id: 's-6', name: '寶劍 6', type: 'Swords', element: '風' },
  { id: 's-7', name: '寶劍 7', type: 'Swords', element: '風' },
  { id: 's-8', name: '寶劍 8', type: 'Swords', element: '風' },
  { id: 's-9', name: '寶劍 9', type: 'Swords', element: '風' },
  { id: 's-10', name: '寶劍 10', type: 'Swords', element: '風' },
  { id: 's-11', name: '寶劍侍從', type: 'Swords', element: '風' },
  { id: 's-12', name: '寶劍騎士', type: 'Swords', element: '風' },
  { id: 's-13', name: '寶劍皇后', type: 'Swords', element: '風' },
  { id: 's-14', name: '寶劍國王', type: 'Swords', element: '風' },

  // Pentacles (14)
  { id: 'p-1', name: '錢幣 Ace', type: 'Pentacles', element: '土' },
  { id: 'p-2', name: '錢幣 2', type: 'Pentacles', element: '土' },
  { id: 'p-3', name: '錢幣 3', type: 'Pentacles', element: '土' },
  { id: 'p-4', name: '錢幣 4', type: 'Pentacles', element: '土' },
  { id: 'p-5', name: '錢幣 5', type: 'Pentacles', element: '土' },
  { id: 'p-6', name: '錢幣 6', type: 'Pentacles', element: '土' },
  { id: 'p-7', name: '錢幣 7', type: 'Pentacles', element: '土' },
  { id: 'p-8', name: '錢幣 8', type: 'Pentacles', element: '土' },
  { id: 'p-9', name: '錢幣 9', type: 'Pentacles', element: '土' },
  { id: 'p-10', name: '錢幣 10', type: 'Pentacles', element: '土' },
  { id: 'p-11', name: '錢幣侍從', type: 'Pentacles', element: '土' },
  { id: 'p-12', name: '錢幣騎士', type: 'Pentacles', element: '土' },
  { id: 'p-13', name: '錢幣皇后', type: 'Pentacles', element: '土' },
  { id: 'p-14', name: '錢幣國王', type: 'Pentacles', element: '土' },
];

const LENORMAND_CARDS = [
  { id: 'l-1', name: '1 騎士 (Rider)' }, { id: 'l-2', name: '2 幸運草 (Clover)' },
  { id: 'l-3', name: '3 船 (Ship)' }, { id: 'l-4', name: '4 房子 (House)' },
  { id: 'l-5', name: '5 樹 (Tree)' }, { id: 'l-6', name: '6 雲 (Clouds)' },
  { id: 'l-7', name: '7 蛇 (Snake)' }, { id: 'l-8', name: '8 棺材 (Coffin)' },
  { id: 'l-9', name: '9 花束 (Bouquet)' }, { id: 'l-10', name: '10 鐮刀 (Scythe)' },
  { id: 'l-11', name: '11 鞭子 (Whip)' }, { id: 'l-12', name: '12 鳥 (Birds)' },
  { id: 'l-13', name: '13 孩子 (Child)' }, { id: 'l-14', name: '14 狐狸 (Fox)' },
  { id: 'l-15', name: '15 熊 (Bear)' }, { id: 'l-16', name: '16 星星 (Stars)' },
  { id: 'l-17', name: '17 鸛鳥 (Stork)' }, { id: 'l-18', name: '18 狗 (Dog)' },
  { id: 'l-19', name: '19 塔 (Tower)' }, { id: 'l-20', name: '20 花園 (Garden)' },
  { id: 'l-21', name: '21 山 (Mountain)' }, { id: 'l-22', name: '22 交叉路 (Crossroads)' },
  { id: 'l-23', name: '23 老鼠 (Mice)' }, { id: 'l-24', name: '24 心 (Heart)' },
  { id: 'l-25', name: '25 戒指 (Ring)' }, { id: 'l-26', name: '26 書 (Book)' },
  { id: 'l-27', name: '27 信 (Letter)' }, { id: 'l-28', name: '28 男人 (Man)' },
  { id: 'l-29', name: '29 女人 (Woman)' }, { id: 'l-30', name: '30 百合 (Lily)' },
  { id: 'l-31', name: '31 太陽 (Sun)' }, { id: 'l-32', name: '32 月亮 (Moon)' },
  { id: 'l-33', name: '33 鑰匙 (Key)' }, { id: 'l-34', name: '34 魚 (Fish)' },
  { id: 'l-35', name: '35 錨 (Anchor)' }, { id: 'l-36', name: '36 十字架 (Cross)' },
];

const DEFAULT_SCHEDULE_SLOTS = [
  '09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00',
  '14:00 - 15:00', '15:00 - 16:00', '16:00 - 17:00',
  '19:00 - 20:00', '20:00 - 21:00', '21:00 - 22:00'
];

const INITIAL_CLIENTS = [
  {
    id: 'C20261124-01',
    name: '陳小姐',
    contact: 'LINE: chen_spirit',
    category: '感情與關係',
    date: '2026-11-24',
    slot: '14:00 - 15:00',
    background: '考慮是否與交往三年的對象進入婚姻，或是先專注海外職涯發展。',
    status: '待諮詢',
    createdAt: '2026-11-24 09:30'
  },
  {
    id: 'C20261124-02',
    name: '林先生',
    contact: '0912-345-678',
    category: '事業與轉職',
    date: '2026-11-24',
    slot: '16:00 - 17:00',
    background: '收到外商科技公司 Offer，但原公司準備升任小組長，面臨抉擇。',
    status: '待諮詢',
    createdAt: '2026-11-24 10:15'
  },
  {
    id: 'C20261120-01',
    name: '張先生',
    contact: 'LINE: alex_chang',
    category: '財運與決策',
    date: '2026-11-20',
    slot: '19:00 - 20:00',
    background: '評估是否合夥投資連鎖餐飲品牌。',
    status: '已完成',
    createdAt: '2026-11-19 14:20'
  }
];

const INITIAL_CASES = [
  {
    id: 'CASE-2026-088',
    date: '2026-10-15',
    clientName: '張先生 (匿名)',
    category: '財運與決策',
    spreadType: '塔羅牌',
    drawnCards: [
      { name: 'IX 隱者 (The Hermit)', position: '正位' },
      { name: '寶劍 7', position: '逆位' },
      { name: '錢幣 4', position: '正位' }
    ],
    trackA: '【1. 個牌正逆位能量分析】\n隱者正位代表需要審慎評估與內部查核；寶劍七逆位提示過往隱藏的財務漏洞或不透明合約即將浮牌；錢幣四正位強調當前應守成而非過度擴張。\n\n【2. 牌陣綜合邏輯與導向】\n此牌陣顯示合作對象財務狀況可能存在未披露資訊，宜先進行詳細盡職調查。\n\n【3. 風險提示與行動建議】\n延後簽約，要求對方提供完整財務報表。',
    trackB: '[現場觀察] 案主情緒較急切，對合夥人非常信任但未看過實際帳冊。\n[能量警訊] 寶劍七逆位暗示資訊不對稱風險高。\n[時間軸] 建議未來 45 天內暫緩資金投入。',
    verificationDays: 30,
    accuracyScore: 92,
    outcome: '案主查帳後發現合夥人確實有未結清債務，成功規避重大財務風險。',
    status: '已驗證',
    followUpSent: true
  },
  {
    id: 'CASE-2026-075',
    date: '2026-10-02',
    clientName: '王小姐 (匿名)',
    category: '感情與關係',
    spreadType: '塔羅牌',
    drawnCards: [
      { name: '聖杯 2', position: '正位' },
      { name: '權杖 3', position: '正位' },
      { name: 'X 命運之輪 (Wheel of Fortune)', position: '正位' }
    ],
    trackA: '【1. 個牌正逆位能量分析】\n聖杯二正位象徵情感共鳴與對等溝通；權杖三正位代表遠景規劃與共同目標；命運之輪正位提示關係迎來正向轉折與突破。\n\n【2. 牌陣綜合邏輯與導向】\n雙方關係基礎紮實，未來三個月有機會達成共識並規劃下一步。\n\n【3. 風險提示與行動建議】\n保持開放溝通，主動表達內心真實訴求。',
    trackB: '[直覺畫面] 溫暖的日光，雙方站立於視野開闊的高臺。\n[現場觀察] 案主提到對方近期頻繁討論未來的住處選擇。',
    verificationDays: 30,
    accuracyScore: 95,
    outcome: '雙方於 11 月初正式訂婚，驗證準確度極高。',
    status: '已驗證',
    followUpSent: true
  }
];

const INITIAL_GCAL_BUSY = [
  { id: 'GCAL-001', date: '2026-11-24', slot: '10:00 - 11:00', title: '占卜師團隊研討會', type: '私人行程' },
  { id: 'GCAL-002', date: '2026-11-24', slot: '14:00 - 15:00', title: '客戶預約 - 陳小姐', type: '客戶預約' },
  { id: 'GCAL-003', date: '2026-11-24', slot: '16:00 - 17:00', title: '客戶預約 - 林先生', type: '客戶預約' }
];

const INITIAL_API_CONFIG = {
  difyEnabled: false,
  difyEndpoint: 'https://api.dify.ai/v1/chat-messages',
  difyKey: '',
  geminiKey: ''
};

// ==========================================
// 2. HELPER UTILITIES
// ==========================================

const getTodayString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getRelativeDateString = (offsetDays) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const normalizeDateFormat = (str) => {
  if (!str) return getTodayString();
  const cleaned = str.replace(/\//g, '-').trim();
  return cleaned;
};

// Pure Offline AI Logic Generator
const generateOfflineAIAnalysis = (drawnCards, issue, background) => {
  if (!drawnCards || drawnCards.length === 0) {
    return '【離線智慧備援解析引擎提示】\n請先選擇至少一張牌卡進行牌陣解析。';
  }

  let text1 = '【1. 個牌正逆位能量分析】\n';
  drawnCards.forEach((c, idx) => {
    const isReversed = c.position === '逆位';
    text1 += `[牌卡 ${idx + 1}: ${c.name} (${c.position})]\n`;
    text1 += `  - 核心能量：${c.name}在${c.position}呈現${isReversed ? '內部轉化與阻礙修正' : '顯化展現與順遂引導'}姿態。\n`;
    text1 += `  - 議題連結：方針直指案主在「${issue}」上的當前狀態。\n`;
  });

  const reversedCount = drawnCards.filter(c => c.position === '逆位').length;
  const uprightCount = drawnCards.length - reversedCount;

  let text2 = '\n【2. 牌陣綜合邏輯與導向】\n';
  text2 += `當前牌陣由 ${uprightCount} 張正位與 ${reversedCount} 張逆位組成。`;
  if (reversedCount > uprightCount) {
    text2 += '逆位牌比例較高，顯示該議題目前處於潛伏期、認知落差或轉型過渡階段，需要先進行內在調整而非盲目躁進。';
  } else {
    text2 += '正位牌占主導地位，代表外在環境與行動時機已具備相當基礎，可積極推進既定規劃。';
  }
  if (background) {
    text2 += `\n結合案主背景簡述：「${background}」，牌陣顯化出此局面的關鍵重點在於資訊通透與邊界維護。`;
  }

  let text3 = '\n\n【3. 風險提示與行動建議】\n';
  text3 += `針對「${issue}」議題：\n`;
  text3 += '1. 保持冷靜客觀：避免盲從單一訊息，建議於重大決策前落實二次查核。\n';
  text3 += '2. 時間節奏：未來 30 天內宜穩紮穩打，注意各項約定事項的實質履行。';

  return text1 + text2 + text3;
};

// ==========================================
// 3. INLINE SVG ICONS
// ==========================================

const SvgIcon = ({ name, className = "w-5 h-5" }) => {
  const icons = {
    crystal: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2L4 9l8 13 8-13-8-7zM12 2v20" />
      </svg>
    ),
    calendar: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    clock: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    user: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    book: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    sparkles: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    gear: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    search: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    check: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    plus: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    ),
    trash: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    ),
    copy: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    lock: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    close: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    leftArrow: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    ),
    rightArrow: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    ),
    send: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    )
  };

  return icons[name] || null;
};

// ==========================================
// 4. HYBRID DATE INPUT COMPONENT
// ==========================================

const HybridDateInput = ({ value, onChange }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [viewDate, setViewDate] = useState(() => {
    const d = value ? new Date(value) : new Date();
    return isNaN(d.getTime()) ? new Date() : d;
  });
  const popoverRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    const normalized = normalizeDateFormat(val);
    onChange(normalized);
  };

  const handlePreset = (offset) => {
    const targetDate = getRelativeDateString(offset);
    onChange(targetDate);
    setViewDate(new Date(targetDate));
  };

  const changeMonth = (delta) => {
    const next = new Date(viewDate.getFullYear(), viewDate.getMonth() + delta, 1);
    setViewDate(next);
  };

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const daysArray = [];
  for (let i = 0; i < firstDayIndex; i++) {
    daysArray.push(null);
  }
  for (let d = 1; d <= totalDays; d++) {
    daysArray.push(d);
  }

  const selectDay = (dNum) => {
    if (!dNum) return;
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(dNum).padStart(2, '0');
    const formatted = `${year}-${mStr}-${dStr}`;
    onChange(formatted);
    setShowCalendar(false);
  };

  return (
    <div className="relative w-full" ref={popoverRef}>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={value}
            onChange={handleInputChange}
            placeholder="YYYY-MM-DD"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
          <button
            type="button"
            onClick={() => setShowCalendar(!showCalendar)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-400 p-1 transition"
          >
            <SvgIcon name="calendar" className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handlePreset(0)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded border border-slate-700 transition"
          >
            今天
          </button>
          <button
            type="button"
            onClick={() => handlePreset(1)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded border border-slate-700 transition"
          >
            明天
          </button>
          <button
            type="button"
            onClick={() => handlePreset(2)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded border border-slate-700 transition"
          >
            後天
          </button>
        </div>
      </div>

      {showCalendar && (
        <div className="absolute left-0 top-full mt-2 z-50 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-3">
          <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-slate-200 text-xs"
            >
              上月
            </button>
            <div className="text-sm font-semibold text-indigo-300">
              {year} 年 {month + 1} 月
            </div>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-slate-200 text-xs"
            >
              下月
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-400 mb-1 font-medium">
            <div>日</div><div>一</div><div>二</div><div>三</div><div>四</div><div>五</div><div>六</div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {daysArray.map((dayNum, idx) => {
              if (!dayNum) return <div key={`empty-${idx}`} />;
              const mStr = String(month + 1).padStart(2, '0');
              const dStr = String(dayNum).padStart(2, '0');
              const fullDateStr = `${year}-${mStr}-${dStr}`;
              const isSelected = value === fullDateStr;
              const isToday = fullDateStr === getTodayString();

              return (
                <button
                  key={`day-${dayNum}`}
                  type="button"
                  onClick={() => selectDay(dayNum)}
                  className={`py-1.5 rounded transition ${
                    isSelected
                      ? 'bg-indigo-600 text-white font-bold'
                      : isToday
                      ? 'bg-slate-800 text-amber-400 border border-amber-500/30'
                      : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          <div className="mt-3 pt-2 border-t border-slate-800 flex justify-between">
            <button
              type="button"
              onClick={() => {
                const today = getTodayString();
                onChange(today);
                setViewDate(new Date(today));
                setShowCalendar(false);
              }}
              className="text-xs text-indigo-400 hover:underline"
            >
              回到今天
            </button>
            <button
              type="button"
              onClick={() => setShowCalendar(false)}
              className="text-xs text-slate-500 hover:text-slate-300"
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
// 5. MAIN APP COMPONENT
// ==========================================

export default function App() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const saved = localStorage.getItem('divination_auth');
    return saved ? JSON.parse(saved) : false;
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginPasswordInput, setLoginPasswordInput] = useState('');
  const [loginErrorMsg, setLoginErrorMsg] = useState('');

  // Active Tab: 'booking' | 'workspace' | 'clients' | 'cases' | 'verification' | 'automation'
  const [activeTab, setActiveTab] = useState('booking');

  // Core Data Stores (Persistent)
  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('divination_clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [cases, setCases] = useState(() => {
    const saved = localStorage.getItem('divination_cases');
    return saved ? JSON.parse(saved) : INITIAL_CASES;
  });

  const [schedule, setSchedule] = useState(() => {
    const saved = localStorage.getItem('divination_schedule');
    return saved
      ? JSON.parse(saved)
      : {
          defaultSlots: DEFAULT_SCHEDULE_SLOTS,
          overrideDates: {}
        };
  });

  const [gcalBusy, setGcalBusy] = useState(() => {
    const saved = localStorage.getItem('divination_gcal_busy');
    return saved ? JSON.parse(saved) : INITIAL_GCAL_BUSY;
  });

  const [apiConfig, setApiConfig] = useState(() => {
    const saved = localStorage.getItem('divination_api_config');
    return saved ? JSON.parse(saved) : INITIAL_API_CONFIG;
  });

  // Local Storage Auto Sync
  useEffect(() => {
    localStorage.setItem('divination_auth', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('divination_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('divination_cases', JSON.stringify(cases));
  }, [cases]);

  useEffect(() => {
    localStorage.setItem('divination_schedule', JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    localStorage.setItem('divination_gcal_busy', JSON.stringify(gcalBusy));
  }, [gcalBusy]);

  useEffect(() => {
    localStorage.setItem('divination_api_config', JSON.stringify(apiConfig));
  }, [apiConfig]);

  // Auth Handler
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginPasswordInput === '8888') {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      setLoginPasswordInput('');
      setLoginErrorMsg('');
    } else {
      setLoginErrorMsg('通行密碼錯誤，請重新輸入。');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('booking');
  };

  // ------------------------------------------
  // MODULE 1: CLIENT BOOKING PORTAL STATE & LOGIC
  // ------------------------------------------
  const [bookingDate, setBookingDate] = useState(getTodayString());
  const [bookingSelectedSlot, setBookingSelectedSlot] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingContact, setBookingContact] = useState('');
  const [bookingCategory, setBookingCategory] = useState('感情與關係');
  const [bookingBackground, setBookingBackground] = useState('');
  const [bookingSuccessCard, setBookingSuccessCard] = useState(null);

  // Compute available slots for chosen bookingDate
  const availableSlotsForDate = useMemo(() => {
    // 1. Get raw slots from schedule
    const override = schedule.overrideDates[bookingDate];
    let slots = schedule.defaultSlots;
    if (override) {
      if (override.isClosed) return { morning: [], afternoon: [], isClosed: true };
      slots = override.slots || [];
    }

    // 2. Filter out client bookings
    const bookedSlots = clients
      .filter((c) => c.date === bookingDate && c.status !== '已取消')
      .map((c) => c.slot);

    // 3. Filter out GCal busy slots
    const gcalSlots = gcalBusy
      .filter((g) => g.date === bookingDate)
      .map((g) => g.slot);

    const takenSet = new Set([...bookedSlots, ...gcalSlots]);
    const freeSlots = slots.filter((s) => !takenSet.has(s));

    const morning = freeSlots.filter((s) => {
      const startHour = parseInt(s.split(':')[0], 10);
      return startHour < 12;
    });
    const afternoon = freeSlots.filter((s) => {
      const startHour = parseInt(s.split(':')[0], 10);
      return startHour >= 12;
    });

    return { morning, afternoon, isClosed: false };
  }, [bookingDate, schedule, clients, gcalBusy]);

  const handleCreateBooking = (e) => {
    e.preventDefault();
    if (!bookingSelectedSlot) {
      alert('請先選擇諮詢時段');
      return;
    }
    const newId = `C${bookingDate.replace(/-/g, '')}-${String(clients.length + 1).padStart(2, '0')}`;
    const newClient = {
      id: newId,
      name: bookingName.trim(),
      contact: bookingContact.trim(),
      category: bookingCategory,
      date: bookingDate,
      slot: bookingSelectedSlot,
      background: bookingBackground.trim(),
      status: '待諮詢',
      createdAt: `${getTodayString()} 12:00`
    };

    const newGcalEntry = {
      id: `GCAL-${Date.now()}`,
      date: bookingDate,
      slot: bookingSelectedSlot,
      title: `客戶預約 - ${bookingName.trim()}`,
      type: '客戶預約'
    };

    setClients([newClient, ...clients]);
    setGcalBusy([...gcalBusy, newGcalEntry]);
    setBookingSuccessCard({ ...newClient });

    // Reset Form
    setBookingName('');
    setBookingContact('');
    setBookingBackground('');
    setBookingSelectedSlot('');
  };

  // ------------------------------------------
  // MODULE 2: WORKSPACE STATE & LOGIC
  // ------------------------------------------
  const [activeWorkspaceClient, setActiveWorkspaceClient] = useState(() => {
    const pending = clients.find((c) => c.status === '待諮詢' || c.status === '諮詢中');
    return pending || clients[0] || null;
  });

  const [deckType, setDeckType] = useState('tarot'); // 'tarot' | 'lenormand'
  const [tarotFilter, setTarotFilter] = useState('All'); // 'All'|'Major'|'Wands'|'Cups'|'Swords'|'Pentacles'
  const [cardSearch, setCardSearch] = useState('');
  const [defaultOrientation, setDefaultOrientation] = useState('正位');

  const [drawnCards, setDrawnCards] = useState([]);
  const [trackAOutput, setTrackAOutput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const [trackBInput, setTrackBInput] = useState('');
  const [ragDrawerOpen, setRagDrawerOpen] = useState(false);
  const [verificationDaysInput, setVerificationDaysInput] = useState(30);

  // Filter available cards to pick from
  const currentCardPool = useMemo(() => {
    if (deckType === 'tarot') {
      return TAROT_CARDS.filter((c) => {
        const matchesFilter = tarotFilter === 'All' || c.type === tarotFilter;
        const matchesSearch = c.name.toLowerCase().includes(cardSearch.toLowerCase());
        return matchesFilter && matchesSearch;
      });
    } else {
      return LENORMAND_CARDS.filter((c) =>
        c.name.toLowerCase().includes(cardSearch.toLowerCase())
      );
    }
  }, [deckType, tarotFilter, cardSearch]);

  const addCardToSpread = (card) => {
    if (drawnCards.length >= 6) {
      alert('牌陣已滿（最多 6 張牌）');
      return;
    }
    const cardItem = {
      id: `${card.id}-${Date.now()}`,
      name: card.name,
      position: deckType === 'tarot' ? defaultOrientation : '正位'
    };
    setDrawnCards([...drawnCards, cardItem]);
  };

  const toggleCardOrientation = (idx) => {
    const updated = [...drawnCards];
    updated[idx].position = updated[idx].position === '正位' ? '逆位' : '正位';
    setDrawnCards(updated);
  };

  const removeCardFromSpread = (idx) => {
    setDrawnCards(drawnCards.filter((_, i) => i !== idx));
  };

  const handleRunAiAnalysis = async () => {
    if (drawnCards.length === 0) {
      alert('請先抽出至少一張牌卡');
      return;
    }
    setIsAiLoading(true);

    const currentIssue = activeWorkspaceClient ? activeWorkspaceClient.category : '綜合運勢';
    const currentBg = activeWorkspaceClient ? activeWorkspaceClient.background : '';

    // Check External APIs
    if (apiConfig.difyEnabled && apiConfig.difyKey) {
      try {
        const res = await fetch(apiConfig.difyEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiConfig.difyKey}`
          },
          body: JSON.stringify({
            inputs: {
              cards: JSON.stringify(drawnCards),
              issue: currentIssue,
              background: currentBg
            },
            query: '請依雙軌規範解析牌陣',
            response_mode: 'blocking',
            user: 'diviner-pro'
          })
        });
        const data = await res.json();
        if (data && data.answer) {
          setTrackAOutput(data.answer);
          setIsAiLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Dify API call failed, falling back to Gemini/Offline', err);
      }
    }

    if (apiConfig.geminiKey) {
      try {
        const prompt = `你是專業占卜導師。請根據以下抽出的牌卡解牌：
牌卡：${drawnCards.map((c) => `${c.name} (${c.position})`).join(', ')}
諮詢議題：${currentIssue}
背景：${currentBg}

請嚴格格式化輸出為三個區塊：
【1. 個牌正逆位能量分析】
【2. 牌陣綜合邏輯與導向】
【3. 風險提示與行動建議】`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiConfig.geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }]
            })
          }
        );
        const data = await res.json();
        const outputText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (outputText) {
          setTrackAOutput(outputText);
          setIsAiLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Gemini API call failed, falling back to Offline', err);
      }
    }

    // Built-in High-Precision Offline Backup Engine
    setTimeout(() => {
      const offlineOutput = generateOfflineAIAnalysis(drawnCards, currentIssue, currentBg);
      setTrackAOutput(offlineOutput);
      setIsAiLoading(false);
    }, 400);
  };

  const copyTrackAToB = () => {
    if (!trackAOutput) return;
    setTrackBInput((prev) => `${prev}\n\n[Track A 引用摘要]\n${trackAOutput}`.trim());
  };

  const insertTagToTrackB = (tag) => {
    setTrackBInput((prev) => `${prev} ${tag} `.trim());
  };

  // RAG Similarity Calculation
  const ragMatches = useMemo(() => {
    if (drawnCards.length === 0) return [];
    const drawnNames = drawnCards.map((c) => c.name);

    return cases
      .map((cItem) => {
        let score = 0;
        const matchedCards = [];
        cItem.drawnCards.forEach((hc) => {
          if (drawnNames.includes(hc.name)) {
            score += 30;
            matchedCards.push(hc.name);
          }
        });
        if (activeWorkspaceClient && cItem.category === activeWorkspaceClient.category) {
          score += 20;
        }
        const matchPct = Math.min(99, Math.max(15, score));
        return {
          caseItem: cItem,
          matchPct,
          matchedCards
        };
      })
      .sort((a, b) => b.matchPct - a.matchPct);
  }, [drawnCards, cases, activeWorkspaceClient]);

  const handleSaveWorkspaceToCases = () => {
    if (drawnCards.length === 0) {
      alert('請先抽出至少一張牌卡再存檔');
      return;
    }
    const caseId = `CASE-${new Date().getFullYear()}-${String(cases.length + 1).padStart(3, '0')}`;
    const newCase = {
      id: caseId,
      date: getTodayString(),
      clientName: activeWorkspaceClient ? `${activeWorkspaceClient.name} (匿名)` : '訪客 (匿名)',
      category: activeWorkspaceClient ? activeWorkspaceClient.category : '綜合運勢',
      spreadType: deckType === 'tarot' ? '塔羅牌' : '雷諾曼',
      drawnCards: drawnCards.map((c) => ({ name: c.name, position: c.position })),
      trackA: trackAOutput || '（未執行 AI 解析）',
      trackB: trackBInput || '（無個案筆記）',
      verificationDays: Number(verificationDaysInput) || 30,
      accuracyScore: 85,
      outcome: '待 30 天期滿回訪驗證結果。',
      status: '待驗證',
      followUpSent: false
    };

    setCases([newCase, ...cases]);

    // Update Client status to Completed
    if (activeWorkspaceClient) {
      setClients(
        clients.map((c) => (c.id === activeWorkspaceClient.id ? { ...c, status: '已完成' } : c))
      );
    }

    alert(`個案存檔成功！已建立歷史案例號 ${caseId}`);

    // Reset workspace & load next pending client
    setDrawnCards([]);
    setTrackAOutput('');
    setTrackBInput('');

    const nextPending = clients.find(
      (c) => c.id !== activeWorkspaceClient?.id && c.status === '待諮詢'
    );
    if (nextPending) {
      setActiveWorkspaceClient(nextPending);
    }
  };

  // ------------------------------------------
  // MODULE 3: CLIENT ROSTER STATE & FILTER
  // ------------------------------------------
  const [clientFilterTab, setClientFilterTab] = useState('All'); // 'All' | 'Pending' | 'Completed'

  const filteredClients = useMemo(() => {
    if (clientFilterTab === 'Pending') {
      return clients.filter((c) => c.status === '待諮詢' || c.status === '諮詢中');
    }
    if (clientFilterTab === 'Completed') {
      return clients.filter((c) => c.status === '已完成');
    }
    return clients;
  }, [clients, clientFilterTab]);

  const handleLoadClientToWorkspace = (c) => {
    setClients(clients.map((item) => (item.id === c.id ? { ...item, status: '諮詢中' } : item)));
    setActiveWorkspaceClient({ ...c, status: '諮詢中' });
    setActiveTab('workspace');
  };

  // ------------------------------------------
  // MODULE 4 & 5: CASES & VERIFICATION LOGIC
  // ------------------------------------------
  const [caseSearchTerm, setCaseSearchTerm] = useState('');
  const [caseCategoryFilter, setCaseCategoryFilter] = useState('All');
  const [editingCase, setEditingCase] = useState(null);

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const matchCategory = caseCategoryFilter === 'All' || c.category === caseCategoryFilter;
      const searchLower = caseSearchTerm.toLowerCase();
      const matchSearch =
        c.id.toLowerCase().includes(searchLower) ||
        c.clientName.toLowerCase().includes(searchLower) ||
        c.drawnCards.some((card) => card.name.toLowerCase().includes(searchLower)) ||
        c.trackB.toLowerCase().includes(searchLower);
      return matchCategory && matchSearch;
    });
  }, [cases, caseSearchTerm, caseCategoryFilter]);

  const handleUpdateCaseFeedback = (e) => {
    e.preventDefault();
    if (!editingCase) return;
    setCases(cases.map((c) => (c.id === editingCase.id ? editingCase : c)));
    setEditingCase(null);
  };

  const handleSendLineFollowUp = (caseId) => {
    setCases(
      cases.map((c) =>
        c.id === caseId ? { ...c, followUpSent: true, status: '已發送回訪' } : c
      )
    );
    alert('已模擬發送 LINE 追蹤訊息給案主。');
  };

  // Verification KPI stats
  const totalVerifiedCases = cases.length;
  const avgAccuracy = useMemo(() => {
    if (cases.length === 0) return 0;
    const sum = cases.reduce((acc, curr) => acc + (curr.accuracyScore || 0), 0);
    return Math.round(sum / cases.length);
  }, [cases]);
  const pendingFollowupsCount = cases.filter((c) => !c.followUpSent).length;

  // ------------------------------------------
  // MODULE 6: OPERATIONS & AUTOMATION LOGIC
  // ------------------------------------------
  const [gcalNewDate, setGcalNewDate] = useState(getTodayString());
  const [gcalNewSlot, setGcalNewSlot] = useState(DEFAULT_SCHEDULE_SLOTS[0]);
  const [gcalNewTitle, setGcalNewTitle] = useState('');

  const [scheduleManageDate, setScheduleManageDate] = useState(getTodayString());
  const [scheduleActiveSlots, setScheduleActiveSlots] = useState([...DEFAULT_SCHEDULE_SLOTS]);
  const [scheduleIsClosed, setScheduleIsClosed] = useState(false);

  // Sync date schedule form when date changes
  useEffect(() => {
    const override = schedule.overrideDates[scheduleManageDate];
    if (override) {
      setScheduleIsClosed(override.isClosed || false);
      setScheduleActiveSlots(override.slots || []);
    } else {
      setScheduleIsClosed(false);
      setScheduleActiveSlots([...schedule.defaultSlots]);
    }
  }, [scheduleManageDate, schedule]);

  const handleAddGcalBusy = (e) => {
    e.preventDefault();
    if (!gcalNewTitle.trim()) return;
    const item = {
      id: `GCAL-${Date.now()}`,
      date: gcalNewDate,
      slot: gcalNewSlot,
      title: gcalNewTitle.trim(),
      type: '私人行程'
    };
    setGcalBusy([item, ...gcalBusy]);
    setGcalNewTitle('');
  };

  const handleRemoveGcalBusy = (id) => {
    setGcalBusy(gcalBusy.filter((g) => g.id !== id));
  };

  const handleSaveDateSchedule = () => {
    const updatedOverrides = {
      ...schedule.overrideDates,
      [scheduleManageDate]: {
        isClosed: scheduleIsClosed,
        slots: scheduleIsClosed ? [] : scheduleActiveSlots
      }
    };
    setSchedule({ ...schedule, overrideDates: updatedOverrides });
    alert(`已更新 ${scheduleManageDate} 的排程設定。`);
  };

  const handleApplyAsDefaultSchedule = () => {
    setSchedule({
      ...schedule,
      defaultSlots: [...scheduleActiveSlots]
    });
    alert('已將當前選取的時段設定為常態預設班表！');
  };

  const toggleSlotCheckbox = (slot) => {
    if (scheduleActiveSlots.includes(slot)) {
      setScheduleActiveSlots(scheduleActiveSlots.filter((s) => s !== slot));
    } else {
      setScheduleActiveSlots([...scheduleActiveSlots, slot].sort());
    }
  };

  // Api Test State
  const [difyTestStatus, setDifyTestStatus] = useState('');
  const [geminiTestStatus, setGeminiTestStatus] = useState('');

  const testDifyConnection = async () => {
    setDifyTestStatus('測試連線中...');
    try {
      if (!apiConfig.difyKey) {
        setDifyTestStatus('錯誤：未填寫 API Secret Key');
        return;
      }
      setDifyTestStatus('連線設定有效（已模擬驗證端點）');
    } catch {
      setDifyTestStatus('連線失敗，請檢查 URL 與 Key');
    }
  };

  const testGeminiConnection = async () => {
    setGeminiTestStatus('測試連線中...');
    if (!apiConfig.geminiKey) {
      setGeminiTestStatus('錯誤：未填寫 Key');
      return;
    }
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiConfig.geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: 'ping' }] }]
          })
        }
      );
      if (res.ok) {
        setGeminiTestStatus('Gemini 2.5 連線成功！');
      } else {
        setGeminiTestStatus(`連線失敗 (HTTP ${res.status})`);
      }
    } catch {
      setGeminiTestStatus('連線網路異常');
    }
  };

  // ==========================================
  // 6. RENDER INTERFACE
  // ==========================================

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* -------------------------------------- */}
      {/* HEADER NAVIGATION                      */}
      {/* -------------------------------------- */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-950/80 border border-indigo-500/30 rounded-xl text-indigo-400">
              <SvgIcon name="crystal" className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-amber-300 bg-clip-text text-transparent">
                雙軌占卜工作台與 RAG 驗證 CRM
              </h1>
              <p className="text-xs text-slate-400">Smart Divination Workspace & Verification System</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {!isAuthenticated ? (
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition flex items-center gap-2 shadow-lg shadow-indigo-600/20"
              >
                <SvgIcon name="lock" className="w-4 h-4" />
                占卜師登入
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <nav className="hidden md:flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setActiveTab('booking')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      activeTab === 'booking'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    預約 Portal
                  </button>
                  <button
                    onClick={() => setActiveTab('workspace')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      activeTab === 'workspace'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    雙軌對照解牌
                  </button>
                  <button
                    onClick={() => setActiveTab('clients')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      activeTab === 'clients'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    預約客戶管理
                  </button>
                  <button
                    onClick={() => setActiveTab('cases')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      activeTab === 'cases'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    RAG 案例比對庫
                  </button>
                  <button
                    onClick={() => setActiveTab('verification')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      activeTab === 'verification'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    驗證追蹤日誌
                  </button>
                  <button
                    onClick={() => setActiveTab('automation')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      activeTab === 'automation'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    營運自動化
                  </button>
                </nav>

                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-rose-900/50 text-slate-300 hover:text-rose-200 border border-slate-700 hover:border-rose-700/50 rounded-lg text-xs transition"
                >
                  登出後台
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation bar for logged-in user */}
        {isAuthenticated && (
          <div className="md:hidden flex overflow-x-auto gap-1 p-2 bg-slate-950 border-t border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('booking')}
              className={`px-3 py-1 rounded whitespace-nowrap ${
                activeTab === 'booking' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              預約 Portal
            </button>
            <button
              onClick={() => setActiveTab('workspace')}
              className={`px-3 py-1 rounded whitespace-nowrap ${
                activeTab === 'workspace' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              雙軌解牌
            </button>
            <button
              onClick={() => setActiveTab('clients')}
              className={`px-3 py-1 rounded whitespace-nowrap ${
                activeTab === 'clients' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              客戶管理
            </button>
            <button
              onClick={() => setActiveTab('cases')}
              className={`px-3 py-1 rounded whitespace-nowrap ${
                activeTab === 'cases' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              RAG 案例庫
            </button>
            <button
              onClick={() => setActiveTab('verification')}
              className={`px-3 py-1 rounded whitespace-nowrap ${
                activeTab === 'verification' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              驗證日誌
            </button>
            <button
              onClick={() => setActiveTab('automation')}
              className={`px-3 py-1 rounded whitespace-nowrap ${
                activeTab === 'automation' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              營運自動化
            </button>
          </div>
        )}
      </header>

      {/* -------------------------------------- */}
      {/* LOGIN MODAL                            */}
      {/* -------------------------------------- */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => {
                setShowLoginModal(false);
                setLoginErrorMsg('');
              }}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-300"
            >
              <SvgIcon name="close" className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-indigo-950/80 border border-indigo-500/30 rounded-xl text-indigo-400">
                <SvgIcon name="lock" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100">占卜師後台通行認證</h3>
                <p className="text-xs text-slate-400">受授權占卜師登入專用</p>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  請輸入通行密碼
                </label>
                <input
                  type="password"
                  value={loginPasswordInput}
                  onChange={(e) => setLoginPasswordInput(e.target.value)}
                  placeholder="請輸入後台通行密碼"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-100 focus:outline-none focus:border-indigo-500 text-sm"
                  autoFocus
                />
              </div>

              {loginErrorMsg && (
                <div className="p-3 bg-rose-950/50 border border-rose-800/50 rounded-lg text-rose-300 text-xs">
                  {loginErrorMsg}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLoginModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition"
                >
                  確認驗證登入
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* -------------------------------------- */}
      {/* MAIN CONTAINER CONTENT                 */}
      {/* -------------------------------------- */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        {/* ==================================== */}
        {/* TAB 1: CLIENT BOOKING PORTAL         */}
        {/* ==================================== */}
        {activeTab === 'booking' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="max-w-2xl">
                <h2 className="text-xl font-bold text-slate-100 mb-2">線上占卜諮詢預約中心</h2>
                <p className="text-slate-400 text-sm">
                  歡迎在此預約專業占卜諮詢服務。系統將即時比對開放時段，並為您確認最適合的諮詢時間。
                </p>
              </div>
            </div>

            {bookingSuccessCard ? (
              <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 space-y-4 max-w-2xl mx-auto">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                  <div className="p-3 bg-emerald-950 border border-emerald-500/30 rounded-full text-emerald-400">
                    <SvgIcon name="check" className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-emerald-300">預約成功確認單</h3>
                    <p className="text-xs text-slate-400">預約編號：{bookingSuccessCard.id}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <span className="text-slate-500 text-xs block">案主稱呼</span>
                    <span className="font-semibold text-slate-200">{bookingSuccessCard.name}</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <span className="text-slate-500 text-xs block">聯絡方式</span>
                    <span className="font-semibold text-slate-200">{bookingSuccessCard.contact}</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <span className="text-slate-500 text-xs block">諮詢日期</span>
                    <span className="font-semibold text-amber-400">{bookingSuccessCard.date}</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <span className="text-slate-500 text-xs block">預約時段</span>
                    <span className="font-semibold text-indigo-400">{bookingSuccessCard.slot}</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 md:col-span-2">
                    <span className="text-slate-500 text-xs block">諮詢議題分類</span>
                    <span className="font-semibold text-slate-200">{bookingSuccessCard.category}</span>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-lg text-xs text-slate-400 space-y-1">
                  <p className="font-semibold text-slate-300 mb-1">注意事項：</p>
                  <p>1. 系統已自動將此時段同步鎖定至占卜師營運行事曆。</p>
                  <p>2. 諮詢開始前 10 分鐘請保持通訊軟體暢通。</p>
                </div>

                <button
                  onClick={() => setBookingSuccessCard(null)}
                  className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-sm font-medium transition"
                >
                  再次進行預約
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Form */}
                <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
                  <h3 className="text-base font-bold text-slate-200 border-b border-slate-800 pb-3 flex items-center gap-2">
                    <SvgIcon name="calendar" className="w-5 h-5 text-indigo-400" />
                    選擇諮詢日期與預約資料
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        選擇預約日期
                      </label>
                      <HybridDateInput value={bookingDate} onChange={setBookingDate} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          您的稱呼
                        </label>
                        <input
                          type="text"
                          required
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          placeholder="例如：陳小姐 / Alex"
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          聯絡方式 (LINE ID / 手機)
                        </label>
                        <input
                          type="text"
                          required
                          value={bookingContact}
                          onChange={(e) => setBookingContact(e.target.value)}
                          placeholder="例如：LINE: chen_spirit"
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        諮詢議題分類
                      </label>
                      <select
                        value={bookingCategory}
                        onChange={(e) => setBookingCategory(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500 text-sm"
                      >
                        <option value="感情與關係">感情與關係</option>
                        <option value="事業與轉職">事業與轉職</option>
                        <option value="財運與決策">財運與決策</option>
                        <option value="自我探索與靈性">自我探索與靈性</option>
                        <option value="流年綜合運勢">流年綜合運勢</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        問題背景簡述
                      </label>
                      <textarea
                        rows={3}
                        value={bookingBackground}
                        onChange={(e) => setBookingBackground(e.target.value)}
                        placeholder="簡要說明目前面臨的抉擇或困擾（有助於精準牌陣擬定）"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Available Slots Selection */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-slate-200 border-b border-slate-800 pb-3 flex items-center gap-2">
                      <SvgIcon name="clock" className="w-5 h-5 text-amber-400" />
                      可用空檔時段 (日期: {bookingDate})
                    </h3>

                    {availableSlotsForDate.isClosed ? (
                      <div className="p-4 bg-slate-950 border border-rose-900/40 rounded-xl text-center text-rose-300 text-xs">
                        當日為占卜師公休日，暫不開放預約。請選擇其他日期。
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Morning */}
                        <div>
                          <div className="text-xs font-medium text-slate-400 mb-2 flex items-center">
                            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block me-2" />
                            上午時段 (12:00 前)
                          </div>
                          {availableSlotsForDate.morning.length === 0 ? (
                            <p className="text-xs text-slate-600 italic">無可用時段</p>
                          ) : (
                            <div className="grid grid-cols-1 gap-2">
                              {availableSlotsForDate.morning.map((slot) => (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setBookingSelectedSlot(slot)}
                                  className={`px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                                    bookingSelectedSlot === slot
                                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                                  }`}
                                >
                                  {slot}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Afternoon / Evening */}
                        <div>
                          <div className="text-xs font-medium text-slate-400 mb-2 flex items-center">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block me-2" />
                            下午 / 晚間時段 (12:00 後)
                          </div>
                          {availableSlotsForDate.afternoon.length === 0 ? (
                            <p className="text-xs text-slate-600 italic">無可用時段</p>
                          ) : (
                            <div className="grid grid-cols-1 gap-2">
                              {availableSlotsForDate.afternoon.map((slot) => (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setBookingSelectedSlot(slot)}
                                  className={`px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                                    bookingSelectedSlot === slot
                                      ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300'
                                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                                  }`}
                                >
                                  {slot}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={!bookingSelectedSlot || availableSlotsForDate.isClosed}
                    onClick={handleCreateBooking}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/30 transition mt-4"
                  >
                    確認送出諮詢預約
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 2: DUAL-TRACK WORKSPACE          */}
        {/* ==================================== */}
        {activeTab === 'workspace' && (
          <div className="space-y-6">
            {/* Active Client Banner */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-950 border border-indigo-500/30 rounded-xl text-indigo-400">
                  <SvgIcon name="user" className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-slate-100">
                      {activeWorkspaceClient ? activeWorkspaceClient.name : '未選擇客戶'}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-indigo-950 border border-indigo-700/50 text-indigo-300 font-medium">
                      {activeWorkspaceClient ? activeWorkspaceClient.category : '無議題'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                    {activeWorkspaceClient ? activeWorkspaceClient.background : '請先由下拉選單載入案主'}
                  </p>
                </div>
              </div>

              {/* Client Selector Dropdown */}
              <div className="w-full md:w-64">
                <select
                  value={activeWorkspaceClient ? activeWorkspaceClient.id : ''}
                  onChange={(e) => {
                    const found = clients.find((c) => c.id === e.target.value);
                    if (found) setActiveWorkspaceClient(found);
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      [{c.status}] {c.name} - {c.category} ({c.date})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Deck Picker & Card Draw Toolbar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-400">占卜牌卡系統:</span>
                  <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
                    <button
                      onClick={() => {
                        setDeckType('tarot');
                        setDrawnCards([]);
                      }}
                      className={`px-3 py-1 text-xs font-medium rounded transition ${
                        deckType === 'tarot'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      塔羅牌 (78張)
                    </button>
                    <button
                      onClick={() => {
                        setDeckType('lenormand');
                        setDrawnCards([]);
                      }}
                      className={`px-3 py-1 text-xs font-medium rounded transition ${
                        deckType === 'lenormand'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      雷諾曼 (36張)
                    </button>
                  </div>
                </div>

                {/* Tarot Suit Filter & Orientation Setting */}
                {deckType === 'tarot' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-400">預設抽牌:</span>
                    <button
                      onClick={() =>
                        setDefaultOrientation(defaultOrientation === '正位' ? '逆位' : '正位')
                      }
                      className={`px-2.5 py-1 text-xs rounded border font-semibold transition ${
                        defaultOrientation === '正位'
                          ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                          : 'bg-rose-950 border-rose-700 text-rose-300'
                      }`}
                    >
                      {defaultOrientation}
                    </button>
                  </div>
                )}
              </div>

              {/* Sub-Filters for Tarot Suits & Card Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {deckType === 'tarot' && (
                  <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
                    {['All', 'Major', 'Wands', 'Cups', 'Swords', 'Pentacles'].map((suit) => {
                      const suitLabels = {
                        All: '全部',
                        Major: '大阿爾卡納',
                        Wands: '權杖',
                        Cups: '聖杯',
                        Swords: '寶劍',
                        Pentacles: '錢幣'
                      };
                      return (
                        <button
                          key={suit}
                          onClick={() => setTarotFilter(suit)}
                          className={`px-2.5 py-1 rounded whitespace-nowrap transition ${
                            tarotFilter === suit
                              ? 'bg-slate-800 text-indigo-300 font-semibold border border-indigo-500/30'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {suitLabels[suit]}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="relative flex-1 sm:max-w-xs">
                  <input
                    type="text"
                    value={cardSearch}
                    onChange={(e) => setCardSearch(e.target.value)}
                    placeholder="搜尋牌卡名稱..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                  <SvgIcon name="search" className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                </div>
              </div>

              {/* Card Pool Scroll Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-40 overflow-y-auto pr-1">
                {currentCardPool.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => addCardToSpread(c)}
                    className="p-2 bg-slate-950 hover:bg-indigo-950/60 border border-slate-800 hover:border-indigo-500/50 rounded-lg text-left text-xs transition flex flex-col justify-between h-14 group"
                  >
                    <span className="font-medium text-slate-300 group-hover:text-indigo-300 line-clamp-1">
                      {c.name}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {c.element ? `屬性: ${c.element}` : '雷諾曼'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Drawn Spread Display (Max 6 Cards) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-200">已開牌陣卡片 (最多 6 張)</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-800">
                    {drawnCards.length} / 6
                  </span>
                </div>
                {drawnCards.length > 0 && (
                  <button
                    onClick={() => setDrawnCards([])}
                    className="text-xs text-rose-400 hover:underline"
                  >
                    清空牌陣
                  </button>
                )}
              </div>

              {drawnCards.length === 0 ? (
                <div className="p-8 border border-dashed border-slate-800 rounded-xl text-center text-xs text-slate-500">
                  尚未選擇牌卡。請在上方選單點擊牌卡加入牌陣。
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {drawnCards.map((cItem, idx) => (
                    <div
                      key={cItem.id}
                      className="bg-slate-950 border border-indigo-500/30 rounded-xl p-3 flex flex-col justify-between space-y-2 relative group shadow-md"
                    >
                      <button
                        onClick={() => removeCardFromSpread(idx)}
                        className="absolute top-1.5 right-1.5 text-slate-600 hover:text-rose-400"
                      >
                        <SvgIcon name="close" className="w-3.5 h-3.5" />
                      </button>

                      <div className="text-xs font-semibold text-slate-200 pr-4 line-clamp-2">
                        {idx + 1}. {cItem.name}
                      </div>

                      {deckType === 'tarot' && (
                        <button
                          onClick={() => toggleCardOrientation(idx)}
                          className={`w-full py-1 text-[11px] font-semibold rounded border transition ${
                            cItem.position === '正位'
                              ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
                              : 'bg-rose-950/80 border-rose-700 text-rose-300'
                          }`}
                        >
                          {cItem.position} (點擊切換)
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* DUAL-TRACK WORKSPACE: TRACK A (LEFT) & TRACK B (RIGHT) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* TRACK A: AI OBJECTIVE ANALYSIS */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-950 border border-indigo-500/30 rounded-lg text-indigo-400">
                        <SvgIcon name="sparkles" className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-indigo-300">Track A: AI 客觀規範解牌</h3>
                    </div>

                    <button
                      onClick={handleRunAiAnalysis}
                      disabled={isAiLoading}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-medium transition flex items-center gap-1.5"
                    >
                      <SvgIcon name="sparkles" className="w-3.5 h-3.5" />
                      {isAiLoading ? '解析中...' : '執行雙軌規範解析'}
                    </button>
                  </div>

                  <div className="min-h-[260px] bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-300 leading-relaxed whitespace-pre-wrap overflow-y-auto max-h-[350px]">
                    {trackAOutput || '尚未執行 AI 解析。點擊右上角按鈕將自動呼叫 Dify/Gemini 或備援離線引擎生成結構化解析報告。'}
                  </div>
                </div>

                <div className="flex justify-end pt-2 border-t border-slate-800">
                  <button
                    onClick={copyTrackAToB}
                    disabled={!trackAOutput}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-300 text-xs rounded-lg border border-slate-700 transition flex items-center gap-1.5"
                  >
                    <SvgIcon name="copy" className="w-3.5 h-3.5" />
                    一鍵複製摘要至 Track B
                  </button>
                </div>
              </div>

              {/* TRACK B: DIVINER INTUITION NOTES */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-amber-950 border border-amber-500/30 rounded-lg text-amber-400">
                        <SvgIcon name="book" className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-amber-300">Track B: 占卜師直覺與個案筆記</h3>
                    </div>

                    <button
                      onClick={() => setRagDrawerOpen(true)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-medium transition flex items-center gap-1"
                    >
                      <SvgIcon name="sparkles" className="w-3.5 h-3.5" />
                      RAG 相似案匹配 ({ragMatches.length})
                    </button>
                  </div>

                  {/* Quick Tag Insert Buttons */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs text-slate-500">快捷插入:</span>
                    {['[直覺畫面]', '[現場觀察]', '[能量警訊]', '[時間軸]'].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => insertTagToTrackB(tag)}
                        className="px-2 py-0.5 bg-slate-950 hover:bg-slate-800 text-amber-400 border border-slate-800 rounded text-[11px] transition"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <textarea
                    rows={10}
                    value={trackBInput}
                    onChange={(e) => setTrackBInput(e.target.value)}
                    placeholder="在此寫入占卜師個人直覺感應、現場訪談細節、案主特質觀察與綜合診斷筆記..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500/50 leading-relaxed"
                  />
                </div>

                {/* Save to Case Library Loop */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">驗證追蹤天數:</span>
                    <input
                      type="number"
                      value={verificationDaysInput}
                      onChange={(e) => setVerificationDaysInput(e.target.value)}
                      className="w-16 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-center text-slate-200"
                    />
                    <span className="text-xs text-slate-500">天</span>
                  </div>

                  <button
                    onClick={handleSaveWorkspaceToCases}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/20"
                  >
                    <SvgIcon name="check" className="w-4 h-4" />
                    存檔至個案庫並關閉本案
                  </button>
                </div>
              </div>
            </div>

            {/* RAG SIMILARITY SLIDE-OVER DRAWER */}
            {ragDrawerOpen && (
              <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end">
                <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full p-6 space-y-5 overflow-y-auto shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-indigo-950 border border-indigo-500/30 rounded-lg text-indigo-400">
                        <SvgIcon name="sparkles" className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-100">RAG 歷史相似案智慧比對</h3>
                        <p className="text-xs text-slate-400">依據當前牌陣與議題權重即時演算</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setRagDrawerOpen(false)}
                      className="text-slate-500 hover:text-slate-300"
                    >
                      <SvgIcon name="close" className="w-5 h-5" />
                    </button>
                  </div>

                  {ragMatches.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-500">
                      尚未抽出牌卡或案例庫無相似紀錄。
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {ragMatches.map(({ caseItem, matchPct, matchedCards }) => (
                        <div
                          key={caseItem.id}
                          className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-400">{caseItem.id}</span>
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-700">
                              匹配度: {matchPct}%
                            </span>
                          </div>

                          <div className="text-xs text-slate-300 space-y-1">
                            <p>
                              <strong className="text-slate-400">議題:</strong> {caseItem.category}
                            </p>
                            <p>
                              <strong className="text-slate-400">相同牌卡:</strong>{' '}
                              {matchedCards.length > 0 ? matchedCards.join(', ') : '類同議題比對'}
                            </p>
                            <p className="text-slate-400 italic line-clamp-2">
                              {caseItem.trackB}
                            </p>
                          </div>

                          <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-[11px] text-emerald-300">
                            <strong>實證驗證結果 (準確度 {caseItem.accuracyScore}%):</strong>{' '}
                            {caseItem.outcome}
                          </div>

                          <button
                            onClick={() => {
                              setTrackBInput(
                                (prev) =>
                                  `${prev}\n\n[RAG 引用相似案 ${caseItem.id}]\n${caseItem.trackB}`.trim()
                              );
                              setRagDrawerOpen(false);
                            }}
                            className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition"
                          >
                            引用靈感至 Track B
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 3: CLIENT ROSTER                 */}
        {/* ==================================== */}
        {activeTab === 'clients' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-100">預約客戶管理 CRM</h2>
                <p className="text-xs text-slate-400">檢視並管理所有預約諮詢客戶之狀態</p>
              </div>

              {/* Status Filter Tabs */}
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                <button
                  onClick={() => setClientFilterTab('All')}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    clientFilterTab === 'All'
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  全部 ({clients.length})
                </button>
                <button
                  onClick={() => setClientFilterTab('Pending')}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    clientFilterTab === 'Pending'
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  進行中與待諮詢 (
                  {clients.filter((c) => c.status === '待諮詢' || c.status === '諮詢中').length})
                </button>
                <button
                  onClick={() => setClientFilterTab('Completed')}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    clientFilterTab === 'Completed'
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  已完成 ({clients.filter((c) => c.status === '已完成').length})
                </button>
              </div>
            </div>

            {/* Clients List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredClients.map((c) => (
                <div
                  key={c.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-500">{c.id}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded font-semibold border ${
                          c.status === '待諮詢'
                            ? 'bg-amber-950 border-amber-700 text-amber-300'
                            : c.status === '諮詢中'
                            ? 'bg-indigo-950 border-indigo-700 text-indigo-300'
                            : 'bg-emerald-950 border-emerald-700 text-emerald-300'
                        }`}
                      >
                        {c.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-slate-100">{c.name}</h4>
                      <p className="text-xs text-slate-400">{c.contact}</p>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
                      <div>
                        <span className="text-slate-500">預約日期:</span>{' '}
                        <strong className="text-slate-300">{c.date} ({c.slot})</strong>
                      </div>
                      <div>
                        <span className="text-slate-500">諮詢議題:</span>{' '}
                        <strong className="text-slate-300">{c.category}</strong>
                      </div>
                      <p className="text-slate-400 pt-1 border-t border-slate-900 line-clamp-2">
                        {c.background || '無背景簡述'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleLoadClientToWorkspace(c)}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition"
                  >
                    載入雙軌解牌工作區
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 4: RAG CASE LIBRARY              */}
        {/* ==================================== */}
        {activeTab === 'cases' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-100">RAG 歷史案例比對庫</h2>
                <p className="text-xs text-slate-400">收錄過往精準占卜個案與長期實證結果</p>
              </div>

              {/* Search & Category Filter */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <select
                  value={caseCategoryFilter}
                  onChange={(e) => setCaseCategoryFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="All">全部議題分類</option>
                  <option value="感情與關係">感情與關係</option>
                  <option value="事業與轉職">事業與轉職</option>
                  <option value="財運與決策">財運與決策</option>
                  <option value="自我探索與靈性">自我探索與靈性</option>
                  <option value="流年綜合運勢">流年綜合運勢</option>
                </select>

                <div className="relative">
                  <input
                    type="text"
                    value={caseSearchTerm}
                    onChange={(e) => setCaseSearchTerm(e.target.value)}
                    placeholder="搜尋牌名、號碼或筆記..."
                    className="w-full sm:w-60 bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                  <SvgIcon name="search" className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                </div>
              </div>
            </div>

            {/* Cases Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCases.map((c) => (
                <div
                  key={c.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-amber-400">{c.id}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
                          {c.date}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-indigo-300">{c.category}</span>
                    </div>

                    <div className="text-xs text-slate-400">
                      案主: <span className="text-slate-200 font-medium">{c.clientName}</span> | 系統:{' '}
                      <span className="text-slate-200">{c.spreadType}</span>
                    </div>

                    {/* Drawn Cards Badge */}
                    <div className="flex flex-wrap gap-1.5">
                      {c.drawnCards.map((card, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-slate-950 border border-slate-800 rounded text-[11px] text-slate-300"
                        >
                          {card.name} ({card.position})
                        </span>
                      ))}
                    </div>

                    {/* Track B Notes Preview */}
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono whitespace-pre-wrap line-clamp-3">
                      {c.trackB}
                    </div>

                    {/* Outcome & Accuracy Bar */}
                    <div className="p-3 bg-indigo-950/40 border border-indigo-500/30 rounded-xl space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-indigo-300 font-semibold">驗證結果與應驗紀錄</span>
                        <span className="text-emerald-400 font-bold">
                          準確度: {c.accuracyScore}%
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">{c.outcome}</p>

                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full rounded-full"
                          style={{ width: `${c.accuracyScore}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setEditingCase({ ...c })}
                    className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs transition"
                  >
                    編輯驗證結果與準確度分數
                  </button>
                </div>
              ))}
            </div>

            {/* Edit Case Modal */}
            {editingCase && (
              <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
                  <h3 className="text-base font-bold text-slate-100">
                    編輯案例驗證紀錄 ({editingCase.id})
                  </h3>

                  <form onSubmit={handleUpdateCaseFeedback} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        實際驗證與應驗結果描述
                      </label>
                      <textarea
                        rows={3}
                        value={editingCase.outcome}
                        onChange={(e) =>
                          setEditingCase({ ...editingCase, outcome: e.target.value })
                        }
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        準確度評分 (0 - 100 %)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={editingCase.accuracyScore}
                        onChange={(e) =>
                          setEditingCase({
                            ...editingCase,
                            accuracyScore: Number(e.target.value)
                          })
                        }
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100"
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingCase(null)}
                        className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs"
                      >
                        取消
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-medium"
                      >
                        儲存更新
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 5: VERIFICATION LOOP             */}
        {/* ==================================== */}
        {activeTab === 'verification' && (
          <div className="space-y-6">
            {/* Top KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-slate-400">累積建檔個案數</span>
                <div className="text-2xl font-bold text-slate-100">{totalVerifiedCases}</div>
                <span className="text-[10px] text-slate-500">已納入 RAG 比對資料庫</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-slate-400">已驗證平均準確率</span>
                <div className="text-2xl font-bold text-emerald-400">{avgAccuracy}%</div>
                <span className="text-[10px] text-slate-500">高精準度驗證品質</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-slate-400">待追蹤提醒數</span>
                <div className="text-2xl font-bold text-amber-400">{pendingFollowupsCount}</div>
                <span className="text-[10px] text-slate-500">可發送 LINE 主動回訪</span>
              </div>
            </div>

            {/* Verification Log Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-100 border-b border-slate-800 pb-3">
                30 天驗證追蹤日誌與 LINE 自動化回訪
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="p-3">案例編號</th>
                      <th className="p-3">建檔日期</th>
                      <th className="p-3">案主名稱</th>
                      <th className="p-3">諮詢議題</th>
                      <th className="p-3">追蹤週期</th>
                      <th className="p-3">應驗準確率</th>
                      <th className="p-3">LINE 追蹤</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50 text-slate-300">
                    {cases.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-950/50">
                        <td className="p-3 font-mono font-bold text-amber-400">{c.id}</td>
                        <td className="p-3 text-slate-400">{c.date}</td>
                        <td className="p-3 font-medium">{c.clientName}</td>
                        <td className="p-3">{c.category}</td>
                        <td className="p-3">{c.verificationDays || 30} 天期</td>
                        <td className="p-3 font-semibold text-emerald-400">
                          {c.accuracyScore}%
                        </td>
                        <td className="p-3">
                          {c.followUpSent ? (
                            <span className="text-slate-500 italic">已發送回訪</span>
                          ) : (
                            <button
                              onClick={() => handleSendLineFollowUp(c.id)}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[11px] font-medium transition flex items-center gap-1"
                            >
                              <SvgIcon name="send" className="w-3 h-3" />
                              發送 LINE 回訪
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 6: OPERATIONS AUTOMATION         */}
        {/* ==================================== */}
        {activeTab === 'automation' && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-lg font-bold text-slate-100">營運自動化與 API 整合設定</h2>
              <p className="text-xs text-slate-400">配置 Dify RAG、Gemini AI 與 Google Calendar 雙向同步</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Dify.ai API Settings */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-bold text-indigo-300">Dify.ai RAG API 串接</h3>
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={apiConfig.difyEnabled}
                      onChange={(e) =>
                        setApiConfig({ ...apiConfig, difyEnabled: e.target.checked })
                      }
                      className="rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-0"
                    />
                    <span className="text-slate-300">啟用 Dify.ai 優先解牌</span>
                  </label>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1">API Endpoint URL</label>
                    <input
                      type="text"
                      value={apiConfig.difyEndpoint}
                      onChange={(e) =>
                        setApiConfig({ ...apiConfig, difyEndpoint: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-100"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">App API Secret Key</label>
                    <input
                      type="password"
                      value={apiConfig.difyKey}
                      onChange={(e) => setApiConfig({ ...apiConfig, difyKey: e.target.value })}
                      placeholder="app-xxxxxxxxxxxx"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-100"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={testDifyConnection}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition"
                    >
                      測試 Dify 連線
                    </button>
                    {difyTestStatus && (
                      <span className="text-xs text-indigo-400">{difyTestStatus}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Gemini API Settings */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-bold text-amber-300">
                    Google AI Studio (Gemini 2.5) API
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1">Gemini API Key</label>
                    <input
                      type="password"
                      value={apiConfig.geminiKey}
                      onChange={(e) => setApiConfig({ ...apiConfig, geminiKey: e.target.value })}
                      placeholder="AIzaSy..."
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-100"
                    />
                  </div>

                  <div className="p-3 bg-slate-950 rounded-lg text-slate-400 space-y-1">
                    <p>當 Dify.ai 未啟用或金鑰為空時，系統將呼叫 Gemini 進行雙軌解析。</p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={testGeminiConnection}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition"
                    >
                      測試 Gemini 連線
                    </button>
                    {geminiTestStatus && (
                      <span className="text-xs text-amber-400">{geminiTestStatus}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Google Calendar & Schedule Management */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Google Calendar Busy Sync */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-slate-200 border-b border-slate-800 pb-3">
                  Google Calendar 忙碌行程鎖定
                </h3>

                <form onSubmit={handleAddGcalBusy} className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-400 mb-1">鎖定日期</label>
                      <input
                        type="date"
                        value={gcalNewDate}
                        onChange={(e) => setGcalNewDate(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">鎖定時段</label>
                      <select
                        value={gcalNewSlot}
                        onChange={(e) => setGcalNewSlot(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-100"
                      >
                        {DEFAULT_SCHEDULE_SLOTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">行程名稱簡述</label>
                    <input
                      type="text"
                      value={gcalNewTitle}
                      onChange={(e) => setGcalNewTitle(e.target.value)}
                      placeholder="例如：私人進修研討會"
                      className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition"
                  >
                    新增私人行程（自動鎖定預約 Portal 時段）
                  </button>
                </form>

                <div className="space-y-2 pt-2 border-t border-slate-800 max-h-48 overflow-y-auto">
                  <span className="text-xs font-semibold text-slate-400">已同步之忙碌列表:</span>
                  {gcalBusy.map((g) => (
                    <div
                      key={g.id}
                      className="p-2 bg-slate-950 rounded border border-slate-800 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="text-slate-300 font-semibold">{g.title}</span>
                        <div className="text-slate-500 text-[11px]">
                          {g.date} ({g.slot}) - {g.type}
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveGcalBusy(g.id)}
                        className="text-slate-500 hover:text-rose-400 p-1"
                      >
                        <SvgIcon name="trash" className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daily Consult Schedule Management */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-slate-200 border-b border-slate-800 pb-3">
                  每日諮詢時段與常態班表管理
                </h3>

                <div className="space-y-4 text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-400">選擇設定日期:</label>
                    <input
                      type="date"
                      value={scheduleManageDate}
                      onChange={(e) => setScheduleManageDate(e.target.value)}
                      className="bg-slate-950 border border-slate-700 rounded p-1.5 text-slate-100"
                    />
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-950 rounded-lg border border-slate-800">
                    <input
                      type="checkbox"
                      id="closeDayChk"
                      checked={scheduleIsClosed}
                      onChange={(e) => setScheduleIsClosed(e.target.checked)}
                      className="rounded bg-slate-900 border-slate-700 text-rose-600 focus:ring-0"
                    />
                    <label htmlFor="closeDayChk" className="text-slate-300 font-medium cursor-pointer">
                      將 {scheduleManageDate} 設為當日全天公休
                    </label>
                  </div>

                  {!scheduleIsClosed && (
                    <div>
                      <span className="block text-slate-400 mb-2">勾選開放預約時段:</span>
                      <div className="grid grid-cols-2 gap-2">
                        {DEFAULT_SCHEDULE_SLOTS.map((s) => {
                          const isChecked = scheduleActiveSlots.includes(s);
                          return (
                            <label
                              key={s}
                              className={`p-2 rounded border cursor-pointer flex items-center gap-2 transition ${
                                isChecked
                                  ? 'bg-indigo-950/60 border-indigo-700 text-indigo-300'
                                  : 'bg-slate-950 border-slate-800 text-slate-500'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggleSlotCheckbox(s)}
                                className="rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-0"
                              />
                              {s}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <button
                      onClick={handleSaveDateSchedule}
                      className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition"
                    >
                      儲存此日期班表設定
                    </button>
                    <button
                      onClick={handleApplyAsDefaultSchedule}
                      className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition"
                    >
                      套用為常態預設班表
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}