const THEME_KEY = 'toeic950_theme';
const GOALS_KEY = 'toeic950_goals';
const ATTEMPTS_KEY = 'toeic950_attempts';
const LISTENING_PREFS_KEY = 'toeic950_listening_prefs';
const READING_HIGHLIGHTS_KEY = 'toeic950_reading_highlights';
const READING_SESSIONS_KEY = 'toeic950_reading_sessions';
const SRS_PROGRESS_KEY = 'toeic950_srs_progress';
const CUSTOM_FLASHCARDS_KEY = 'toeic950_custom_flashcards';
const SFX_KEY = 'toeic950_sfx_enabled';
const CUSTOM_QUESTIONS_KEY = 'toeic950_custom_questions';
const DAILY_MIX_KEY = 'toeic950_daily_mix';

export const DEFAULT_GOALS = {
  currentScore: 910,
  targetScore: 950,
  listeningTarget: 485,
  readingTarget: 465,
  dailyQuestionGoal: 20,
};

export const DEFAULT_LISTENING_PREFS = {
  accent: 'US',
  rate: 1.0,
  readPart2Options: true,
  highlightKeywords: true,
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function getTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Fallback to dark
  }
  // Dark Mode is the default (Duolingo-style)
  return 'dark';
}

export function setTheme(theme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore errors
  }
}

export function getGoals() {
  const saved = safeRead(GOALS_KEY, null);
  if (!saved || typeof saved !== 'object') return DEFAULT_GOALS;
  return {
    currentScore: Number(saved.currentScore) || DEFAULT_GOALS.currentScore,
    targetScore: Number(saved.targetScore) || DEFAULT_GOALS.targetScore,
    listeningTarget: Number(saved.listeningTarget) || DEFAULT_GOALS.listeningTarget,
    readingTarget: Number(saved.readingTarget) || DEFAULT_GOALS.readingTarget,
    dailyQuestionGoal: Number(saved.dailyQuestionGoal) || DEFAULT_GOALS.dailyQuestionGoal,
  };
}

export function saveGoals(nextGoals) {
  const merged = { ...DEFAULT_GOALS, ...nextGoals };
  safeWrite(GOALS_KEY, merged);
  return merged;
}

export function getAttempts() {
  const saved = safeRead(ATTEMPTS_KEY, {});
  return saved && typeof saved === 'object' ? saved : {};
}

export function recordAttempt(questionId, selected, isCorrect) {
  const attempts = getAttempts();
  const prev = attempts[questionId] || {};
  const next = {
    ...attempts,
    [questionId]: {
      ...prev,
      selected,
      isCorrect,
      flagged: Boolean(prev.flagged),
      answeredAt: new Date().toISOString(),
    },
  };
  safeWrite(ATTEMPTS_KEY, next);
  return next;
}

export function toggleFlagQuestion(questionId) {
  const attempts = getAttempts();
  const prev = attempts[questionId] || {};
  const next = {
    ...attempts,
    [questionId]: {
      ...prev,
      flagged: !prev.flagged,
    },
  };
  safeWrite(ATTEMPTS_KEY, next);
  return next;
}

export function clearQuestionAttempt(questionId) {
  const attempts = getAttempts();
  if (!(questionId in attempts)) return attempts;
  const next = { ...attempts };
  delete next[questionId];
  safeWrite(ATTEMPTS_KEY, next);
  return next;
}

export function resetAttempts() {
  safeWrite(ATTEMPTS_KEY, {});
  return {};
}

export function getListeningPrefs() {
  const saved = safeRead(LISTENING_PREFS_KEY, null);
  if (!saved || typeof saved !== 'object') return DEFAULT_LISTENING_PREFS;
  return {
    accent: ['US', 'UK', 'AU'].includes(saved.accent) ? saved.accent : DEFAULT_LISTENING_PREFS.accent,
    rate: [0.9, 1.0, 1.15, 1.25].includes(Number(saved.rate))
      ? Number(saved.rate)
      : DEFAULT_LISTENING_PREFS.rate,
    readPart2Options:
      typeof saved.readPart2Options === 'boolean'
        ? saved.readPart2Options
        : DEFAULT_LISTENING_PREFS.readPart2Options,
    highlightKeywords:
      typeof saved.highlightKeywords === 'boolean'
        ? saved.highlightKeywords
        : DEFAULT_LISTENING_PREFS.highlightKeywords,
  };
}

export function saveListeningPrefs(partial) {
  const merged = { ...getListeningPrefs(), ...partial };
  safeWrite(LISTENING_PREFS_KEY, merged);
  return merged;
}

export function getReadingHighlights() {
  const saved = safeRead(READING_HIGHLIGHTS_KEY, {});
  return saved && typeof saved === 'object' ? saved : {};
}

export function saveReadingHighlights(map) {
  safeWrite(READING_HIGHLIGHTS_KEY, map || {});
  return map || {};
}

export function getReadingSessions() {
  const saved = safeRead(READING_SESSIONS_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveReadingSession(session) {
  const existing = getReadingSessions();
  const next = [session, ...existing].slice(0, 20);
  safeWrite(READING_SESSIONS_KEY, next);
  return next;
}

export function getSrsProgress() {
  const saved = safeRead(SRS_PROGRESS_KEY, {});
  return saved && typeof saved === 'object' ? saved : {};
}

export function saveSrsProgress(map) {
  safeWrite(SRS_PROGRESS_KEY, map || {});
  return map || {};
}

export function getCustomFlashcards() {
  const saved = safeRead(CUSTOM_FLASHCARDS_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveCustomFlashcards(list) {
  safeWrite(CUSTOM_FLASHCARDS_KEY, Array.isArray(list) ? list : []);
  return Array.isArray(list) ? list : [];
}

export function getSfxEnabled() {
  try {
    const raw = window.localStorage.getItem(SFX_KEY);
    if (raw === 'false') return false;
  } catch {
    // Default enabled
  }
  return true;
}

export function setSfxEnabled(enabled) {
  try {
    window.localStorage.setItem(SFX_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore errors
  }
  return Boolean(enabled);
}

export function getCustomQuestions() {
  const saved = safeRead(CUSTOM_QUESTIONS_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveCustomQuestions(list) {
  const safe = Array.isArray(list) ? list : [];
  safeWrite(CUSTOM_QUESTIONS_KEY, safe);
  return safe;
}

export function getDailyMixState() {
  const saved = safeRead(DAILY_MIX_KEY, null);
  return saved && typeof saved === 'object' ? saved : null;
}

export function saveDailyMixState(state) {
  safeWrite(DAILY_MIX_KEY, state || null);
  return state || null;
}

export function saveRawAttempts(map) {
  safeWrite(ATTEMPTS_KEY, map && typeof map === 'object' ? map : {});
}

export function saveRawReadingSessions(list) {
  safeWrite(READING_SESSIONS_KEY, Array.isArray(list) ? list.slice(0, 20) : []);
}

export function clearAllAppData() {
  const keys = [
    THEME_KEY,
    GOALS_KEY,
    ATTEMPTS_KEY,
    LISTENING_PREFS_KEY,
    READING_HIGHLIGHTS_KEY,
    READING_SESSIONS_KEY,
    SRS_PROGRESS_KEY,
    CUSTOM_FLASHCARDS_KEY,
    SFX_KEY,
    CUSTOM_QUESTIONS_KEY,
    DAILY_MIX_KEY,
  ];
  for (const key of keys) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore errors
    }
  }
}
