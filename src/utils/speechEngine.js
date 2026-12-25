export const SPEECH_RATES = [0.9, 1.0, 1.15, 1.25];

export const ACCENT_OPTIONS = [
  { id: 'US', lang: 'en-US', label: 'Anh–Mỹ (US)', short: 'US' },
  { id: 'UK', lang: 'en-GB', label: 'Anh–Anh (UK)', short: 'UK' },
  { id: 'AU', lang: 'en-AU', label: 'Anh–Úc (AU)', short: 'AU' },
];

let activeSessionId = 0;
let activeTimerId = null;
// Keep a strong reference so iOS Safari / Android Chrome GC never drops an active utterance
let activeUtterance = null;

function normalizeLang(lang) {
  return String(lang || '').replace(/_/g, '-').toLowerCase();
}

function isMobileDevice() {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '');
}

export function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function getEnglishVoices() {
  if (!isSpeechSupported()) return [];
  const all = window.speechSynthesis.getVoices() || [];
  return all.filter((v) => normalizeLang(v.lang).startsWith('en'));
}

export function subscribeVoices(callback) {
  if (!isSpeechSupported()) {
    callback([]);
    return () => {};
  }

  const emit = () => callback(getEnglishVoices());
  emit();

  // iOS Safari builds sometimes populate voices lazily without firing voiceschanged
  const t1 = window.setTimeout(emit, 250);
  const t2 = window.setTimeout(emit, 1000);

  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', emit);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.speechSynthesis.removeEventListener('voiceschanged', emit);
    };
  }

  const prev = window.speechSynthesis.onvoiceschanged;
  window.speechSynthesis.onvoiceschanged = emit;
  return () => {
    window.clearTimeout(t1);
    window.clearTimeout(t2);
    window.speechSynthesis.onvoiceschanged = prev || null;
  };
}

function scoreVoiceQuality(voice) {
  const name = (voice.name || '').toLowerCase();
  const mobile = isMobileDevice();
  let score = 0;

  if (name.includes('natural')) score += 4;
  if (name.includes('neural')) score += 4;
  if (name.includes('enhanced')) score += 3;
  if (name.includes('google')) score += 3;
  if (name.includes('microsoft')) score += 2;
  if (
    /aria|guy|jenny|sonia|libby|natasha|samantha|daniel|karen|alex|siri|aaron|nicky|arthur|martha|tessa|moira|compact/.test(
      name
    )
  ) {
    score += 2;
  }

  if (mobile) {
    if (voice.localService) score += 4;
    if (voice.default) score += 3;
  } else {
    if (voice.localService) score += 0.5;
    if (voice.default) score += 0.5;
  }

  return score;
}

function looksFemale(voice) {
  const n = (voice.name || '').toLowerCase();
  return /female|zira|hazel|susan|samantha|karen|libby|sonia|natasha|jenny|aria|clara|ava|emma|fiona|moira|tessa|victoria|serena|nicky|martha/.test(
    n
  );
}

function looksMale(voice) {
  const n = (voice.name || '').toLowerCase();
  return /male|david|mark|george|ryan|guy|daniel|oliver|william|james|thomas|richard|arthur|brandon|andrew|alex|aaron/.test(
    n
  );
}

export function pickVoice(voices, accentId = 'US', speakerHint = '') {
  if (!voices || voices.length === 0) return { voice: null, pitch: 1.0 };

  const accentObj = ACCENT_OPTIONS.find((a) => a.id === accentId) || ACCENT_OPTIONS[0];
  const targetLang = normalizeLang(accentObj.lang);

  // Tier 1: Exact normalized locale match (e.g. en-us, en-gb, en-au)
  let pool = voices.filter((v) => normalizeLang(v.lang) === targetLang);

  // Tier 2: Prefix match on normalized locale (e.g. en-us*, en-gb*, en-au*)
  if (pool.length === 0) {
    pool = voices.filter((v) => normalizeLang(v.lang).startsWith(targetLang.slice(0, 5)));
  }

  // Tier 3: Default English voice or en-us fallback pool
  if (pool.length === 0) {
    const defaultEn = voices.filter((v) => v.default);
    const enUsPool = voices.filter((v) => normalizeLang(v.lang).startsWith('en-us'));
    pool = defaultEn.length > 0 ? defaultEn : enUsPool;
  }

  // Tier 4: Any English voice in list
  if (pool.length === 0) {
    pool = voices;
  }

  const sorted = [...pool].sort((a, b) => scoreVoiceQuality(b) - scoreVoiceQuality(a));
  const hint = (speakerHint || '').toLowerCase();

  if (hint.includes('woman')) {
    const female = sorted.find(looksFemale);
    if (female) return { voice: female, pitch: 1.02 };
    const alt = sorted[1] || sorted[0];
    return { voice: alt, pitch: 1.08 };
  }

  if (hint.includes('man')) {
    const male = sorted.find(looksMale);
    if (male) return { voice: male, pitch: 0.96 };
    return { voice: sorted[0], pitch: 0.94 };
  }

  return { voice: sorted[0], pitch: 1.0 };
}

