import React, { useRef, useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Play, Pause, RotateCcw, RotateCw, RefreshCw, Volume2 } from 'lucide-react';
import { SPEECH_RATES } from '../../utils/speechEngine';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

const Mp3Player = forwardRef(function Mp3Player(
  { audioUrl, fileName = 'Audio.mp3', rate = 1.0, onRateChange },
  ref
) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [audioUrl]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate]);

  useImperativeHandle(ref, () => ({
    seekTo(seconds) {
      const el = audioRef.current;
      if (!el) return;
      const target = Math.max(0, Number(seconds) || 0);
      el.currentTime = duration > 0 ? Math.min(duration, target) : target;
      setCurrentTime(el.currentTime);
    },
    play() {
      const el = audioRef.current;
      if (!el) return;
      el.playbackRate = rate;
      el.play().catch(() => {});
    },
    pause() {
      const el = audioRef.current;
      if (el) el.pause();
    },
  }));

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
    } else {
      el.playbackRate = rate;
      el.play().catch(() => {});
    }
  };

  const skipBy = (delta) => {
    const el = audioRef.current;
    if (!el) return;
    const maxTime = duration > 0 ? duration : el.duration || 0;
    const next = Math.max(0, Math.min(maxTime || Infinity, el.currentTime + delta));
    el.currentTime = next;
    setCurrentTime(next);
  };

  const handleRestart = () => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = 0;
    setCurrentTime(0);
    el.playbackRate = rate;
    el.play().catch(() => {});
  };

  const handleSeekSlider = (e) => {
    const el = audioRef.current;
    if (!el) return;
    const next = Number(e.target.value);
    el.currentTime = next;
    setCurrentTime(next);
  };

  return (
    <div className="duo-card space-y-3.5 p-4">
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          e.currentTarget.playbackRate = rate;
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      {/* File header + Speed pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="icon-block h-9 w-9 rounded-xl border-b-[3px] bg-duo-blue border-b-duo-blue-dark">
            <Volume2 className="h-4 w-4" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-extrabold text-duo-ink dark:text-duo-snow">
              {fileName}
            </div>
            <div className="text-[11px] font-bold text-muted">
              Phát cục bộ trên trình duyệt
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-1 dark:border-duo-border dark:bg-duo-bg">
          {SPEECH_RATES.map((r) => (
            <button
              key={r}
              onClick={() => onRateChange(r)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold transition-colors ${
                Number(rate) === r
                  ? 'bg-duo-blue text-white'
                  : 'text-muted hover:text-duo-ink dark:hover:text-duo-snow'
              }`}
            >
              {r}x
            </button>
          ))}
        </div>
      </div>

      {/* Controls + Progress */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={() => skipBy(-5)}
            className="btn-3d btn-ghost px-3 py-2 font-mono text-xs"
            title="Tua lùi 5 giây"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>-5s</span>
          </button>

          <button
            onClick={togglePlay}
            className="btn-3d btn-blue h-10 w-12 p-0"
            aria-label={isPlaying ? 'Tạm dừng' : 'Phát audio'}
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            )}
          </button>

          <button
            onClick={() => skipBy(5)}
            className="btn-3d btn-ghost px-3 py-2 font-mono text-xs"
            title="Tua tiến 5 giây"
          >
            <span>+5s</span>
            <RotateCw className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>

          <button
            onClick={handleRestart}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-muted hover:bg-duo-light-hover dark:hover:bg-duo-bg"
            title="Nghe lại từ đầu"
          >
            <RefreshCw className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex flex-1 items-center gap-2.5">
          <span className="w-11 shrink-0 text-right font-mono text-xs font-extrabold text-muted">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={Math.min(currentTime, duration || 100)}
            onChange={handleSeekSlider}
            className="h-2.5 flex-1 cursor-pointer appearance-none rounded-full bg-duo-light-border accent-duo-blue dark:bg-duo-border"
          />
          <span className="w-11 shrink-0 font-mono text-xs font-extrabold text-muted">
            {formatTime(duration)}
          </span>
        </div>
      </div>
    </div>
  );
});

export default Mp3Player;
