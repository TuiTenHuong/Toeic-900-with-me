import React, { useState, useEffect } from 'react';
import {
  Keyboard,
  Play,
  Square,
  CheckCircle2,
  Lightbulb,
  Eye,
  EyeOff,
  RotateCcw,
} from 'lucide-react';
import { evaluateDictation, getNextHintWord } from '../../utils/dictationDiff';

export default function DictationBox({
  sentences = [],
  defaultIndex = 0,
  rate = 1.0,
  isSpeaking = false,
  onPlaySentence,
  onStopAudio,
}) {
  const safeDefault = Math.min(Math.max(0, defaultIndex), Math.max(0, sentences.length - 1));
  const [selectedIdx, setSelectedIdx] = useState(safeDefault);
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [hintWord, setHintWord] = useState(null);

  useEffect(() => {
    setSelectedIdx(safeDefault);
    setInput('');
    setResult(null);
    setShowAnswer(false);
    setHintWord(null);
  }, [safeDefault, sentences.length]);

  const active = sentences[selectedIdx] || sentences[0];
  if (!active) return null;

  const handleSelectSentence = (idx) => {
    setSelectedIdx(idx);
    setInput('');
    setResult(null);
    setShowAnswer(false);
    setHintWord(null);
  };

  const handleCheck = () => {
    if (!input.trim()) return;
    setResult(evaluateDictation(input, active.text));
    setHintWord(null);
  };

  const handleHint = () => {
    const next = getNextHintWord(input, active.text);
    setHintWord(next);
    if (next) {
      setInput((prev) => (prev.trim().length > 0 ? `${prev.trim()} ${next}` : next));
    }
  };

  const handleClear = () => {
    setInput('');
    setResult(null);
    setHintWord(null);
  };

  return (
    <div className="space-y-3 rounded-2xl border-2 border-duo-purple/40 bg-duo-purple/10 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-duo-purple">
          <Keyboard className="h-4 w-4" strokeWidth={2.5} />
          <span>Chép chính tả (Dictation)</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {isSpeaking ? (
            <button onClick={onStopAudio} className="btn-3d btn-red px-3 py-1.5 text-xs">
              <Square className="h-3 w-3 fill-current" />
              <span>Dừng</span>
            </button>
          ) : (
            <>
              <button
                onClick={() => onPlaySentence && onPlaySentence(active, rate)}
                className="btn-3d btn-purple px-3 py-1.5 text-xs"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Nghe ({rate}x)</span>
              </button>
              {rate !== 0.9 && (
                <button
                  onClick={() => onPlaySentence && onPlaySentence(active, 0.9)}
                  className="btn-3d btn-ghost px-2.5 py-1.5 font-mono text-[11px]"
                >
                  0.9x
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Sentence selector if multiple lines */}
      {sentences.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-extrabold text-muted">Chọn câu:</span>
          {sentences.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectSentence(idx)}
              className={`rounded-xl border-2 px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
                idx === selectedIdx
                  ? 'border-duo-purple bg-duo-purple text-white'
                  : 'border-duo-light-border bg-white text-muted dark:border-duo-border dark:bg-duo-card'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <textarea
        rows={2}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          if (result) setResult(null);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            handleCheck();
          }
        }}
        placeholder="Gõ lại chính xác câu bạn vừa nghe được… (Ctrl+Enter để kiểm tra)"
        className="duo-input text-sm leading-relaxed"
      />

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCheck}
            disabled={!input.trim()}
            className="btn-3d btn-green px-4 py-2 text-xs"
          >
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Kiểm tra</span>
          </button>

          <button
            onClick={handleHint}
            className="btn-3d btn-orange px-3 py-2 text-xs"
          >
            <Lightbulb className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Gợi ý 1 từ</span>
          </button>

          <button
            onClick={() => setShowAnswer((s) => !s)}
            className="btn-3d btn-ghost px-3 py-2 text-xs"
          >
            {showAnswer ? (
              <EyeOff className="h-3.5 w-3.5" strokeWidth={2.5} />
            ) : (
              <Eye className="h-3.5 w-3.5" strokeWidth={2.5} />
            )}
            <span>{showAnswer ? 'Ẩn câu gốc' : 'Câu gốc'}</span>
          </button>
        </div>

        {(input || result) && (
          <button
            onClick={handleClear}
            className="inline-flex items-center gap-1 text-xs font-extrabold text-muted hover:text-duo-red"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Xóa</span>
          </button>
        )}
      </div>

      {hintWord && (
        <div className="text-xs font-bold text-duo-orange">
          Đã gợi ý thêm: <span className="font-mono font-black">{hintWord}</span>
        </div>
      )}

      {/* Result diff */}
      {result && (
        <div className="duo-card space-y-2.5 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-extrabold">Kết quả từng từ</span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-black ${
                result.accuracy >= 90
                  ? 'bg-duo-green/20 text-duo-green'
                  : result.accuracy >= 70
                    ? 'bg-duo-orange/20 text-duo-orange'
                    : 'bg-duo-red/20 text-duo-red'
              }`}
            >
              {result.accuracy}% ({result.correctCount}/{result.totalWords} từ)
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 text-sm font-bold leading-relaxed">
            {result.tokens.map((tok, i) => {
              if (tok.status === 'correct') {
                return (
                  <span
                    key={i}
                    className="rounded-lg bg-duo-green/20 px-1.5 py-0.5 text-[#2E6B00] dark:text-[#D7FFB8]"
                  >
                    {tok.text}
                  </span>
                );
              }
              if (tok.status === 'extra') {
                return (
                  <span
                    key={i}
                    className="rounded-lg bg-duo-red/20 px-1.5 py-0.5 text-duo-red line-through"
                    title="Từ gõ dư / sai"
                  >
                    {tok.text}
                  </span>
                );
              }
              return (
                <span
                  key={i}
                  className="rounded-lg border-2 border-dashed border-duo-orange bg-duo-orange/15 px-1.5 py-0.5 text-duo-orange"
                  title="Từ còn thiếu"
                >
                  {tok.text}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Original sentence reveal */}
      {showAnswer && (
        <div className="duo-card px-3.5 py-2.5 text-sm font-bold">
          <span className="mb-0.5 block text-[11px] font-black uppercase tracking-wide text-duo-purple">
            Câu gốc ({active.speaker || 'Audio'})
          </span>
          {active.text}
        </div>
      )}
    </div>
  );
}