export function stopSpeaking() {
  activeSessionId += 1;
  activeUtterance = null;
  if (activeTimerId !== null) {
    window.clearTimeout(activeTimerId);
    activeTimerId = null;
  }
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser cancel errors
    }
  }
}

export function speakSequence(
  items,
  { accent = 'US', rate = 1.0, onItemStart, onEnd, onError } = {}
) {
  let wasBusy = false;
  if (isSpeechSupported()) {
    try {
      wasBusy = Boolean(window.speechSynthesis.speaking || window.speechSynthesis.pending);
    } catch {
      wasBusy = false;
    }
  }

  stopSpeaking();

  if (!isSpeechSupported()) {
    if (onError) onError(new Error('Trình duyệt không hỗ trợ Web Speech API.'));
    return { stop: () => {} };
  }

  const queue = (items || []).filter((item) => item && item.text && item.text.trim().length > 0);
  if (queue.length === 0) {
    if (onEnd) onEnd();
    return { stop: () => {} };
  }

  const sessionId = activeSessionId;
  const accentObj = ACCENT_OPTIONS.find((a) => a.id === accent) || ACCENT_OPTIONS[0];
  const mobile = isMobileDevice();

  const speakAt = (idx, useSystemDefault = false) => {
    if (sessionId !== activeSessionId) return;
    if (idx >= queue.length) {
      activeUtterance = null;
      if (onEnd) onEnd();
      return;
    }

    const item = queue[idx];
    const utterance = new window.SpeechSynthesisUtterance(item.text);
    const liveVoices = useSystemDefault ? [] : getEnglishVoices();
    const { voice, pitch } = useSystemDefault
      ? { voice: null, pitch: 1.0 }
      : pickVoice(liveVoices, accent, item.speaker);

    if (useSystemDefault) {
      utterance.lang = 'en-US';
    } else if (voice) {
      utterance.voice = voice;
      utterance.lang = normalizeLang(voice.lang) || accentObj.lang;
    } else {
      utterance.lang = accentObj.lang;
    }

    utterance.rate = Math.min(2.0, Math.max(0.5, Number(rate) || 1.0));
    utterance.pitch = pitch;

    activeUtterance = utterance;

    utterance.onstart = () => {
      if (sessionId !== activeSessionId) return;
      if (onItemStart) onItemStart(idx, item);
    };

    utterance.onend = () => {
      if (sessionId !== activeSessionId) return;
      activeUtterance = null;
      const pauseMs = Number(item.pauseAfterMs) || 350;
      activeTimerId = window.setTimeout(() => {
        activeTimerId = null;
        speakAt(idx + 1, useSystemDefault);
      }, pauseMs);
    };

    utterance.onerror = (event) => {
      if (sessionId !== activeSessionId) return;
      if (event?.error === 'canceled' || event?.error === 'interrupted') return;

      const hadVoice = Boolean(utterance.voice);
      activeUtterance = null;

      // Retry once with the mobile OS default English voice if a specific voice failed
      if (hadVoice && !useSystemDefault) {
        speakAt(idx, true);
        return;
      }

      if (onError) onError(event);
    };

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      activeUtterance = null;
      if (sessionId === activeSessionId && onError) onError(err);
    }
  };

  // On mobile/iOS or when idle, invoke speak() synchronously inside user gesture to unlock audio
  if (mobile || !wasBusy) {
    speakAt(0);
  } else {
    // Slight micro-delay avoids desktop Chrome swallowing first utterance right after cancel()
    activeTimerId = window.setTimeout(() => {
      activeTimerId = null;
      speakAt(0);
    }, 40);
  }

  return {
    stop: () => {
      if (sessionId === activeSessionId) {
        stopSpeaking();
      }
    },
  };
}
