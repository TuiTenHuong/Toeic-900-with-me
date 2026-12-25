const DAY_MS = 86400000;
const CLEAR_PROGRESSION = [1, 3, 7, 14, 30];

export const DEFAULT_CARD_STATE = {
  streak: 0,
  intervalDays: 0,
  dueAt: 0,
  reviews: 0,
  lastRating: null,
};

/**
 * Simple 3-button Spaced Repetition scheduler:
 * - 'forgot' (Quên): reset streak, review again immediately
 * - 'fuzzy'  (Nhớ mờ): keep/start short interval (1 → max 7 days)
 * - 'clear'  (Rất rõ): advance through 1 → 3 → 7 → 14 → 30 days
 */
export function scheduleCard(prevState = DEFAULT_CARD_STATE, rating, nowMs = Date.now()) {
  const prev = { ...DEFAULT_CARD_STATE, ...(prevState || {}) };
  const reviews = (prev.reviews || 0) + 1;

  if (rating === 'forgot') {
    return {
      streak: 0,
      intervalDays: 0,
      dueAt: nowMs,
      reviews,
      lastRating: 'forgot',
    };
  }

  if (rating === 'fuzzy') {
    const streak = Math.max(1, prev.streak || 0);
    const intervalDays =
      prev.intervalDays <= 1 ? 1 : Math.min(7, Math.round(prev.intervalDays * 1.5));
    return {
      streak,
      intervalDays,
      dueAt: nowMs + intervalDays * DAY_MS,
      reviews,
      lastRating: 'fuzzy',
    };
  }

  // 'clear'
  const streak = (prev.streak || 0) + 1;
  const intervalDays = CLEAR_PROGRESSION[Math.min(streak - 1, CLEAR_PROGRESSION.length - 1)];
  return {
    streak,
    intervalDays,
    dueAt: nowMs + intervalDays * DAY_MS,
    reviews,
    lastRating: 'clear',
  };
}

export function getNextIntervalLabels(prevState) {
  const fuzzy = scheduleCard(prevState, 'fuzzy', 0);
  const clear = scheduleCard(prevState, 'clear', 0);
  return {
    forgot: 'Ôn lại ngay',
    fuzzy: `+${fuzzy.intervalDays} ngày`,
    clear: `+${clear.intervalDays} ngày`,
  };
}

export function isCardDue(cardState, nowMs = Date.now()) {
  if (!cardState || !cardState.dueAt) return true;
  return cardState.dueAt <= nowMs;
}

export function getDeckStats(cards = [], progressMap = {}, nowMs = Date.now()) {
  let dueCount = 0;
  let masteredCount = 0;
  let learningCount = 0;

  for (const card of cards) {
    const state = progressMap[card.id];
    if (isCardDue(state, nowMs)) {
      dueCount += 1;
    }
    if (state && state.intervalDays >= 7) {
      masteredCount += 1;
    } else if (state && state.reviews > 0) {
      learningCount += 1;
    }
  }

  return {
    total: cards.length,
    dueCount,
    masteredCount,
    learningCount,
  };
}
