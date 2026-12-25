import React from 'react';
import { Send, RotateCcw, BarChart3, Gauge } from 'lucide-react';
import { getPaceVerdict } from '../../utils/paceTracker';

export default function ReadingTimerBar({
  mode = 'exam',
  onModeChange,
  elapsedSeconds = 0,
  onResetTimer,
  answeredCount = 0,
  totalCount = 0,
  targetAvg = 40,
  submitted = false,
  onSubmit,
  onNewRound,
}) {
  const liveAvg =
    answeredCount > 0 && elapsedSeconds > 0
      ? Number((elapsedSeconds / answeredCount).toFixed(1))
      : 0;
  const verdict = getPaceVerdict(liveAvg, targetAvg);

  const verdictBadgeClass =
    verdict.tone === 'good'
      ? 'border-duo-green/50 bg-duo-green/15 text-duo-green'
      : verdict.tone === 'warn'
        ? 'border-duo-orange/50 bg-duo-orange/15 text-duo-orange'
        : verdict.tone === 'slow'
          ? 'border-duo-red/50 bg-duo-red/15 text-duo-red'
          : 'border-duo-light-border bg-duo-light-hover text-muted dark:border-duo-border dark:bg-duo-bg';

  return (
    <div className="duo-card flex flex-wrap items-center justify-between gap-3 px-4 py-3">
      {/* Mode switcher */}
      <div className="flex items-center gap-1 rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-1 dark:border-duo-border dark:bg-duo-bg">
        <button
          onClick={() => onModeChange('exam')}
          className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors ${
            mode === 'exam' ? 'bg-duo-purple text-white' : 'text-muted'
          }`}
        >
          Thi tính giờ
        </button>
        <button
          onClick={() => onModeChange('practice')}
          className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors ${
            mode === 'practice' ? 'bg-duo-purple text-white' : 'text-muted'
          }`}
        >
          Luyện tự do
        </button>
      </div>

      {/* Progress & live pace */}
      <div className="flex flex-wrap items-center gap-2.5 text-xs font-extrabold">
        <span className="text-muted">
          Đã chọn{' '}
          <span className="font-mono font-black text-duo-ink dark:text-duo-snow">
            {answeredCount}/{totalCount}
          </span>
        </span>
        {liveAvg > 0 && (
          <span
            className={`inline-flex items-center gap-1 rounded-full border-2 px-2.5 py-0.5 font-mono text-xs font-black ${verdictBadgeClass}`}
          >
            <Gauge className="h-3.5 w-3.5" strokeWidth={2.5} />
            {liveAvg}s/câu
          </span>
        )}
        <button
          onClick={onResetTimer}
          className="rounded-lg p-1.5 text-muted hover:bg-duo-light-hover dark:hover:bg-duo-bg"
          title="Đặt lại đồng hồ"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>

      {/* Primary Action */}
      <div className="flex items-center gap-2">
        {mode === 'exam' && !submitted && (
          <button
            onClick={onSubmit}
            disabled={answeredCount === 0}
            className="btn-3d btn-green px-5 py-2 text-xs"
          >
            <Send className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Nộp bài</span>
          </button>
        )}

        {mode === 'exam' && submitted && (
          <button onClick={onNewRound} className="btn-3d btn-blue px-5 py-2 text-xs">
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Làm lượt mới</span>
          </button>
        )}

        {mode === 'practice' && (
          <button
            onClick={onSubmit}
            disabled={answeredCount === 0}
            className="btn-3d btn-orange px-4 py-2 text-xs"
          >
            <BarChart3 className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Xem tốc độ TB</span>
          </button>
        )}
      </div>
    </div>
  );
}
