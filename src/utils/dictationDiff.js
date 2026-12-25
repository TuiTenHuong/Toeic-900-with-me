function normalizeWord(word) {
  return (word || '')
    .toLowerCase()
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, '')
    .replace(/[’']/g, "'");
}

function tokenizeWords(text) {
  return (text || '')
    .trim()
    .split(/\s+/)
    .filter((raw) => normalizeWord(raw).length > 0);
}

/**
 * Evaluates a user's dictation attempt against target text using LCS word diff.
 */
export function evaluateDictation(userText, targetText) {
  const targetRaw = tokenizeWords(targetText);
  const userRaw = tokenizeWords(userText);

  const targetNorm = targetRaw.map(normalizeWord);
  const userNorm = userRaw.map(normalizeWord);

  const m = targetNorm.length;
  const n = userNorm.length;

  if (m === 0) {
    return { accuracy: 0, correctCount: 0, totalWords: 0, tokens: [] };
  }

  // Build LCS DP table
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (targetNorm[i - 1] === userNorm[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack to build aligned tokens
  const reversed = [];
  let i = m;
  let j = n;
  let correctCount = 0;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && targetNorm[i - 1] === userNorm[j - 1]) {
      reversed.push({ text: targetRaw[i - 1], status: 'correct' });
      correctCount += 1;
      i -= 1;
      j -= 1;
    } else if (i > 0 && (j === 0 || dp[i - 1][j] >= dp[i][j - 1])) {
      reversed.push({ text: targetRaw[i - 1], status: 'missing' });
      i -= 1;
    } else {
      reversed.push({ text: userRaw[j - 1], status: 'extra' });
      j -= 1;
    }
  }

  const tokens = reversed.reverse();
  const accuracy = Math.round((correctCount / m) * 100);

  return {
    accuracy,
    correctCount,
    totalWords: m,
    tokens,
  };
}

/**
 * Returns the next missing word (original punctuation stripped cleanly) as a hint.
 */
export function getNextHintWord(userText, targetText) {
  const result = evaluateDictation(userText, targetText);
  const firstMissing = result.tokens.find((t) => t.status === 'missing');
  return firstMissing ? firstMissing.text : null;
}
