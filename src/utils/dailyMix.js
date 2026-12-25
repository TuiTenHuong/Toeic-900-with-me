/**
 * Daily Mix engine — builds a daily set of 15 questions prioritizing:
 * 1) Unanswered questions (fresh each day via deterministic date-seeded shuffle)
 * 2) Wrong or flagged questions (oldest answeredAt first)
 * 3) Previously correct questions (only if needed to top up to `count`)
 */

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(dateKey) {
  if (!dateKey || !dateKey.includes('-')) return dateKey || '';
  const [y, m, d] = dateKey.split('-');
  return `${d}/${m}/${y}`;
}

function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(items, seedStr) {
  const arr = [...items];
  const rand = mulberry32(hashSeed(seedStr));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getAnsweredTimestamp(attempt) {
  if (!attempt?.answeredAt) return 0;
  const ts = Date.parse(attempt.answeredAt);
  return Number.isFinite(ts) ? ts : 0;
}

export function selectDailyMixIds(
  allQuestions = [],
  attempts = {},
  { count = 15, dateKey = getTodayKey(), seedSalt = '' } = {}
) {
  const unanswered = [];
  const wrongOrFlagged = [];
  const mastered = [];

  for (const q of allQuestions) {
    const a = attempts[q.id];
    if (!a || !a.selected) {
      unanswered.push(q);
    } else if (!a.isCorrect || a.flagged) {
      wrongOrFlagged.push(q);
    } else {
      mastered.push(q);
    }
  }

  const seed = `${dateKey}|${seedSalt}`;
  const shuffledNew = seededShuffle(unanswered, `${seed}|new`);
  const sortedWrong = [...wrongOrFlagged].sort(
    (a, b) => getAnsweredTimestamp(attempts[a.id]) - getAnsweredTimestamp(attempts[b.id])
  );
  const sortedMastered = [...mastered].sort(
    (a, b) => getAnsweredTimestamp(attempts[a.id]) - getAnsweredTimestamp(attempts[b.id])
  );

  const picked = [];
  let newCount = 0;
  let oldWrongCount = 0;
  let refresherCount = 0;

  for (const q of shuffledNew) {
    if (picked.length >= count) break;
    picked.push(q.id);
    newCount += 1;
  }

  for (const q of sortedWrong) {
    if (picked.length >= count) break;
    picked.push(q.id);
    oldWrongCount += 1;
  }

  for (const q of sortedMastered) {
    if (picked.length >= count) break;
    picked.push(q.id);
    refresherCount += 1;
  }

  return {
    dateKey,
    questionIds: picked,
    newCount,
    oldWrongCount,
    refresherCount,
  };
}

export function resolveDailyMixQuestions(allQuestions = [], questionIds = []) {
  const map = new Map(allQuestions.map((q) => [q.id, q]));
  return (questionIds || []).map((id) => map.get(id)).filter(Boolean);
}
