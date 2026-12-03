/* =====================================================
Daily Discipline Tracker — MASTER VERSION
✅ ONLY TODAY EDITABLE
✅ 10,000 Days Achievements (Realistic & Tricky)
✅ Leaderboard with Fake Competitors
✅ All Features Complete
✅ No Syntax Errors
===================================================== */

// ── DEFAULT DATA ──────────────────────────────────────
const DEFAULT_HABITS = [
  { id: 1, name: "10PM–05AM Sleep + Drink 4L Water", pts: 5 },
  { id: 2, name: "Diet — No Junk Food",              pts: 3 },
  { id: 3, name: "Exercise & Meditation",            pts: 5 },
  { id: 4, name: "Only 1hr Phone (except education)", pts: 4 },
  { id: 5, name: "5 Achieve Tasks",                  pts: 5 },
  { id: 6, name: "Follow Time Table",                pts: 3 },
  { id: 7, name: "Spend 5 Hours with AI",            pts: 3 }
];

const QUOTES = [
  "Discipline is the bridge between goals and accomplishment.",
  "Small daily improvements are the key to staggering long-term results.",
  "You don't rise to your goals, you fall to your systems.",
  "Every action you take is a vote for the person you wish to become.",
  "The secret of getting ahead is getting started.",
  "Success is the sum of small efforts repeated day in and day out.",
  "Motivation gets you started. Habit keeps you going.",
  "Do not wait for the perfect moment — make the moment perfect.",
  "Hard work beats talent when talent doesn't work hard.",
  "Be consistent. Results will follow.",
  "One day or day one — you decide.",
  "Push yourself because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "The pain of discipline is far less than the pain of regret.",
  "Winners are not people who never fail, but people who never quit.",
  "Wake up with determination. Go to bed with satisfaction.",
  "What you do today can improve all your tomorrows.",
  "First master the fundamentals, then worry about everything else.",
  "Believe in yourself and all that you are.",
  "Your future is created by what you do today, not tomorrow."
];

const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DAY_FULL  = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const STATUS_CYCLE =  ['none','green','amber','red'];
const STATUS_ICONS = { none:'·', green:'✓', amber:'~', red:'✗' };

const DEFAULT_CORE5_HABITS = [
  "Wake up on time & drink 1L warm water",
  "Zero junk food / Clean nutrition today",
  "Exercise, Stretch or Walk (30+ min)",
  "No mindless scrolling / Limit screen distractions",
  "Night Reflection & Prepare Next Day Plan"
];

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ── LEVELS (Up to Level 100) ─────────────────────────
const LEVELS = [];
for (let i = 1; i <= 100; i++) {
  LEVELS.push({
    lvl: i,
    name: getLevelName(i),
    xp: Math.floor(100 * Math.pow(1.5, i - 1))
  });
}

function getLevelName(lvl) {
  if (lvl === 1) return 'Novice';
  if (lvl <= 5) return 'Beginner';
  if (lvl <= 10) return 'Disciplined';
  if (lvl <= 15) return 'Committed';
  if (lvl <= 20) return 'Expert';
  if (lvl <= 30) return 'Master';
  if (lvl <= 40) return 'Grand Master';
  if (lvl <= 50) return 'Legend';
  if (lvl <= 60) return 'Immortal';
  if (lvl <= 75) return 'Divine';
  if (lvl <= 90) return 'Eternal';
  return 'Supreme Being';
}

// ── ACHIEVEMENTS (Up to 10,000 Days - Realistic & Tricky) ──
const BADGES = [
  // TIER 1: BEGINNER (1-30 days)
  { id: 'first_day',    icon: '🌱', name: 'First Step',        desc: 'Track your first habit',                    days: 1,    difficulty: 'Easy', tier: 'beginner' },
  { id: 'first_week',   icon: '🏆', name: 'First Week',        desc: 'Track 7 different days',                    days: 7,    difficulty: 'Easy', tier: 'beginner' },
  { id: 'perfect_day',  icon: '💯', name: 'Perfectionist',     desc: 'Get 100% score on any day',                 days: 1,    difficulty: 'Medium', tier: 'beginner', special: 'perfect' },
  { id: 'streak_7',     icon: '', name: 'Week Warrior',      desc: '7-day consecutive streak',                  days: 7,    difficulty: 'Medium', tier: 'beginner' },
  { id: 'streak_14',    icon: '⚡', name: 'Fortnight Force',   desc: '14-day consecutive streak',                 days: 14,   difficulty: 'Medium', tier: 'beginner' },
  { id: 'streak_30',    icon: '🌟', name: 'Monthly Master',    desc: '30-day consecutive streak',                 days: 30,   difficulty: 'Hard', tier: 'beginner' },

  // TIER 2: INTERMEDIATE (60-200 days)
  { id: 'streak_60',    icon: '💎', name: 'Iron Will',         desc: '60-day consecutive streak',                 days: 60,   difficulty: 'Hard', tier: 'intermediate' },
  { id: 'streak_100',   icon: '👑', name: 'Centurion',         desc: '100-day consecutive streak',                days: 100,  difficulty: 'Hard', tier: 'intermediate' },
  { id: 'century',      icon: '', name: 'Century Club',      desc: 'Earn 100 green cells total',                days: 0,    difficulty: 'Medium', tier: 'intermediate', special: 'greens', count: 100 },
  { id: 'streak_200',   icon: '', name: 'Double Century',    desc: '200-day consecutive streak',                days: 200,  difficulty: 'Very Hard', tier: 'intermediate' },

  // TIER 3: ADVANCED (365-1000 days)
  { id: 'streak_365',   icon: '🌍', name: 'Year Champion',     desc: '365-day streak (1 full year!)',             days: 365,  difficulty: 'Very Hard', tier: 'advanced' },
  { id: 'streak_500',   icon: '️', name: 'Elite Streak',      desc: '500-day consecutive streak',                days: 500,  difficulty: 'Extreme', tier: 'advanced' },
  { id: 'perfect_week', icon: '💫', name: 'Flawless Week',     desc: '7 perfect days in a row (100% each)',       days: 7,    difficulty: 'Extreme', tier: 'advanced', special: 'perfect_week' },
  { id: 'streak_1000',  icon: '👁️', name: 'Millennium Master', desc: '1000-day streak (3+ years!)',               days: 1000, difficulty: 'Extreme', tier: 'advanced' },

  // TIER 4: EXPERT (2000-5000 days)
  { id: 'streak_2000',  icon: '⚔️', name: 'Legend Builder',    desc: '2000-day streak (5.5 years)',               days: 2000, difficulty: 'Legendary', tier: 'expert' },
  { id: 'all_habits',   icon: '🎪', name: 'Habit Collector',   desc: 'Complete ALL 7 habits in one day',          days: 1,    difficulty: 'Medium', tier: 'expert', special: 'all_habits' },
  { id: 'streak_3000',  icon: '🌌', name: 'Decade Warrior',    desc: '3000-day streak (8+ years)',                days: 3000, difficulty: 'Legendary', tier: 'expert' },
  { id: 'streak_5000',  icon: '️', name: 'Immortal Dedication', desc: '5000-day streak (13+ years)',            days: 5000, difficulty: 'Mythical', tier: 'expert' },

  // TIER 5: MASTER (10000 days) - GODLIKE
  { id: 'streak_10000', icon: '️‍🗨️', name: 'ETERNAL DISCIPLINE', desc: '10,000-day streak (27+ years) — The Ultimate Goal', days: 10000, difficulty: 'GODLIKE', tier: 'godlike', secret: true },

  // SPECIAL / TRICKY ACHIEVEMENTS
  { id: 'comeback',     icon: '🦅', name: 'Comeback Kid',      desc: 'Rebuild streak after breaking it (3+ days)', days: 0,    difficulty: 'Medium', tier: 'special', special: 'comeback' },
  { id: 'marathon',     icon: '🏃', name: 'Marathon Runner',   desc: '30 days without a single red cell',         days: 30,   difficulty: 'Extreme', tier: 'special', special: 'no_red' },
  { id: 'weekend_warrior', icon: '', name: 'Weekend Warrior', desc: 'Perfect weekend (Sat+Sun both 100%)',       days: 2,    difficulty: 'Medium', tier: 'special', special: 'weekend' },
  { id: 'green_500',    icon: '🌿', name: 'Green Thumb',       desc: 'Earn 500 green cells total',                days: 0,    difficulty: 'Hard', tier: 'special', special: 'greens', count: 500 },
  { id: 'green_1000',   icon: '🌳', name: 'Forest Keeper',     desc: 'Earn 1000 green cells total',               days: 0,    difficulty: 'Very Hard', tier: 'special', special: 'greens', count: 1000 },
  { id: 'level_10',     icon: '⭐', name: 'Rising Star',       desc: 'Reach Level 10',                            days: 0,    difficulty: 'Hard', tier: 'special', special: 'level', count: 10 }
];

// ── LEADERBOARD DATA ──────────────────────────────────
const FAKE_NAMES = [
  "Discipline King", "Habit Master", "Consistency Pro", "Morning Warrior",
  "Focus Champion", "Goal Crusher", "Streak Legend", "Productivity Guru",
  "Early Riser", "Task Terminator", "Mindful Achiever", "Fitness Freak",
  "Study Beast", "Work Hustler", "Life Optimizer", "Success Seeker",
  "Dream Chaser", "Action Taker", "Progress Maker", "Winner Mindset",
  "Elite Performer", "Peak Achiever", "Daily Grinder", "Habit Hero",
  "Focus Master", "Time Warrior", "Goal Getter", "Rise & Grind",
  "No Excuses", "Beast Mode", "Grind Never Stops", "Champion Mindset"
];

const AVATAR_EMOJIS = ["🦁", "🐅", "🐺", "", "🐉", "🦄", "🔥", "⚡", "", "👑", "🚀", "⭐", "🌟", "💫", "🎯"];

// ── STATE ─────────────────────────────────────────────
let habits          = load('ddt_habits', DEFAULT_HABITS);
let cellData        = load('ddt_data',   {});
let cellNotes       = load('ddt_notes_cells', {});
let taskData        = load('ddt_tasks',  {});
let core5Habits     = load('ddt_core5_habits', [...DEFAULT_CORE5_HABITS]);
let core5Progress   = load('ddt_core5_progress', {});
let claimedOffers   = load('ddt_claimed_offers', {});
let bonusXp         = load('ddt_bonus_xp', 0);
let noteData        = load('ddt_notes',  {});
let unlockedBadges  = load('ddt_badges', []);
let lastLevel       = load('ddt_lastlevel', 1);
let hadBrokenStreak = load('ddt_hadbroken', false);
let lastReportWeek  = load('ddt_lastreport', '');
let soundEnabled    = load('ddt_sound', true);
let notifEnabled    = load('ddt_notif', false);
let focusMode       = false;
let weekOffset      = 0;
let calendarMonthOffset = 0;
let activeTab       = 'tracker';
let chartInstances  = {};
let currentNoteKey  = null;
let currentReportText = '';
let fakeCompetitors = [];
let currentLeaderboardPeriod = 'weekly';

// ── PERSISTENCE ──────────────────────────────────────
function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}

function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  if (typeof scheduleAutoVaultSave === 'function') {
    scheduleAutoVaultSave();
  }
  if (typeof scheduleCloudPush === 'function') {
    scheduleCloudPush();
  }
}

// ── CROSS-DEVICE CLOUD SYNC ENGINE (0 COST) ───────────
let cloudSyncTimer = null;
let isApplyingCloudSync = false;
let lastCloudUpdatedAt = localStorage.getItem('ddt_cloud_updated_at') || '';

function getFullTrackerPayload() {
  return {
    habits,
    cellData,
    cellNotes,
    taskData,
    core5Habits,
    core5Progress,
    claimedOffers,
    bonusXp,
    noteData,
    unlockedBadges,
    lastLevel,
    hadBrokenStreak,
    lastReportWeek,
    timeTableSlots: typeof timeTableSlots !== 'undefined' ? timeTableSlots : []
  };
}

function scheduleCloudPush() {
  if (isApplyingCloudSync) return;
  updateCloudStatusUI('syncing');
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(pushToCloud, 800);
}

function getSyncApiUrl(action) {
  const origin = window.location.origin;
  if (origin && origin.startsWith('http') && !origin.includes('localhost')) {
    return `/api/notify?action=${action}`;
  }
  return `https://ccfocusboard.netlify.app/api/notify?action=${action}`;
}

async function pushToCloud() {
  if (!navigator.onLine) {
    updateCloudStatusUI('offline');
    return;
  }
  try {
    const payload = getFullTrackerPayload();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);

    const res = await fetch(getSyncApiUrl('push_data'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'push_data', data: payload }),
      signal: controller.signal
    });
    clearTimeout(timer);

    const result = await res.json();
    if (result && result.ok) {
      lastCloudUpdatedAt = result.updatedAt || new Date().toISOString();
      localStorage.setItem('ddt_cloud_updated_at', lastCloudUpdatedAt);
      updateCloudStatusUI('synced');
    } else {
      updateCloudStatusUI('error');
    }
  } catch (err) {
    console.warn('Cloud sync push:', err.message || err);
    updateCloudStatusUI('offline');
  }
}

async function pullFromCloud(isInitial = false) {
  if (!navigator.onLine) {
    updateCloudStatusUI('offline');
    if (!isInitial && typeof showToast === 'function') {
      showToast('📱 Offline Mode: Local changes are saved securely.');
    }
    return;
  }
  updateCloudStatusUI('syncing');
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);

    const res = await fetch(getSyncApiUrl('pull_data'), { signal: controller.signal });
    clearTimeout(timer);

    const result = await res.json();
    if (result && result.ok && result.data) {
      const c = result.data;
      const cloudTime = new Date(c.updatedAt || 0).getTime();
      const localTime = new Date(lastCloudUpdatedAt || 0).getTime();
      const hasLocalData = Object.keys(cellData).length > 0;

      if (!hasLocalData || cloudTime > localTime) {
        isApplyingCloudSync = true;
        if (c.habits && Array.isArray(c.habits) && c.habits.length) habits = c.habits;
        if (c.cellData && typeof c.cellData === 'object') cellData = c.cellData;
        if (c.cellNotes && typeof c.cellNotes === 'object') cellNotes = c.cellNotes;
        if (c.taskData && typeof c.taskData === 'object') taskData = c.taskData;
        if (c.core5Habits && Array.isArray(c.core5Habits) && c.core5Habits.length === 5) core5Habits = c.core5Habits;
        if (c.core5Progress && typeof c.core5Progress === 'object') core5Progress = c.core5Progress;
        if (c.claimedOffers && typeof c.claimedOffers === 'object') claimedOffers = c.claimedOffers;
        if (typeof c.bonusXp === 'number') bonusXp = c.bonusXp;
        if (c.noteData && typeof c.noteData === 'object') noteData = c.noteData;
        if (c.unlockedBadges && Array.isArray(c.unlockedBadges)) unlockedBadges = c.unlockedBadges;
        if (c.lastLevel) lastLevel = c.lastLevel;
        if (c.hadBrokenStreak !== undefined) hadBrokenStreak = c.hadBrokenStreak;
        if (c.lastReportWeek) lastReportWeek = c.lastReportWeek;
        if (c.timeTableSlots && Array.isArray(c.timeTableSlots) && c.timeTableSlots.length) {
          timeTableSlots = c.timeTableSlots;
          localStorage.setItem('ddt_timetable_slots', JSON.stringify(timeTableSlots));
        }

        localStorage.setItem('ddt_habits', JSON.stringify(habits));
        localStorage.setItem('ddt_data', JSON.stringify(cellData));
        localStorage.setItem('ddt_notes_cells', JSON.stringify(cellNotes));
        localStorage.setItem('ddt_tasks', JSON.stringify(taskData));
        localStorage.setItem('ddt_core5_habits', JSON.stringify(core5Habits));
        localStorage.setItem('ddt_core5_progress', JSON.stringify(core5Progress));
        localStorage.setItem('ddt_claimed_offers', JSON.stringify(claimedOffers));
        localStorage.setItem('ddt_bonus_xp', JSON.stringify(bonusXp));
        localStorage.setItem('ddt_notes', JSON.stringify(noteData));
        localStorage.setItem('ddt_badges', JSON.stringify(unlockedBadges));
        localStorage.setItem('ddt_lastlevel', JSON.stringify(lastLevel));
        localStorage.setItem('ddt_hadbroken', JSON.stringify(hadBrokenStreak));
        localStorage.setItem('ddt_lastreport', JSON.stringify(lastReportWeek));
        localStorage.setItem('ddt_cloud_updated_at', c.updatedAt || '');
        lastCloudUpdatedAt = c.updatedAt || '';

        isApplyingCloudSync = false;
        renderAll();
        checkProgression();
        updateCloudStatusUI('synced');
        if (!isInitial && typeof showToast === 'function') {
          showToast('☁️ Live sync: Updated from cloud!');
        }
      } else if (hasLocalData && !c.updatedAt) {
        pushToCloud();
      } else {
        updateCloudStatusUI('synced');
      }
    } else {
      const hasLocalData = Object.keys(cellData).length > 0;
      if (hasLocalData) pushToCloud();
      else updateCloudStatusUI('synced');
    }
  } catch (err) {
    console.warn('Cloud sync pull:', err.message || err);
    updateCloudStatusUI('offline');
  }
}

function updateCloudStatusUI(status) {
  const badge = document.getElementById('cloud-sync-badge');
  if (!badge) return;
  if (status === 'syncing') {
    badge.innerHTML = '<i class="fa-solid fa-arrows-rotate fa-spin" style="color:var(--amber)"></i> <span class="hide-mobile" style="font-size:11px;color:var(--text3);margin-left:4px">Syncing...</span>';
  } else if (status === 'synced') {
    badge.innerHTML = '<i class="fa-solid fa-cloud" style="color:#22c55e"></i> <span class="hide-mobile" style="font-size:11px;color:#22c55e;margin-left:4px">Cloud Synced</span>';
  } else if (status === 'offline') {
    badge.innerHTML = '<i class="fa-solid fa-cloud" style="color:var(--text3)"></i> <span class="hide-mobile" style="font-size:11px;color:var(--text3);margin-left:4px">Offline</span>';
  } else if (status === 'error') {
    badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="color:var(--red)"></i> <span class="hide-mobile" style="font-size:11px;color:var(--text3);margin-left:4px">Sync error</span>';
  }
}

// ── DATE HELPERS ──────────────────────────────────────
function getWeekDates(offset = 0) {
  const now = new Date();
  const day = now.getDay();
  const sun = new Date(now);
  sun.setDate(now.getDate() - day + offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(sun);
    d.setDate(sun.getDate() + i);
    return d;
  });
}

function parseLocalDate(d) {
  if (d instanceof Date) return d;
  if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}/.test(d)) {
    const [y, m, day] = d.slice(0, 10).split('-').map(Number);
    return new Date(y, m - 1, day);
  }
  return new Date(d);
}
function isoDate(d) {
  const dt = parseLocalDate(d);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
function isToday(d)  { return isoDate(d) === isoDate(new Date()); }
function fmtShort(d) { return parseLocalDate(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }); }
function fmtLong(d)  { return parseLocalDate(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); }

// ── STATUS HELPERS ────────────────────────────────────
function getStatus(habitId, date) {
  return cellData[`${isoDate(date)}_${habitId}`] || 'none';
}

function cycleStatus(habitId, dateStr) {
  // ✅ ONLY ALLOW EDITING TODAY
  if (!isToday(new Date(dateStr))) {
    showToast('⚠️ Only TODAY can be edited!');
    return;
  }

  const key = `${dateStr}_${habitId}`;
  const cur  = cellData[key] || 'none';
  const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(cur) + 1) % STATUS_CYCLE.length];
  cellData[key] = next;

  // Native haptic feedback
  if (window.AndroidBridge && typeof window.AndroidBridge.vibrate === 'function') {
    window.AndroidBridge.vibrate(35);
  }
  save('ddt_data', cellData);

  if (soundEnabled) playToggleSound(next);

  if (next === 'green') {
    const date = new Date(dateStr);
    const stats = dayStats(date);
    if (stats.pct === 100) {
      triggerConfetti();
      showToast('🎉 Perfect day! 100% complete!');
    }
  }

  renderAll();
  checkProgression();
}

