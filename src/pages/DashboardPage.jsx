import React, { useState } from 'react';
import {
  Headphones,
  BookOpen,
  Flame,
  Trophy,
  Zap,
  Target,
  Clock,
  SlidersHorizontal,
  X,
  Play,
  ChevronRight,
} from 'lucide-react';
import { ALL_PARTS, PART_INFO, ALL_QUESTIONS, getQuestionsBySkill } from '../data';
import { getReadingSessions } from '../storage/localStore';
import OwlMascot from '../components/common/OwlMascot';

const PART_SHORT_TITLES = {
  2: 'Hỏi & Đáp',
  3: 'Hội thoại',
  4: 'Bài nói ngắn',
  5: 'Hoàn thành câu',
  6: 'Điền đoạn văn',
  7: 'Đọc hiểu',
};

const PART_TRAP_SUBS = {
  2: 'Câu gián tiếp · Đồng âm',
  3: 'Hàm ý · Bảng biểu',
  4: 'Đổi lịch · Paraphrase',
  5: 'Từ vựng C1 · Giả định',
  6: 'Từ nối · Chèn câu',
  7: 'Suy luận chéo 2–3 đoạn',
};

export default function DashboardPage({
  goals,
  onSaveGoals,
  attempts,
  onNavigate,
  questionBank,
  dailyMixInfo,
}) {
  const [editingGoal, setEditingGoal] = useState(false);
  const [draftGoals, setDraftGoals] = useState(goals);

  const bankQuestions = questionBank?.allQuestions || ALL_QUESTIONS;
  const totalQuestions = bankQuestions.length;
  const listeningCount = bankQuestions.filter((q) => q.skill === 'listening').length;
  const readingCount = bankQuestions.filter((q) => q.skill === 'reading').length;
  const latestReadingSession = getReadingSessions()[0] || null;
  const answeredList = bankQuestions.filter((q) => attempts[q.id]?.selected);
  const answeredCount = answeredList.length;
  const correctCount = answeredList.filter((q) => attempts[q.id]?.isCorrect).length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
  const reviewCount = bankQuestions.filter(
    (q) => attempts[q.id]?.flagged || (attempts[q.id]?.selected && !attempts[q.id]?.isCorrect)
  ).length;
  const progressPct = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  const scoreGap = Math.max(0, goals.targetScore - goals.currentScore);

  const handleContinue = () => {
    onNavigate('daily');
  };

  const openGoalEditor = () => {
    setDraftGoals(goals);
    setEditingGoal(true);
  };

  const handleSaveGoalSubmit = (e) => {
    e.preventDefault();
    const listeningTarget = Math.min(495, Math.max(5, Number(draftGoals.listeningTarget) || 485));
    const readingTarget = Math.min(495, Math.max(5, Number(draftGoals.readingTarget) || 465));
    const currentScore = Math.min(990, Math.max(10, Number(draftGoals.currentScore) || 910));
    onSaveGoals({
      currentScore,
      listeningTarget,
      readingTarget,
      targetScore: Math.min(990, listeningTarget + readingTarget),
      dailyQuestionGoal: Math.min(200, Math.max(5, Number(draftGoals.dailyQuestionGoal) || 20)),
    });
    setEditingGoal(false);
  };

  const mascotMessage =
    answeredCount === 0
      ? `Bứt tốc ${goals.currentScore} → ${goals.targetScore}+ thôi! Chỉ còn +${scoreGap} điểm nữa!`
      : progressPct >= 100
        ? `Quá đỉnh! Bạn đã quét sạch ${totalQuestions}/${totalQuestions} câu 850–990!`
        : `Đang vào nhịp! Bạn đã chinh phục ${answeredCount}/${totalQuestions} câu khó.`;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Welcome Hero Card */}
      <section className="duo-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <OwlMascot className="h-24 w-24 sm:h-28 sm:w-28 shrink-0" />

          <div className="flex-1 w-full space-y-3 text-center sm:text-left">
            {/* Speech Bubble */}
            <div className="relative inline-block w-full rounded-2xl border-2 border-duo-light-border dark:border-duo-border bg-duo-light-hover dark:bg-duo-bg px-4 py-3.5 text-left">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -left-[10px] top-1/2 -translate-y-1/2 h-4 w-4 rotate-45 border-l-2 border-b-2 border-duo-light-border dark:border-duo-border bg-duo-light-hover dark:bg-duo-bg"
              />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg sm:text-xl font-extrabold leading-snug text-duo-ink dark:text-duo-snow">
                    {mascotMessage}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-muted">
                    Mục tiêu: L {goals.listeningTarget} + R {goals.readingTarget} ={' '}
                    <span className="text-duo-yellow font-black">{goals.targetScore}+</span>
                  </p>
                </div>

                <button
                  onClick={openGoalEditor}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border-2 border-duo-light-border dark:border-duo-border bg-white dark:bg-duo-card px-2.5 py-1.5 text-xs font-extrabold text-duo-blue hover:brightness-105 transition-all"
                  title="Sửa mục tiêu"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={2.5} />
                  <span className="hidden sm:inline">Sửa</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Glossy Pill Progress Bar + Continue CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="uppercase tracking-wider text-muted">
                Nhiệm vụ hôm nay:{' '}
                <span className="font-mono text-duo-blue">
                  {dailyMixInfo ? `${dailyMixInfo.completed}/${dailyMixInfo.total}` : '0/15'}
                </span>
                {dailyMixInfo?.newCount > 0 && (
                  <span className="ml-1.5 text-duo-orange">
                    ({dailyMixInfo.newCount} câu mới)
                  </span>
                )}
              </span>
              <span className="font-mono text-duo-green">
                {answeredCount}/{totalQuestions} câu ({progressPct}%)
              </span>
            </div>
            <div className="pill-track">
              <div
                className="pill-fill bg-duo-green"
                style={{ width: `${Math.max(progressPct, answeredCount > 0 ? 8 : 5)}%` }}
              >
                <div className="pill-shine" />
              </div>
            </div>
          </div>

          <button
            onClick={handleContinue}
            className="btn-3d btn-green w-full sm:w-auto px-7 py-3.5 text-[15px] shrink-0"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Nhiệm vụ hôm nay</span>
          </button>
        </div>
      </section>

      {/* Goal Editor Modal */}
      {editingGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <form
            onSubmit={handleSaveGoalSubmit}
            className="duo-card w-full max-w-md p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold">Mục tiêu điểm số</h2>
              <button
                type="button"
                onClick={() => setEditingGoal(false)}
                className="rounded-xl p-1.5 text-muted hover:bg-duo-light-hover dark:hover:bg-duo-bg"
              >
                <X className="h-5 w-5" strokeWidth={2.5} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wide text-muted">
                  Điểm nền
                </span>
                <input
                  type="number"
                  min="10"
                  max="990"
                  step="5"
                  value={draftGoals.currentScore}
                  onChange={(e) => setDraftGoals((d) => ({ ...d, currentScore: e.target.value }))}
                  className="duo-input font-mono text-base"
                />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wide text-muted">
                  Câu / ngày
                </span>
                <input
                  type="number"
                  min="5"
                  max="200"
                  value={draftGoals.dailyQuestionGoal}
                  onChange={(e) =>
                    setDraftGoals((d) => ({ ...d, dailyQuestionGoal: e.target.value }))
                  }
                  className="duo-input font-mono text-base"
                />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wide text-duo-blue">
                  Listening (max 495)
                </span>
                <input
                  type="number"
                  min="5"
                  max="495"
                  step="5"
                  value={draftGoals.listeningTarget}
                  onChange={(e) =>
                    setDraftGoals((d) => ({ ...d, listeningTarget: e.target.value }))
                  }
                  className="duo-input font-mono text-base"
                />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wide text-duo-purple">
                  Reading (max 495)
                </span>
                <input
                  type="number"
                  min="5"
                  max="495"
                  step="5"
                  value={draftGoals.readingTarget}
                  onChange={(e) => setDraftGoals((d) => ({ ...d, readingTarget: e.target.value }))}
                  className="duo-input font-mono text-base"
                />
              </label>
            </div>

            <div className="flex items-center justify-between rounded-xl border-2 border-duo-light-border dark:border-duo-border bg-duo-light-hover dark:bg-duo-bg px-4 py-2.5 text-sm font-extrabold">
              <span className="text-muted">Tổng điểm mục tiêu</span>
              <span className="font-mono text-lg text-duo-green">
                {Math.min(
                  990,
                  (Number(draftGoals.listeningTarget) || 0) +
                    (Number(draftGoals.readingTarget) || 0)
                )}{' '}
                / 990
              </span>
            </div>

            <div className="flex justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setEditingGoal(false)}
                className="btn-3d btn-ghost px-4 py-2.5 text-xs"
              >
                Hủy
              </button>
              <button type="submit" className="btn-3d btn-green px-5 py-2.5 text-xs">
                Lưu mục tiêu
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4 Gamified Stat Tiles */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="duo-card p-4 flex items-center gap-3.5">
          <div className="icon-block h-12 w-12 bg-duo-yellow border-b-duo-yellow-dark">
            <Trophy className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-2xl sm:text-3xl font-black leading-none text-duo-ink dark:text-duo-snow">
              {goals.targetScore}+
            </div>
            <div className="mt-1 text-xs font-extrabold uppercase tracking-wide text-muted truncate">
              Mục tiêu
            </div>
          </div>
        </div>

        <div className="duo-card p-4 flex items-center gap-3.5">
          <div className="icon-block h-12 w-12 bg-duo-blue border-b-duo-blue-dark">
            <Zap className="h-6 w-6" strokeWidth={2.5} fill="currentColor" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-2xl sm:text-3xl font-black leading-none text-duo-ink dark:text-duo-snow">
              {answeredCount}
              <span className="text-sm font-bold text-muted">/{totalQuestions}</span>
            </div>
            <div className="mt-1 text-xs font-extrabold uppercase tracking-wide text-muted truncate">
              Đã làm
            </div>
          </div>
        </div>

        <div className="duo-card p-4 flex items-center gap-3.5">
          <div className="icon-block h-12 w-12 bg-duo-green border-b-duo-green-dark">
            <Target className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-2xl sm:text-3xl font-black leading-none text-duo-ink dark:text-duo-snow">
              {accuracy !== null ? `${accuracy}%` : '—'}
            </div>
            <div className="mt-1 text-xs font-extrabold uppercase tracking-wide text-muted truncate">
              Chính xác
            </div>
          </div>
        </div>

        <button
          onClick={() => onNavigate('review')}
          className="duo-tile p-4 flex items-center gap-3.5 text-left"
        >
          <div className="icon-block h-12 w-12 bg-duo-orange border-b-duo-orange-dark">
            <Flame className="h-6 w-6" strokeWidth={2.5} fill="currentColor" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-2xl sm:text-3xl font-black leading-none text-duo-ink dark:text-duo-snow">
              {reviewCount}
            </div>
            <div className="mt-1 text-xs font-extrabold uppercase tracking-wide text-duo-orange truncate">
              Cần ôn →
            </div>
          </div>
        </button>
      </section>

      {/* 3 Big Feature Mode Cards (Duolingo-style) */}
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
          Chọn chế độ luyện tập
        </h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <button
            onClick={() => onNavigate('listening', 'all')}
            className="duo-tile group p-5 flex flex-col items-center text-center gap-3"
          >
            <div className="icon-block h-16 w-16 bg-duo-blue border-b-duo-blue-dark group-hover:scale-105 transition-transform">
              <Headphones className="h-8 w-8" strokeWidth={2.5} />
            </div>
            <div className="text-lg font-extrabold text-duo-ink dark:text-duo-snow">
              Listening Studio
            </div>
            <span className="rounded-xl bg-duo-blue/15 px-3 py-1 text-xs font-extrabold text-duo-blue">
              {listeningCount} câu · Part 2–4
            </span>
          </button>

          <button
            onClick={() => onNavigate('reading', 'all')}
            className="duo-tile group p-5 flex flex-col items-center text-center gap-3"
          >
            <div className="icon-block h-16 w-16 bg-duo-purple border-b-duo-purple-dark group-hover:scale-105 transition-transform">
              <BookOpen className="h-8 w-8" strokeWidth={2.5} />
            </div>
            <div className="text-lg font-extrabold text-duo-ink dark:text-duo-snow">
              Reading Split-Screen
            </div>
            <div className="flex flex-wrap justify-center gap-1.5">
              <span className="rounded-xl bg-duo-purple/15 px-3 py-1 text-xs font-extrabold text-duo-purple">
                {readingCount} câu · Part 5–7
              </span>
              {latestReadingSession && (
                <span className="rounded-xl bg-duo-green/15 px-2.5 py-1 font-mono text-xs font-extrabold text-duo-green">
                  {latestReadingSession.avgSecondsPerQuestion}s/câu
                </span>
              )}
            </div>
          </button>

          <button
            onClick={() => onNavigate('review')}
            className="duo-tile group p-5 flex flex-col items-center text-center gap-3"
          >
            <div className="icon-block h-16 w-16 bg-duo-orange border-b-duo-orange-dark group-hover:scale-105 transition-transform">
              <Flame className="h-8 w-8" strokeWidth={2.5} fill="currentColor" />
            </div>
            <div className="text-lg font-extrabold text-duo-ink dark:text-duo-snow">
              Sổ tay & SRS
            </div>
            <span
              className={`rounded-xl px-3 py-1 text-xs font-extrabold ${
                reviewCount > 0
                  ? 'bg-duo-red/15 text-duo-red'
                  : 'bg-duo-orange/15 text-duo-orange'
              }`}
            >
              {reviewCount > 0 ? `${reviewCount} câu cần ôn` : '18 thẻ C1 sẵn sàng'}
            </span>
          </button>
        </div>
      </section>

      {/* Part 2–7 Stages */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
            Các chặng luyện Part 2 – 7
          </h2>
          <div className="hidden sm:flex items-center gap-3 text-xs font-extrabold">
            <span className="inline-flex items-center gap-1.5 text-duo-blue">
              <span className="h-2.5 w-2.5 rounded-full bg-duo-blue" />
              Listening
            </span>
            <span className="inline-flex items-center gap-1.5 text-duo-purple">
              <span className="h-2.5 w-2.5 rounded-full bg-duo-purple" />
              Reading
            </span>
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_PARTS.map((partNum) => {
            const info = PART_INFO[partNum];
            const isListening = info.skill === 'listening';
            const partQs = bankQuestions.filter((q) => q.part === partNum);
            const partAnswered = partQs.filter((q) => attempts[q.id]?.selected);
            const partCorrect = partAnswered.filter((q) => attempts[q.id]?.isCorrect);
            const partPct =
              partQs.length > 0 ? Math.round((partAnswered.length / partQs.length) * 100) : 0;
            const partAcc =
              partAnswered.length > 0
                ? Math.round((partCorrect.length / partAnswered.length) * 100)
                : null;

            return (
              <button
                key={partNum}
                onClick={() => onNavigate(info.skill, partNum)}
                className="duo-tile p-4 text-left flex flex-col justify-between gap-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`icon-block h-12 w-12 text-base font-black ${
                        isListening
                          ? 'bg-duo-blue border-b-duo-blue-dark'
                          : 'bg-duo-purple border-b-duo-purple-dark'
                      }`}
                    >
                      P{partNum}
                    </div>
                    <div className="min-w-0">
                      <div className="text-base font-extrabold text-duo-ink dark:text-duo-snow truncate">
                        {PART_SHORT_TITLES[partNum]}
                      </div>
                      <div className="text-xs font-bold text-muted truncate">
                        {PART_TRAP_SUBS[partNum]}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-muted" strokeWidth={2.5} />
                </div>

                <div className="space-y-2">
                  <div className="pill-track h-3">
                    <div
                      className={`pill-fill ${isListening ? 'bg-duo-blue' : 'bg-duo-purple'}`}
                      style={{ width: `${partAnswered.length > 0 ? Math.max(partPct, 10) : 0}%` }}
                    >
                      <div className="absolute left-1.5 right-1.5 top-[2px] h-[3px] rounded-full bg-white/35" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="font-mono text-muted">
                      {partAnswered.length}/{partQs.length} câu
                    </span>
                    <div className="flex items-center gap-1.5">
                      {partAcc !== null && (
                        <span
                          className={`rounded-lg px-2 py-0.5 font-mono text-[11px] ${
                            partAcc >= 80
                              ? 'bg-duo-green/15 text-duo-green'
                              : partAcc >= 50
                                ? 'bg-duo-yellow/15 text-duo-yellow'
                                : 'bg-duo-red/15 text-duo-red'
                          }`}
                        >
                          {partAcc}%
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-lg bg-duo-light-hover dark:bg-duo-bg px-2 py-0.5 font-mono text-[11px] text-muted">
                        <Clock className="h-3 w-3" strokeWidth={2.5} />≤{info.targetPace}s
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
