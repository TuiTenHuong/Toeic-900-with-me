import React from 'react';
import { Sun, Moon, Trophy } from 'lucide-react';
import OwlMascot from '../common/OwlMascot';

const PAGE_TITLES = {
  dashboard: 'Tổng quan',
  daily: 'Nhiệm vụ hôm nay (Daily Mix)',
  listening: 'Listening Studio',
  reading: 'Reading Split-Screen',
  review: 'Sổ tay & Flashcard',
  settings: 'Cài đặt & Sao lưu',
};

export default function Header({
  activePage,
  theme,
  onToggleTheme,
  targetScore,
  onOpenMobile,
}) {
  const title = PAGE_TITLES[activePage] || PAGE_TITLES.dashboard;

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b-2 border-duo-light-border bg-white/95 px-4 backdrop-blur-md dark:border-duo-border dark:bg-duo-bg/95 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        <OwlMascot className="h-8 w-8 shrink-0 md:hidden" animated={false} />
        <h1 className="truncate text-lg font-extrabold sm:text-xl">{title}</h1>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div className="flex items-center gap-1.5 rounded-2xl px-2 py-1.5 text-base font-black text-duo-yellow">
          <Trophy className="h-6 w-6" strokeWidth={2.5} fill="currentColor" />
          <span>{targetScore}+</span>
        </div>

        <button
          onClick={onToggleTheme}
          className="rounded-xl border-2 border-duo-light-border p-2 text-duo-ink-muted hover:bg-duo-light-hover dark:border-duo-border dark:text-duo-snow-muted dark:hover:bg-duo-card"
          aria-label={theme === 'dark' ? 'Chuyển sang Sáng' : 'Chuyển sang Tối'}
          title={theme === 'dark' ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5" strokeWidth={2.5} />
          ) : (
            <Moon className="h-5 w-5" strokeWidth={2.5} />
          )}
        </button>
      </div>
    </header>
  );
}