// ── SOUND EFFECTS ─────────────────────────────────────
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playToggleSound(status) {
  if (localStorage.getItem('ddt_master_sound') === 'false') return;
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const freqs = { none: 220, green: 660, amber: 440, red: 180 };
    osc.frequency.value = freqs[status] || 440;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}

// ── CONFETTI ──────────────────────────────────────────
function triggerConfetti() {
  if (typeof confetti === 'function') {
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
  }
}

// ── TOAST ─────────────────────────────────────────────
let toastTimer = null;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ── STATS CALCULATIONS ────────────────────────────────
function dayStats(date) {
  let g = 0, a = 0, r = 0, earned = 0, total = 0;
  habits.forEach(h => {
    const s = getStatus(h.id, date);
    total += h.pts;
    if (s === 'green')      { g++; earned += h.pts; }
    else if (s === 'amber') { a++; earned += Math.floor(h.pts * 0.5); }
    else if (s === 'red')   { r++; }
  });
  const pct = total > 0 ? Math.round(earned / total * 100) : 0;
  return { g, a, r, pct, earned, total };
}

function weekStats(dates) {
  let tg=0, ta=0, tr=0, earned=0, total=0;
  dates.forEach(d => {
    const s = dayStats(d);
    tg += s.g; ta += s.a; tr += s.r;
    earned += s.earned; total += s.total;
  });
  const pct = total > 0 ? Math.round(earned / total * 100) : 0;
  return { tg, ta, tr, pct };
}

function calcStreak() {
  let streak = 0, max = 0, cur = 0;
  const today = new Date();
  for (let i = 0; i < 10000; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const s = dayStats(d);
    if (s.pct >= 50) { cur++; }
    else {
      if (i === 0) streak = 0;
      max = Math.max(max, cur);
      cur = 0;
    }
  }
  if (cur > 0) { streak = cur; max = Math.max(max, cur); }
  return { streak, max };
}

// ─ XP & LEVEL ────────────────────────────────────────
function calculateXP() {
  let xp = Number(bonusXp) || 0;
  Object.values(cellData).forEach(v => {
    if (v === 'green') xp += 10;
    else if (v === 'amber') xp += 5;
  });
  return xp;
}

function getLevelInfo(xp) {
  let current = LEVELS[0], next = LEVELS[1];
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].xp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || null;
      break;
    }
  }
  const progress = next ? ((xp - current.xp) / (next.xp - current.xp)) * 100 : 100;
  return { current, next, progress };
}

function renderXPWidget() {
  const xp = calculateXP();
  const { current, next, progress } = getLevelInfo(xp);
  document.getElementById('xp-level-badge').textContent = `Lv.${current.lvl}`;
  document.getElementById('xp-level-name').textContent = current.name;
  document.getElementById('xp-current').textContent = xp;
  document.getElementById('xp-next').textContent = next ? next.xp : '∞';
  document.getElementById('xp-total').textContent = xp;
  document.getElementById('xp-bar-fill').style.width = Math.min(100, progress) + '%';
}

// ── ACHIEVEMENTS (10,000 Days System) ─────────────────
function checkAchievements() {
  const { streak, max } = calcStreak();
  const allKeys = Object.keys(cellData);
  const uniqueDays = new Set(allKeys.map(k => k.split('_')[0])).size;
  const greenCount = Object.values(cellData).filter(v => v === 'green').length;
  const xp = calculateXP();
  const { current } = getLevelInfo(xp);

  let hasPerfectDay = false;
  let hasPerfectWeek = false;
  let hasAllHabits = false;
  let hasNoRed30Days = false;
  let hasPerfectWeekend = false;

  // Check perfect day (last 90 days)
  for (let i = 0; i < 90; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    if (dayStats(d).pct === 100) { hasPerfectDay = true; break; }
  }

  // Check perfect week (7 consecutive perfect days)
  let consecutivePerfect = 0;
  for (let i = 0; i < 30; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    if (dayStats(d).pct === 100) {
      consecutivePerfect++;
      if (consecutivePerfect >= 7) { hasPerfectWeek = true; break; }
    } else {
      consecutivePerfect = 0;
    }
  }

  // Check all habits in one day (last 30 days)
  for (let i = 0; i < 30; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = dayStats(d);
    if (ds.g === habits.length && habits.length > 0) { hasAllHabits = true; break; }
  }

  // Check 30 days without red
  let noRedCount = 0;
  for (let i = 0; i < 60; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = dayStats(d);
    if (ds.r === 0 && ds.pct > 0) {
      noRedCount++;
      if (noRedCount >= 30) { hasNoRed30Days = true; break; }
    } else {
      noRedCount = 0;
    }
  }

  // Check perfect weekend (last 4 weekends)
  for (let w = 0; w < 4; w++) {
    const now = new Date();
    const thisSat = new Date(now);
    thisSat.setDate(now.getDate() - now.getDay() + 6 - w * 7);
    const thisSun = new Date(thisSat);
    thisSun.setDate(thisSat.getDate() + 1);
    if (dayStats(thisSat).pct === 100 && dayStats(thisSun).pct === 100) {
      hasPerfectWeekend = true;
      break;
    }
  }

  const checks = {
    'first_day':      allKeys.length >= 1,
    'first_week':     uniqueDays >= 7,
    'perfect_day':    hasPerfectDay,
    'streak_7':       streak >= 7 || max >= 7,
    'streak_14':      streak >= 14 || max >= 14,
    'streak_30':      streak >= 30 || max >= 30,
    'streak_60':      streak >= 60 || max >= 60,
    'streak_100':     streak >= 100 || max >= 100,
    'century':        greenCount >= 100,
    'streak_200':     streak >= 200 || max >= 200,
    'streak_365':     streak >= 365 || max >= 365,
    'streak_500':     streak >= 500 || max >= 500,
    'perfect_week':   hasPerfectWeek,
    'streak_1000':    streak >= 1000 || max >= 1000,
    'streak_2000':    streak >= 2000 || max >= 2000,
    'all_habits':     hasAllHabits,
    'streak_3000':    streak >= 3000 || max >= 3000,
    'streak_5000':    streak >= 5000 || max >= 5000,
    'streak_10000':   streak >= 10000 || max >= 10000,
    'comeback':       hadBrokenStreak && streak >= 3,
    'marathon':       hasNoRed30Days,
    'weekend_warrior': hasPerfectWeekend,
    'green_500':      greenCount >= 500,
    'green_1000':     greenCount >= 1000,
    'level_10':       current.lvl >= 10
  };

  // Handle broken streak detection
  if (streak === 0 && uniqueDays >= 2) {
    const today = new Date();
    const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
    if (dayStats(yesterday).pct < 50) {
      for (let i = 2; i < 60; i++) {
        const d = new Date(today); d.setDate(today.getDate() - i);
        if (dayStats(d).pct >= 50) {
          hadBrokenStreak = true;
          save('ddt_hadbroken', true);
          break;
        }
      }
    }
  }

  let newlyUnlocked = [];
  BADGES.forEach(b => {
    if (!unlockedBadges.includes(b.id) && checks[b.id]) {
      unlockedBadges.push(b.id);
      newlyUnlocked.push(b);
    }
  });

  if (newlyUnlocked.length > 0) {
    save('ddt_badges', unlockedBadges);
    showAchPopup(newlyUnlocked[0]);
    triggerConfetti();
  }
}

function checkLevelUp() {
  const xp = calculateXP();
  const { current } = getLevelInfo(xp);
  if (current.lvl > lastLevel) {
    lastLevel = current.lvl;
    save('ddt_lastlevel', lastLevel);
    showLevelUpPopup(current);
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 200, spread: 120, origin: { y: 0.5 },
        colors: ['#6e56ff', '#a08cff', '#05f58e', '#ffbe3d']
      });
    }
  }
}

function checkProgression() {
  checkAchievements();
  checkLevelUp();
  renderXPWidget();
  if (activeTab === 'achievements') renderAchievements();
}

function showAchPopup(badge) {
  document.getElementById('ach-popup-icon').textContent = badge.icon;
  document.getElementById('ach-popup-name').textContent = badge.name;
  document.getElementById('ach-popup-desc').textContent = `${badge.desc} [${badge.difficulty}]`;
  document.getElementById('ach-popup').classList.add('show');
}

function closeAchPopup() { document.getElementById('ach-popup').classList.remove('show'); }

function showLevelUpPopup(level) {
  document.getElementById('levelup-num').textContent = `Lv.${level.lvl}`;
  document.getElementById('levelup-name').textContent = level.name;
  document.getElementById('levelup-popup').classList.add('show');
}

function closeLevelUpPopup() { document.getElementById('levelup-popup').classList.remove('show'); }

function renderAchievements() {
  const grid = document.getElementById('ach-grid');
  grid.innerHTML = BADGES.map(b => {
    const unlocked = unlockedBadges.includes(b.id);
    const tierClass = b.tier === 'godlike' ? 'tier-godlike' : '';
    const daysText = b.days > 0 ? `${b.days} days` : (b.special === 'greens' ? `${b.count} greens` : b.special === 'level' ? `Level ${b.count}` : 'Special');

    return `<div class="ach-card ${unlocked ? 'unlocked' : 'locked'} ${tierClass}">
      <span class="ach-icon">${b.icon}</span>
      <div class="ach-name">${b.name}</div>
      <div class="ach-desc">${b.desc}</div>
      <div class="ach-days">${daysText}</div>
      <div class="ach-status">${unlocked ? '✓ UNLOCKED' : '🔒 LOCKED'}</div>
      <div class="ach-difficulty">${b.difficulty}</div>
    </div>`;
  }).join('');

  document.getElementById('ach-progress-label').textContent =
    `${unlockedBadges.length} / ${BADGES.length} unlocked`;
}

// ── LEADERBOARD ───────────────────────────────────────
function generateFakeCompetitors() {
  const competitors = [];
  const userXP = calculateXP();
  const userStreak = calcStreak().streak;
  const numCompetitors = 30 + Math.floor(Math.random() * 20);

  for (let i = 0; i < numCompetitors; i++) {
    const name = FAKE_NAMES[i % FAKE_NAMES.length] + (i >= FAKE_NAMES.length ? ` ${Math.floor(i/FAKE_NAMES.length)+1}` : '');
    const baseXP = Math.floor(Math.random() * 8000) + 500;
    const streak = Math.floor(Math.random() * 100) + 1;
    const trend = Math.random() > 0.5 ? 'up' : Math.random() > 0.3 ? 'stable' : 'down';

    competitors.push({
      id: i + 1, name, xp: baseXP,
      level: getLevelInfo(baseXP).current.lvl,
      streak, trend, isFake: true,
      avatar: AVATAR_EMOJIS[i % AVATAR_EMOJIS.length]
    });
  }

  competitors.push({
    id: 999, name: "You", xp: userXP,
    level: getLevelInfo(userXP).current.lvl,
    streak: userStreak, trend: 'up', isFake: false, avatar: ""
  });

  competitors.sort((a, b) => b.xp - a.xp);
  competitors.forEach((c, index) => { c.rank = index + 1; });

  return competitors;
}

function getLeaderboardData() {
  const allCompetitors = generateFakeCompetitors();

  if (currentLeaderboardPeriod === 'weekly') {
    allCompetitors.forEach(c => {
      c.displayXP = c.isFake ? Math.floor(c.xp * 0.3) : c.xp;
    });
  } else if (currentLeaderboardPeriod === 'monthly') {
    allCompetitors.forEach(c => {
      c.displayXP = c.isFake ? Math.floor(c.xp * 0.6) : c.xp;
    });
  } else {
    allCompetitors.forEach(c => c.displayXP = c.xp);
  }

  allCompetitors.sort((a, b) => b.displayXP - a.displayXP);
  allCompetitors.forEach((c, index) => { c.rank = index + 1; });

  return allCompetitors;
}

function renderLeaderboard() {
  const leaderboard = getLeaderboardData();
  const listEl = document.getElementById('leaderboard-list');
  const userRankEl = document.getElementById('user-rank');
  const xpNeededEl = document.getElementById('xp-needed');
  const totalCompetitorsEl = document.getElementById('total-competitors');

  if (!listEl) return;

  const user = leaderboard.find(c => !c.isFake);

  if (user) {
    userRankEl.textContent = `#${user.rank}`;
    totalCompetitorsEl.textContent = leaderboard.length;

    if (user.rank > 10) {
      const top10XP = leaderboard[9].displayXP;
      const needed = top10XP - user.displayXP;
      xpNeededEl.textContent = `${needed.toLocaleString()} XP`;
    } else {
      xpNeededEl.textContent = "✓ Top 10!";
    }
  }

  const displayList = user.rank <= 20 ? leaderboard.slice(0, 20) : [...leaderboard.slice(0, 19), user];

  listEl.innerHTML = displayList.map(c => {
    const isCurrentUser = !c.isFake;
    const rankClass = c.rank === 1 ? 'top-1' : c.rank <= 3 ? 'top-3' : '';
    const trendIcon = c.trend === 'up' ? '↑' : c.trend === 'down' ? '↓' : '−';
    const trendClass = c.trend === 'up' ? 'up' : c.trend === 'down' ? 'down' : '';

    return `
      <div class="lb-item ${isCurrentUser ? 'current-user' : ''}">
        <div class="lb-rank ${rankClass}">${c.rank}</div>
        <div class="lb-avatar">${c.avatar}</div>
        <div class="lb-info">
          <div class="lb-name">${c.name} ${isCurrentUser ? '(You)' : ''}</div>
          <div class="lb-level">Level ${c.level} • ${c.streak} day streak</div>
        </div>
        <div class="lb-stats">
          <div class="lb-streak">🔥 ${c.streak}</div>
          <div class="lb-trend ${trendClass}">${trendIcon}</div>
          <div class="lb-xp">${c.displayXP.toLocaleString()} XP</div>
        </div>
      </div>
    `;
  }).join('');
}

