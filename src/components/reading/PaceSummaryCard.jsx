import React from 'react';
import {
  CheckCircle2,
  Clock,
  Gauge,
  Target,
  RotateCcw,
  X,
  History,
} from 'lucide-react';
import { formatDuration } from '../../utils/paceTracker';

function getToneClasses(tone) {
  if (tone === 'good') return 'bg-duo-green/15 text-duo-green border-duo-green/40';
  if (tone === 'warn') return 'bg-duo-orange/15 text-duo-orange border-duo-orange/40';
  if (tone === 'slow') return 'bg-duo-red/15 text-duo-red border-duo-red/40';
  return 'bg-duo-light-hover text-muted border-duo-light-border dark:bg-duo-bg dark:border-duo-border';
}

export default function PaceSummaryCard({
  summary,
  recentSessions = [],
  onNewRound,
  onClose,
}) {
  if (!summary) return null;

  return (
    <section className="duo-card space-y-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold">Kết quả & Tốc độ làm bài</h2>
          <p className="text-xs font-bold text-muted">
            Mục tiêu 950+: Part 5 ≤ 25s · Part 6 ≤ 35s · Part 7 ≤ 55s / câu
          </p>
        </div>
        <div className="flex items-center gap-2">
          {onNewRound && (
            <button onClick={onNewRound} className="btn-3d btn-blue px-4 py-2 text-xs">
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>Làm lượt mới</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-muted hover:bg-duo-light-hover dark:hover:bg-duo-bg"
            aria-label="Đóng thống kê"
          >
            <X className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="duo-card flex items-center gap-3 bg-duo-light-hover p-3.5 dark:bg-duo-bg">
          <div className="icon-block h-11 w-11 rounded-xl border-b-[3px] bg-duo-green border-b-duo-green-dark">
            <CheckCircle2 className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-mono text-2xl font-black leading-none">{summary.accuracy}%</div>
            <div className="mt-1 text-[11px] font-extrabold text-muted">
              {summary.correctCount}/{summary.answeredCount} câu đúng
            </div>
          </div>
        </div>

        <div className="duo-card flex items-center gap-3 bg-duo-light-hover p-3.5 dark:bg-duo-bg">
          <div className="icon-block h-11 w-11 rounded-xl border-b-[3px] bg-duo-blue border-b-duo-blue-dark">
            <Clock className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-mono text-2xl font-black leading-none">
              {formatDuration(summary.elapsedSeconds)}
            </div>
            <div className="mt-1 text-[11px] font-extrabold text-muted">Tổng thời gian</div>
          </div>
        </div>

        <div className="duo-card flex items-center gap-3 bg-duo-light-hover p-3.5 dark:bg-duo-bg">
          <div className="icon-block h-11 w-11 rounded-xl border-b-[3px] bg-duo-orange border-b-duo-orange-dark">
            <Gauge className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-mono text-2xl font-black leading-none">
              {summary.avgSecondsPerQuestion}s
            </div>
            <span
              className={`mt-1 inline-flex rounded-full border-2 px-2 py-0.5 text-[10px] font-black ${getToneClasses(
                summary.overallVerdict?.tone
              )}`}
            >
              {summary.overallVerdict?.label}
            </span>
          </div>
        </div>

        <div className="duo-card flex items-center gap-3 bg-duo-light-hover p-3.5 dark:bg-duo-bg">
          <div className="icon-block h-11 w-11 rounded-xl border-b-[3px] bg-duo-purple border-b-duo-purple-dark">
            <Target className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-mono text-2xl font-black leading-none">
              ≤{summary.overallTarget}s
            </div>
            <div className="mt-1 text-[11px] font-extrabold text-muted">Ngưỡng chuẩn</div>
          </div>
        </div>
      </div>

      {summary.byPart && summary.byPart.length > 0 && (
        <div className="grid gap-2.5 sm:grid-cols-3">
          {summary.byPart.map((row) => (
            <div
              key={row.part}
              className="flex items-center justify-between gap-2 rounded-xl border-2 border-duo-light-border bg-duo-light-hover px-3.5 py-2.5 text-xs dark:border-duo-border dark:bg-duo-bg"
            >
              <div>
                <div className="font-extrabold text-duo-purple">Part {row.part}</div>
                <div className="text-[11px] font-bold text-muted">
                  {row.correct}/{row.answered} đúng ({row.accuracy}%)
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm font-black">
                  {row.answered > 0 ? `${row.avgSeconds}s/câu` : '—'}
                </div>
                <div className="font-mono text-[10.5px] font-bold text-muted">
                  chuẩn ≤{row.targetSeconds}s
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {recentSessions.length > 1 && (
        <div className="space-y-2 border-t-2 border-duo-light-border pt-3 dark:border-duo-border">
          <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-muted">
            <History className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Lượt nộp gần đây</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSessions.slice(0, 5).map((s) => (
              <div
                key={s.id}
                className="rounded-xl border-2 border-duo-light-border bg-duo-light-hover px-2.5 py-1 font-mono text-[11px] font-extrabold dark:border-duo-border dark:bg-duo-bg"
              >
                {s.accuracy}% · {s.avgSecondsPerQuestion}s/câu
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
