import React from 'react';
import { X, Timer, Volume2, VolumeX, Pause, Play } from 'lucide-react';
import { formatDuration } from '../../utils/paceTracker';

export default function LessonTopBar({
  onExit,
  answeredCount = 0,
  totalCount = 0,
  elapsedSeconds = 0,
  timerRunning = false,
  onToggleTimer,
  paceLabel = null,
  accentColor = 'green', // 'green' | 'blue' | 'purple'
  sfxEnabled = true,
  onToggleSfx,
}) {
  const pct = totalCount > 0 ? Math.min(100, Math.round((answeredCount / totalCount) * 100)) : 0;

  const timerPillClass = timerRunning
    ? 'border-duo-orange/60 bg-duo-orange/15 text-duo-orange'
    : 'border-duo-blue/50 bg-duo-blue/15 text-duo-blue';

  const fillClass =
    accentColor === 'blue'
      ? 'bg-duo-blue'
      : accentColor === 'purple'
        ? 'bg-duo-purple'
        : 'bg-duo-green';

  return (
    <div className="sticky top-[64px] z-20 rounded-2xl border-2 border-duo-light-border bg-white/95 px-3 py-2.5 backdrop-blur-md dark:border-duo-border dark:bg-duo-card/95 sm:px-4">
      <div className="flex items-center gap-3">
        {/* Exit button */}
        <button
          onClick={onExit}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-duo-light-hover hover:text-duo-ink dark:hover:bg-duo-bg dark:hover:text-duo-snow"
          title="Thoát về Tổng quan"
          aria-label="Thoát về Tổng quan"
        >
          <X className="h-6 w-6" strokeWidth={3} />
        </button>

        {/* Thick glossy progress bar */}
        <div className="flex flex-1 items-center gap-2.5 min-w-0">
          <div className="pill-track h-4 sm:h-5 flex-1">
            <div
              className={`pill-fill ${fillClass}`}
              style={{ width: `${answeredCount > 0 ? Math.max(pct, 6) : 0}%` }}
            >
              <div className="pill-shine" />
            </div>
          </div>
          <span className="shrink-0 font-mono text-xs sm:text-sm font-black text-duo-ink dark:text-duo-snow">
            {answeredCount}/{totalCount}
          </span>
        </div>

        {/* Pill Timer */}
        <button
          onClick={onToggleTimer}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 px-2.5 py-1 font-mono text-xs sm:text-sm font-black transition-all hover:brightness-110 ${timerPillClass}`}
          title={timerRunning ? 'Tạm dừng đồng hồ' : 'Bắt đầu bấm giờ'}
        >
          <Timer className="h-4 w-4 hidden sm:block" strokeWidth={2.5} />
          <span className="tabular-nums">{formatDuration(elapsedSeconds)}</span>
          {onToggleTimer &&
            (timerRunning ? (
              <Pause className="h-3 w-3 fill-current" />
            ) : (
              <Play className="h-3 w-3 fill-current" />
            ))}
        </button>

        {/* Optional Pace Chip */}
        {paceLabel && (
          <span className="hidden md:inline-flex shrink-0 items-center rounded-full border-2 border-duo-blue/40 bg-duo-blue/10 px-2.5 py-1 font-mono text-xs font-extrabold text-duo-blue">
            {paceLabel}
          </span>
        )}

        {/* SFX Toggle */}
        <button
          onClick={onToggleSfx}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 transition-colors ${
            sfxEnabled
              ? 'border-duo-green/40 bg-duo-green/10 text-duo-green'
              : 'border-duo-light-border bg-transparent text-muted dark:border-duo-border'
          }`}
          title={sfxEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
          aria-label={sfxEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
        >
          {sfxEnabled ? (
            <Volume2 className="h-4 w-4" strokeWidth={2.5} />
          ) : (
            <VolumeX className="h-4 w-4" strokeWidth={2.5} />
          )}
        </button>
      </div>
    </div>
  );
}
