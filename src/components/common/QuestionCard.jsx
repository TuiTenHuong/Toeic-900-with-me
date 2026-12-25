import React, { useState, useEffect } from 'react';
import {
  Flag,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Volume2,
  FileText,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  Clock,
} from 'lucide-react';
import { splitTextByKeywords } from '../../utils/highlightText';

function formatTimestamp(sec) {
  const total = Math.max(0, Math.floor(Number(sec) || 0));
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function HighlightedText({ text, keywords, enabled = true }) {
  if (!enabled || !keywords || keywords.length === 0) return <>{text}</>;
  const segments = splitTextByKeywords(text, keywords);
  return (
    <>
      {segments.map((seg, i) =>
        seg.matched ? (
          <mark
            key={i}
            className="rounded-sm bg-[#FFF07C] px-0.5 font-bold text-[#1C1917] dark:bg-[#FACC15] dark:text-[#131F24]"
          >
            {seg.text}
          </mark>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
}

const PART_BADGE_STYLES = {
  2: 'bg-duo-blue/15 text-duo-blue border-duo-blue/40',
  3: 'bg-duo-blue/15 text-duo-blue border-duo-blue/40',
  4: 'bg-duo-blue/15 text-duo-blue border-duo-blue/40',
  5: 'bg-duo-purple/15 text-duo-purple border-duo-purple/40',
  6: 'bg-duo-purple/15 text-duo-purple border-duo-purple/40',
  7: 'bg-duo-purple/15 text-duo-purple border-duo-purple/40',
};

function renderFormattedBlankText(text) {
  if (!text || !text.includes('_______')) return text;
  const parts = text.split('_______');
  return parts.map((chunk, idx) => (
    <React.Fragment key={idx}>
      {chunk}
      {idx < parts.length - 1 && (
        <span className="mx-1 inline-block min-w-[74px] border-b-[3px] border-duo-blue text-center font-mono text-xs text-duo-blue">
          &nbsp;
        </span>
      )}
    </React.Fragment>
  ));
}

export function DataTable({ table }) {
  if (!table) return null;
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-duo-light-border bg-duo-light-hover dark:border-duo-border dark:bg-duo-bg">
      {table.title && (
        <div className="border-b-2 border-duo-light-border px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-duo-ink dark:border-duo-border dark:text-duo-snow">
          {table.title}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/60 text-muted dark:bg-duo-card/70">
            <tr>
              {table.columns.map((col, idx) => (
                <th key={idx} className="whitespace-nowrap px-3.5 py-2.5 font-extrabold">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-duo-light-border text-duo-ink dark:divide-duo-border dark:text-duo-snow">
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-3.5 py-2.5 ${cIdx === 0 ? 'font-extrabold' : 'font-semibold'}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function QuestionCard({
  question,
  attempt,
  onAnswer,
  onToggleFlag,
  onResetQuestion,
  hidePassage = false,
  hideAudioSection = false,
  highlightKeywordsEnabled = true,
  revealResult = true,
  selectedOverride = null,
  checkMode = true,
  onChecked,
  onJumpToTime,
  indexLabel,
}) {
  const showGradedState = Boolean(revealResult && attempt && attempt.selected);
  const isFlagged = Boolean(attempt && attempt.flagged);

  const [pendingChoice, setPendingChoice] = useState(null);
  const [showScript, setShowScript] = useState(false);
  const [showExplanation, setShowExplanation] = useState(showGradedState);
  const [activeDocTab, setActiveDocTab] = useState(0);

  // Sync pending choice when reset or already graded
  useEffect(() => {
    if (showGradedState) {
      setShowExplanation(true);
      setPendingChoice(null);
    } else if (!revealResult) {
      setShowExplanation(false);
      setPendingChoice(null);
    }
  }, [showGradedState, revealResult]);

  // Clear local pending if parent changes question id
  useEffect(() => {
    setPendingChoice(null);
  }, [question.id]);

  const effectiveSelected = showGradedState
    ? attempt?.selected
    : !revealResult
      ? selectedOverride
      : checkMode
        ? pendingChoice
        : attempt?.selected || null;

  const handleSelectOption = (key) => {
    if (!revealResult) {
      // Exam mode (Reading): record draft without grading
      onAnswer(question.id, key, key === question.answer);
      return;
    }

    if (showGradedState) {
      // Already graded; allow changing answer immediately
      const isCorrect = key === question.answer;
      onAnswer(question.id, key, isCorrect);
      onChecked?.(question, key, isCorrect);
      setShowExplanation(true);
      return;
    }

    if (checkMode) {
      setPendingChoice(key);
    } else {
      const isCorrect = key === question.answer;
      onAnswer(question.id, key, isCorrect);
      onChecked?.(question, key, isCorrect);
      setShowExplanation(true);
    }
  };

  const handleConfirmCheck = () => {
    if (!pendingChoice) return;
    const isCorrect = pendingChoice === question.answer;
    onAnswer(question.id, pendingChoice, isCorrect);
    onChecked?.(question, pendingChoice, isCorrect);
    setPendingChoice(null);
    setShowExplanation(true);
  };

  const partStyle =
    PART_BADGE_STYLES[question.part] ||
    'bg-duo-light-hover text-duo-ink border-duo-light-border dark:bg-duo-bg dark:text-duo-snow dark:border-duo-border';

  return (
    <article id={`q-card-${question.id}`} className="duo-card scroll-mt-36 transition-colors">
      {/* Header / Meta */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-duo-light-border px-4 py-3 dark:border-duo-border sm:px-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {indexLabel && (
            <span className="mr-1 font-mono text-xs font-black text-muted">{indexLabel}</span>
          )}
          <span
            className={`inline-flex items-center rounded-xl border-2 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide ${partStyle}`}
          >
            Part {question.part}
          </span>
          <span className="inline-flex items-center rounded-xl bg-duo-light-hover px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-muted dark:bg-duo-bg">
            {question.difficulty}
          </span>
          {(question.trapTypes || []).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-xl border-2 border-duo-orange/30 bg-duo-orange/10 px-2 py-0.5 text-[11px] font-extrabold text-duo-orange"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {question.startTime != null && onJumpToTime && (
            <button
              onClick={() => onJumpToTime(question.startTime)}
              className="inline-flex items-center gap-1 rounded-xl border-2 border-b-[3px] border-duo-blue border-b-duo-blue-dark bg-duo-blue/10 px-2.5 py-1 font-mono text-[11px] font-extrabold text-duo-blue transition-all active:translate-y-0.5 active:border-b-0"
              title="Tua MP3 đến đúng câu này"
            >
              <Clock className="h-3 w-3" strokeWidth={2.5} />
              <span>{formatTimestamp(question.startTime)}</span>
            </button>
          )}
          {showGradedState && onResetQuestion && (
            <button
              onClick={() => {
                onResetQuestion(question.id);
                setPendingChoice(null);
                setShowExplanation(false);
              }}
              className="inline-flex items-center gap-1 rounded-xl border-2 border-b-[3px] border-duo-light-border bg-white px-2.5 py-1 text-xs font-extrabold text-muted transition-all hover:bg-duo-light-hover active:translate-y-0.5 active:border-b-0 dark:border-duo-border dark:bg-duo-bg dark:hover:bg-duo-card-hover"
              title="Làm lại câu này"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span className="hidden sm:inline">Làm lại</span>
            </button>
          )}
          <button
            onClick={() => onToggleFlag(question.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 border-b-[3px] px-2.5 py-1 text-xs font-extrabold transition-all active:translate-y-0.5 active:border-b-0 ${
              isFlagged
                ? 'border-duo-yellow border-b-duo-yellow-dark bg-duo-yellow/20 text-duo-orange dark:text-duo-yellow'
                : 'border-duo-light-border bg-white text-muted hover:bg-duo-light-hover dark:border-duo-border dark:bg-duo-bg dark:hover:bg-duo-card-hover'
            }`}
            title="Đánh dấu câu khó để tự động thêm vào Sổ tay Lỗi sai"
          >
            <Flag className={`h-3.5 w-3.5 ${isFlagged ? 'fill-current' : ''}`} strokeWidth={2.5} />
            <span>{isFlagged ? 'Đã đánh dấu khó' : 'Đánh dấu câu khó'}</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-4 p-4 sm:p-5">
        {/* Part 2 Audio Script toggle */}
        {!hideAudioSection && question.part === 2 && question.audioScript && (
          <div className="rounded-2xl border-2 border-duo-light-border bg-duo-light-hover p-3.5 dark:border-duo-border dark:bg-duo-bg">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-duo-blue">
                <Volume2 className="h-4 w-4" strokeWidth={2.5} />
                <span>Lời thoại câu hỏi (Audio Script)</span>
              </div>
              <button
                onClick={() => setShowScript((s) => !s)}
                className="text-xs font-extrabold text-duo-blue hover:underline"
              >
                {showScript ? 'Ẩn lời thoại' : 'Hiện lời thoại'}
              </button>
            </div>
            {showScript ? (
              <p className="mt-2.5 text-sm font-bold leading-relaxed text-duo-ink dark:text-duo-snow">
                “
                <HighlightedText
                  text={question.audioScript}
                  keywords={question.keywords}
                  enabled={highlightKeywordsEnabled}
                />
                ”
              </p>
            ) : (
              <p className="mt-1.5 text-xs font-bold italic text-muted">
                Đang ẩn để mô phỏng phòng thi. Bấm “Hiện lời thoại” để kiểm tra nội dung câu hỏi.
              </p>
            )}
          </div>
        )}

        {/* Part 3 & 4 Graphic + Toggleable Transcript */}
        {!hideAudioSection && (question.part === 3 || question.part === 4) && (
          <div className="space-y-3">
            {question.graphic && <DataTable table={question.graphic} />}

            {question.transcript && (
              <div className="rounded-2xl border-2 border-duo-light-border bg-duo-light-hover dark:border-duo-border dark:bg-duo-bg">
                <button
                  onClick={() => setShowScript((s) => !s)}
                  className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-extrabold text-duo-ink transition-colors hover:bg-white/60 dark:text-duo-snow dark:hover:bg-duo-card/60"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-duo-blue" strokeWidth={2.5} />
                    <span>{showScript ? 'Ẩn Transcript' : 'Hiện Transcript'}</span>
                    <span className="font-bold text-muted">· {question.contextTitle}</span>
                  </span>
                  {showScript ? (
                    <ChevronUp className="h-4 w-4 text-muted" strokeWidth={2.5} />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted" strokeWidth={2.5} />
                  )}
                </button>
                {showScript && (
                  <div className="space-y-2 border-t-2 border-duo-light-border px-4 py-3 dark:border-duo-border">
                    {question.transcript.map((line, i) => (
                      <p
                        key={i}
                        className="text-[13.5px] font-semibold leading-relaxed text-duo-ink dark:text-duo-snow"
                      >
                        <span className="mr-1.5 font-extrabold text-duo-blue">{line.speaker}:</span>
                        <HighlightedText
                          text={line.text}
                          keywords={question.keywords}
                          enabled={highlightKeywordsEnabled}
                        />
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Part 6 Passage (standalone fallback) */}
        {!hidePassage && question.part === 6 && question.passageText && (
          <div className="space-y-2 rounded-2xl border-2 border-duo-light-border bg-duo-light-hover p-4 dark:border-duo-border dark:bg-duo-bg">
            <div className="text-xs font-extrabold uppercase tracking-wide text-duo-purple">
              {question.passageTitle}
            </div>
            <div className="whitespace-pre-line text-[14px] font-semibold leading-relaxed text-duo-ink dark:text-duo-snow">
              {question.passageText}
            </div>
          </div>
        )}

        {/* Part 7 Documents (standalone fallback) */}
        {!hidePassage && question.part === 7 && question.documents && (
          <div className="overflow-hidden rounded-2xl border-2 border-duo-light-border bg-duo-light-hover dark:border-duo-border dark:bg-duo-bg">
            {question.documents.length > 1 && (
              <div className="flex gap-1 border-b-2 border-duo-light-border bg-white/60 px-2 pt-2 dark:border-duo-border dark:bg-duo-card/70">
                {question.documents.map((doc, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveDocTab(idx)}
                    className={`rounded-t-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                      activeDocTab === idx
                        ? 'bg-duo-light-hover text-duo-purple dark:bg-duo-bg'
                        : 'text-muted hover:text-duo-ink dark:hover:text-duo-snow'
                    }`}
                  >
                    {doc.label}
                  </button>
                ))}
              </div>
            )}
            <div className="space-y-3 p-4">
              <div className="text-xs font-extrabold text-duo-ink dark:text-duo-snow">
                {question.documents[activeDocTab]?.title}
              </div>
              <div className="whitespace-pre-line text-[14px] font-semibold leading-relaxed text-duo-ink dark:text-duo-snow">
                {question.documents[activeDocTab]?.content}
              </div>
              {question.documents[activeDocTab]?.table && (
                <DataTable table={question.documents[activeDocTab].table} />
              )}
            </div>
          </div>
        )}

        {/* Question Prompt */}
        <p className="text-base font-extrabold leading-relaxed text-duo-ink dark:text-duo-snow sm:text-[17px]">
          {renderFormattedBlankText(question.question)}
        </p>

        {/* Options A / B / C / D (3D Duolingo Cards) */}
        <div className="grid gap-2.5">
          {question.options.map((opt) => {
            const isSelected = effectiveSelected === opt.key;
            const isRightAnswer = opt.key === question.answer;

            let optionClasses =
              'border-duo-light-border border-b-duo-light-border bg-white text-duo-ink hover:bg-duo-light-hover dark:border-duo-border dark:border-b-duo-border dark:bg-duo-card dark:text-duo-snow dark:hover:bg-duo-card-hover';
            let keyClasses =
              'border-duo-light-border bg-duo-light-hover text-muted dark:border-duo-border dark:bg-duo-bg dark:text-duo-snow-muted';

            if (showGradedState) {
              if (isRightAnswer) {
                optionClasses =
                  'border-duo-green border-b-duo-green-dark bg-duo-green/15 text-[#2E6B00] dark:text-[#D7FFB8]';
                keyClasses = 'border-duo-green bg-duo-green text-white';
              } else if (isSelected && !isRightAnswer) {
                optionClasses =
                  'border-duo-red border-b-duo-red-dark bg-duo-red/15 text-[#9E1717] dark:text-[#FFD2D4]';
                keyClasses = 'border-duo-red bg-duo-red text-white';
              } else {
                optionClasses =
                  'border-duo-light-border/70 border-b-duo-light-border/70 bg-white/50 text-muted opacity-70 dark:border-duo-border/70 dark:border-b-duo-border/70 dark:bg-duo-bg/50';
              }
            } else if (isSelected) {
              optionClasses =
                'border-duo-blue border-b-duo-blue-dark bg-duo-blue/15 text-[#0E6D9C] dark:text-[#B9ECFF]';
              keyClasses = 'border-duo-blue bg-duo-blue text-white';
            }

            return (
              <button
                key={opt.key}
                onClick={() => handleSelectOption(opt.key)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-[14.5px] font-bold leading-snug transition-all duration-100 active:translate-y-1 active:border-b-0 ${optionClasses}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 font-mono text-sm font-black transition-colors ${keyClasses}`}
                >
                  {opt.key}
                </span>
                <span className="flex-1">{opt.text}</span>
                {showGradedState && isRightAnswer && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-duo-green" strokeWidth={2.5} />
                )}
                {showGradedState && isSelected && !isRightAnswer && (
                  <XCircle className="h-5 w-5 shrink-0 text-duo-red" strokeWidth={2.5} />
                )}
              </button>
            );
          })}
        </div>

        {/* "KIỂM TRA" Button in Check Mode */}
        {revealResult && checkMode && !showGradedState && (
          <div className="pt-1 flex justify-end">
            <button
              onClick={handleConfirmCheck}
              disabled={!pendingChoice}
              className="btn-3d btn-green w-full sm:w-auto px-7 py-2.5 text-sm"
            >
              Kiểm tra
            </button>
          </div>
        )}

        {/* Paraphrase & Explanation Panel */}
        <div className="pt-1">
          {!revealResult ? (
            <div className="text-xs font-bold italic text-muted">
              Chọn đáp án rồi bấm “Nộp bài” ở trên để chấm điểm & xem bẫy paraphrase.
            </div>
          ) : (
            <button
              onClick={() => setShowExplanation((s) => !s)}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-duo-orange hover:underline"
            >
              <Lightbulb className="h-4 w-4" strokeWidth={2.5} />
              <span>
                {showExplanation
                  ? 'Ẩn phân tích bẫy & paraphrase'
                  : 'Xem phân tích bẫy & paraphrase'}
              </span>
              {showExplanation ? (
                <ChevronUp className="h-4 w-4" strokeWidth={2.5} />
              ) : (
                <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
              )}
            </button>
          )}

          {revealResult && showExplanation && (
            <div className="mt-3 space-y-3 rounded-2xl border-2 border-duo-light-border bg-duo-light-hover p-4 dark:border-duo-border dark:bg-duo-bg">
              {question.paraphraseMap && question.paraphraseMap.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-black uppercase tracking-wider text-duo-orange">
                    Bảng đối chiếu Paraphrase
                  </div>
                  <div className="grid gap-2">
                    {question.paraphraseMap.map((item, idx) => (
                      <div
                        key={idx}
                        className="space-y-1 rounded-xl border-2 border-duo-orange/30 bg-duo-orange/10 px-3 py-2 text-xs"
                      >
                        <div className="flex flex-wrap items-center gap-1.5 font-extrabold text-duo-ink dark:text-duo-snow">
                          <span className="rounded-lg bg-white px-2 py-0.5 font-mono text-[11px] dark:bg-duo-card">
                            {item.source}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-duo-orange" strokeWidth={2.5} />
                          <span className="rounded-lg bg-duo-green/20 px-2 py-0.5 font-mono text-[11px] text-[#2E6B00] dark:text-[#D7FFB8]">
                            {item.target}
                          </span>
                        </div>
                        {item.note && (
                          <p className="font-semibold leading-relaxed text-muted">{item.note}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <div className="text-[11px] font-black uppercase tracking-wider text-duo-green">
                  Giải thích chi tiết (Đáp án: {question.answer})
                </div>
                <p className="text-[13.5px] font-semibold leading-relaxed text-duo-ink dark:text-duo-snow">
                  {question.explanation}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