function setLeaderboardPeriod(period, btn) {
  currentLeaderboardPeriod = period;
  document.querySelectorAll('.lb-filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderLeaderboard();
}

function refreshLeaderboard() {
  fakeCompetitors = [];
  renderLeaderboard();
  showToast('🏆 Leaderboard refreshed!');
}

// ── RENDER ROUTER ─────────────────────────────────────
function renderAll() {
  const dates = getWeekDates(weekOffset);
  updateWeekLabel(dates);
  updateStreakWidget();
  renderXPWidget();

  if (activeTab === 'tracker') {
    renderTracker(dates);
    if (typeof renderTargetOffers === 'function') renderTargetOffers();
  }
  if (activeTab === 'tasks')        renderTasks(dates);
  if (activeTab === 'timetable')    renderTimeTable();
  if (activeTab === 'calendar')     renderCalendar();
  if (activeTab === 'stats')        renderStats(dates);
  if (activeTab === 'achievements') renderAchievements();
  if (activeTab === 'leaderboard')  renderLeaderboard();
  if (activeTab === 'settings')     renderSettings();
  if (typeof evaluateTargetOffers === 'function') evaluateTargetOffers();
  if (typeof checkMorning6Requirement === 'function') checkMorning6Requirement();
  if (typeof syncAndroidWidget === 'function') syncAndroidWidget();
  checkAndNotifyHabitsCompletion();
}

function updateWeekLabel(dates) {
  const label = weekOffset === 0 ? 'This Week'
    : weekOffset === -1 ? 'Last Week'
    : weekOffset === 1  ? 'Next Week'
    : `${weekOffset > 0 ? '+' : ''}${weekOffset}w`;

  document.getElementById('week-range').textContent =
    `${fmtShort(dates[0])} – ${fmtShort(dates[6])} · ${label}`;
}

function updateStreakWidget() {
  const { streak } = calcStreak();
  document.getElementById('streak-num').textContent = streak;
}

function setQuote() {
  const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  document.getElementById('quote-ticker').textContent = `"${q}"`;
}

// ── TRACKER TAB ───────────────────────────────────────
function renderTracker(dates) {
  renderScoreStrip(dates);
  renderHabitTable(dates);
}

function renderScoreStrip(dates) {
  const ws = weekStats(dates);
  const pctColor = ws.pct >= 70 ? 'var(--green)' : ws.pct >= 40 ? 'var(--amber)' : 'var(--red)';
  document.getElementById('score-strip').innerHTML = `
    <div class="score-card green-card"><div class="val">${ws.tg}</div><div class="lbl">✓ COMPLETED</div><div class="sub">Green cells this week</div></div>
    <div class="score-card amber-card"><div class="val">${ws.ta}</div><div class="lbl">~ PARTIAL</div><div class="sub">Half-point cells</div></div>
    <div class="score-card red-card"><div class="val">${ws.tr}</div><div class="lbl">✗ SKIPPED</div><div class="sub">Missed this week</div></div>
    <div class="score-card pct-card"><div class="val" style="color:${pctColor}">${ws.pct}%</div><div class="lbl">WEEK SCORE</div><div class="sub">Earned / possible pts</div></div>
  `;
}

function renderHabitTable(dates) {
  const ds = dates.map(d => dayStats(d));

  let head = `<thead><tr>
    <th class="habit-name-th">HABIT / POINTS</th>
    ${dates.map((d, i) => {
      const pct = ds[i].pct;
      const col = pct >= 70 ? 'var(--green)' : pct >= 40 ? 'var(--amber)' : pct > 0 ? 'var(--red)' : 'var(--text3)';
      const today = isToday(d);
      return `<th class="day-th ${today ? 'today-col' : ''}">
        <div class="day-th-inner">
          ${today ? '<span class="today-dot"></span>' : ''}
          <span class="day-name-lbl">${DAY_NAMES[d.getDay()]}</span>
          <span class="day-date-lbl">${fmtShort(d)}</span>
          <span class="day-pct-lbl" style="color:${col}">${pct}%</span>
          <div class="pct-bar-wrap"><div class="pct-bar-fill" style="width:${pct}%;background:${col}"></div></div>
        </div>
      </th>`;
    }).join('')}
  </tr></thead>`;

  let body = '<tbody>';
  habits.forEach(h => {
    body += `<tr>
      <td class="name-cell">
        <div class="habit-name-text">${h.name}</div>
        <div class="habit-pts-badge">◈ ${h.pts} pts</div>
      </td>
      ${dates.map(d => {
        const s = getStatus(h.id, d);
        const cls = `cell-${s}`;
        const icon = STATUS_ICONS[s];
        const today = isToday(d);
        const key = `${isoDate(d)}_${h.id}`;
        const hasNote = cellNotes[key] ? 'has-note' : '';
        const readonlyClass = today ? '' : 'readonly';
        const onclickHandler = today
          ? `cycleStatus(${h.id},'${isoDate(d)}'); addRipple(event, this)`
          : `showToast('⚠️ Only TODAY editable!')`;
        const oncontextHandler = today
          ? `event.preventDefault(); openCellNote(${h.id},'${isoDate(d)}')`
          : `event.preventDefault(); showToast('⚠️ Only TODAY editable!')`;

        return `<td class="${today ? 'today-cell' : ''}">
          <button class="cell-btn ${cls} ${hasNote} ${readonlyClass}"
            onclick="${onclickHandler}"
            oncontextmenu="${oncontextHandler}"
            title="${h.name} · ${fmtShort(d)} · ${s}${cellNotes[key] ? '\n📝 ' + cellNotes[key] : ''}${!today ? '\n🔒 Locked (Only TODAY editable)' : ''}"
            aria-label="${h.name} ${fmtShort(d)}: ${s}">${icon}</button>
        </td>`;
      }).join('')}
    </tr>`;
  });
  body += '</tbody>';

  document.getElementById('habit-table').innerHTML = head + body;
}

function addRipple(e, btn) {
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
  ripple.style.top  = (e.clientY - rect.top - size/2) + 'px';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

// ── TASKS TAB (5 Tasks + 1 Today Target = 6 + 5 Compulsory Habits) ─────────
function renderTasks(dates) {
  renderTasksGrid(dates);
  renderNotesGrid(dates);
}

function getTasksForDay(dk) {
  let arr = taskData[dk];
  if (!Array.isArray(arr)) {
    arr = [];
  }
  while (arr.length < 6) {
    arr.push({ text: '', done: false });
  }
  return arr;
}

function getCore5DayDone(dk) {
  const arr = core5Progress[dk];
  if (!Array.isArray(arr) || arr.length < 5) {
    return [false, false, false, false, false];
  }
  return arr.slice(0, 5);
}

function renderTasksGrid(dates) {
  const fixedHabits = Array.isArray(core5Habits) && core5Habits.length === 5 ? core5Habits : DEFAULT_CORE5_HABITS;
  document.getElementById('tasks-week-grid').innerHTML = dates.map(d => {
    const dk = isoDate(d);
    const dayItems = getTasksForDay(dk);
    const typedCount = dayItems.slice(0, 6).filter(t => t.text && t.text.trim().length > 0).length;
    const doneCount = dayItems.slice(0, 6).filter(t => t.done).length;
    const today = isToday(d);
    const coreDoneArr = getCore5DayDone(dk);

    const tasks5Html = dayItems.slice(0, 5).map((t, j) => `<div class="task-item">
      <input type="checkbox" class="task-cb" ${t.done ? 'checked' : ''}
        onchange="${today ? `toggleTask('${dk}',${j},this.checked)` : 'this.checked=!this.checked; showToast(\'⚠️ Only TODAY editable!\')'}"
        ${!today ? 'disabled' : ''}>
      <input class="task-text ${t.done ? 'done-text' : ''}"
        value="${escapeHtml(t.text || '')}"
        placeholder="Task ${j+1} (required)..."
        oninput="${today ? `updateTaskText('${dk}',${j},this.value)` : 'showToast(\'⚠️ Only TODAY editable!\')'}"
        ${!today ? 'readonly' : ''}>
    </div>`).join('');

    const targetItem = dayItems[5];
    const targetHtml = `<div class="today-target-item">
      <div class="today-target-label">
        <span>🎯 TODAY TARGET (#6 Compulsory)</span>
        <span style="font-size:9px;opacity:0.85">${targetItem.text && targetItem.text.trim() ? '✓ Entered' : 'Required'}</span>
      </div>
      <div class="task-item" style="margin-bottom:0">
        <input type="checkbox" class="task-cb" ${targetItem.done ? 'checked' : ''}
          onchange="${today ? `toggleTask('${dk}',5,this.checked)` : 'this.checked=!this.checked; showToast(\'⚠️ Only TODAY editable!\')'}"
          ${!today ? 'disabled' : ''}>
        <input class="task-text ${targetItem.done ? 'done-text' : ''}"
          value="${escapeHtml(targetItem.text || '')}"
          placeholder="Enter Today Main Target..."
          oninput="${today ? `updateTaskText('${dk}',5,this.value)` : 'showToast(\'⚠️ Only TODAY editable!\')'}"
          ${!today ? 'readonly' : ''}>
      </div>
    </div>`;

    const core5DoneCount = coreDoneArr.filter(Boolean).length;
    const core5Html = `<div class="core5-habits-box">
      <div class="core5-header">
        <span>🔒 5 Default Daily Habits (${core5DoneCount}/5)</span>
        ${today ? `<button type="button" class="core5-edit-link" onclick="openCore5HabitsModal()">⚙️ Settings</button>` : ''}
      </div>
      ${fixedHabits.map((hName, hIdx) => `<div class="core5-row ${coreDoneArr[hIdx] ? 'done' : ''}">
        <input type="checkbox" class="task-cb" ${coreDoneArr[hIdx] ? 'checked' : ''}
          onchange="${today ? `toggleCore5Habit('${dk}',${hIdx},this.checked)` : 'this.checked=!this.checked; showToast(\'⚠️ Only TODAY editable!\')'}"
          ${!today ? 'disabled' : ''}>
        <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${hIdx + 1}. ${escapeHtml(hName)}</span>
      </div>`).join('')}
    </div>`;

    return `<div class="task-day-card ${today ? 'today-card' : 'past-card'}">
      <div class="task-day-header ${today ? 'today-hdr' : ''}">
        <span>${DAY_NAMES[d.getDay()]} ${fmtShort(d)}</span>
        <span class="task-done-count" id="task-typed-count-${dk}">Typed ${typedCount}/6 · ✓${doneCount} ${!today ? '🔒' : ''}</span>
      </div>
      ${tasks5Html}
      ${targetHtml}
      ${core5Html}
    </div>`;
  }).join('');
}

function renderNotesGrid(dates) {
  document.getElementById('notes-grid').innerHTML = dates.map(d => {
    const dk = isoDate(d);
    const today = isToday(d);

    return `<div class="note-wrap">
      <div class="note-day-lbl">${DAY_NAMES[d.getDay()]} ${!today ? '🔒' : ''}</div>
      <textarea class="note-textarea" rows="4" placeholder="${today ? 'Daily notes...' : 'Locked (Only TODAY editable)'}"
        oninput="${today ? `updateNote('${dk}',this.value)` : 'showToast(\'⚠️ Only TODAY editable!\')'}"
        ${!today ? 'readonly' : ''}>${noteData[dk] || ''}</textarea>
    </div>`;
  }).join('');
}

function toggleTask(dk, j, checked) {
  if (!isToday(dk)) { showToast('⚠️ Only TODAY editable!'); return; }
  taskData[dk] = getTasksForDay(dk);
  taskData[dk][j].done = checked;
  save('ddt_tasks', taskData);
  evaluateTargetOffers();
  syncAndroidWidget();
  renderTasks(getWeekDates(weekOffset));
}

let lastMorningCompleteState = false;
function updateTaskText(dk, j, val) {
  if (!isToday(dk)) { showToast('⚠️ Only TODAY editable!'); return; }
  taskData[dk] = getTasksForDay(dk);
  taskData[dk][j].text = val;
  save('ddt_tasks', taskData);

  const dayItems = taskData[dk];
  const typedCount = dayItems.slice(0, 6).filter(t => t.text && t.text.trim().length > 0).length;
  const doneCount = dayItems.slice(0, 6).filter(t => t.done).length;
  const badge = document.getElementById(`task-typed-count-${dk}`);
  if (badge) {
    badge.textContent = `Typed ${typedCount}/6 · ✓${doneCount}`;
  }

  checkMorning6Requirement(true);
  evaluateTargetOffers();
  syncAndroidWidget();
}

function toggleCore5Habit(dk, idx, checked) {
  if (!isToday(dk)) { showToast('⚠️ Only TODAY editable!'); return; }
  const cur = getCore5DayDone(dk);
  cur[idx] = checked;
  core5Progress[dk] = cur;
  save('ddt_core5_progress', core5Progress);
  renderTasks(getWeekDates(weekOffset));
  evaluateTargetOffers();
  syncAndroidWidget();
}

function checkMorning6Requirement(showCelebrationToast = false) {
  const todayDk = isoDate(new Date());
  const items = getTasksForDay(todayDk);
  const all6Typed = items.slice(0, 6).every(t => t.text && t.text.trim().length > 0);
  const core5AllFilled = Array.isArray(core5Habits) && core5Habits.length === 5 && core5Habits.every(h => h && h.trim().length > 0);
  const fullComplete = all6Typed && core5AllFilled;
  const targetText = (items[5] && items[5].text) ? items[5].text.trim() : '';

  if (window.AndroidBridge && typeof window.AndroidBridge.updateMorningTasksEntered === 'function') {
    window.AndroidBridge.updateMorningTasksEntered(fullComplete, targetText);
  }

  if (fullComplete && !lastMorningCompleteState && showCelebrationToast) {
    lastMorningCompleteState = true;
    showToast('✅ All 5 Tasks + Today Target (6/6) saved! Today 9 AM Alarm OFF!');
    if (typeof triggerConfetti === 'function') triggerConfetti();
  } else if (!fullComplete) {
    lastMorningCompleteState = false;
  }
  return fullComplete;
}

function updateNote(dk, val) {
  if (!isToday(dk)) { showToast('⚠️ Only TODAY editable!'); return; }
  noteData[dk] = val;
  save('ddt_notes', noteData);
}

// ─ STATS TAB ─────────────────────────────────────────
function renderStats(dates) {
  renderStatsTopCards(dates);
  renderAIInsights();
  renderPatterns();
  renderLineChart();
  renderDoughnutChart(dates);
  renderBarChart();
  renderHeatmap();
}

function renderStatsTopCards(dates) {
  const ws = weekStats(dates);
  const { streak, max } = calcStreak();
  const xp = calculateXP();

  document.getElementById('stats-top-cards').innerHTML = `
    <div class="stat-card"><div class="stat-val" style="color:var(--amber)">${streak}</div><div class="stat-lbl">Current Streak</div><div class="stat-sub">days ≥50% score</div></div>
    <div class="stat-card"><div class="stat-val" style="color:var(--accent2)">${max}</div><div class="stat-lbl">Best Streak</div><div class="stat-sub">all time</div></div>
    <div class="stat-card"><div class="stat-val" style="color:var(--green)">${ws.pct}%</div><div class="stat-lbl">This Week Score</div><div class="stat-sub">earned / possible</div></div>
    <div class="stat-card"><div class="stat-val" style="color:var(--text)">${xp}</div><div class="stat-lbl">Total XP</div><div class="stat-sub">${unlockedBadges.length}/${BADGES.length} badges</div></div>
  `;
}

function destroyChart(id) {
  if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; }
}

function renderLineChart() {
  destroyChart('line');
  const labels = [], pcts = [];
  for (let w = 7; w >= 0; w--) {
    const dates = getWeekDates(-w);
    labels.push(fmtShort(dates[0]));
    pcts.push(weekStats(dates).pct);
  }

  const ctx = document.getElementById('line-chart');
  if (!ctx) return;

  chartInstances['line'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data: pcts,
        borderColor: '#6e56ff',
        backgroundColor: 'rgba(110,86,255,0.12)',
        borderWidth: 2.5,
        pointBackgroundColor: '#6e56ff',
        pointRadius: 4,
        tension: 0.38,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => `${ctx.raw}%` } }
      },
      scales: {
        y: { min: 0, max: 100, ticks: { color: '#5a5a7a', callback: v => v + '%' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        x: { ticks: { color: '#5a5a7a', font: { size: 10 } }, grid: { display: false } }
      }
    }
  });
}

function renderDoughnutChart(dates) {
  destroyChart('doughnut');
  const ws = weekStats(dates);
  const ctx = document.getElementById('doughnut-chart');
  if (!ctx) return;

  const total = ws.tg + ws.ta + ws.tr;
  if (total === 0) return;

  chartInstances['doughnut'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Green', 'Amber', 'Red'],
      datasets: [{
        data: [ws.tg, ws.ta, ws.tr],
        backgroundColor: ['rgba(5,245,142,0.75)', 'rgba(255,190,61,0.75)', 'rgba(255,77,106,0.75)'],
        borderColor: ['#05f58e', '#ffbe3d', '#ff4d6a'],
        borderWidth: 1.5
      }]
    },
    options: {
      responsive: true,
      cutout: '65%',
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { color: '#9090b0', font: { size: 11 }, padding: 12, boxWidth: 10 }
        }
      }
    }
  });
}

function renderBarChart() {
  destroyChart('bar');
  const today = new Date();
  const pcts = habits.map(h => {
    let g = 0, tot = 0;
    for (let i = 0; i < 30; i++) {
      const d = new Date(today); d.setDate(today.getDate() - i);
      const s = getStatus(h.id, d);
      tot++;
      if (s === 'green') g++;
      else if (s === 'amber') g += 0.5;
    }
    return Math.round(g / tot * 100);
  });

  const ctx = document.getElementById('bar-chart');
  if (!ctx) return;

  chartInstances['bar'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: habits.map(h => h.name.length > 20 ? h.name.slice(0, 20) + '…' : h.name),
      datasets: [{
        data: pcts,
        backgroundColor: pcts.map(p => p >= 70 ? 'rgba(5,245,142,0.65)' : p >= 40 ? 'rgba(255,190,61,0.65)' : 'rgba(255,77,106,0.65)'),
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => `${ctx.raw}%` } }
      },
      scales: {
        y: { min: 0, max: 100, ticks: { color: '#5a5a7a', callback: v => v + '%' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        x: { ticks: { color: '#5a5a7a', font: { size: 10 }, maxRotation: 28 }, grid: { display: false } }
      }
    }
  });
}

function renderHeatmap() {
  const today = new Date();
  const days = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today); d.setDate(today.getDate() - i);
    days.push({ date: d, pct: dayStats(d).pct });
  }

  const rows = [];
  for (let r = 0; r < Math.ceil(days.length / 7); r++) {
    rows.push(days.slice(r * 7, r * 7 + 7));
  }

  const getColor = pct =>
    pct >= 80 ? 'var(--green)' :
    pct >= 55 ? 'rgba(5,245,142,0.45)' :
    pct >= 30 ? 'var(--amber)' :
    pct > 0  ? 'rgba(255,77,106,0.55)' :
    'rgba(255,255,255,0.05)';

  const html = `<div class="heatmap-grid">
    ${rows.map(row => `<div class="heatmap-row-wrap">
      <span class="heatmap-week-lbl">${fmtShort(row[0].date)}</span>
      ${row.map(cell => `<div class="heatmap-cell" style="background:${getColor(cell.pct)}" title="${fmtShort(cell.date)} — ${cell.pct}%"></div>`).join('')}
    </div>`).join('')}
  </div>
  <div class="heatmap-legend">
    <span><span class="hl-dot" style="background:var(--green)"></span>80%+</span>
    <span><span class="hl-dot" style="background:rgba(5,245,142,0.45)"></span>55–79%</span>
    <span><span class="hl-dot" style="background:var(--amber)"></span>30–54%</span>
    <span><span class="hl-dot" style="background:rgba(255,77,106,0.55)"></span>1–29%</span>
    <span><span class="hl-dot" style="background:rgba(255,255,255,0.05)"></span>No data</span>
  </div>`;

  document.getElementById('heatmap-container').innerHTML = html;
}

// ── AI COACH ─────────────────────────────────────────
function generateAIInsights() {
  const insights = [];
  const today = new Date();

  habits.forEach(h => {
    const weeks = [0, 0, 0];
    for (let w = 0; w < 3; w++) {
      let g = 0, tot = 0;
      for (let d = 0; d < 7; d++) {
        const date = new Date(today);
        date.setDate(today.getDate() - (w * 7 + d));
        const s = getStatus(h.id, date);
        tot++;
        if (s === 'green') g++;
        else if (s === 'amber') g += 0.5;
      }
      weeks[w] = tot > 0 ? Math.round(g / tot * 100) : -1;
    }

    if (weeks[0] >= 0 && weeks[2] >= 0) {
      const drop = weeks[2] - weeks[0];
      if (drop >= 30 && weeks[0] < 50) {
        insights.push({
          priority: 'high', icon: '📉',
          title: `${h.name} is declining`,
          desc: `Dropped from ${weeks[2]}% → ${weeks[0]}% in 3 weeks.`,
          tip: `💡 Try the "2-minute rule" — commit to just 2 minutes daily.`
        });
      } else if (drop <= -30 && weeks[0] >= 70) {
        insights.push({
          priority: 'low', icon: '📈',
          title: `${h.name} is improving!`,
          desc: `Rose from ${weeks[2]}% → ${weeks[0]}% — great momentum!`,
          tip: `💡 Consistency beats intensity. Keep the streak going.`
        });
      }
    }

    if (weeks[0] === 0 && weeks[1] === 0 && weeks[2] === 0) {
      insights.push({
        priority: 'high', icon: '⚠️',
        title: `${h.name} untouched for 3 weeks`,
        desc: `You haven't tracked this habit in 21 days.`,
        tip: `💡 Consider removing it OR break it into a smaller version.`
      });
    }
  });

  const { streak, max } = calcStreak();
  if (streak >= 3 && streak < 7) {
    insights.push({
      priority: 'med', icon: '🚀',
      title: `Building momentum: ${streak} days`,
      desc: `You're on a roll! 4 more days unlocks "Week Warrior".`,
      tip: `💡 Even partial (amber) counts toward your streak.`
    });
  } else if (streak >= 7 && streak < 14) {
    insights.push({
      priority: 'low', icon: '⚡',
      title: `${streak}-day streak — you're disciplined!`,
      desc: `Keep going — 14 days unlocks "Fortnight Force".`,
      tip: `💡 21 days forms a habit. You're 1/3 there!`
    });
  }

  const thisWeek = weekStats(getWeekDates(0));
  const lastWeek = weekStats(getWeekDates(-1));
  if (lastWeek.pct > 0 && thisWeek.pct > 0) {
    const diff = thisWeek.pct - lastWeek.pct;
    if (diff >= 15) {
      insights.push({
        priority: 'low', icon: '',
        title: `This week is ${diff}% better than last!`,
        desc: `${lastWeek.pct}% → ${thisWeek.pct}%. You're leveling up.`,
        tip: `💡 Identify what changed — better sleep? Earlier start?`
      });
    } else if (diff <= -15) {
      insights.push({
        priority: 'med', icon: '⚠️',
        title: `This week is ${Math.abs(diff)}% worse than last`,
        desc: `${lastWeek.pct}% → ${thisWeek.pct}%. Something shifted.`,
        tip: `💡 Check your journal notes — was there a trigger?`
      });
    }
  }

  const allKeys = Object.keys(cellData);
  const totalMarked = allKeys.filter(k => cellData[k] !== 'none').length;
  if (totalMarked >= 100) {
    const greenCount = allKeys.filter(k => cellData[k] === 'green').length;
    const overallPct = Math.round(greenCount / totalMarked * 100);
    if (overallPct >= 75) {
      insights.push({
        priority: 'low', icon: '',
        title: `You're a discipline master!`,
        desc: `${overallPct}% all-time green rate across ${totalMarked} cells.`,
        tip: `💡 Focus on quality — refine habits, raise the bar.`
      });
    } else if (overallPct < 40) {
      insights.push({
        priority: 'high', icon: '🎯',
        title: `Overall consistency needs work`,
        desc: `${overallPct}% all-time green rate. Let's rebuild.`,
        tip: `💡 Pick just ONE habit to focus on this week.`
      });
    }
  }

  const order = { high: 0, med: 1, low: 2, info: 3 };
  insights.sort((a, b) => order[a.priority] - order[b.priority]);
  return insights.slice(0, 8);
}

function renderAIInsights() {
  const insights = generateAIInsights();
  const grid = document.getElementById('ai-grid');

  if (insights.length === 0) {
    grid.innerHTML = `<div class="ai-card priority-info"><div class="ai-icon">🤖</div><div class="ai-body"><div class="ai-title">AI Coach needs more data</div><div class="ai-desc">Track at least 2 weeks to unlock personalized coaching.</div></div></div>`;
    return;
  }

  grid.innerHTML = insights.map(ins => `<div class="ai-card priority-${ins.priority}">
    <div class="ai-icon">${ins.icon}</div>
    <div class="ai-body">
      <div class="ai-title">
        ${ins.title}
        ${ins.priority === 'high' ? '<span class="ai-priority-tag high">URGENT</span>' : ''}
        ${ins.priority === 'med' ? '<span class="ai-priority-tag med">NOTICE</span>' : ''}
      </div>
      <div class="ai-desc">${ins.desc}</div>
      ${ins.tip ? `<div class="ai-tip">${ins.tip}</div>` : ''}
    </div>
  </div>`).join('');
}

