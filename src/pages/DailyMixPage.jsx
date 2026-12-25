import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, Trophy, CheckCircle2 } from 'lucide-react';
import { formatDisplayDate } from '../utils/dailyMix';
import { speakSequence, stopSpeaking } from '../utils/speechEngine';
import { playCorrectSound, playWrongSound } from '../utils/soundEffects';
import { getListeningPrefs } from '../storage/localStore';
import LessonTopBar from '../components/common/LessonTopBar';
import FeedbackBanner from '../components/common/FeedbackBanner';
import QuestionCard from '../components/common/QuestionCard';
import WebSpeechControls from '../components/listening/WebSpeechControls';

export default function DailyMixPage({
  dateKey,
  questions = [],
  mixMeta = { newCount: 0, oldWrongCount: 0, refresherCount: 0 },
  attempts = {},
  onAnswer,
  onToggleFlag,
  onResetQuestion,
  onRegenerateMix,
  onExit,
  sfxEnabled = true,
  onToggleSfx,
}) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeKey, setActiveKey] = useState(null);
  const [activeLineIndex, setActiveLineIndex] = useState(-1);

  const prefs = getListeningPrefs();

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => () => stopSpeaking(), []);

  const answeredCount = questions.filter((q) => attempts[q.id]?.selected).length;
  const correctCount = questions.filter((q) => attempts[q.id]?.isCorrect).length;
  const allDone = questions.length > 0 && answeredCount === questions.length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const handleStopAudio = () => {
    stopSpeaking();
    setIsPlaying(false);
    setActiveKey(null);
    setActiveLineIndex(-1);
  };

  const handlePlayQuestionAudio = (question) => {
    if (!timerRunning) setTimerRunning(true);
    let items = [];
    if (question.part === 2 && question.audioScript) {
      items = [{ text: question.audioScript, speaker: 'Woman', pauseAfterMs: 650 }];
      if (prefs.readPart2Options) {
        for (const opt of question.options || []) {
          items.push({ text: `${opt.key}. ${opt.text}`, speaker: 'Man', pauseAfterMs: 500 });
        }
      }
    } else if (Array.isArray(question.transcript) && question.transcript.length > 0) {
      items = question.transcript.map((line) => ({
        text: line.text,
        speaker: line.speaker || 'Speaker',
        pauseAfterMs: 420,
      }));
    }
    if (items.length === 0) return;

    setActiveKey(question.id);
    setActiveLineIndex(0);
    setIsPlaying(true);

    speakSequence(items, {
      accent: prefs.accent,
      rate: prefs.rate,
      onItemStart: (idx) => setActiveLineIndex(idx),
      onEnd: () => {
        setIsPlaying(false);
        setActiveKey(null);
        setActiveLineIndex(-1);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveKey(null);
        setActiveLineIndex(-1);
      },
    });
  };

  const handleChecked = (question, selected, isCorrect) => {
    if (!timerRunning) setTimerRunning(true);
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
    const idx = questions.findIndex((q) => q.id === currentId);
    const nextQ = questions[idx + 1];
    if (nextQ) {
      const el = document.getElementById(`q-card-${nextQ.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleRefresh = () => {
    handleStopAudio();
    setFeedback(null);
    setElapsedSeconds(0);
    setTimerRunning(false);
    onRegenerateMix();
  };

  return (
    <div className={`mx-auto max-w-4xl space-y-5 ${feedback ? 'pb-36' : ''}`}>
      <LessonTopBar
        onExit={onExit}
        answeredCount={answeredCount}
        totalCount={questions.length}
        elapsedSeconds={elapsedSeconds}
        timerRunning={timerRunning}
        onToggleTimer={() => setTimerRunning((r) => !r)}
        accentColor="green"
        sfxEnabled={sfxEnabled}
        onToggleSfx={onToggleSfx}
      />

      {/* Mission Header */}
      <section className="duo-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="icon-block h-12 w-12 bg-duo-green border-b-duo-green-dark">
            <Sparkles className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold sm:text-xl">
              Nhiệm vụ hôm nay · {formatDisplayDate(dateKey)}
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="rounded-xl bg-duo-blue/15 px-2.5 py-0.5 text-duo-blue">
                {mixMeta.newCount} câu chưa làm
              </span>
              {mixMeta.oldWrongCount > 0 && (
                <span className="rounded-xl bg-duo-orange/15 px-2.5 py-0.5 text-duo-orange">
                  {mixMeta.oldWrongCount} câu ôn lỗi cũ
                </span>
              )}
              {mixMeta.refresherCount > 0 && (
                <span className="rounded-xl bg-duo-purple/15 px-2.5 py-0.5 text-duo-purple">
                  {mixMeta.refresherCount} câu ôn lại
                </span>
              )}
            </div>
          </div>
        </div>

        <button onClick={handleRefresh} className="btn-3d btn-ghost shrink-0 px-4 py-2 text-xs">
          <RefreshCw className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Đổi 15 câu khác</span>
        </button>
      </section>

      {/* Completion Banner */}
      {allDone && (
        <section className="duo-card flex flex-col items-center gap-3 p-6 text-center">
          <div className="icon-block h-16 w-16 bg-duo-yellow border-b-duo-yellow-dark">
            <Trophy className="h-8 w-8" strokeWidth={2.5} />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-black text-duo-green">
              Hoàn thành Nhiệm vụ hôm nay!
            </h3>
            <p className="text-sm font-bold text-muted">
              Bạn trả lời đúng {correctCount}/{questions.length} câu ({accuracy}%).
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button onClick={handleRefresh} className="btn-3d btn-green px-6 py-2.5 text-xs">
              <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
              <span>Làm thêm 15 câu mới</span>
            </button>
            <button onClick={onExit} className="btn-3d btn-ghost px-5 py-2.5 text-xs">
              Về Tổng quan
            </button>
          </div>
        </section>
      )}

      {/* Mixed Questions List */}
      <div className="space-y-5">
        {questions.map((q, idx) => {
          const hasAudio =
            (q.part === 2 && q.audioScript) ||
            ((q.part === 3 || q.part === 4) && Array.isArray(q.transcript) && q.transcript.length > 0);
          const isThisPlaying = isPlaying && activeKey === q.id;
          const totalLines =
            q.part === 2
              ? 1 + (prefs.readPart2Options ? (q.options || []).length : 0)
              : (q.transcript || []).length;

          return (
            <div key={q.id} className="space-y-2.5">
              {hasAudio && (
                <WebSpeechControls
                  totalLines={totalLines}
                  accent={prefs.accent}
                  rate={prefs.rate}
                  isPlaying={isThisPlaying}
                  activeLineIndex={isThisPlaying ? activeLineIndex : -1}
                  onPlay={() => handlePlayQuestionAudio(q)}
                  onStop={handleStopAudio}
                  label={
                    q.part === 2
                      ? 'Nghe câu hỏi Part 2'
                      : `Nghe audio Part ${q.part}`
                  }
                />
              )}

              <QuestionCard
                question={q}
                attempt={attempts[q.id]}
                onAnswer={onAnswer}
                onChecked={handleChecked}
                onToggleFlag={onToggleFlag}
                onResetQuestion={onResetQuestion}
                indexLabel={`#${idx + 1}`}
              />
            </div>
          );
        })}
      </div>

      <FeedbackBanner
        feedback={feedback}
        onContinue={handleContinueFeedback}
        onClose={() => setFeedback(null)}
      />
    </div>
  );
}
