export const PART_PACE_TARGETS = {
  5: 25,
  6: 35,
  7: 55,
};

export function formatDuration(totalSeconds = 0) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getPaceVerdict(avgSeconds, targetSeconds) {
  if (!avgSeconds || avgSeconds <= 0) {
    return { label: 'Chưa có dữ liệu', tone: 'neutral', delta: 0 };
  }
  const delta = Number((avgSeconds - targetSeconds).toFixed(1));
  if (avgSeconds <= targetSeconds) {
    return { label: 'Đạt chuẩn 950+', tone: 'good', delta };
  }
  if (avgSeconds <= targetSeconds * 1.2) {
    return { label: 'Hơi chậm', tone: 'warn', delta };
  }
  return { label: 'Cần tăng tốc', tone: 'slow', delta };
}

export function computeReadingSummary({
  questions = [],
  answersMap = {},
  elapsedSeconds = 0,
  questionTimings = {},
}) {
  const totalQuestions = questions.length;
  const answeredQuestions = questions.filter((q) => Boolean(answersMap[q.id]));
  const answeredCount = answeredQuestions.length;
  const correctCount = answeredQuestions.filter((q) => answersMap[q.id] === q.answer).length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const safeElapsed = Math.max(0, Math.round(Number(elapsedSeconds) || 0));
  const avgSecondsPerQuestion =
    answeredCount > 0 ? Number((safeElapsed / answeredCount).toFixed(1)) : 0;

  // Weighted benchmark target based on answered (or total) questions
  const benchmarkPool = answeredCount > 0 ? answeredQuestions : questions;
  const overallTarget =
    benchmarkPool.length > 0
      ? Math.round(
          benchmarkPool.reduce((sum, q) => sum + (PART_PACE_TARGETS[q.part] || 45), 0) /
            benchmarkPool.length
        )
      : 45;

  const overallVerdict = getPaceVerdict(avgSecondsPerQuestion, overallTarget);

  const partNumbers = Array.from(new Set(questions.map((q) => q.part))).sort((a, b) => a - b);
  const byPart = partNumbers.map((part) => {
    const partQs = questions.filter((q) => q.part === part);
    const partAnswered = partQs.filter((q) => Boolean(answersMap[q.id]));
    const partCorrect = partAnswered.filter((q) => answersMap[q.id] === q.answer).length;
    const timedValues = partAnswered
      .map((q) => Number(questionTimings[q.id]))
      .filter((v) => Number.isFinite(v) && v > 0);

    let avgSeconds = 0;
    if (timedValues.length > 0) {
      avgSeconds = Number(
        (timedValues.reduce((s, v) => s + v, 0) / timedValues.length).toFixed(1)
      );
    } else if (partAnswered.length > 0 && avgSecondsPerQuestion > 0) {
      avgSeconds = avgSecondsPerQuestion;
    }

    const targetSeconds = PART_PACE_TARGETS[part] || 45;
    return {
      part,
      total: partQs.length,
      answered: partAnswered.length,
      correct: partCorrect,
      accuracy:
        partAnswered.length > 0 ? Math.round((partCorrect / partAnswered.length) * 100) : 0,
      avgSeconds,
      targetSeconds,
      verdict: getPaceVerdict(avgSeconds, targetSeconds),
    };
  });

  return {
    id: `rs-${Date.now()}`,
    completedAt: new Date().toISOString(),
    totalQuestions,
    answeredCount,
    correctCount,
    accuracy,
    elapsedSeconds: safeElapsed,
    avgSecondsPerQuestion,
    overallTarget,
    overallVerdict,
    byPart,
  };
}