// ── PATTERN DETECTION ─────────────────────────────────
function detectPatterns() {
  const insights = [];
  const today = new Date();
  const dowStats = Array.from({ length: 7 }, () => ({ total: 0, count: 0 }));

  for (let i = 0; i < 30; i++) {
    const d = new Date(today); d.setDate(today.getDate() - i);
    const pct = dayStats(d).pct;
    const dow = d.getDay();
    dowStats[dow].total += pct;
    dowStats[dow].count++;
  }

  const dowAvg = dowStats.map((s, i) => ({
    dow: i, avg: s.count > 0 ? Math.round(s.total / s.count) : 0
  })).filter(d => d.avg > 0);

  if (dowAvg.length >= 3) {
    const best = dowAvg.reduce((a, b) => a.avg > b.avg ? a : b);
    const worst = dowAvg.reduce((a, b) => a.avg < b.avg ? a : b);
    if (best.avg - worst.avg >= 20) {
      insights.push({ type: 'info', icon: '📊', title: `Your best day is ${DAY_FULL[best.dow]}`, desc: `You average ${best.avg}% on ${DAY_FULL[best.dow]}s.` });
      insights.push({ type: worst.avg < 40 ? 'bad' : 'warn', icon: worst.avg < 40 ? '⚠️' : '💡', title: `You tend to skip ${DAY_FULL[worst.dow]}s`, desc: `Your ${DAY_FULL[worst.dow]} average is only ${worst.avg}%.` });
    }
  }

  const habitStats = habits.map(h => {
    let g = 0, tot = 0;
    for (let i = 0; i < 30; i++) {
      const d = new Date(today); d.setDate(today.getDate() - i);
      const s = getStatus(h.id, d);
      tot++;
      if (s === 'green') g++;
      else if (s === 'amber') g += 0.5;
    }
    return { habit: h, pct: tot > 0 ? Math.round(g / tot * 100) : 0 };
  }).filter(h => h.pct > 0);

  if (habitStats.length >= 2) {
    const bestH = habitStats.reduce((a, b) => a.pct > b.pct ? a : b);
    const worstH = habitStats.reduce((a, b) => a.pct < b.pct ? a : b);
    if (bestH.pct >= 60) insights.push({ type: 'good', icon: '⭐', title: `Strong habit: ${bestH.habit.name}`, desc: `${bestH.pct}% completion — keep it up!` });
    if (worstH.pct < 50 && worstH.pct < bestH.pct - 20) insights.push({ type: 'warn', icon: '', title: `Struggling with: ${worstH.habit.name}`, desc: `Only ${worstH.pct}% completion.` });
  }

  const { streak, max } = calcStreak();
  if (streak >= 7) insights.push({ type: 'good', icon: '🔥', title: `${streak}-day streak going strong!`, desc: `Best ever: ${max} days.` });
  else if (streak === 0 && max >= 3) insights.push({ type: 'warn', icon: '💪', title: 'Time to rebuild your streak', desc: `Your best was ${max} days.` });

  return insights.slice(0, 5);
}

function renderPatterns() {
  const insights = detectPatterns();
  const grid = document.getElementById('pattern-grid');

  if (insights.length === 0) {
    grid.innerHTML = `<div class="pattern-card"><div class="pattern-icon info">📊</div><div class="pattern-body"><div class="pattern-title">Not enough data yet</div><div class="pattern-desc">Track at least 7 days to see patterns.</div></div></div>`;
    return;
  }

  grid.innerHTML = insights.map(ins => `<div class="pattern-card">
    <div class="pattern-icon ${ins.type}">${ins.icon}</div>
    <div class="pattern-body">
      <div class="pattern-title">${ins.title}</div>
      <div class="pattern-desc">${ins.desc}</div>
    </div>
  </div>`).join('');
}

// ── WEEKLY REPORT ─────────────────────────────────────
function generateWeeklyReport(dates = null) {
  if (!dates) dates = getWeekDates(-1);
  const ws = weekStats(dates);
  const { streak, max } = calcStreak();
  const xp = calculateXP();
  const { current } = getLevelInfo(xp);
  const period = `${fmtLong(dates[0])} → ${fmtLong(dates[6])}`;

  const habitPerf = habits.map(h => {
    let g = 0, a = 0, r = 0;
    dates.forEach(d => {
      const s = getStatus(h.id, d);
      if (s === 'green') g++;
      else if (s === 'amber') a++;
      else if (s === 'red') r++;
    });
    const pct = Math.round((g + a * 0.5) / 7 * 100);
    return { name: h.name, g, a, r, pct };
  });

  const dayPcts = dates.map(d => ({ date: d, pct: dayStats(d).pct }));
  const bestDay = dayPcts.reduce((a, b) => a.pct > b.pct ? a : b);
  const worstDay = dayPcts.reduce((a, b) => a.pct < b.pct ? a : b);
  const sortedHabits = [...habitPerf].sort((a, b) => b.pct - a.pct);
  const bestHabit = sortedHabits[0];
  const worstHabit = sortedHabits[sortedHabits.length - 1];

  let md = `# 📊 Weekly Discipline Report\n**${period}**\n\n`;
  md += `## 🎯 Overview\n| Metric | Value |\n|---|---|\n`;
  md += `| Week Score | **${ws.pct}%** |\n| Green Cells | ${ws.tg} |\n| Amber Cells | ${ws.ta} |\n| Red Cells | ${ws.tr} |\n| Current Streak | 🔥 ${streak} days |\n| Best Streak | ${max} days |\n| Level | Lv.${current.lvl} ${current.name} |\n| Total XP | ${xp} |\n\n`;
  md += `##  Daily Breakdown\n`;
  dates.forEach(d => {
    const ds = dayStats(d);
    md += `- **${DAY_FULL[d.getDay()]}** ${fmtShort(d)}: ${ds.pct}% (${ds.g}✓ ${ds.a}~ ${ds.r}✗)\n`;
  });
  md += `\n## 🏆 Habit Performance\n`;
  habitPerf.forEach(h => {
    const bar = '█'.repeat(Math.round(h.pct / 10)) + '░'.repeat(10 - Math.round(h.pct / 10));
    md += `- **${h.name}** — ${h.pct}% [${bar}] (${h.g}✓ ${h.a}~ ${h.r}✗)\n`;
  });
  md += `\n## 💡 Highlights\n`;
  md += `- 🌟 **Best day:** ${DAY_FULL[bestDay.date.getDay()]} (${bestDay.pct}%)\n`;
  if (worstDay.pct > 0) md += `- 📉 **Toughest day:** ${DAY_FULL[worstDay.date.getDay()]} (${worstDay.pct}%)\n`;
  md += `-  **Top habit:** ${bestHabit.name} (${bestHabit.pct}%)\n`;
  if (worstHabit.pct < 100) md += `- 🎯 **Needs work:** ${worstHabit.name} (${worstHabit.pct}%)\n`;
  md += `\n## 🤖 AI Recommendation\n`;
  if (ws.pct >= 80) md += `Outstanding week! Elite level. Maintain momentum.\n`;
  else if (ws.pct >= 60) md += `Solid performance. Focus on your weakest habit.\n`;
  else if (ws.pct >= 40) md += `Progress being made. Try the "never miss twice" rule.\n`;
  else md += `Tough week — that's okay. Pick ONE habit to master.\n`;
  md += `\n---\n*Generated by Daily Discipline Tracker · ${fmtLong(new Date())}*\n`;

  return { md, period, ws, habitPerf, bestDay, worstDay, bestHabit, worstHabit, streak, max, xp, current };
}

function showWeeklyReport() {
  const report = generateWeeklyReport();
  currentReportText = report.md;
  document.getElementById('report-period').textContent = report.period;

  let html = `<h3> Overview</h3>`;
  html += `<div class="report-stat-row"><span class="report-stat-label">Week Score</span><span class="report-stat-value">${report.ws.pct}%</span></div>`;
  html += `<div class="report-stat-row"><span class="report-stat-label">Green / Amber / Red</span><span class="report-stat-value">${report.ws.tg} / ${report.ws.ta} / ${report.ws.tr}</span></div>`;
  html += `<div class="report-stat-row"><span class="report-stat-label">Current Streak</span><span class="report-stat-value">🔥 ${report.streak} days</span></div>`;
  html += `<div class="report-stat-row"><span class="report-stat-label">Level</span><span class="report-stat-value">Lv.${report.current.lvl} ${report.current.name}</span></div>`;
  html += `<div class="report-stat-row"><span class="report-stat-label">Total XP</span><span class="report-stat-value">${report.xp}</span></div>`;

  html += `<h3>🏆 Habit Performance</h3>`;
  report.habitPerf.forEach(h => {
    const color = h.pct >= 70 ? 'var(--green)' : h.pct >= 40 ? 'var(--amber)' : 'var(--red)';
    html += `<div class="report-habit-row">
      <div style="flex:1;font-size:12px;color:var(--text);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${h.name}">${h.name}</div>
      <div class="report-habit-bar"><div class="report-habit-fill" style="width:${h.pct}%;background:${color}"></div></div>
      <div class="report-habit-pct">${h.pct}%</div>
    </div>`;
  });

  html += `<h3>💡 Highlights</h3>`;
  html += `<div class="report-stat-row"><span class="report-stat-label">🌟 Best day</span><span class="report-stat-value">${DAY_FULL[report.bestDay.date.getDay()]} (${report.bestDay.pct}%)</span></div>`;
  if (report.worstDay.pct > 0) html += `<div class="report-stat-row"><span class="report-stat-label">📉 Toughest day</span><span class="report-stat-value">${DAY_FULL[report.worstDay.date.getDay()]} (${report.worstDay.pct}%)</span></div>`;
  html += `<div class="report-stat-row"><span class="report-stat-label">⭐ Top habit</span><span class="report-stat-value" style="font-size:10px">${report.bestHabit.name}</span></div>`;

  let rec = '';
  if (report.ws.pct >= 80) rec = `Outstanding week! Elite level. Maintain momentum.`;
  else if (report.ws.pct >= 60) rec = `Solid performance. Focus on your weakest habit.`;
  else if (report.ws.pct >= 40) rec = `Progress being made. Consistency over perfection.`;
  else rec = `Tough week — that's okay. Pick ONE habit to master.`;

  html += `<div class="report-insight-box"><strong>🤖 AI Coach:</strong> ${rec}</div>`;

  document.getElementById('report-content').innerHTML = html;
  document.getElementById('report-modal').classList.add('show');

  const weekKey = isoDate(getWeekDates(0)[0]);
  lastReportWeek = weekKey;
  save('ddt_lastreport', lastReportWeek);
}

function copyReport() {
  if (!currentReportText) return;
  navigator.clipboard.writeText(currentReportText).then(() => {
    showToast(' Report copied!');
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = currentReportText;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('📋 Report copied!');
  });
}

function downloadReport() {
  if (!currentReportText) return;
  const a = document.createElement('a');
  a.href = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(currentReportText);
  a.download = `weekly_report_${isoDate(new Date())}.md`;
  a.click();
  showToast('📥 Report downloaded');
}

// ── SOCIAL SHARE ──────────────────────────────────────
function openShareModal() {
  const { streak, max } = calcStreak();
  const xp = calculateXP();
  const { current } = getLevelInfo(xp);
  const ws = weekStats(getWeekDates(0));
  const allKeys = Object.keys(cellData);
  const greenCount = allKeys.filter(k => cellData[k] === 'green').length;

  document.getElementById('share-card-date').textContent = fmtLong(new Date());
  document.getElementById('share-card-stats').innerHTML = `
    <div class="share-stat">
      <div class="share-stat-val" style="color:#05f58e">${streak}</div>
      <div class="share-stat-lbl">Day Streak 🔥</div>
    </div>
    <div class="share-stat">
      <div class="share-stat-val" style="color:#ffbe3d">${ws.pct}%</div>
      <div class="share-stat-lbl">This Week</div>
    </div>
    <div class="share-stat">
      <div class="share-stat-val" style="color:#a08cff">Lv.${current.lvl}</div>
      <div class="share-stat-lbl">${current.name}</div>
    </div>
    <div class="share-stat">
      <div class="share-stat-val" style="color:#6e56ff">${ws.tg}</div>
      <div class="share-stat-lbl">Week Done ✓</div>
    </div>
  `;

  const nativeBtn = document.getElementById('native-share-btn');
  if (navigator.share) nativeBtn.style.display = 'flex';
  else nativeBtn.style.display = 'none';

  document.getElementById('share-modal').classList.add('show');
}

