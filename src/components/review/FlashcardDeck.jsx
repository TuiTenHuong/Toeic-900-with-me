import React, { useState, useMemo, useEffect } from 'react';
import {
  Volume2,
  RotateCcw,
  Plus,
  Trash2,
  Layers,
  CheckCircle2,
  Sparkles,
  X,
  Flame,
  Zap,
  Trophy,
} from 'lucide-react';
import { getDeckStats, getNextIntervalLabels, isCardDue } from '../../utils/srsAlgorithm';
import { speakSequence, stopSpeaking } from '../../utils/speechEngine';

const CATEGORIES = ['Tất cả', 'Từ vựng C1', 'Cặp Paraphrase', 'Thẻ tự thêm'];

export default function FlashcardDeck({
  cards = [],
  srsProgress = {},
  onRateCard,
  onAddCustomCard,
  onDeleteCustomCard,
  onResetSrs,
}) {
  const [category, setCategory] = useState('Tất cả');
  const [queueMode, setQueueMode] = useState('due');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [newCategory, setNewCategory] = useState('Từ vựng C1');
  const [example, setExample] = useState('');

  const stats = useMemo(() => getDeckStats(cards, srsProgress), [cards, srsProgress]);

  const filteredCards = useMemo(() => {
    return cards.filter((c) => {
      if (category === 'Thẻ tự thêm' && !c.isCustom) return false;
      if (category !== 'Tất cả' && category !== 'Thẻ tự thêm' && c.category !== category) {
        return false;
      }
      if (queueMode === 'due' && !isCardDue(srsProgress[c.id])) return false;
      return true;
    });
  }, [cards, category, queueMode, srsProgress]);

  const safeIdx = filteredCards.length > 0 ? cardIndex % filteredCards.length : 0;
  const activeCard = filteredCards[safeIdx] || null;
  const activeState = activeCard ? srsProgress[activeCard.id] : null;
  const nextLabels = getNextIntervalLabels(activeState);

  useEffect(() => {
    setIsFlipped(false);
  }, [activeCard?.id]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.code === 'Space' && activeCard) {
        e.preventDefault();
        setIsFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCard]);

  useEffect(() => () => stopSpeaking(), []);

  const handleRate = (rating) => {
    if (!activeCard) return;
    onRateCard(activeCard.id, rating);
    setIsFlipped(false);
    if (queueMode === 'all') {
      setCardIndex((i) => i + 1);
    }
  };

  const handleSpeak = (e) => {
    e.stopPropagation();
    if (!activeCard) return;
    speakSequence([{ text: activeCard.front, speaker: 'Woman', pauseAfterMs: 100 }], {
      accent: 'US',
      rate: 0.95,
    });
  };

  const handleCreateCard = (e) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;
    onAddCustomCard({
      id: `fc-custom-${Date.now()}`,
      category: newCategory,
      partHint: 'Tự thêm',
      front: front.trim(),
      back: back.trim(),
      example: example.trim(),
      trapNote: '',
      isCustom: true,
    });
    setFront('');
    setBack('');
    setExample('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-5">
      {/* Gamified Stats Strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="duo-card flex items-center gap-3 p-3.5">
          <div className="icon-block hidden h-10 w-10 rounded-xl border-b-[3px] bg-duo-orange border-b-duo-orange-dark sm:flex">
            <Flame className="h-5 w-5" strokeWidth={2.5} fill="currentColor" />
          </div>
          <div>
            <div className="font-mono text-2xl font-black leading-none text-duo-orange">
              {stats.dueCount}
            </div>
            <div className="mt-1 text-[11px] font-extrabold uppercase text-muted">Đến hạn</div>
          </div>
        </div>

        <div className="duo-card flex items-center gap-3 p-3.5">
          <div className="icon-block hidden h-10 w-10 rounded-xl border-b-[3px] bg-duo-blue border-b-duo-blue-dark sm:flex">
            <Zap className="h-5 w-5" strokeWidth={2.5} fill="currentColor" />
          </div>
          <div>
            <div className="font-mono text-2xl font-black leading-none text-duo-blue">
              {stats.learningCount}
            </div>
            <div className="mt-1 text-[11px] font-extrabold uppercase text-muted">Đang học</div>
          </div>
        </div>

        <div className="duo-card flex items-center gap-3 p-3.5">
          <div className="icon-block hidden h-10 w-10 rounded-xl border-b-[3px] bg-duo-green border-b-duo-green-dark sm:flex">
            <Trophy className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-mono text-2xl font-black leading-none text-duo-green">
              {stats.masteredCount}
              <span className="text-xs font-bold text-muted">/{stats.total}</span>
            </div>
            <div className="mt-1 text-[11px] font-extrabold uppercase text-muted">Rất rõ</div>
          </div>
        </div>
      </div>

      {/* Filters & Add Button */}
      <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setCardIndex(0);
              }}
              className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-colors ${
                category === cat
                  ? 'border-duo-purple bg-duo-purple text-white'
                  : 'border-duo-light-border bg-white text-muted dark:border-duo-border dark:bg-duo-card'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-0.5 dark:border-duo-border dark:bg-duo-bg">
            <button
              onClick={() => {
                setQueueMode('due');
                setCardIndex(0);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-extrabold transition-colors ${
                queueMode === 'due' ? 'bg-duo-orange text-white' : 'text-muted'
              }`}
            >
              Đến hạn
            </button>
            <button
              onClick={() => {
                setQueueMode('all');
                setCardIndex(0);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-extrabold transition-colors ${
                queueMode === 'all' ? 'bg-duo-blue text-white' : 'text-muted'
              }`}
            >
              Tất cả ({stats.total})
            </button>
          </div>

          <button
            onClick={() => setShowAddForm((s) => !s)}
            className="btn-3d btn-blue px-3.5 py-1.5 text-xs"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Thêm thẻ</span>
          </button>
        </div>
      </div>

      {/* Add Custom Card Form */}
      {showAddForm && (
        <form onSubmit={handleCreateCard} className="duo-card space-y-3 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold">Thêm thẻ Flashcard mới</h3>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-lg p-1 text-muted hover:bg-duo-light-hover dark:hover:bg-duo-bg"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              required
              value={front}
              onChange={(e) => setFront(e.target.value)}
              placeholder="Mặt trước (từ C1 / paraphrase)…"
              className="duo-input text-xs"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="duo-input text-xs"
            >
              <option value="Từ vựng C1">Từ vựng C1</option>
              <option value="Cặp Paraphrase">Cặp Paraphrase</option>
            </select>
          </div>
          <input
            type="text"
            required
            value={back}
            onChange={(e) => setBack(e.target.value)}
            placeholder="Mặt sau (nghĩa tiếng Việt / diễn đạt lại)…"
            className="duo-input text-xs"
          />
          <input
            type="text"
            value={example}
            onChange={(e) => setExample(e.target.value)}
            placeholder="Câu ví dụ / lưu ý bẫy (tùy chọn)…"
            className="duo-input text-xs"
          />
          <div className="flex justify-end">
            <button type="submit" className="btn-3d btn-green px-5 py-2 text-xs">
              Lưu thẻ SRS
            </button>
          </div>
        </form>
      )}

      {/* 3D Flip Flashcard */}
      {activeCard ? (
        <div className="space-y-4">
          <div className="flip-perspective">
            <div
              onClick={() => setIsFlipped((f) => !f)}
              className={`flip-card-inner min-h-[290px] cursor-pointer select-none ${
                isFlipped ? 'flip-card-flipped' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div className="flip-face duo-card absolute inset-0 flex min-h-[290px] flex-col justify-between rounded-3xl border-b-4 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-xl border-2 px-2.5 py-0.5 text-xs font-extrabold ${
                        activeCard.category === 'Từ vựng C1'
                          ? 'border-duo-purple/40 bg-duo-purple/15 text-duo-purple'
                          : 'border-duo-orange/40 bg-duo-orange/15 text-duo-orange'
                      }`}
                    >
                      {activeCard.category}
                    </span>
                    {activeCard.partHint && (
                      <span className="rounded-xl bg-duo-light-hover px-2 py-0.5 font-mono text-[11px] font-extrabold text-muted dark:bg-duo-bg">
                        {activeCard.partHint}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-extrabold text-muted">
                      {safeIdx + 1}/{filteredCards.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleSpeak}
                      className="rounded-xl border-2 border-duo-blue/40 bg-duo-blue/10 p-2 text-duo-blue hover:bg-duo-blue/20"
                      title="Nghe phát âm"
                    >
                      <Volume2 className="h-4 w-4" strokeWidth={2.5} />
                    </button>
                    {activeCard.isCustom && onDeleteCustomCard && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteCustomCard(activeCard.id);
                        }}
                        className="rounded-xl p-2 text-muted hover:bg-duo-red/15 hover:text-duo-red"
                        title="Xóa thẻ tự thêm"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="my-4 text-center space-y-3">
                  <div className="text-2xl font-black tracking-tight sm:text-3xl">
                    {activeCard.front}
                  </div>
                  <p className="text-xs font-bold text-muted">
                    Chạm vào thẻ (hoặc nhấn Space) để lật xem nghĩa
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-muted">
                  <span>Mặt trước</span>
                  {activeState?.reviews > 0 && (
                    <span className="font-mono">
                      Ôn {activeState.reviews} lần · {activeState.intervalDays}d
                    </span>
                  )}
                </div>
              </div>

              {/* BACK FACE */}
              <div className="flip-face flip-face-back duo-card absolute inset-0 flex min-h-[290px] flex-col justify-between rounded-3xl border-b-4 border-duo-green border-b-duo-green-dark bg-white p-6 dark:bg-duo-card sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-xl border-2 border-duo-green/40 bg-duo-green/15 px-2.5 py-0.5 text-xs font-extrabold text-duo-green">
                    Đáp án & Bẫy 900+
                  </span>
                  <button
                    type="button"
                    onClick={handleSpeak}
                    className="rounded-xl border-2 border-duo-blue/40 bg-duo-blue/10 p-2 text-duo-blue hover:bg-duo-blue/20"
                    title="Nghe phát âm"
                  >
                    <Volume2 className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                </div>

                <div className="my-3 space-y-3 text-center">
                  <div className="text-base font-extrabold text-muted">{activeCard.front}</div>
                  <div className="text-xl font-black text-duo-green sm:text-2xl">
                    {activeCard.back}
                  </div>
                  {activeCard.example && (
                    <p className="rounded-xl border-2 border-duo-light-border bg-duo-light-hover px-3.5 py-2 text-left text-xs font-bold leading-relaxed dark:border-duo-border dark:bg-duo-bg">
                      <span className="mr-1 font-black text-duo-blue">Ví dụ:</span>
                      {activeCard.example}
                    </p>
                  )}
                  {activeCard.trapNote && (
                    <p className="rounded-xl border-2 border-duo-orange/30 bg-duo-orange/10 px-3.5 py-2 text-left text-xs font-bold leading-relaxed text-duo-orange">
                      <span className="mr-1 font-black">Bẫy:</span>
                      {activeCard.trapNote}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-muted">
                  <span>Mặt sau</span>
                  <span>Chọn mức nhớ bên dưới</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Big 3D SRS Buttons */}
          {isFlipped ? (
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleRate('forgot')}
                className="btn-3d btn-red flex-col gap-0.5 py-3.5 px-2"
              >
                <span className="text-sm sm:text-base">Quên</span>
                <span className="font-mono text-[10.5px] opacity-90 normal-case">
                  {nextLabels.forgot}
                </span>
              </button>

              <button
                onClick={() => handleRate('fuzzy')}
                className="btn-3d btn-orange flex-col gap-0.5 py-3.5 px-2"
              >
                <span className="text-sm sm:text-base">Nhớ mờ</span>
                <span className="font-mono text-[10.5px] opacity-90 normal-case">
                  {nextLabels.fuzzy}
                </span>
              </button>

              <button
                onClick={() => handleRate('clear')}
                className="btn-3d btn-green flex-col gap-0.5 py-3.5 px-2"
              >
                <span className="text-sm sm:text-base">Rất rõ</span>
                <span className="font-mono text-[10.5px] opacity-90 normal-case">
                  {nextLabels.clear}
                </span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsFlipped(true)}
              className="btn-3d btn-blue w-full py-3.5 text-[15px]"
            >
              Lật thẻ xem đáp án
            </button>
          )}
        </div>
      ) : (
        <div className="duo-card border-dashed p-10 text-center space-y-3">
          <div className="icon-block mx-auto h-14 w-14 bg-duo-green border-b-duo-green-dark">
            <CheckCircle2 className="h-8 w-8" strokeWidth={2.5} />
          </div>
          <h3 className="text-lg font-extrabold">
            {queueMode === 'due'
              ? 'Xong hết thẻ đến hạn hôm nay rồi!'
              : 'Chưa có thẻ nào trong bộ lọc này.'}
          </h3>
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <button onClick={() => setQueueMode('all')} className="btn-3d btn-green px-5 py-2.5 text-xs">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>Xem tất cả thẻ ({stats.total})</span>
            </button>
            {Object.keys(srsProgress).length > 0 && (
              <button onClick={onResetSrs} className="btn-3d btn-ghost px-4 py-2.5 text-xs">
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
                <span>Đặt lại SRS</span>
              </button>
            )}
          </div>
        </div>
      )}

      {Object.keys(srsProgress).length > 0 && activeCard && (
        <div className="flex justify-end">
          <button
            onClick={onResetSrs}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-muted hover:text-duo-red"
          >
            <Layers className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Đặt lại tiến độ SRS</span>
          </button>
        </div>
      )}
    </div>
  );
}
