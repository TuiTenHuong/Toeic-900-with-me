import React from 'react';
import { Play, Square, RotateCcw, Volume2, AlertCircle } from 'lucide-react';
import { isSpeechSupported } from '../../utils/speechEngine';

export default function WebSpeechControls({
  totalLines = 1,
  accent = 'US',
  rate = 1.0,
  isPlaying = false,
  activeLineIndex = -1,
  onPlay,
  onStop,
  label = 'Nghe bằng giọng đọc máy',
}) {
  const supported = isSpeechSupported();

  if (!supported) {
    return (
      <div className="flex items-center gap-2 rounded-2xl border-2 border-duo-yellow/50 bg-duo-yellow/15 px-3.5 py-2.5 text-xs font-bold text-duo-orange dark:text-duo-yellow">
        <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2.5} />
        <span>
          Trình duyệt hiện tại không hỗ trợ Web Speech API. Bạn hãy dùng Chrome/Edge hoặc chuyển sang chế độ nạp file MP3.
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border-2 border-duo-light-border bg-white px-3 py-2.5 dark:border-duo-border dark:bg-duo-card">
      <div className="flex items-center gap-2.5 min-w-0">
        {isPlaying ? (
          <button onClick={onStop} className="btn-3d btn-red px-4 py-2 text-xs shrink-0">
            <Square className="h-3.5 w-3.5 fill-current" />
            <span>Dừng</span>
          </button>
        ) : (
          <button onClick={onPlay} className="btn-3d btn-blue px-4 py-2 text-xs shrink-0">
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{label}</span>
          </button>
        )}

        {isPlaying && (
          <button
            onClick={onPlay}
            className="btn-3d btn-ghost px-2.5 py-2 text-xs shrink-0"
            title="Phát lại từ đầu"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        )}

        <div className="flex items-center gap-1.5 text-xs font-extrabold text-muted truncate">
          <Volume2
            className={`h-4 w-4 shrink-0 ${
              isPlaying ? 'text-duo-blue animate-pulse' : 'text-muted'
            }`}
            strokeWidth={2.5}
          />
          {isPlaying && activeLineIndex >= 0 && totalLines > 1 ? (
            <span className="text-duo-blue">
              Đang đọc lượt {Math.min(activeLineIndex + 1, totalLines)}/{totalLines}…
            </span>
          ) : isPlaying ? (
            <span className="text-duo-blue">Đang phát…</span>
          ) : (
            <span className="truncate">
              {totalLines > 1 ? `${totalLines} lượt thoại` : 'Sẵn sàng phát'}
            </span>
          )}
        </div>
      </div>

      <span className="inline-flex shrink-0 items-center rounded-xl border-2 border-duo-blue/30 bg-duo-blue/10 px-2.5 py-1 font-mono text-xs font-black text-duo-blue">
        {accent} · {rate}x
      </span>
    </div>
  );
}