async function downloadShareImage() {
  const card = document.getElementById('share-card');
  showToast('🎨 Generating image...');
  try {
    const canvas = await html2canvas(card, {
      backgroundColor: '#0d0e1a',
      scale: 2,
      useCORS: true,
      logging: false
    });
    const link = document.createElement('a');
    link.download = `discipline_progress_${isoDate(new Date())}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('✅ Image downloaded!');
  } catch (err) {
    console.error(err);
    showToast('❌ Failed to generate image');
  }
}

async function nativeShare() {
  const card = document.getElementById('share-card');
  try {
    const canvas = await html2canvas(card, {
      backgroundColor: '#0d0e1a',
      scale: 2,
      useCORS: true,
      logging: false
    });
    canvas.toBlob(async (blob) => {
      const file = new File([blob], 'discipline_progress.png', { type: 'image/png' });
      try {
        await navigator.share({
          title: 'My Discipline Progress',
          text: `Check out my discipline streak! 🔥`,
          files: [file]
        });
        showToast('✅ Shared successfully!');
      } catch (err) {
        if (err.name !== 'AbortError') downloadShareImage();
      }
    }, 'image/png');
  } catch (err) {
    downloadShareImage();
  }
}

// ── CALENDAR VIEW ─────────────────────────────────────
function getCalendarMonth(offset = 0) {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const year = first.getFullYear();
  const month = first.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDow = first.getDay();
  const days = [];
  for (let i = 0; i < startDow; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(new Date(year, month, d));
  return { year, month, days, first };
}

function renderCalendar() {
  const { year, month, days, first } = getCalendarMonth(calendarMonthOffset);
  const monthLabel = first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  document.getElementById('calendar-month-label').textContent = monthLabel;

  const grid = document.getElementById('calendar-grid');
  grid.innerHTML = days.map(d => {
    if (!d) return `<div class="cal-day empty"></div>`;
    const stats = dayStats(d);
    const today = isToday(d);
    const pctColor = stats.pct >= 80 ? 'var(--green)'
      : stats.pct >= 55 ? 'rgba(5,245,142,0.7)'
      : stats.pct >= 40 ? 'var(--amber)'
      : stats.pct > 0   ? 'var(--red)'
      : 'var(--text3)';

    const dots = habits.map(h => {
      const s = getStatus(h.id, d);
      return `<span class="cal-habit-dot ${s}"></span>`;
    }).join('');

    return `<div class="cal-day ${today ? 'today' : ''}" onclick="showCalendarDay('${isoDate(d)}')">
      <div class="cal-day-num">${d.getDate()}</div>
      <div class="cal-day-dots">${dots}</div>
      <div class="cal-day-pct" style="color:${pctColor}">${stats.pct > 0 ? stats.pct + '%' : '—'}</div>
    </div>`;
  }).join('');

  document.getElementById('calendar-day-detail').innerHTML =
    `<div style="color:var(--text3);font-style:italic">Click any day to see detailed breakdown</div>`;
}

function showCalendarDay(dateStr) {
  const d = new Date(dateStr);
  const stats = dayStats(d);
  const detail = document.getElementById('calendar-day-detail');

  let html = `<div class="cal-detail-title">${DAY_FULL[d.getDay()]}, ${d.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })} · ${stats.pct}%</div>`;

  habits.forEach(h => {
    const s = getStatus(h.id, d);
    html += `<div class="cal-detail-row">
      <div class="cal-detail-status ${s}">${STATUS_ICONS[s]}</div>
      <div style="flex:1;font-size:12px;color:var(--text)">${h.name}</div>
      <div style="font-family:var(--font-mono);font-size:11px;color:var(--accent2)">◈ ${h.pts} pts</div>
    </div>`;
  });

  detail.innerHTML = html;
}

function changeMonth(dir) { calendarMonthOffset += dir; renderCalendar(); }
function goCalendarToday() { calendarMonthOffset = 0; renderCalendar(); }

// ── SETTINGS TAB ──────────────────────────────────────
function renderSettings() {
  const list = document.getElementById('habits-edit-list');
  list.innerHTML = habits.map((h, i) => `<div class="habit-edit-row">
    <input class="s-input" style="flex:1;min-width:100px" value="${h.name}" oninput="updateHabitField(${i},'name',this.value)">
    <input class="s-input pts-input" type="number" value="${h.pts}" min="1" max="10" oninput="updateHabitField(${i},'pts',+this.value)">
    <button class="s-btn danger icon-btn" onclick="deleteHabit(${i})" title="Delete">
      <i class="fa-solid fa-trash"></i>
    </button>
  </div>`).join('');

  const xp = calculateXP();
  document.getElementById('data-info').innerHTML =
    `Total XP: ${xp} · Level: Lv.${getLevelInfo(xp).current.lvl}<br>
     Badges unlocked: ${unlockedBadges.length}/${BADGES.length}<br>
     Total cells tracked: ${Object.keys(cellData).length}<br>
     Cell notes: ${Object.keys(cellNotes).length}<br>
     Task entries: ${Object.keys(taskData).length} days`;

  loadAlarmSettings();
  if (typeof renderSettingsCore5Preview === 'function') renderSettingsCore5Preview();
  if (typeof loadGeminiAndHalfHourSettings === 'function') loadGeminiAndHalfHourSettings();
}

function updateHabitField(i, field, val) {
  habits[i][field] = val;
  save('ddt_habits', habits);
}

function deleteHabit(i) {
  if (habits.length <= 1) return alert('Keep at least 1 habit.');
  if (!confirm(`Delete "${habits[i].name}"?`)) return;
  habits.splice(i, 1);
  save('ddt_habits', habits);
  renderAll();
}

function addHabit() {
  const name = document.getElementById('new-habit-name').value.trim();
  const pts  = parseInt(document.getElementById('new-habit-pts').value) || 3;
  if (!name) return;
  habits.push({ id: Date.now(), name, pts });
  save('ddt_habits', habits);
  document.getElementById('new-habit-name').value = '';
  renderAll();
}

// ── CSV EXPORT/IMPORT ─────────────────────────────────
function buildCSV(dates) {
  const cols = dates.map(d => `${DAY_NAMES[d.getDay()]} ${fmtShort(d)}`);
  let csv = 'Habit,Points,' + cols.join(',') + '\n';

  habits.forEach(h => {
    const row = dates.map(d => getStatus(h.id, d));
    csv += `"${h.name}",${h.pts},${row.join(',')}\n`;
  });

  csv += '\n';
  csv += 'Day Score %,,' + dates.map(d => dayStats(d).pct + '%').join(',') + '\n';
  csv += 'Green,,' + dates.map(d => dayStats(d).g).join(',') + '\n';
  csv += 'Amber,,' + dates.map(d => dayStats(d).a).join(',') + '\n';
  csv += 'Red,,' + dates.map(d => dayStats(d).r).join(',') + '\n';

  return csv;
}

function exportCSV() {
  const dates = getWeekDates(weekOffset);
  downloadCSV(buildCSV(dates), `discipline_week_${isoDate(dates[0])}.csv`);
  showToast('📥 Week exported');
}

function exportAllCSV() {
  const keys = Object.keys(cellData);
  if (!keys.length) return alert('No data to export.');

  let allCSV = 'DAILY DISCIPLINE TRACKER — ALL DATA\n\n';
  for (let w = 11; w >= 0; w--) {
    const dates = getWeekDates(-w);
    allCSV += `Week of ${fmtShort(dates[0])}\n`;
    allCSV += buildCSV(dates);
    allCSV += '\n';
  }

  downloadCSV(allCSV, `discipline_all_${isoDate(new Date())}.csv`);
  showToast('📥 All data exported');
}

function downloadCSV(content, filename) {
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(content);
  a.download = filename;
  a.click();
}

function importCSV(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    try {
      const text = e.target.result;
      const lines = text.split('\n').filter(l => l.trim());
      if (lines.length < 2) throw new Error('Empty CSV');

      const header = lines[0].split(',');
      const dateCols = [];
      for (let i = 2; i < header.length; i++) {
        const match = header[i].match(/(\d{2})\s+(\w{3})/);
        if (match) {
          const d = new Date(`${match[2]} ${match[1]} ${new Date().getFullYear()}`);
          if (!isNaN(d)) dateCols.push({ idx: i, date: isoDate(d) });
        }
      }

      if (!dateCols.length) throw new Error('No valid date columns found');

      let imported = 0;
      for (let i = 1; i < lines.length; i++) {
        const row = lines[i].split(',');
        if (row.length < 3) continue;
        const name = row[0].replace(/^"|"$/g, '');
        const habit = habits.find(h => h.name.toLowerCase() === name.toLowerCase());
        if (!habit) continue;

        dateCols.forEach(col => {
          const cellStatus = row[col.idx];
          if (['green','amber','red','none'].includes(cellStatus)) {
            cellData[`${col.date}_${habit.id}`] = cellStatus;
            imported++;
          }
        });
      }

      save('ddt_data', cellData);
      renderAll();
      checkProgression();
      showToast(`✅ Imported ${imported} cells from CSV`);
    } catch (err) {
      alert(' Import failed: ' + err.message);
    }
    event.target.value = '';
  };

  reader.readAsText(file);
}

// ── DATA ACTIONS ──────────────────────────────────────
function resetWeek() {
  if (!confirm('Reset ALL habit data for this week?')) return;
  const dates = getWeekDates(weekOffset);
  dates.forEach(d => {
    habits.forEach(h => { delete cellData[`${isoDate(d)}_${h.id}`]; });
  });
  save('ddt_data', cellData);
  renderAll();
}

function clearAllData() {
  if (!confirm('Delete ALL tracker data permanently?')) return;
  cellData = {}; taskData = {}; noteData = {}; cellNotes = {};
  unlockedBadges = []; lastLevel = 1; hadBrokenStreak = false;
  save('ddt_data', cellData);
  save('ddt_tasks', taskData);
  save('ddt_notes', noteData);
  save('ddt_notes_cells', cellNotes);
  save('ddt_badges', unlockedBadges);
  save('ddt_lastlevel', lastLevel);
  save('ddt_hadbroken', hadBrokenStreak);
  renderAll();
}

// ── CELL NOTES ────────────────────────────────────────
function openCellNote(habitId, dateStr) {
  if (!isToday(new Date(dateStr))) { showToast('⚠️ Only TODAY notes editable!'); return; }
  currentNoteKey = `${dateStr}_${habitId}`;
  const habit = habits.find(h => h.id == habitId);
  const date = new Date(dateStr);
  document.getElementById('note-popup-title').textContent = `${habit.name} · ${fmtShort(date)}`;
  document.getElementById('note-popup-text').value = cellNotes[currentNoteKey] || '';
  document.getElementById('note-popup').classList.add('show');
  setTimeout(() => document.getElementById('note-popup-text').focus(), 100);
}

function closeNotePopup() {
  document.getElementById('note-popup').classList.remove('show');
  currentNoteKey = null;
}

function saveCellNote() {
  if (!currentNoteKey) return;
  const val = document.getElementById('note-popup-text').value.trim();
  if (val) cellNotes[currentNoteKey] = val;
  else delete cellNotes[currentNoteKey];
  save('ddt_notes_cells', cellNotes);
  closeNotePopup();
  renderAll();
  showToast('📝 Note saved');
}

function deleteCellNote() {
  if (!currentNoteKey) return;
  delete cellNotes[currentNoteKey];
  save('ddt_notes_cells', cellNotes);
  closeNotePopup();
  renderAll();
  showToast('🗑️ Note deleted');
}

// ── NAVIGATION ────────────────────────────────────────
function changeWeek(dir) { weekOffset += dir; renderAll(); }
function goToday()       { weekOffset = 0; renderAll(); }
function goToToday()     { weekOffset = 0; renderAll(); }

function switchTab(tab, el) {
  activeTab = tab;
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.bnav-btn').forEach(b => b.classList.remove('active'));

  const targetContent = document.getElementById('tab-' + tab);
  if (targetContent) targetContent.classList.add('active');

  // Highlight both sidebar nav item and bottom nav button
  const bnavBtn = document.getElementById('bnav-' + tab);
  if (bnavBtn) bnavBtn.classList.add('active');
  const sidebarNavBtn = document.querySelector(`.nav-item[onclick*="'${tab}'"]`);
  if (sidebarNavBtn) sidebarNavBtn.classList.add('active');

  const titles = {
    tracker: 'Weekly Tracker', tasks: 'Daily Tasks', timetable: 'Daily Routine Time Table', calendar: 'Calendar View',
    stats: 'Analytics', achievements: 'Achievements', leaderboard: 'Leaderboard', settings: 'Settings'
  };
  const titleEl = document.getElementById('page-title');
  if (titleEl) titleEl.textContent = titles[tab] || 'Daily Discipline';

  const weekCtrl = document.getElementById('week-controls');
  if (weekCtrl) {
    weekCtrl.style.display = (tab === 'tracker' || tab === 'tasks') ? 'flex' : 'none';
  }

  if (tab === 'stats') { ['line','doughnut','bar'].forEach(destroyChart); }

  // Auto-close sidebar on mobile viewports
  if (window.innerWidth <= 900) {
    const sb = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sb) sb.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
  }

  renderAll();
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sb) sb.classList.toggle('open');
  if (overlay) overlay.classList.toggle('active');
}

function showModal(id) { const m = document.getElementById(id); if (m) m.classList.add('show'); }
function closeModal(id) { const m = document.getElementById(id); if (m) m.classList.remove('show'); }

// ── HABIT COMPLETION CHECKER FOR SMART ALARMS ────────
function checkAndNotifyHabitsCompletion() {
  const today = new Date();
  let allFilled = true;
  let unfilledCount = 0;
  habits.forEach(h => {
    const st = getStatus(h.id, today);
    if (st === 'none') {
      allFilled = false;
      unfilledCount++;
    }
  });

  if (window.AndroidBridge && typeof window.AndroidBridge.updateHabitsCompletionStatus === 'function') {
    window.AndroidBridge.updateHabitsCompletionStatus(allFilled, unfilledCount);
  }
}

// ── TIME TABLE ENGINE (DRAG & DROP, @ SHORTCUTS, REMINDERS) ───────────
const DEFAULT_TIMETABLE_SLOTS = [
  { id: 'slot_1', startTime: '06:00', endTime: '07:00', title: 'Morning Workout & Physical Training', habitId: 'h1', habitTag: 'Habit #1', leadMinutes: 5, reminder: true },
  { id: 'slot_2', startTime: '07:30', endTime: '08:30', title: 'Deep Reading & Learning', habitId: 'h2', habitTag: 'Habit #2', leadMinutes: 5, reminder: true },
  { id: 'slot_3', startTime: '09:00', endTime: '12:00', title: 'Core Focus & Deep Coding Session', habitId: 'h3', habitTag: 'Habit #3', leadMinutes: 10, reminder: true },
  { id: 'slot_4', startTime: '14:00', endTime: '17:00', title: 'Project Execution & Review', habitId: '', habitTag: '', leadMinutes: 5, reminder: true },
  { id: 'slot_5', startTime: '20:00', endTime: '21:00', title: 'Night Review & Habit Filling', habitId: '', habitTag: '', leadMinutes: 5, reminder: true }
];

let timeTableSlots = load('ddt_timetable_slots', DEFAULT_TIMETABLE_SLOTS);
let draggedHabit = null;
let activeSlotIdForPicker = null;
let touchDragAvatar = null;
let touchDraggedData = null;

function renderTimeTable() {
  const tray = document.getElementById('habits-drag-tray');
  const list = document.getElementById('timetable-slots-list');
  if (!tray || !list) return;

  // 1. Render Habits Drag Tray (with touch + desktop drag + click hint)
  tray.innerHTML = habits.map((h, i) => `
    <div class="habit-drag-chip" draggable="true"
         onclick="onHabitChipClick('${h.id}', '${encodeURIComponent(h.name)}', ${i + 1}, ${h.pts})"
         ondragstart="onHabitDragStart(event, '${h.id}', '${encodeURIComponent(h.name)}', ${i + 1}, ${h.pts})"
         ontouchstart="onHabitTouchStart(event, '${h.id}', '${encodeURIComponent(h.name)}', ${i + 1}, ${h.pts})"
         ontouchmove="onHabitTouchMove(event)"
         ontouchend="onHabitTouchEnd(event)">
      <span class="habit-drag-num">@${i + 1}</span>
      <span>${escapeHtml(h.name)}</span>
      <span style="font-size:9.5px;color:var(--accent2);opacity:0.85">[${h.pts}p]</span>
    </div>
  `).join('');

  // 2. Render Time Table Slots
  list.innerHTML = timeTableSlots.map((slot, index) => {
    const isLinked = Boolean(slot.habitTag || slot.habitId);
    return `
    <div class="timetable-slot-card" id="card-${slot.id}"
         ondragover="onSlotDragOver(event, '${slot.id}')"
         ondragleave="onSlotDragLeave(event, '${slot.id}')"
         ondrop="onSlotDrop(event, '${slot.id}')">
      
      <div class="slot-time-group">
        <input type="time" class="slot-time-input" value="${slot.startTime}" 
               onchange="updateSlotField('${slot.id}', 'startTime', this.value, false)">
        <span style="color:var(--text3)">to</span>
        <input type="time" class="slot-time-input" value="${slot.endTime}" 
               onchange="updateSlotField('${slot.id}', 'endTime', this.value, false)">
      </div>

      <div class="slot-content-group">
        <input type="text" class="slot-title-input" id="input-${slot.id}"
               value="${escapeHtml(slot.title)}" placeholder="Activity title or type @1, @2..."
               oninput="onSlotTitleInput(event, '${slot.id}')"
               onblur="onSlotInputBlur('${slot.id}')"
               autocomplete="off">
        
        <div class="at-suggest-popup" id="suggest-${slot.id}">
          ${habits.map((h, i) => `
            <div class="at-suggest-item" onpointerdown="event.preventDefault(); selectHabitFromSuggest('${slot.id}', '${escapeHtml(h.name)}', '${h.id}', ${i + 1}, ${h.pts})">
              <span><b>@${i + 1}</b> ${escapeHtml(h.name)}</span>
              <span style="color:var(--accent2)">${h.pts} pts</span>
            </div>
          `).join('')}
        </div>

        <div class="slot-habit-row" id="habit-row-${slot.id}">
          ${isLinked ? `
            <div class="slot-linked-pill">
              <i class="fa-solid fa-link"></i>
              <span>${escapeHtml(slot.habitTag || 'Linked Habit')}</span>
              <button type="button" class="slot-unlink-btn" onclick="unlinkHabitFromSlot('${slot.id}')" title="Unlink habit">&times;</button>
            </div>
            <button type="button" class="slot-pick-habit-btn" style="border-style:solid;padding:2px 8px;font-size:10.5px" onclick="openHabitPickerModal('${slot.id}')">
              <i class="fa-solid fa-pencil"></i> Change
            </button>
          ` : `
            <button type="button" class="slot-pick-habit-btn" onclick="openHabitPickerModal('${slot.id}')">
              <i class="fa-solid fa-plus-circle"></i> Link Habit
            </button>
          `}
        </div>
      </div>

      <div class="slot-actions-group">
        <select class="slot-lead-select" onchange="updateSlotField('${slot.id}', 'leadMinutes', Number(this.value), false)">
          <option value="0" ${slot.leadMinutes === 0 ? 'selected' : ''}>At start time</option>
          <option value="5" ${slot.leadMinutes === 5 ? 'selected' : ''}>5m before</option>
          <option value="10" ${slot.leadMinutes === 10 ? 'selected' : ''}>10m before</option>
          <option value="15" ${slot.leadMinutes === 15 ? 'selected' : ''}>15m before</option>
        </select>

        <label class="switch-toggle" title="Toggle slot reminder">
          <input type="checkbox" ${slot.reminder ? 'checked' : ''} onchange="updateSlotField('${slot.id}', 'reminder', this.checked, false)">
          <span class="toggle-slider"></span>
        </label>

        <button class="slot-delete-btn" onclick="deleteTimeSlot('${slot.id}')" title="Delete slot">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  `;
  }).join('');
}

// ── Habit Picker Modal (1-Tap for Mobile) ─────────────────────────
function openHabitPickerModal(slotId) {
  activeSlotIdForPicker = slotId;
  const list = document.getElementById('habit-picker-list');
  if (!list) return;

  list.innerHTML = habits.map((h, i) => `
    <div class="habit-picker-item" onclick="onPickHabitForSlot('${slotId}', '${h.id}', '${encodeURIComponent(h.name)}', ${i + 1}, ${h.pts})">
      <span class="picker-num">@${i + 1}</span>
      <div class="picker-info">
        <div class="picker-name">${escapeHtml(h.name)}</div>
        <div class="picker-pts">${h.pts} points · ${escapeHtml(h.category || 'Habit')}</div>
      </div>
      <i class="fa-solid fa-chevron-right" style="color:var(--text3);font-size:11px"></i>
    </div>
  `).join('');

  showModal('habit-picker-modal');
}

function onPickHabitForSlot(slotId, habitId, encName, num, pts) {
  const name = decodeURIComponent(encName);
  const slot = timeTableSlots.find(s => s.id === slotId);
  if (slot) {
    slot.title = name;
    slot.habitId = habitId;
    slot.habitTag = `Habit #${num} [${pts} pts]`;
    saveTimeTable();
    saveAndSyncTimeTable(false);
    renderTimeTable();
    showToast(`🎯 Habit "${name}" linked to slot!`);
  }
  closeModal('habit-picker-modal');
}

function unlinkHabitFromSlot(slotId) {
  const slot = timeTableSlots.find(s => s.id === slotId);
  if (slot) {
    slot.habitId = '';
    slot.habitTag = '';
    saveTimeTable();
    saveAndSyncTimeTable(false);
    renderTimeTable();
    showToast('Unlinked habit from slot');
  }
}

function onHabitChipClick(id, encName, num, pts) {
  const name = decodeURIComponent(encName);
  showToast(`💡 Tip: Tap "+ Link Habit" on any slot, or type @${num} in activity!`);
}

// ── Touch Drag and Drop for Mobile Touchscreens ──────────────────
function onHabitTouchStart(e, id, encName, num, pts) {
  const touch = e.touches[0];
  touchDraggedData = { id, name: decodeURIComponent(encName), num, pts };

  if (!touchDragAvatar) {
    touchDragAvatar = document.createElement('div');
    touchDragAvatar.className = 'touch-drag-avatar';
    document.body.appendChild(touchDragAvatar);
  }
  touchDragAvatar.textContent = `🎯 @${num} ${touchDraggedData.name}`;
  touchDragAvatar.style.left = `${touch.clientX}px`;
  touchDragAvatar.style.top = `${touch.clientY}px`;
  touchDragAvatar.style.display = 'block';
}

function onHabitTouchMove(e) {
  if (!touchDragAvatar || !touchDraggedData) return;
  const touch = e.touches[0];
  touchDragAvatar.style.left = `${touch.clientX}px`;
  touchDragAvatar.style.top = `${touch.clientY}px`;

  // Highlight slot under finger
  const el = document.elementFromPoint(touch.clientX, touch.clientY);
  const card = el ? el.closest('.timetable-slot-card') : null;
  document.querySelectorAll('.timetable-slot-card').forEach(c => c.classList.remove('drag-over'));
  if (card) card.classList.add('drag-over');
}

function onHabitTouchEnd(e) {
  if (touchDragAvatar) {
    touchDragAvatar.style.display = 'none';
  }
  const touch = e.changedTouches ? e.changedTouches[0] : null;
  if (touch && touchDraggedData) {
    const el = document.elementFromPoint(touch.clientX, touch.clientY);
    const card = el ? el.closest('.timetable-slot-card') : null;
    if (card) {
      const slotId = card.id.replace('card-', '');
      insertHabitIntoSlot(slotId, touchDraggedData.name, touchDraggedData.id, touchDraggedData.num, touchDraggedData.pts);
    }
  }
  document.querySelectorAll('.timetable-slot-card').forEach(c => c.classList.remove('drag-over'));
  touchDraggedData = null;
}

// ── Desktop Drag and Drop ─────────────────────────────────────────
function onHabitDragStart(e, id, encName, num, pts) {
  draggedHabit = { id, name: decodeURIComponent(encName), num, pts };
  try {
    e.dataTransfer.setData('text/plain', JSON.stringify(draggedHabit));
  } catch {}
}

function onSlotDragOver(e, slotId) {
  e.preventDefault();
  const card = document.getElementById(`card-${slotId}`);
  if (card) card.classList.add('drag-over');
}

function onSlotDragLeave(e, slotId) {
  const card = document.getElementById(`card-${slotId}`);
  if (card) card.classList.remove('drag-over');
}

function onSlotDrop(e, slotId) {
  e.preventDefault();
  const card = document.getElementById(`card-${slotId}`);
  if (card) card.classList.remove('drag-over');

  let data = draggedHabit;
  if (!data) {
    try { data = JSON.parse(e.dataTransfer.getData('text/plain')); } catch {}
  }
  if (!data) return;

  insertHabitIntoSlot(slotId, data.name, data.id, data.num, data.pts);
}

// ── Keyboard @ Autocompletion Engine ──────────────────────────────
function onSlotTitleInput(e, slotId) {
  const input = e.target;
  const val = input.value;
  const popup = document.getElementById(`suggest-${slotId}`);

  // Auto-expand @1, @2, @3...
  const match = val.match(/@(\d+)/);
  if (match) {
    const habitIndex = parseInt(match[1], 10) - 1;
    if (habitIndex >= 0 && habitIndex < habits.length) {
      const h = habits[habitIndex];
      const replaced = val.replace(/@\d+/, `${h.name}`);
      input.value = replaced;
      selectHabitSuggestion(slotId, h.name, h.id, habitIndex + 1, h.pts, false);
      if (popup) popup.classList.remove('show');
      return;
    }
  }

  // Show suggestion popup if includes @
  if (popup) {
    if (val.includes('@')) {
      popup.classList.add('show');
    } else {
      popup.classList.remove('show');
    }
  }

  updateSlotField(slotId, 'title', input.value, false);
}

function selectHabitFromSuggest(slotId, name, habitId, num, pts) {
  const input = document.getElementById(`input-${slotId}`);
  if (input) {
    input.value = name;
  }
  selectHabitSuggestion(slotId, name, habitId, num, pts, true);
  const popup = document.getElementById(`suggest-${slotId}`);
  if (popup) popup.classList.remove('show');
}

function selectHabitSuggestion(slotId, title, habitId, num, pts, reRender = true) {
  const slot = timeTableSlots.find(s => s.id === slotId);
  if (slot) {
    slot.title = title;
    slot.habitId = habitId;
    slot.habitTag = `Habit #${num} [${pts} pts]`;
    saveTimeTable();
    saveAndSyncTimeTable(false);

    if (reRender) {
      renderTimeTable();
    } else {
      // Just update badge row without losing input focus
      const habitRow = document.getElementById(`habit-row-${slotId}`);
      if (habitRow) {
        habitRow.innerHTML = `
          <div class="slot-linked-pill">
            <i class="fa-solid fa-link"></i>
            <span>${escapeHtml(slot.habitTag)}</span>
            <button type="button" class="slot-unlink-btn" onclick="unlinkHabitFromSlot('${slot.id}')">&times;</button>
          </div>
          <button type="button" class="slot-pick-habit-btn" style="border-style:solid;padding:2px 8px;font-size:10.5px" onclick="openHabitPickerModal('${slot.id}')">
            <i class="fa-solid fa-pencil"></i> Change
          </button>
        `;
      }
    }
    showToast(`🎯 Habit "${title}" linked!`);
  }
}

function onSlotInputBlur(slotId) {
  setTimeout(() => {
    const popup = document.getElementById(`suggest-${slotId}`);
    if (popup) popup.classList.remove('show');
  }, 250);
}

function insertHabitIntoSlot(slotId, title, habitId, num, pts) {
  const slot = timeTableSlots.find(s => s.id === slotId);
  if (slot) {
    slot.title = title;
    slot.habitId = habitId;
    slot.habitTag = `Habit #${num} [${pts} pts]`;
    saveTimeTable();
    saveAndSyncTimeTable(false);
    renderTimeTable();
    showToast(`🎯 Linked: "${title}"`);
  }
}

