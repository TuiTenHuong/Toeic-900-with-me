import React, { useState, useMemo } from 'react';
import {
  Flame,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Layers,
  Filter,
  Plus,
  Check,
} from 'lucide-react';
import { ALL_QUESTIONS, ALL_PARTS } from '../data';
import BUILTIN_FLASHCARDS from '../data/flashcards-c1.json';
import { getDeckStats } from '../utils/srsAlgorithm';
import { playCorrectSound, playWrongSound } from '../utils/soundEffects';
import QuestionCard from '../components/common/QuestionCard';
import FeedbackBanner from '../components/common/FeedbackBanner';
import FlashcardDeck from '../components/review/FlashcardDeck';

export default function ReviewPage({
  questionBank,
  attempts,
  srsProgress,
  customFlashcards = [],
  onRateCard,
  onAddCustomCard,
  onDeleteCustomCard,
  onResetSrs,
  onAnswer,
  onToggleFlag,
  onResetQuestion,
  onResetAll,
  onNavigate,
  sfxEnabled = true,
}) {
  const bankQuestions = questionBank?.allQuestions || ALL_QUESTIONS;
  const [activeTab, setActiveTab] = useState('errors');
  const [selectedPart, setSelectedPart] = useState('all');
  const [selectedReason, setSelectedReason] = useState('all');
  const [selectedTrap, setSelectedTrap] = useState('all');
  const [feedback, setFeedback] = useState(null);

  const allCards = useMemo(
    () => [...customFlashcards, ...BUILTIN_FLASHCARDS],
    [customFlashcards]
  );
  const deckStats = useMemo(() => getDeckStats(allCards, srsProgress), [allCards, srsProgress]);

  const allErrorEntries = useMemo(() => {
    return bankQuestions.filter((q) => {
      const a = attempts[q.id];
      return Boolean(a && (a.flagged || (a.selected && !a.isCorrect)));
    });
  }, [bankQuestions, attempts]);

  const trapCounts = useMemo(() => {
    const counts = {};
    for (const q of allErrorEntries) {
      for (const tag of q.trapTypes || []) {
        counts[tag] = (counts[tag] || 0) + 1;
      }
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [allErrorEntries]);

  const filteredErrors = useMemo(() => {
    return allErrorEntries.filter((q) => {
      const a = attempts[q.id];
      const isWrong = Boolean(a && a.selected && !a.isCorrect);
      const isFlagged = Boolean(a && a.flagged);
      if (selectedReason === 'wrong' && !isWrong) return false;
      if (selectedReason === 'flagged' && !isFlagged) return false;
      if (selectedPart !== 'all' && q.part !== Number(selectedPart)) return false;
      if (selectedTrap !== 'all' && !(q.trapTypes || []).includes(selectedTrap)) return false;
      return true;
    });
  }, [allErrorEntries, attempts, selectedReason, selectedPart, selectedTrap]);

  const hasCardForQuestion = (questionId) =>
    customFlashcards.some((c) => c.sourceQuestionId === questionId);

  const handleSaveQuestionToSrs = (question) => {
    if (hasCardForQuestion(question.id)) return;
    const firstPair = question.paraphraseMap?.[0];
    onAddCustomCard({
      id: `fc-q-${question.id}-${Date.now()}`,
      sourceQuestionId: question.id,
      category: firstPair ? 'Cặp Paraphrase' : 'Từ vựng C1',
      partHint: `Part ${question.part}`,
      front: firstPair ? firstPair.source : question.question.slice(0, 90),
      back: firstPair
        ? `↔ ${firstPair.target}`
        : `Đáp án ${question.answer}: ${
            question.options.find((o) => o.key === question.answer)?.text || ''
          }`,
      example: question.explanation?.slice(0, 180) || '',
      trapNote: (question.trapTypes || []).join(' · '),
      isCustom: true,
    });
  };

  const handleChecked = (question, selected, isCorrect) => {
    if (sfxEnabled) {
      if (isCorrect) playCorrectSound();
      else playWrongSound();
    }
    setFeedback({ question, selected, isCorrect });
  };

  return (
    <div className={`mx-auto max-w-4xl space-y-5 ${feedback ? 'pb-36' : ''}`}>
      {/* Main Tab Switcher */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => {
            setActiveTab('errors');
            setFeedback(null);
          }}
          className={`duo-tile flex items-center justify-between gap-2 p-4 text-left ${
            activeTab === 'errors'
              ? '!border-duo-orange !border-b-duo-orange-dark !bg-duo-orange/10'
              : ''
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="icon-block h-11 w-11 rounded-xl border-b-[3px] bg-duo-orange border-b-duo-orange-dark">
              <Flame className="h-5 w-5" strokeWidth={2.5} fill="currentColor" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold sm:text-base">Sổ tay Lỗi sai</div>
              <div className="hidden text-xs font-bold text-muted sm:block">
                Part & dạng bẫy
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-duo-red px-2.5 py-0.5 font-mono text-xs font-black text-white">
            {allErrorEntries.length}
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab('srs');
            setFeedback(null);
          }}
          className={`duo-tile flex items-center justify-between gap-2 p-4 text-left ${
            activeTab === 'srs'
              ? '!border-duo-purple !border-b-duo-purple-dark !bg-duo-purple/10'
              : ''
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="icon-block h-11 w-11 rounded-xl border-b-[3px] bg-duo-purple border-b-duo-purple-dark">
              <Layers className="h-5 w-5" strokeWidth={2.5} />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold sm:text-base">Flashcard SRS</div>
              <div className="hidden text-xs font-bold text-muted sm:block">
                Từ C1 & Paraphrase
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-duo-yellow px-2.5 py-0.5 font-mono text-xs font-black text-[#131F24]">
            {deckStats.dueCount}
          </span>
        </button>
      </div>

      {/* TAB 1: Error Log */}
      {activeTab === 'errors' && (
        <div className="space-y-4">
          {trapCounts.length > 0 && (
            <div className="duo-card space-y-2.5 p-4">
              <div className="text-[11px] font-black uppercase tracking-wider text-muted">
                Phân loại theo dạng bẫy
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedTrap('all')}
                  className={`rounded-xl border-2 px-3 py-1 text-xs font-extrabold transition-colors ${
                    selectedTrap === 'all'
                      ? 'border-duo-orange bg-duo-orange text-white'
                      : 'border-duo-light-border bg-white text-muted dark:border-duo-border dark:bg-duo-bg'
                  }`}
                >
                  Tất cả ({allErrorEntries.length})
                </button>
                {trapCounts.map(([tag, count]) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTrap(tag)}
                    className={`rounded-xl border-2 px-3 py-1 text-xs font-extrabold transition-colors ${
                      selectedTrap === tag
                        ? 'border-duo-orange bg-duo-orange text-white'
                        : 'border-duo-light-border bg-white text-muted dark:border-duo-border dark:bg-duo-bg'
                    }`}
                  >
                    {tag} <span className="font-mono opacity-80">({count})</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'Tất cả' },
                { id: 'wrong', label: 'Làm sai' },
                { id: 'flagged', label: 'Đánh dấu khó' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedReason(opt.id)}
                  className={`btn-3d px-3.5 py-1.5 text-xs ${
                    selectedReason === opt.id ? 'btn-orange' : 'btn-ghost'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <Filter className="h-4 w-4 text-muted" strokeWidth={2.5} />
                <select
                  value={selectedPart}
                  onChange={(e) => setSelectedPart(e.target.value)}
                  className="duo-input w-auto py-1.5 text-xs"
                >
                  <option value="all">Tất cả Part</option>
                  {ALL_PARTS.map((p) => (
                    <option key={p} value={p}>
                      Part {p}
                    </option>
                  ))}
                </select>
              </div>

              {Object.keys(attempts).length > 0 && (
                <button onClick={onResetAll} className="btn-3d btn-red px-3 py-1.5 text-xs">
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
                  <span>Xóa</span>
                </button>
              )}
            </div>
          </div>

          {filteredErrors.length > 0 ? (
            <div className="space-y-4">
              {filteredErrors.map((q, idx) => {
                const saved = hasCardForQuestion(q.id);
                return (
                  <div key={q.id} className="space-y-2">
                    <QuestionCard
                      question={q}
                      attempt={attempts[q.id]}
                      onAnswer={onAnswer}
                      onChecked={handleChecked}
                      onToggleFlag={onToggleFlag}
                      onResetQuestion={onResetQuestion}
                      indexLabel={`#${idx + 1}`}
                    />
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleSaveQuestionToSrs(q)}
                        disabled={saved}
                        className={`btn-3d px-3.5 py-1.5 text-xs ${
                          saved ? 'btn-green opacity-80' : 'btn-ghost'
                        }`}
                      >
                        {saved ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        ) : (
                          <Plus className="h-3.5 w-3.5" strokeWidth={3} />
                        )}
                        <span>{saved ? 'Đã lưu thẻ SRS' : 'Lưu vào Flashcard SRS'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="duo-card border-dashed p-10 text-center space-y-3">
              <div className="icon-block mx-auto h-14 w-14 bg-duo-orange border-b-duo-orange-dark">
                <Flame className="h-8 w-8" strokeWidth={2.5} fill="currentColor" />
              </div>
              <h3 className="text-lg font-extrabold">
                {allErrorEntries.length === 0
                  ? 'Sổ tay Lỗi sai đang trống!'
                  : 'Không có câu nào khớp bộ lọc'}
              </h3>
              <p className="mx-auto max-w-sm text-xs font-bold text-muted">
                Câu làm sai hoặc bấm “Đánh dấu câu khó” sẽ tự động gom vào đây.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('listening', 'all')}
                  className="btn-3d btn-blue px-5 py-2.5 text-xs"
                >
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
                  <span>Luyện Listening</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </button>
                <button
                  onClick={() => onNavigate('reading', 'all')}
                  className="btn-3d btn-purple px-5 py-2.5 text-xs"
                >
                  <span>Luyện Reading</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Flashcard SRS */}
      {activeTab === 'srs' && (
        <FlashcardDeck
          cards={allCards}
          srsProgress={srsProgress}
          onRateCard={onRateCard}
          onAddCustomCard={onAddCustomCard}
          onDeleteCustomCard={onDeleteCustomCard}
          onResetSrs={onResetSrs}
        />
      )}

      <FeedbackBanner
        feedback={feedback}
        onContinue={() => setFeedback(null)}
        onClose={() => setFeedback(null)}
      />
    </div>
  );
}
