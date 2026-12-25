import React from 'react';
import { CheckCircle2, XCircle, ArrowRight, X } from 'lucide-react';

export default function FeedbackBanner({ feedback, onContinue, onClose }) {
  if (!feedback || !feedback.question) return null;

  const { isCorrect, question } = feedback;
  const firstPair = question.paraphraseMap?.[0];
  const shortExplanation = question.explanation || '';

  return (
    <div
      className={`fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] inset-x-0 z-40 border-t-4 animate-slide-up md:bottom-0 md:left-60 lg:left-64 ${
        isCorrect
          ? 'border-duo-green bg-[#D7FFB8] text-[#2F6A00] dark:bg-[#193317] dark:text-[#D7FFB8]'
          : 'border-duo-red bg-[#FFDFE0] text-[#9E1717] dark:bg-[#3A1A1D] dark:text-[#FFD2D4]'
      }`}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className={`mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
              isCorrect
                ? 'bg-white text-duo-green dark:bg-duo-bg'
                : 'bg-white text-duo-red dark:bg-duo-bg'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="h-8 w-8" strokeWidth={2.5} />
            ) : (
              <XCircle className="h-8 w-8" strokeWidth={2.5} />
            )}
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg sm:text-xl font-black leading-tight">
                {isCorrect ? 'Chính xác! Quá đỉnh!' : `Chưa đúng · Đáp án: ${question.answer}`}
              </h3>
              <button
                onClick={onClose}
                className="rounded-lg p-1 opacity-60 hover:opacity-100 sm:hidden"
                aria-label="Đóng thông báo"
              >
                <X className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>

            {firstPair && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-extrabold">
                <span className="rounded-lg bg-white/80 dark:bg-black/25 px-2 py-0.5 font-mono">
                  {firstPair.source}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                <span className="rounded-lg bg-white/80 dark:bg-black/25 px-2 py-0.5 font-mono">
                  {firstPair.target}
                </span>
              </div>
            )}

            <p className="text-xs sm:text-[13px] font-bold leading-snug line-clamp-2 opacity-90">
              {shortExplanation}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onContinue}
            className={`btn-3d w-full sm:w-auto px-8 py-3 text-[15px] ${
              isCorrect ? 'btn-green' : 'btn-red'
            }`}
          >
            <span>Tiếp tục</span>
          </button>
        </div>
      </div>
    </div>
  );
}