function addTimeSlot() {
  const newId = 'slot_' + Date.now();
  timeTableSlots.push({
    id: newId,
    startTime: '10:00',
    endTime: '11:00',
    title: 'Focus Routine',
    habitId: '',
    habitTag: '',
    leadMinutes: 5,
    reminder: true
  });
  saveTimeTable();
  saveAndSyncTimeTable(false);
  renderTimeTable();
  showToast('➕ New Time Slot added!');
}

function deleteTimeSlot(slotId) {
  timeTableSlots = timeTableSlots.filter(s => s.id !== slotId);
  saveTimeTable();
  saveAndSyncTimeTable(false);
  renderTimeTable();
  showToast('🗑️ Slot removed');
}

function updateSlotField(slotId, field, val, shouldReRender = false) {
  const slot = timeTableSlots.find(s => s.id === slotId);
  if (slot) {
    slot[field] = val;
    saveTimeTable();
    saveAndSyncTimeTable(false);
    if (shouldReRender) renderTimeTable();
  }
}

function saveTimeTable() {
  save('ddt_timetable_slots', timeTableSlots);
}

function saveAndSyncTimeTable(showFeedback = false) {
  saveTimeTable();
  if (window.AndroidBridge && typeof window.AndroidBridge.scheduleTimeTableReminders === 'function') {
    window.AndroidBridge.scheduleTimeTableReminders(JSON.stringify(timeTableSlots));
  }
  if (showFeedback && typeof showToast === 'function') {
    showToast('📅 Time Table reminders scheduled successfully!');
  }
}

// ── NATIVE ALARM & NOTIFICATION MANAGER ──────────────
function loadAlarmSettings() {
  const mTime = localStorage.getItem('ddt_morning_time') || '09:00';
  const mEnabled = localStorage.getItem('ddt_morning_enabled') !== 'false';
  const nTime = localStorage.getItem('ddt_night_time') || '21:00';
  const nEnabled = localStorage.getItem('ddt_night_enabled') !== 'false';
  const sType = localStorage.getItem('ddt_sound_type') || 'system_alarm';

  const mInput = document.getElementById('morning-alarm-time');
  const mToggle = document.getElementById('morning-alarm-toggle');
  const nInput = document.getElementById('night-alarm-time');
  const nToggle = document.getElementById('night-alarm-toggle');
  const sSelect = document.getElementById('alarm-sound-select');

  if (mInput) mInput.value = mTime;
  if (mToggle) mToggle.checked = mEnabled;
  if (nInput) nInput.value = nTime;
  if (nToggle) nToggle.checked = nEnabled;
  if (sSelect) sSelect.value = sType;
}

function saveAlarmSettings(showFeedback = false) {
  const mInput = document.getElementById('morning-alarm-time');
  const mToggle = document.getElementById('morning-alarm-toggle');
  const nInput = document.getElementById('night-alarm-time');
  const nToggle = document.getElementById('night-alarm-toggle');
  const sSelect = document.getElementById('alarm-sound-select');

  const mTime = mInput ? mInput.value : '09:00';
  const mEnabled = mToggle ? mToggle.checked : true;
  const nTime = nInput ? nInput.value : '21:00';
  const nEnabled = nToggle ? nToggle.checked : true;
  const sType = sSelect ? sSelect.value : 'system_alarm';

  localStorage.setItem('ddt_morning_time', mTime);
  localStorage.setItem('ddt_morning_enabled', mEnabled);
  localStorage.setItem('ddt_night_time', nTime);
  localStorage.setItem('ddt_night_enabled', nEnabled);
  localStorage.setItem('ddt_sound_type', sType);

  const [mHour, mMin] = mTime.split(':').map(Number);
  const [nHour, nMin] = nTime.split(':').map(Number);

  if (window.AndroidBridge && typeof window.AndroidBridge.configureAlarms === 'function') {
    window.AndroidBridge.configureAlarms(mHour, mMin, mEnabled, nHour, nMin, nEnabled, sType);
  }

  const banner = document.getElementById('alarm-status-banner');
  if (banner) {
    banner.textContent = `✅ Alarms updated: Morning ${mTime} (${mEnabled ? 'ON' : 'OFF'}), Night ${nTime} (${nEnabled ? 'ON' : 'OFF'}) · Tone: ${sType}`;
    banner.style.color = '#10b981';
  }

  if (showFeedback && typeof showToast === 'function') {
    showToast('🔔 Alarms & Sound Tone successfully saved and scheduled!');
  }
}

function previewSelectedTone() {
  const sSelect = document.getElementById('alarm-sound-select');
  const type = sSelect ? sSelect.value : 'system_alarm';
  previewTone(type);
}

function previewTone(type) {
  try {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    
    if (type === 'voice_alert') {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance("Attention! Daily discipline reminder. Rise and grind!");
        utter.rate = 1.0;
        utter.pitch = 1.0;
        window.speechSynthesis.speak(utter);
      } else {
        showToast('📣 Voice alert previewed');
      }
      return;
    }

    if (type === 'digital_beep') {
      for (let i = 0; i < 3; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'square';
        osc.frequency.setValueAtTime(1400, now + i * 0.15);
        gain.gain.setValueAtTime(0.25, now + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.1);
        osc.start(now + i * 0.15);
        osc.stop(now + i * 0.15 + 0.1);
      }
      return;
    }

    if (type === 'siren') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.linearRampToValueAtTime(1200, now + 0.4);
      osc.frequency.linearRampToValueAtTime(600, now + 0.8);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.9);
      osc.start(now);
      osc.stop(now + 0.9);
      return;
    }

    if (type === 'zen_bell') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, now);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      osc.start(now);
      osc.stop(now + 1.8);
      return;
    }

    // Default System Loud Alarm
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    osc.start(now);
    osc.stop(now + 0.7);
  } catch (err) {
    console.warn('Tone preview error:', err);
  }
}

function triggerAndroidAlarmTest() {
  const sSelect = document.getElementById('alarm-sound-select');
  const sType = sSelect ? sSelect.value : 'system_alarm';

  if (window.AndroidBridge && typeof window.AndroidBridge.testRingAlarm === 'function') {
    window.AndroidBridge.testRingAlarm(sType);
  } else {
    previewTone(sType);
    showToast(`⏰ Testing Alarm Tone (${sType})`);
  }
}

function rescheduleAndroidAlarms() {
  saveAlarmSettings(true);
}

// ── SOUND & ALERTS CONTROL CENTER ─────────────────────
function toggleSoundMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('sound-dropdown-menu');
  if (menu) {
    menu.classList.toggle('show');
  }
}

function closeSoundMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('sound-dropdown-menu');
  if (menu) {
    menu.classList.remove('show');
  }
}

function loadSoundAndAlertToggles() {
  const master = localStorage.getItem('ddt_master_sound') !== 'false';
  const discipline = localStorage.getItem('ddt_discipline_alerts') !== 'false';
  const routine = localStorage.getItem('ddt_routine_alerts') !== 'false';

  const tMaster = document.getElementById('toggle-master-sound');
  const tDisc = document.getElementById('toggle-discipline-alerts');
  const tRout = document.getElementById('toggle-routine-alerts');

  if (tMaster) tMaster.checked = master;
  if (tDisc) tDisc.checked = discipline;
  if (tRout) tRout.checked = routine;

  updateSoundUIState(master, discipline, routine);

  // Sync with native Android on startup
  if (window.AndroidBridge && typeof window.AndroidBridge.setSoundAndAlertToggles === 'function') {
    window.AndroidBridge.setSoundAndAlertToggles(master, discipline, routine);
  }
}

function onSoundToggleChange() {
  const tMaster = document.getElementById('toggle-master-sound');
  const tDisc = document.getElementById('toggle-discipline-alerts');
  const tRout = document.getElementById('toggle-routine-alerts');

  const master = tMaster ? tMaster.checked : true;
  const discipline = tDisc ? tDisc.checked : true;
  const routine = tRout ? tRout.checked : true;

  localStorage.setItem('ddt_master_sound', master);
  localStorage.setItem('ddt_discipline_alerts', discipline);
  localStorage.setItem('ddt_routine_alerts', routine);

  updateSoundUIState(master, discipline, routine);

  // Notify Android native AlarmManager
  if (window.AndroidBridge && typeof window.AndroidBridge.setSoundAndAlertToggles === 'function') {
    window.AndroidBridge.setSoundAndAlertToggles(master, discipline, routine);
  }

  // User feedback toast
  if (!master) {
    if (discipline && routine) {
      showToast('🔕 Sound OFF · Notifications & Routine active (10m gap)');
    } else if (discipline) {
      showToast('💬 Notifications active (Sound OFF · 10m interval)');
    } else if (routine) {
      showToast('📅 Routine alerts active (1-3s brief tone)');
    } else {
      showToast('🔇 Complete silent mode (All OFF)');
    }
  } else {
    showToast('🔔 Sound & Alarm settings updated');
  }
}

function updateSoundUIState(master, discipline, routine) {
  const dot = document.getElementById('sound-badge-dot');
  const icon = document.getElementById('sound-menu-icon');
  const mIcon = document.getElementById('master-sound-icon');
  const summary = document.getElementById('sound-status-summary');

  if (dot) {
    if (master) {
      dot.classList.remove('muted');
    } else {
      dot.classList.add('muted');
    }
  }

  if (icon) {
    if (master) {
      icon.className = 'fa-solid fa-bell';
    } else if (discipline || routine) {
      icon.className = 'fa-solid fa-bell-slash';
    } else {
      icon.className = 'fa-solid fa-volume-xmark';
    }
  }

  if (mIcon) {
    mIcon.className = master ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    mIcon.style.color = master ? '#10b981' : '#ef4444';
  }

  if (summary) {
    if (!master) {
      if (discipline && routine) {
        summary.textContent = '🔕 Sound OFF · Messages & Routine ON (10m gap)';
        summary.style.color = '#10b981';
      } else if (discipline && !routine) {
        summary.textContent = '💬 Notifications ON (Sound OFF · 10m gap)';
        summary.style.color = '#6e56ff';
      } else if (!discipline && routine) {
        summary.textContent = '📅 Routine alerts ON (1-3s brief tone)';
        summary.style.color = '#f59e0b';
      } else {
        summary.textContent = '🔇 Complete silent mode (All OFF)';
        summary.style.color = '#ef4444';
      }
    } else {
      if (discipline && routine) {
        summary.textContent = '✅ All alarms, sounds & messages active';
        summary.style.color = '#10b981';
      } else if (!discipline && routine) {
        summary.textContent = '📅 Routine alerts only (Messages OFF)';
        summary.style.color = '#f59e0b';
      } else if (discipline && !routine) {
        summary.textContent = '💬 Discipline notifications only (Routine OFF)';
        summary.style.color = '#6e56ff';
      } else {
        summary.textContent = '⚠️ All scheduled alerts toggled OFF';
        summary.style.color = '#ef4444';
      }
    }
  }
}

// ── CORE 5 COMPULSORY HABITS MODAL (SETTINGS ONLY) ─────
function renderSettingsCore5Preview() {
  const el = document.getElementById('settings-core5-preview');
  if (!el) return;
  const arr = Array.isArray(core5Habits) && core5Habits.length === 5 ? core5Habits : DEFAULT_CORE5_HABITS;
  el.innerHTML = arr.map((h, i) => `
    <div class="core5-settings-pill">
      <span style="color:#05f58e;font-weight:700;font-family:var(--font-mono)">#${i + 1}</span>
      <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(h)}</span>
    </div>
  `).join('');
}

function openCore5HabitsModal() {
  const arr = Array.isArray(core5Habits) && core5Habits.length === 5 ? core5Habits : DEFAULT_CORE5_HABITS;
  for (let i = 1; i <= 5; i++) {
    const inp = document.getElementById(`c5-habit-${i}`);
    if (inp) inp.value = arr[i - 1] || '';
  }
  showModal('core5-habits-modal');
}

function saveCore5HabitsModal() {
  const next = [];
  for (let i = 1; i <= 5; i++) {
    const inp = document.getElementById(`c5-habit-${i}`);
    const val = inp ? inp.value.trim() : '';
    if (!val) {
      showToast(`⚠️ All 5 habits are compulsory! Please fill Habit #${i}.`);
      if (inp) inp.focus();
      return;
    }
    next.push(val);
  }
  core5Habits = next;
  save('ddt_core5_habits', core5Habits);
  closeModal('core5-habits-modal');
  renderAll();
  renderSettingsCore5Preview();
  showToast('🔒 All 5 compulsory daily habits saved!');
}

// ── TARGET COMPLETION OFFERS ENGINE (5a: DAILY/WEEKLY/MONTHLY/YEARLY BONUS XP) ──
function getTargetOfferMetrics() {
  const today = new Date();
  const todayDk = isoDate(today);
  const todayItems = getTasksForDay(todayDk);
  const typed6Today = todayItems.slice(0, 6).every(t => t.text && t.text.trim().length > 0);
  const done6Today = todayItems.slice(0, 6).filter(t => t.done).length;
  const todayScore = dayStats(today).pct;
  const dailyDone = typed6Today && (done6Today >= 5 || todayScore >= 80);

  let weekSuccessDays = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dk = isoDate(d);
    const items = getTasksForDay(dk);
    const has6 = items.slice(0, 6).every(t => t.text && t.text.trim().length > 0);
    if (has6 || dayStats(d).pct >= 70) weekSuccessDays++;
  }

  let monthSuccessDays = 0;
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    if (dayStats(d).pct >= 65 || getTasksForDay(isoDate(d)).filter(t => t.done).length >= 4) {
      monthSuccessDays++;
    }
  }

  let yearSuccessDays = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    if (dayStats(d).pct >= 50 || getTasksForDay(isoDate(d)).filter(t => t.done).length >= 3) {
      yearSuccessDays++;
    }
  }

  const weekKey = `${today.getFullYear()}-W${Math.ceil(((today - new Date(today.getFullYear(), 0, 1)) / 86400000 + 1) / 7)}`;
  const monthKey = todayDk.slice(0, 7);
  const yearKey = String(today.getFullYear());

  return [
    { id: `daily_${todayDk}`, title: 'Daily Offer', reward: 25, cur: dailyDone ? 1 : (done6Today / 6), req: 1, done: dailyDone, label: dailyDone ? 'Unlocked!' : `${done6Today}/6 Done` },
    { id: `weekly_${weekKey}`, title: 'Weekly Offer', reward: 150, cur: Math.min(weekSuccessDays, 5), req: 5, done: weekSuccessDays >= 5, label: `${Math.min(weekSuccessDays, 5)}/5 Days` },
    { id: `monthly_${monthKey}`, title: 'Monthly Offer', reward: 600, cur: Math.min(monthSuccessDays, 20), req: 20, done: monthSuccessDays >= 20, label: `${Math.min(monthSuccessDays, 20)}/20 Days` },
    { id: `yearly_${yearKey}`, title: 'Yearly Legend', reward: 3000, cur: Math.min(yearSuccessDays, 250), req: 250, done: yearSuccessDays >= 250, label: `${yearSuccessDays}/250 Days` }
  ];
}

function evaluateTargetOffers() {
  const offers = getTargetOfferMetrics();
  let addedXp = 0;
  let newTitle = '';
  offers.forEach(o => {
    if (o.done && !claimedOffers[o.id]) {
      claimedOffers[o.id] = true;
      bonusXp = (Number(bonusXp) || 0) + o.reward;
      addedXp += o.reward;
      newTitle = o.title;
    }
  });
  if (addedXp > 0) {
    save('ddt_claimed_offers', claimedOffers);
    save('ddt_bonus_xp', bonusXp);
    renderXPWidget();
    checkLevelUp();
    if (typeof triggerConfetti === 'function') triggerConfetti();
    showToast(`🎁 ${newTitle} Completed! +${addedXp} Bonus XP awarded!`);
  }
  renderTargetOffers();
}

function renderTargetOffers() {
  const container = document.getElementById('target-offers-strip');
  if (!container) return;
  const offers = getTargetOfferMetrics();
  container.innerHTML = offers.map(o => {
    const claimed = Boolean(claimedOffers[o.id]);
    const pct = Math.min(100, Math.round((o.cur / o.req) * 100));
    return `
      <div class="offer-pill-card ${claimed ? 'claimed' : ''}">
        <div class="offer-pill-top">
          <span>${claimed ? '✅' : '🎁'} ${o.title}</span>
          <span class="offer-xp-tag">${claimed ? 'CLAIMED' : `+${o.reward} XP`}</span>
        </div>
        <div class="offer-progress-bg"><div class="offer-progress-fill" style="width:${pct}%"></div></div>
        <div class="offer-sub">${o.label} · Target Offer</div>
      </div>
    `;
  }).join('');
}

// ── HOME SCREEN WIDGET SYNC (#1) ──────────────────────
function syncAndroidWidget() {
  if (!window.AndroidBridge || typeof window.AndroidBridge.updateWidgetSnapshot !== 'function') return;
  const todayDk = isoDate(new Date());
  const items = getTasksForDay(todayDk);
  const targetText = (items[5] && items[5].text) ? items[5].text.trim() : '';
  const entered6 = items.slice(0, 6).filter(t => t.text && t.text.trim().length > 0).length;
  const pendingHabits = habits.filter(h => getStatus(h.id, new Date()) === 'none').length;
  const { streak } = calcStreak();
  const xp = calculateXP();
  window.AndroidBridge.updateWidgetSnapshot(targetText, streak, entered6, pendingHabits, xp);
}

// ── GEMINI AI API CLIENT (gemini-4-hydrogen / gemini-3.5-flash-lite + Offline Fallback) ──
function getGeminiApiKey() {
  return (localStorage.getItem('ddt_gemini_api_key') || '').trim();
}

function saveGeminiApiKey() {
  const inp = document.getElementById('gemini-api-key-input');
  const key = inp ? inp.value.trim() : '';
  localStorage.setItem('ddt_gemini_api_key', key);
  const st = document.getElementById('gemini-key-status');
  if (st) {
    st.textContent = key ? '✅ Gemini API Key saved cleanly! (Ready for Gemini 4 Hydrogen)' : 'ℹ️ API Key cleared (using offline fallback engine).';
    st.style.color = key ? '#10b981' : 'var(--text3)';
  }
  scheduleAutoVaultSave();
  showToast(key ? '🤖 Gemini API Key saved!' : 'Gemini API Key removed');
}

function buildDisciplineContextSummary() {
  const todayDk = isoDate(new Date());
  const items = getTasksForDay(todayDk);
  const tasksList = items.slice(0, 5).map((t, i) => `Task${i + 1}: ${t.text || '(empty)'} [${t.done ? 'DONE' : 'TODO'}]`).join('; ');
  const target = (items[5] && items[5].text) ? items[5].text : '(Not set yet)';
  const { streak } = calcStreak();
  const score = dayStats(new Date()).pct;
  const fixed5 = (core5Habits || DEFAULT_CORE5_HABITS).join(' | ');
  const nowStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  return `Time: ${nowStr} IST | Streak: ${streak}d | Today Habit Score: ${score}% | Tasks: ${tasksList} | TodayTarget: ${target} | Fixed5Habits: ${fixed5}`;
}

async function callGeminiAI(promptText, systemInstruction = '', offlineFallback = '') {
  const apiKey = getGeminiApiKey();
  if (!apiKey || !navigator.onLine) {
    return { text: offlineFallback, live: false };
  }

  const sys = systemInstruction || 'You are an elite, practical, anti-addiction & daily discipline coach. Reply clearly in concise Kannada or English mixing easy action steps.';
  const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

  for (const model of modelsToTry) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 14000);
      const res = await fetch('https://generativelanguage.googleapis.com/v1/interactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
          'Api-Revision': '2026-05-20'
        },
        body: JSON.stringify({
          model,
          system_instruction: sys,
          input: promptText,
          store: false
        }),
        signal: controller.signal
      });
      clearTimeout(timer);

      if (!res.ok) continue;
      const data = await res.json();
      if (data.output_text) return { text: data.output_text.trim(), live: true };
      if (Array.isArray(data.outputs)) {
        const txt = data.outputs.map(o => o.text || '').join('\n').trim();
        if (txt) return { text: txt, live: true };
      }
      if (Array.isArray(data.steps)) {
        for (let i = data.steps.length - 1; i >= 0; i--) {
          const st = data.steps[i];
          if (st.type === 'model_output' && Array.isArray(st.content)) {
            const txt = st.content.filter(c => c.text).map(c => c.text).join('\n').trim();
            if (txt) return { text: txt, live: true };
          }
        }
      }
    } catch (err) {
      console.warn(`Gemini (${model}) warning:`, err.message || err);
    }
  }
  return { text: offlineFallback, live: false };
}

