import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Filter } from 'lucide-react';
import {
  getQuestionsBySkill,
  READING_PARTS,
  PART_5_QUESTIONS,
  PART_6_SETS,
  PART_7_SETS,
} from '../data';
import {
  getReadingHighlights,
  saveReadingHighlights,
  getReadingSessions,
  saveReadingSession,
} from '../storage/localStore';
import { addHighlightRange, removeHighlightRange } from '../utils/textHighlighter';
import { PART_PACE_TARGETS, computeReadingSummary } from '../utils/paceTracker';
import { playCorrectSound, playWrongSound } from '../utils/soundEffects';
import QuestionCard from '../components/common/QuestionCard';
import LessonTopBar from '../components/common/LessonTopBar';
import FeedbackBanner from '../components/common/FeedbackBanner';
import SplitScreenReader from '../components/reading/SplitScreenReader';
import ReadingTimerBar from '../components/reading/ReadingTimerBar';
import PaceSummaryCard from '../components/reading/PaceSummaryCard';

export default function ReadingPage({
  initialPart = 'all',
  questionBank,
  attempts,
  onAnswer,
  onToggleFlag,
  onResetQuestion,
  onExit,
  sfxEnabled = true,
  onToggleSfx,
}) {
  const activePart5 = questionBank?.part5Questions || PART_5_QUESTIONS;
  const activePart6Sets = questionBank?.part6Sets || PART_6_SETS;
  const activePart7Sets = questionBank?.part7Sets || PART_7_SETS;
  const [selectedPart, setSelectedPart] = useState(initialPart);
  const [selectedTrap, setSelectedTrap] = useState('all');

  // Timer & session state
  const [mode, setMode] = useState('exam');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [draftAnswers, setDraftAnswers] = useState({});
  const [questionTimings, setQuestionTimings] = useState({});
  const [summary, setSummary] = useState(null);
  const [recentSessions, setRecentSessions] = useState(() => getReadingSessions());
  const [feedback, setFeedback] = useState(null);
  const lastAnswerAtRef = useRef(0);

  // Highlight state
  const [highlightEnabled, setHighlightEnabled] = useState(true);
  const [highlightsMap, setHighlightsMap] = useState(() => getReadingHighlights());

  useEffect(() => {
    setSelectedPart(initialPart);
  }, [initialPart]);

  useEffect(() => {
    if (!isRunning) return undefined;
    const id = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [isRunning]);

  const allReading = useMemo(
    () =>
      questionBank?.allQuestions
        ? questionBank.allQuestions.filter((q) => q.skill === 'reading')
        : getQuestionsBySkill('reading'),
    [questionBank]
  );

  const availableTraps = useMemo(
    () =>
      Array.from(new Set(allReading.flatMap((q) => q.trapTypes || []))).sort((a, b) =>
        a.localeCompare(b, 'vi')
      ),
    [allReading]
  );

  const part6NormalizedSets = useMemo(() => {
    return activePart6Sets.map((set) => ({
      setId: set.setId,
      part: 6,
      badgeLabel: 'Part 6',
      title: set.passageTitle,
      documents: [{ label: 'Đoạn văn', title: set.passageTitle, content: set.passageText }],
      questions: set.questions,
    }));
  }, [activePart6Sets]);

  const part7NormalizedSets = useMemo(() => {
    return activePart7Sets.map((set) => ({
      setId: set.setId,
      part: 7,
      badgeLabel: set.passageType,
      title: set.documents[0]?.title || set.passageType,
      documents: set.documents,
      questions: set.questions,
    }));
  }, [activePart7Sets]);

  const part5Filtered = useMemo(() => {
    if (selectedPart !== 'all' && Number(selectedPart) !== 5) return [];
    return activePart5.filter(
      (q) => selectedTrap === 'all' || (q.trapTypes || []).includes(selectedTrap)
    );
  }, [activePart5, selectedPart, selectedTrap]);

  const part6Filtered = useMemo(() => {
    if (selectedPart !== 'all' && Number(selectedPart) !== 6) return [];
    if (selectedTrap === 'all') return part6NormalizedSets;
    return part6NormalizedSets
      .map((s) => ({
        ...s,
        questions: s.questions.filter((q) => (q.trapTypes || []).includes(selectedTrap)),
      }))
      .filter((s) => s.questions.length > 0);
  }, [part6NormalizedSets, selectedPart, selectedTrap]);

  const part7Filtered = useMemo(() => {
    if (selectedPart !== 'all' && Number(selectedPart) !== 7) return [];
    if (selectedTrap === 'all') return part7NormalizedSets;
    return part7NormalizedSets
      .map((s) => ({
        ...s,
        questions: s.questions.filter((q) => (q.trapTypes || []).includes(selectedTrap)),
      }))
      .filter((s) => s.questions.length > 0);
  }, [part7NormalizedSets, selectedPart, selectedTrap]);

  const visibleQuestions = useMemo(() => {
    return [
      ...part5Filtered,
      ...part6Filtered.flatMap((s) => s.questions.map((q) => ({ ...q, part: 6 }))),
      ...part7Filtered.flatMap((s) => s.questions.map((q) => ({ ...q, part: 7 }))),
    ];
  }, [part5Filtered, part6Filtered, part7Filtered]);

  const activeAnswersMap = useMemo(() => {
    const map = {};
    for (const q of visibleQuestions) {
      if (mode === 'exam' && !submitted) {
        if (draftAnswers[q.id]) map[q.id] = draftAnswers[q.id];
      } else if (attempts[q.id]?.selected) {
        map[q.id] = attempts[q.id].selected;
      }
    }
    return map;
  }, [visibleQuestions, mode, submitted, draftAnswers, attempts]);

  const answeredCount = Object.keys(activeAnswersMap).length;
  const targetAvg = useMemo(() => {
    if (visibleQuestions.length === 0) return 40;
    const sum = visibleQuestions.reduce((acc, q) => acc + (PART_PACE_TARGETS[q.part] || 45), 0);
    return Math.round(sum / visibleQuestions.length);
  }, [visibleQuestions]);

  const livePaceLabel =
    answeredCount > 0 && elapsedSeconds > 0
      ? `${Number((elapsedSeconds / answeredCount).toFixed(1))}s/câu`
      : null;

  const handleSelectAnswer = (questionId, selected, isCorrect) => {
    if (!isRunning && !(mode === 'exam' && submitted)) {
      setIsRunning(true);
    }

    setQuestionTimings((prev) => {
      const delta = Math.max(1, elapsedSeconds - lastAnswerAtRef.current);
      lastAnswerAtRef.current = elapsedSeconds;
      return { ...prev, [questionId]: prev[questionId] ? prev[questionId] : delta };
    });

    if (mode === 'exam' && !submitted) {
      setDraftAnswers((prev) => ({ ...prev, [questionId]: selected }));
    } else {
      onAnswer(questionId, selected, isCorrect);
    }
  };

  const handleQuestionChecked = (question, selected, isCorrect) => {
    if (!isRunning) setIsRunning(true);
    if (sfxEnabled) {
      if (isCorrect) playCorrectSound();
      else playWrongSound();
    }
    setFeedback({ question, selected, isCorrect });
  };

  const handleContinueFeedback = () => {
    const currentId = feedback?.question?.id;
    setFeedback(null);
    if (!currentId) return;
    const idx = visibleQuestions.findIndex((q) => q.id === currentId);
    const nextQ = visibleQuestions[idx + 1];
    if (nextQ) {
      const el = document.getElementById(`q-card-${nextQ.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSubmit = () => {
    if (answeredCount === 0) return;
    setIsRunning(false);

    if (mode === 'exam' && !submitted) {
      for (const q of visibleQuestions) {
        const picked = draftAnswers[q.id];
        if (picked) {
          onAnswer(q.id, picked, picked === q.answer);
        }
      }
      setSubmitted(true);
    }

    const result = computeReadingSummary({
      questions: visibleQuestions,
      answersMap: activeAnswersMap,
      elapsedSeconds: Math.max(1, elapsedSeconds),
      questionTimings,
    });
    if (sfxEnabled) {
      if (result.accuracy >= 60) playCorrectSound();
      else playWrongSound();
    }
    setSummary(result);
    setRecentSessions(saveReadingSession(result));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewRound = () => {
    setDraftAnswers({});
    setQuestionTimings({});
    setElapsedSeconds(0);
    lastAnswerAtRef.current = 0;
    setIsRunning(false);
    setSubmitted(false);
    setSummary(null);
    setFeedback(null);
  };

  const handleModeChange = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    handleNewRound();
  };

  const handleAddHighlight = (blockKey, start, end) => {
    setHighlightsMap((prev) => {
      const updated = {
        ...prev,
        [blockKey]: addHighlightRange(prev[blockKey] || [], start, end),
      };
      saveReadingHighlights(updated);
      return updated;
    });
  };

  const handleRemoveHighlight = (blockKey, id) => {
    setHighlightsMap((prev) => {
      const updated = {
        ...prev,
        [blockKey]: removeHighlightRange(prev[blockKey] || [], id),
      };
      saveReadingHighlights(updated);
      return updated;
    });
  };

  const handleClearSetHighlights = (blockKeys) => {
    setHighlightsMap((prev) => {
      const updated = { ...prev };
      for (const key of blockKeys) delete updated[key];
      saveReadingHighlights(updated);
      return updated;
    });
  };

  const revealResult = mode === 'practice' || submitted;
  const useCheckMode = mode === 'practice';

  return (
    <div className={`mx-auto max-w-[1400px] space-y-5 ${feedback ? 'pb-36' : ''}`}>
      {/* Lesson Top Progress Bar */}
      <LessonTopBar
        onExit={onExit}
        answeredCount={answeredCount}
        totalCount={visibleQuestions.length}
        elapsedSeconds={elapsedSeconds}
        timerRunning={isRunning}
        onToggleTimer={() => setIsRunning((r) => !r)}
        paceLabel={livePaceLabel}
        accentColor="purple"
        sfxEnabled={sfxEnabled}
        onToggleSfx={onToggleSfx}
      />

      {/* Mode & Submit Control Bar */}
      <ReadingTimerBar
        mode={mode}
        onModeChange={handleModeChange}
        elapsedSeconds={elapsedSeconds}
        onResetTimer={() => {
          setElapsedSeconds(0);
          lastAnswerAtRef.current = 0;
          setIsRunning(false);
          setQuestionTimings({});
        }}
        answeredCount={answeredCount}
        totalCount={visibleQuestions.length}
        targetAvg={targetAvg}
        submitted={submitted}
        onSubmit={handleSubmit}
        onNewRound={handleNewRound}
      />

      {/* Pace Summary */}
      {summary && (
        <PaceSummaryCard
          summary={summary}
          recentSessions={recentSessions}
          onNewRound={handleNewRound}
          onClose={() => setSummary(null)}
        />
      )}

      {/* Part & Trap Filters */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedPart('all')}
            className={`btn-3d px-3.5 py-2 text-xs ${
              selectedPart === 'all' ? 'btn-purple' : 'btn-ghost'
            }`}
          >
            Tất cả ({allReading.length})
          </button>
          {READING_PARTS.map((p) => {
            const count = allReading.filter((q) => q.part === p).length;
            const active = Number(selectedPart) === p;
            return (
              <button
                key={p}
                onClick={() => setSelectedPart(p)}
                className={`btn-3d px-3.5 py-2 text-xs ${active ? 'btn-purple' : 'btn-ghost'}`}
              >
                Part {p} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 shrink-0 text-muted" strokeWidth={2.5} />
          <select
            value={selectedTrap}
            onChange={(e) => setSelectedTrap(e.target.value)}
            className="duo-input w-auto py-2 text-xs"
          >
            <option value="all">Tất cả dạng bẫy</option>
            {availableTraps.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Part 5 */}
      {part5Filtered.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-black uppercase tracking-wider text-duo-purple">
            Part 5 — Hoàn thành câu ({part5Filtered.length} câu · chuẩn ≤25s/câu)
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            {part5Filtered.map((q, idx) => (
              <QuestionCard
                key={q.id}
                question={q}
                attempt={attempts[q.id]}
                revealResult={revealResult}
                checkMode={useCheckMode}
                selectedOverride={mode === 'exam' && !submitted ? draftAnswers[q.id] || null : null}
                onAnswer={handleSelectAnswer}
                onChecked={handleQuestionChecked}
                onToggleFlag={onToggleFlag}
                onResetQuestion={onResetQuestion}
                indexLabel={`#${idx + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Part 6 Split-Screen */}
      {part6Filtered.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xs font-black uppercase tracking-wider text-duo-purple">
            Part 6 — Split-Screen (chuẩn ≤35s/câu)
          </h2>
          {part6Filtered.map((set) => (
            <SplitScreenReader
              key={set.setId}
              set={set}
              highlightsMap={highlightsMap}
              highlightEnabled={highlightEnabled}
              onToggleHighlightMode={() => setHighlightEnabled((v) => !v)}
              onAddHighlight={handleAddHighlight}
              onRemoveHighlight={handleRemoveHighlight}
              onClearSetHighlights={handleClearSetHighlights}
              attempts={attempts}
              draftAnswers={mode === 'exam' && !submitted ? draftAnswers : {}}
              revealResult={revealResult}
              checkMode={useCheckMode}
              onAnswer={handleSelectAnswer}
              onChecked={handleQuestionChecked}
              onToggleFlag={onToggleFlag}
              onResetQuestion={onResetQuestion}
            />
          ))}
        </div>
      )}

      {/* Part 7 Split-Screen */}
      {part7Filtered.length > 0 && (
        <div className="space-y-5">
          <h2 className="text-xs font-black uppercase tracking-wider text-duo-purple">
            Part 7 — Single, Double & Triple Passages (chuẩn ≤55s/câu)
          </h2>
          {part7Filtered.map((set) => (
            <SplitScreenReader
              key={set.setId}
              set={set}
              highlightsMap={highlightsMap}
              highlightEnabled={highlightEnabled}
              onToggleHighlightMode={() => setHighlightEnabled((v) => !v)}
              onAddHighlight={handleAddHighlight}
              onRemoveHighlight={handleRemoveHighlight}
              onClearSetHighlights={handleClearSetHighlights}
              attempts={attempts}
              draftAnswers={mode === 'exam' && !submitted ? draftAnswers : {}}
              revealResult={revealResult}
              checkMode={useCheckMode}
              onAnswer={handleSelectAnswer}
              onChecked={handleQuestionChecked}
              onToggleFlag={onToggleFlag}
              onResetQuestion={onResetQuestion}
            />
          ))}
        </div>
      )}

      {visibleQuestions.length === 0 && (
        <div className="duo-card border-dashed p-8 text-center text-sm font-bold text-muted">
          Không có câu hỏi nào khớp với bộ lọc hiện tại.
        </div>
      )}

      {/* Duolingo Sliding Feedback Banner */}
      <FeedbackBanner
        feedback={feedback}
        onContinue={handleContinueFeedback}
        onClose={() => setFeedback(null)}
      />
    </div>
  );
}