async function testGeminiConnection() {
  const st = document.getElementById('gemini-key-status');
  if (!getGeminiApiKey()) {
    showToast('⚠️ Please paste and Save your Gemini API Key first!');
    return;
  }
  if (st) { st.textContent = '⏳ Connecting to Gemini 4 Hydrogen...'; st.style.color = '#ffbe3d'; }
  const res = await callGeminiAI('Reply with "OK - Gemini Ready!" in 5 words.', 'Be brief.', 'Offline mode.');
  if (res.live) {
    if (st) { st.textContent = '🟢 Live Gemini Connected: ' + res.text; st.style.color = '#10b981'; }
    showToast('🤖 Gemini API connected!');
  } else {
    if (st) { st.textContent = '🔴 Connection failed or offline. Check key / internet.'; st.style.color = '#ef4444'; }
    showToast('⚠️ Could not reach Gemini API. Verify key or internet.');
  }
}

// ── FEATURE #2: URGE SOS RESCUE MODE + 60s TIMER ─────
let sosTimerId = null;
let sosSecondsLeft = 60;

function openSosModal() {
  showModal('sos-modal');
  startSosTimer();
  fetchGeminiSosRescue();
}

function closeSosModal() {
  if (sosTimerId) clearInterval(sosTimerId);
  closeModal('sos-modal');
}

function startSosTimer() {
  if (sosTimerId) clearInterval(sosTimerId);
  sosSecondsLeft = 60;
  const ring = document.getElementById('sos-timer-ring');
  const lbl = document.getElementById('sos-phase-label');
  if (ring) ring.textContent = '60s';

  sosTimerId = setInterval(() => {
    sosSecondsLeft--;
    if (ring) ring.textContent = `${sosSecondsLeft}s`;
    if (lbl) {
      lbl.textContent = sosSecondsLeft > 40 ? 'Deep Inhale (4s) & Exhale (6s)... Hold firm!'
        : sosSecondsLeft > 15 ? 'Stay off distraction — let the urge wave pass!'
        : 'Final stretch — protect your Streak 🔥!';
    }
    if (sosSecondsLeft <= 0) {
      clearInterval(sosTimerId);
      if (ring) ring.textContent = '🛡️ WON';
      bonusXp = (Number(bonusXp) || 0) + 15;
      save('ddt_bonus_xp', bonusXp);
      renderXPWidget();
      if (typeof triggerConfetti === 'function') triggerConfetti();
      showToast('🛡️ You beat the urge! +15 Resilience XP!');
    }
  }, 1000);
}

async function fetchGeminiSosRescue() {
  const box = document.getElementById('sos-ai-guidance');
  if (!box) return;
  box.innerHTML = '⏳ Calling Gemini Anti-Addiction Shield...';
  const ctx = buildDisciplineContextSummary();
  const fallback = `🔥 <b>Stop! 60 Seconds Rule:</b><br>1. ಫೋನ್ ಪಕ್ಕಕ್ಕೆ ಇಟ್ಟು ಎದ್ದು ನಿಂತು 1 ಗ್ಲಾಸ್ ನೀರು ಕುಡಿಯಿರಿ.<br>2. ಇಂದಿನ ನಿಮ್ಮ Target ಮತ್ತು Streak ಅನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ — 2 ನಿಮಿಷದ ಸುಖಕ್ಕಾಗಿ ಇಡೀ ದಿನ ಹಾಳುಮಾಡಿಕೊಳ್ಳಬೇಡಿ!<br>3. ಈಗಲೇ 20 Push-ups ಅಥವಾ ಆಳವಾದ ಉಸಿರಾಟ ಮಾಡಿ.`;
  const res = await callGeminiAI(
    `User pressed Addiction/Urge SOS right now! Context: ${ctx}. Give a punchy 4-line Kannada+English rescue intervention to stop distraction/addiction immediately and pivot back to Today Target.`,
    'You are an intense, supportive anti-addiction crisis mentor.',
    fallback
  );
  box.innerHTML = (res.live ? '🤖 <b>Gemini Shield:</b><br>' : '📴 <b>Offline Shield:</b><br>') + escapeHtml(res.text).replace(/\n/g, '<br>');
}

// ── FEATURE #4 & #7: MORNING PLAN, NIGHT AUDIT & RELAPSE PREDICTOR ──
async function generateGeminiMorningPlan() {
  const box = document.getElementById('morning-ai-plan-box');
  if (!box) return;
  box.style.display = 'block';
  box.innerHTML = '🧠 Generating Morning Action Briefing...';
  const ctx = buildDisciplineContextSummary();
  const todayItems = getTasksForDay(isoDate(new Date()));
  const target = (todayItems[5] && todayItems[5].text) ? todayItems[5].text : 'Main Priority Goal';
  const fallback = `🎯 <b>Smart Execution Plan:</b><br>• ಮೊದಲು <b>${escapeHtml(target)}</b> ಗಾಗಿ ಕನಿಷ್ಠ 45 ನಿಮಿಷ Distraction-Free ಫೋಕಸ್ ಮಾಡಿ.<br>• ಕಷ್ಟವಾದ Task #1 ಅನ್ನು ಬೆಳಿಗ್ಗೆ 11 AM ಒಳಗೆ ಮುಗಿಸಿ.<br>• ಪ್ರತಿ 30 ನಿಮಿಷದ ಚೈಮ್‌ಗೆ 1 ಗ್ಲಾಸ್ ನೀರು & ಪೋಸ್ಚರ್ ಚೆಕ್ ಮಾಡಿ.`;
  const res = await callGeminiAI(
    `Generate a sharp 3-step morning battle plan to finish today's 5 Tasks + Today Target (${ctx}). Keep under 80 words.`,
    'Concise tactical morning productivity coach in Kannada + English.',
    fallback
  );
  box.innerHTML = (res.live ? '<b>🧠 Gemini Morning Plan:</b><br>' : '<b>📋 Tactical Plan:</b><br>') + escapeHtml(res.text).replace(/\n/g, '<br>');
}

async function runGeminiNightAudit() {
  const out = document.getElementById('gemini-stats-output');
  if (!out) return;
  out.style.display = 'block';
  out.innerHTML = '🌙 Auditing today\'s habits & tasks...';
  const ctx = buildDisciplineContextSummary();
  const s = dayStats(new Date());
  const grade = s.pct >= 85 ? 'A+' : s.pct >= 70 ? 'A' : s.pct >= 50 ? 'B' : 'C';
  const fallback = `🌙 <b>Night Audit Grade: ${grade} (${s.pct}%)</b><br>ಇಂದು ನೀವು ${s.g} ಹ್ಯಾಬಿಟ್‌ಗಳನ್ನು ಪೂರ್ತಿ ಮಾಡಿದ್ದೀರಿ. ನಾಳೆ ಬೆಳಿಗ್ಗೆ 9 AM ಒಳಗೆ ಎಲ್ಲಾ 5+1 ಟಾಸ್ಕ್ ಎಂಟರ್ ಮಾಡಿ ವೇಗವಾಗಿ ಆರಂಭಿಸಿ!`;
  const res = await callGeminiAI(
    `Perform an honest Night Discipline Audit with Grade (A+/A/B/C), Praise for wins, and 1 specific fix for tomorrow. Data: ${ctx}`,
    'Direct, caring accountability coach in Kannada + English.',
    fallback
  );
  out.innerHTML = escapeHtml(res.text).replace(/\n/g, '<br>');
}

async function runGeminiRelapsePredictor() {
  const out = document.getElementById('gemini-stats-output');
  if (!out) return;
  out.style.display = 'block';
  out.innerHTML = '🔮 Scanning 30-day patterns for relapse risk...';
  const weakest = habits.map(h => {
    let misses = 0;
    for (let i = 0; i < 14; i++) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const st = getStatus(h.id, d);
      if (st === 'red' || st === 'none') misses++;
    }
    return `${h.name} (missed ${misses}/14 days)`;
  }).join(', ');
  const fallback = `🔮 <b>Relapse Risk Alert:</b> ನಿಮ್ಮ ಡೇಟಾ ಪ್ರಕಾರ: ${escapeHtml(weakest)}.<br>ರಾತ್ರಿ 9:30 PM ನಂತರ ಫೋನ್ ಬಳಕೆ ತಗ್ಗಿಸಿ — ಅದು ಸ್ಟ್ರೀಕ್ ಮುರಿಯುವ ಮುಖ್ಯ ಸಮಯ!`;
  const res = await callGeminiAI(
    `Identify the top 2 relapse triggers and write a protective rule for this user based on their 14-day habit misses: ${weakest}. Keep crisp.`,
    'Behavioral relapse prevention specialist in Kannada + English.',
    fallback
  );
  out.innerHTML = escapeHtml(res.text).replace(/\n/g, '<br>');
}

// ── FEATURE #8: ROLLOVER UNFINISHED TASKS ────────────
function rolloverYesterdayTasks() {
  const today = new Date();
  const todayDk = isoDate(today);
  const yest = new Date(today);
  yest.setDate(today.getDate() - 1);
  const yestDk = isoDate(yest);

  const yItems = getTasksForDay(yestDk).slice(0, 5).filter(t => t.text && t.text.trim() && !t.done);
  if (!yItems.length) {
    showToast('✅ No unfinished tasks from yesterday!');
    return;
  }

  const tItems = getTasksForDay(todayDk);
  let moved = 0;
  yItems.forEach(yT => {
    const emptyIdx = tItems.slice(0, 5).findIndex(x => !x.text || !x.text.trim());
    if (emptyIdx !== -1) {
      tItems[emptyIdx].text = yT.text;
      moved++;
    }
  });
  taskData[todayDk] = tItems;
  save('ddt_tasks', taskData);
  renderAll();
  showToast(moved > 0 ? `🔄 Rolled over ${moved} unfinished task(s) from yesterday!` : 'ℹ️ Today slots are already full.');
}

// ── POINT 5b: AI DYNAMIC TIME TABLE & SITUATION PLANNER ─
function buildOfflineDynamicSchedule(mode, situationText) {
  const todayDk = isoDate(new Date());
  const items = getTasksForDay(todayDk);
  const tList = items.slice(0, 5).map(t => t.text.trim()).filter(Boolean);
  const target = (items[5] && items[5].text) ? items[5].text.trim() : 'Core Target Mastery';
  const sitLow = (situationText || '').toLowerCase();

  if (sitLow.includes('sick') || sitLow.includes('fever') || sitLow.includes('rest') || sitLow.includes('ಜ್ವರ') || sitLow.includes('ಹುಷಾರಿಲ್ಲ')) {
    return [
      { id: 'slot_s1', startTime: '08:00', endTime: '09:00', title: 'Warm Water, Light Breakfast & Medicine', habitId: '', habitTag: 'Recovery', leadMinutes: 0, reminder: true },
      { id: 'slot_s2', startTime: '09:00', endTime: '11:00', title: 'Complete Rest & Hydration', habitId: '', habitTag: '', leadMinutes: 0, reminder: true },
      { id: 'slot_s3', startTime: '11:00', endTime: '12:30', title: tList[0] ? `Light Focus: ${tList[0]}` : 'Light Reading / Easy Task', habitId: '', habitTag: 'Low Strain', leadMinutes: 5, reminder: true },
      { id: 'slot_s4', startTime: '14:00', endTime: '16:30', title: 'Afternoon Nap & Recovery', habitId: '', habitTag: '', leadMinutes: 0, reminder: true },
      { id: 'slot_s5', startTime: '17:30', endTime: '19:00', title: `Short Review: ${target}`, habitId: '', habitTag: '', leadMinutes: 5, reminder: true },
      { id: 'slot_s6', startTime: '21:00', endTime: '22:00', title: 'Night Habit Check & Early 10 PM Sleep', habitId: '1', habitTag: 'Habit #1', leadMinutes: 5, reminder: true }
    ];
  }

  if (mode === 'before_tasks' || tList.length === 0) {
    return [
      { id: 'slot_b1', startTime: '07:00', endTime: '08:00', title: 'Exercise, Stretch & Morning Water', habitId: '3', habitTag: 'Habit #3', leadMinutes: 0, reminder: true },
      { id: 'slot_b2', startTime: '08:00', endTime: '09:00', title: 'Fresh Up, Breakfast & Reading', habitId: '', habitTag: '', leadMinutes: 0, reminder: true },
      { id: 'slot_b3', startTime: '09:00', endTime: '09:30', title: 'Enter 5 Tasks + Today Target (Morning Goal)', habitId: '5', habitTag: 'Habit #5', leadMinutes: 0, reminder: true },
      { id: 'slot_b4', startTime: '09:30', endTime: '13:00', title: 'Deep Work / College / Priority Focus', habitId: '7', habitTag: 'Habit #7', leadMinutes: 5, reminder: true },
      { id: 'slot_b5', startTime: '14:00', endTime: '17:30', title: 'Execution Block & Practice', habitId: '', habitTag: '', leadMinutes: 5, reminder: true },
      { id: 'slot_b6', startTime: '18:00', endTime: '20:30', title: 'AI Learning & Skill Growth', habitId: '7', habitTag: 'Habit #7', leadMinutes: 5, reminder: true },
      { id: 'slot_b7', startTime: '20:30', endTime: '22:00', title: 'Night Check-In, Review & 10 PM Sleep Prep', habitId: '1', habitTag: 'Habit #1', leadMinutes: 5, reminder: true }
    ];
  }

  return [
    { id: 'slot_t1', startTime: '08:30', endTime: '09:00', title: 'Morning Reading & Mindset', habitId: '', habitTag: '', leadMinutes: 0, reminder: true },
    { id: 'slot_t2', startTime: '09:00', endTime: '10:30', title: `🎯 Target Deep Block: ${target}`, habitId: '', habitTag: 'Target', leadMinutes: 0, reminder: true },
    { id: 'slot_t3', startTime: '10:30', endTime: '12:30', title: tList[0] || 'Task #1 Execution', habitId: '', habitTag: 'Task #1', leadMinutes: 5, reminder: true },
    { id: 'slot_t4', startTime: '14:00', endTime: '16:00', title: tList[1] || 'Task #2 Execution', habitId: '', habitTag: 'Task #2', leadMinutes: 5, reminder: true },
    { id: 'slot_t5', startTime: '16:30', endTime: '18:30', title: (tList[2] ? `${tList[2]} + ` : '') + (tList[3] || 'Tasks #3-4'), habitId: '', habitTag: 'Task #3-4', leadMinutes: 5, reminder: true },
    { id: 'slot_t6', startTime: '19:00', endTime: '20:30', title: tList[4] || 'Task #5 + Spend 5 Hrs with AI', habitId: '7', habitTag: 'Habit #7', leadMinutes: 5, reminder: true },
    { id: 'slot_t7', startTime: '20:30', endTime: '22:00', title: 'Habit Tick (9 PM) + Wind-Down to 10 PM Sleep', habitId: '1', habitTag: 'Habit #1', leadMinutes: 5, reminder: true }
  ];
}

async function aiRebuildTimeTable(mode = 'situation') {
  const sitInput = document.getElementById('ai-situation-input');
  const situationText = sitInput ? sitInput.value.trim() : '';
  showToast('✨ Building smart AI Time Table...');

  const ctx = buildDisciplineContextSummary();
  const prompt = `Build an editable 07:00 to 22:00 daily timetable JSON array (6 to 10 slots, covering morning to 22:00 cleanly with 30-min or hourly aligned boundaries like "08:30", "09:00", "09:30").
Mode: ${mode}. User Special Situation: "${situationText || 'Normal full discipline day'}".
User Context: ${ctx}.
Reply ONLY with valid raw JSON array of objects:
[{"startTime":"HH:mm","endTime":"HH:mm","title":"concise activity name","habitTag":"optional short tag"}]`;

  const fallbackSlots = buildOfflineDynamicSchedule(mode, situationText);
  const res = await callGeminiAI(prompt, 'Return ONLY a strict JSON array matching the requested schema. No extra prose.', '');

  let parsed = null;
  if (res.live && res.text) {
    try {
      const cleaned = res.text.replace(/```json|```/gi, '').trim();
      const sIdx = cleaned.indexOf('[');
      const eIdx = cleaned.lastIndexOf(']');
      if (sIdx !== -1 && eIdx > sIdx) {
        const arr = JSON.parse(cleaned.slice(sIdx, eIdx + 1));
        if (Array.isArray(arr) && arr.length >= 3) {
          parsed = arr.map((it, idx) => ({
            id: `slot_ai_${Date.now()}_${idx}`,
            startTime: /^\d{2}:\d{2}$/.test(it.startTime) ? it.startTime : '09:00',
            endTime: /^\d{2}:\d{2}$/.test(it.endTime) ? it.endTime : '10:00',
            title: String(it.title || 'Focus Slot').slice(0, 80),
            habitId: '',
            habitTag: String(it.habitTag || '').slice(0, 24),
            leadMinutes: 5,
            reminder: true
          }));
        }
      }
    } catch (e) {
      console.warn('AI Timetable JSON parse fallback:', e);
    }
  }

  timeTableSlots = parsed || fallbackSlots;
  saveTimeTable();
  saveAndSyncTimeTable(false);
  if (activeTab !== 'timetable') {
    switchTab('timetable');
  } else {
    renderTimeTable();
  }
  showToast(parsed ? '🤖 Gemini updated your Time Table! You can edit any slot.' : '📅 Smart Time Table updated! Edit any slot anytime.');
}

// ── POINT 4 & 5b: HALF-HOUR CHIME (7 AM - 10 PM) & TIMETABLE TONE SETTINGS ──
function loadGeminiAndHalfHourSettings() {
  const keyInp = document.getElementById('gemini-api-key-input');
  if (keyInp) keyInp.value = getGeminiApiKey();

  const chimeEnabled = localStorage.getItem('ddt_chime_enabled') !== 'false';
  const hourCount = localStorage.getItem('ddt_chime_hourcount') !== 'false';
  const chimeSound = localStorage.getItem('ddt_chime_sound') || 'watch_classic';
  const ttMsgEnabled = localStorage.getItem('ddt_tt_msg_30m') !== 'false';
  const ttMsgSound = localStorage.getItem('ddt_tt_msg_sound') || 'tt_crystal';

  const tChime = document.getElementById('watch-chime-toggle');
  const tCount = document.getElementById('watch-hourcount-toggle');
  const sChime = document.getElementById('watch-chime-select');
  const tTt = document.getElementById('tt-msg-30m-toggle');
  const sTt = document.getElementById('tt-msg-sound-select');

  if (tChime) tChime.checked = chimeEnabled;
  if (tCount) tCount.checked = hourCount;
  if (sChime) sChime.value = chimeSound;
  if (tTt) tTt.checked = ttMsgEnabled;
  if (sTt) sTt.value = ttMsgSound;

  syncHalfHourToNative(chimeEnabled, chimeSound, hourCount, ttMsgEnabled, ttMsgSound);
}

function saveHalfHourSettings(showFeedback = true) {
  const chimeEnabled = document.getElementById('watch-chime-toggle')?.checked ?? true;
  const hourCount = document.getElementById('watch-hourcount-toggle')?.checked ?? true;
  const chimeSound = document.getElementById('watch-chime-select')?.value || 'watch_classic';
  const ttMsgEnabled = document.getElementById('tt-msg-30m-toggle')?.checked ?? true;
  const ttMsgSound = document.getElementById('tt-msg-sound-select')?.value || 'tt_crystal';

  localStorage.setItem('ddt_chime_enabled', chimeEnabled);
  localStorage.setItem('ddt_chime_hourcount', hourCount);
  localStorage.setItem('ddt_chime_sound', chimeSound);
  localStorage.setItem('ddt_tt_msg_30m', ttMsgEnabled);
  localStorage.setItem('ddt_tt_msg_sound', ttMsgSound);

  syncHalfHourToNative(chimeEnabled, chimeSound, hourCount, ttMsgEnabled, ttMsgSound);
  if (showFeedback) {
    showToast('⌚ Watch Chime (7 AM–10 PM) & Message Tone saved!');
  }
}

function syncHalfHourToNative(chimeEnabled, chimeSound, hourCount, ttMsgEnabled, ttMsgSound) {
  if (window.AndroidBridge && typeof window.AndroidBridge.configureHalfHourSystem === 'function') {
    window.AndroidBridge.configureHalfHourSystem(chimeEnabled, chimeSound, hourCount, ttMsgEnabled, ttMsgSound);
  }
}

function previewChimePreset() {
  const preset = document.getElementById('watch-chime-select')?.value || 'watch_classic';
  const hourCount = document.getElementById('watch-hourcount-toggle')?.checked ?? true;
  if (window.AndroidBridge && typeof window.AndroidBridge.previewChimeSound === 'function') {
    window.AndroidBridge.previewChimeSound(preset, hourCount);
  } else {
    previewTone('zen_bell');
  }
}

function previewTimetableMsgPreset() {
  const preset = document.getElementById('tt-msg-sound-select')?.value || 'tt_crystal';
  if (window.AndroidBridge && typeof window.AndroidBridge.previewTimetableTone === 'function') {
    window.AndroidBridge.previewTimetableTone(preset);
  } else {
    previewTone('zen_bell');
  }
}

function importCustomAudio(kind) {
  if (window.AndroidBridge && typeof window.AndroidBridge.pickCustomAudio === 'function') {
    window.AndroidBridge.pickCustomAudio(kind);
  } else {
    showToast('📱 Custom audio import works on Android phone!');
  }
}

function onCustomAudioImported(kind, displayName) {
  if (kind === 'timetable') {
    const sel = document.getElementById('tt-msg-sound-select');
    const opt = document.getElementById('tt-custom-opt');
    if (opt) opt.textContent = `🎵 Custom: ${displayName}`;
    if (sel) sel.value = 'custom';
  } else {
    const sel = document.getElementById('watch-chime-select');
    const opt = document.getElementById('chime-custom-opt');
    if (opt) opt.textContent = `🎵 Custom: ${displayName}`;
    if (sel) sel.value = 'custom';
  }
  saveHalfHourSettings(true);
}

function testWatchChimeNow() {
  if (window.AndroidBridge && typeof window.AndroidBridge.testWatchChimeNow === 'function') {
    window.AndroidBridge.testWatchChimeNow();
    showToast('⌚ Playing Watch Chime!');
  } else {
    previewTone('zen_bell');
  }
}

function testTimetable4SlotNow() {
  if (window.AndroidBridge && typeof window.AndroidBridge.testTimetableWindowNow === 'function') {
    window.AndroidBridge.testTimetableWindowNow();
    showToast('📩 Sent 4-Slot Routine Notification + Custom Tone!');
  } else {
    showToast('📅 4-Slot Routine Window Notification works natively on Android!');
  }
}

function checkAndroidPopupPermission() {
  if (window.AndroidBridge && typeof window.AndroidBridge.openFullScreenPermissionSettings === 'function') {
    window.AndroidBridge.openFullScreenPermissionSettings();
  }
}

// ── FEATURE #9: 10 PM SLEEP WIND-DOWN ─────────────────
function openWindDownModal() {
  const tip = document.getElementById('wd-tomorrow-tip');
  if (tip) {
    const items = getTasksForDay(isoDate(new Date()));
    const tText = (items[5] && items[5].text) ? items[5].text : 'tomorrow morning 5+1 entry';
    tip.textContent = `✨ Today's focus ("${tText}") is logged. Sleep on time (10 PM–5 AM) to recover 100% mental willpower!`;
  }
  showModal('winddown-modal');
}

function completeWindDown() {
  const dk = `wd_${isoDate(new Date())}`;
  if (!claimedOffers[dk]) {
    claimedOffers[dk] = true;
    bonusXp = (Number(bonusXp) || 0) + 10;
    save('ddt_claimed_offers', claimedOffers);
    save('ddt_bonus_xp', bonusXp);
    renderXPWidget();
    showToast('😴 Sleep Wind-Down completed! +10 XP. Good night!');
  } else {
    showToast('😴 Sleep Wind-Down already completed tonight!');
  }
  closeModal('winddown-modal');
}

// ── FEATURE #10: 3-YEAR ZERO-LOSS LOCAL AUTO-BACKUP VAULT ─
let autoVaultTimer = null;
function buildFullVaultPayload() {
  return JSON.stringify({
    version: '2.0.0',
    exportedAt: new Date().toISOString(),
    data: getFullTrackerPayload(),
    geminiApiKey: getGeminiApiKey(),
    settings: {
      morningTime: localStorage.getItem('ddt_morning_time') || '09:00',
      nightTime: localStorage.getItem('ddt_night_time') || '21:00',
      chimeSound: localStorage.getItem('ddt_chime_sound') || 'watch_classic',
      ttMsgSound: localStorage.getItem('ddt_tt_msg_sound') || 'tt_crystal'
    }
  });
}

function scheduleAutoVaultSave() {
  clearTimeout(autoVaultTimer);
  autoVaultTimer = setTimeout(() => {
    if (window.AndroidBridge && typeof window.AndroidBridge.saveAutoBackup === 'function') {
      window.AndroidBridge.saveAutoBackup(buildFullVaultPayload());
    }
  }, 1200);
}

function exportFullBackupVault() {
  const jsonStr = buildFullVaultPayload();
  if (window.AndroidBridge && typeof window.AndroidBridge.exportBackupToDownloads === 'function') {
    window.AndroidBridge.exportBackupToDownloads(jsonStr);
  } else {
    const a = document.createElement('a');
    a.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(jsonStr);
    a.download = `DailyDiscipline_Vault_${isoDate(new Date())}.json`;
    a.click();
    showToast('💾 3-Year Backup JSON downloaded!');
  }
}

function triggerImportBackupVault() {
  if (window.AndroidBridge && typeof window.AndroidBridge.importBackupFromDevice === 'function') {
    window.AndroidBridge.importBackupFromDevice();
  } else {
    document.getElementById('web-restore-vault-input')?.click();
  }
}

function onWebRestoreVaultFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = ev => applyVaultJsonString(ev.target.result);
  r.readAsText(file);
  e.target.value = '';
}

function onBackupJsonImported(base64Str) {
  try {
    const decoded = decodeURIComponent(escape(atob(base64Str)));
    applyVaultJsonString(decoded);
  } catch (e) {
    try { applyVaultJsonString(atob(base64Str)); } catch {}
  }
}

function applyVaultJsonString(jsonStr) {
  try {
    const obj = JSON.parse(jsonStr);
    const d = obj.data || obj;
    if (d.habits) habits = d.habits;
    if (d.cellData) cellData = d.cellData;
    if (d.cellNotes) cellNotes = d.cellNotes;
    if (d.taskData) taskData = d.taskData;
    if (d.core5Habits && d.core5Habits.length === 5) core5Habits = d.core5Habits;
    if (d.core5Progress) core5Progress = d.core5Progress;
    if (d.claimedOffers) claimedOffers = d.claimedOffers;
    if (typeof d.bonusXp === 'number') bonusXp = d.bonusXp;
    if (d.noteData) noteData = d.noteData;
    if (d.unlockedBadges) unlockedBadges = d.unlockedBadges;
    if (d.timeTableSlots) timeTableSlots = d.timeTableSlots;
    if (obj.geminiApiKey) localStorage.setItem('ddt_gemini_api_key', obj.geminiApiKey);

    localStorage.setItem('ddt_habits', JSON.stringify(habits));
    localStorage.setItem('ddt_data', JSON.stringify(cellData));
    localStorage.setItem('ddt_notes_cells', JSON.stringify(cellNotes));
    localStorage.setItem('ddt_tasks', JSON.stringify(taskData));
    localStorage.setItem('ddt_core5_habits', JSON.stringify(core5Habits));
    localStorage.setItem('ddt_core5_progress', JSON.stringify(core5Progress));
    localStorage.setItem('ddt_claimed_offers', JSON.stringify(claimedOffers));
    localStorage.setItem('ddt_bonus_xp', JSON.stringify(bonusXp));
    localStorage.setItem('ddt_notes', JSON.stringify(noteData));
    localStorage.setItem('ddt_badges', JSON.stringify(unlockedBadges));
    localStorage.setItem('ddt_timetable_slots', JSON.stringify(timeTableSlots));

    renderAll();
    checkProgression();
    showToast('✅ 3-Year Backup Vault restored completely!');
  } catch (err) {
    showToast('⚠️ Failed to parse backup file.');
  }
}

// ── POINT 5c: PERSISTENT DRAGGABLE AI CHATBOT + 1/6th COMPACT DRAWER ──
function initDraggableAiFab() {
  const fab = document.getElementById('ai-fab-btn');
  if (!fab) return;

  const savedPos = load('ddt_ai_fab_pos', null);
  if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') {
    const safeL = Math.max(8, Math.min(window.innerWidth - 58, savedPos.left));
    const safeT = Math.max(60, Math.min(window.innerHeight - 130, savedPos.top));
    fab.style.left = safeL + 'px';
    fab.style.top = safeT + 'px';
    fab.style.right = 'auto';
    fab.style.bottom = 'auto';
  }

  let isDragging = false;
  let movedDist = 0;
  let startX = 0, startY = 0, origL = 0, origT = 0;

  const startDrag = (clientX, clientY) => {
    const rect = fab.getBoundingClientRect();
    startX = clientX;
    startY = clientY;
    origL = rect.left;
    origT = rect.top;
    movedDist = 0;
    isDragging = true;
  };

  const onMove = (clientX, clientY) => {
    if (!isDragging) return;
    const dx = clientX - startX;
    const dy = clientY - startY;
    movedDist = Math.hypot(dx, dy);
    if (movedDist > 4) {
      const nextL = Math.max(6, Math.min(window.innerWidth - 56, origL + dx));
      const nextT = Math.max(56, Math.min(window.innerHeight - 80, origT + dy));
      fab.style.left = nextL + 'px';
      fab.style.top = nextT + 'px';
      fab.style.right = 'auto';
      fab.style.bottom = 'auto';
    }
  };

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    if (movedDist < 8) {
      toggleAiChatbot();
    } else {
      const rect = fab.getBoundingClientRect();
      try { localStorage.setItem('ddt_ai_fab_pos', JSON.stringify({ left: rect.left, top: rect.top })); } catch {}
    }
  };

  fab.addEventListener('touchstart', e => {
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);
  }, { passive: true });
  fab.addEventListener('touchmove', e => {
    if (!isDragging) return;
    const t = e.touches[0];
    onMove(t.clientX, t.clientY);
    e.preventDefault();
  }, { passive: false });
  fab.addEventListener('touchend', endDrag);

  fab.addEventListener('mousedown', e => { startDrag(e.clientX, e.clientY); });
  window.addEventListener('mousemove', e => { if (isDragging) onMove(e.clientX, e.clientY); });
  window.addEventListener('mouseup', () => { if (isDragging) endDrag(); });
}

function toggleAiChatbot(forceState) {
  const drawer = document.getElementById('ai-chat-drawer');
  if (!drawer) return;
  if (typeof forceState === 'boolean') {
    drawer.classList.toggle('open', forceState);
  } else {
    drawer.classList.toggle('open');
  }
  if (drawer.classList.contains('open')) {
    setTimeout(() => document.getElementById('ai-chat-input')?.focus(), 120);
  }
}

function toggleAiChatSize() {
  const drawer = document.getElementById('ai-chat-drawer');
  if (drawer) drawer.classList.toggle('expanded');
}

function sendQuickChatPrompt(msg) {
  const inp = document.getElementById('ai-chat-input');
  if (inp) inp.value = msg;
  submitAiChatMessage(msg);
}

function handleAiChatSubmit(e) {
  e.preventDefault();
  const inp = document.getElementById('ai-chat-input');
  const text = inp ? inp.value.trim() : '';
  if (!text) return;
  if (inp) inp.value = '';
  submitAiChatMessage(text);
}

async function submitAiChatMessage(userText) {
  const box = document.getElementById('ai-chat-messages');
  if (!box) return;

  const uDiv = document.createElement('div');
  uDiv.className = 'ai-msg user';
  uDiv.textContent = userText;
  box.appendChild(uDiv);

  const bDiv = document.createElement('div');
  bDiv.className = 'ai-msg bot';
  bDiv.textContent = 'Thinking...';
  box.appendChild(bDiv);
  box.scrollTop = box.scrollHeight;

  const ctx = buildDisciplineContextSummary();
  const offlineReply = `ನಿಮ್ಮ ಸ್ಥಿತಿ: ${ctx.split('|')[1]}. ಕೇವಲ 1 ಸಣ್ಣ ಹೆಜ್ಜೆ ತೆಗೆದುಕೊಳ್ಳಿ: ಇಂದಿನ Target ಮೇಲೆ ಈಗ 25 ನಿಮಿಷ ಫೋಕಸ್ ಮಾಡಿ!`;
  const res = await callGeminiAI(
    `User asks: "${userText}". User live data: ${ctx}. Give a helpful, punchy reply in 2-4 sentences (Kannada+English friendly).`,
    'You are an inline compact Discipline & Anti-Addiction Gemini Assistant inside the user app. Be encouraging, sharp, concise.',
    offlineReply
  );

  bDiv.textContent = res.text;
  box.scrollTop = box.scrollHeight;
}

function onLaunchedFromAlarm(tabName) {
  if (tabName) {
    switchTab(tabName);
  }
  if (tabName === 'tasks') {
    showToast('📝 Enter all 5 Tasks + Today Target (6) to permanently stop 9 AM alarm!');
  }
}

// ── KEYBOARD SHORTCUTS ────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (e.key === 'Escape') {
    closeModal('report-modal');
    closeModal('share-modal');
    closeModal('habit-picker-modal');
    closeModal('core5-habits-modal');
    closeModal('sos-modal');
    closeModal('winddown-modal');
    toggleAiChatbot(false);
    closeSoundMenu();
    closeAchPopup();
    closeLevelUpPopup();
    closeNotePopup();
    const sb = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sb) sb.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
  }

  if (activeTab === 'tracker' || activeTab === 'tasks') {
    if (e.key === 'ArrowLeft')  changeWeek(-1);
    if (e.key === 'ArrowRight') changeWeek(1);
    if (e.key === 't' || e.key === 'T') goToday();
  }

  if (activeTab === 'calendar') {
    if (e.key === 'ArrowLeft')  changeMonth(-1);
    if (e.key === 'ArrowRight') changeMonth(1);
  }
});

// Close modal and sound menu when tapping outside content
document.addEventListener('click', e => {
  if (e.target && e.target.classList && e.target.classList.contains('modal') && e.target.classList.contains('show')) {
    e.target.classList.remove('show');
  }
  const soundWrapper = document.getElementById('sound-menu-wrapper');
  if (soundWrapper && !soundWrapper.contains(e.target)) {
    closeSoundMenu();
  }
});

// ── INIT ──────────────────────────────────────────────
setQuote();
renderAll();
renderTargetOffers();
checkProgression();
loadAlarmSettings();
loadSoundAndAlertToggles();
loadGeminiAndHalfHourSettings();
renderSettingsCore5Preview();
renderTimeTable();
checkMorning6Requirement(false);
checkAndNotifyHabitsCompletion();
syncAndroidWidget();
initDraggableAiFab();
fakeCompetitors = generateFakeCompetitors();

// Record app opened and stop any ringing alarm on startup
if (typeof window !== 'undefined' && window.AndroidBridge) {
  if (typeof window.AndroidBridge.recordAppOpened === 'function') {
    window.AndroidBridge.recordAppOpened();
  }
  if (typeof window.AndroidBridge.stopActiveAlarm === 'function') {
    window.AndroidBridge.stopActiveAlarm();
  }
}

// ── GLOBAL WINDOW BINDINGS ────────────────────────────
if (typeof window !== 'undefined') {
  window.pullFromCloud = pullFromCloud;
  window.pushToCloud = pushToCloud;
  window.saveAlarmSettings = saveAlarmSettings;
  window.triggerAndroidAlarmTest = triggerAndroidAlarmTest;
  window.rescheduleAndroidAlarms = rescheduleAndroidAlarms;
  window.previewSelectedTone = previewSelectedTone;
  window.previewTone = previewTone;
  window.toggleSoundMenu = toggleSoundMenu;
  window.closeSoundMenu = closeSoundMenu;
  window.onSoundToggleChange = onSoundToggleChange;

  window.toggleCore5Habit = toggleCore5Habit;
  window.openCore5HabitsModal = openCore5HabitsModal;
  window.saveCore5HabitsModal = saveCore5HabitsModal;
  window.saveGeminiApiKey = saveGeminiApiKey;
  window.testGeminiConnection = testGeminiConnection;
  window.openSosModal = openSosModal;
  window.closeSosModal = closeSosModal;
  window.startSosTimer = startSosTimer;
  window.fetchGeminiSosRescue = fetchGeminiSosRescue;
  window.generateGeminiMorningPlan = generateGeminiMorningPlan;
  window.runGeminiNightAudit = runGeminiNightAudit;
  window.runGeminiRelapsePredictor = runGeminiRelapsePredictor;
  window.rolloverYesterdayTasks = rolloverYesterdayTasks;
  window.aiRebuildTimeTable = aiRebuildTimeTable;
  window.saveHalfHourSettings = saveHalfHourSettings;
  window.previewChimePreset = previewChimePreset;
  window.previewTimetableMsgPreset = previewTimetableMsgPreset;
  window.importCustomAudio = importCustomAudio;
  window.onCustomAudioImported = onCustomAudioImported;
  window.testWatchChimeNow = testWatchChimeNow;
  window.testTimetable4SlotNow = testTimetable4SlotNow;
  window.checkAndroidPopupPermission = checkAndroidPopupPermission;
  window.openWindDownModal = openWindDownModal;
  window.completeWindDown = completeWindDown;
  window.exportFullBackupVault = exportFullBackupVault;
  window.triggerImportBackupVault = triggerImportBackupVault;
  window.onWebRestoreVaultFile = onWebRestoreVaultFile;
  window.onBackupJsonImported = onBackupJsonImported;
  window.toggleAiChatbot = toggleAiChatbot;
  window.toggleAiChatSize = toggleAiChatSize;
  window.sendQuickChatPrompt = sendQuickChatPrompt;
  window.handleAiChatSubmit = handleAiChatSubmit;
  window.onLaunchedFromAlarm = onLaunchedFromAlarm;

  window.addTimeSlot = addTimeSlot;
  window.deleteTimeSlot = deleteTimeSlot;
  window.updateSlotField = updateSlotField;
  window.saveAndSyncTimeTable = saveAndSyncTimeTable;
  window.onHabitDragStart = onHabitDragStart;
  window.onSlotDragOver = onSlotDragOver;
  window.onSlotDragLeave = onSlotDragLeave;
  window.onSlotDrop = onSlotDrop;
  window.onSlotTitleInput = onSlotTitleInput;
  window.onSlotInputBlur = onSlotInputBlur;
  window.insertHabitIntoSlot = insertHabitIntoSlot;

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      pullFromCloud(false);
      checkMorning6Requirement(false);
      checkAndNotifyHabitsCompletion();
      syncAndroidWidget();
      if (window.AndroidBridge && typeof window.AndroidBridge.stopActiveAlarm === 'function') {
        window.AndroidBridge.stopActiveAlarm();
      }
    }
  });

  setTimeout(() => pullFromCloud(true), 300);
}
