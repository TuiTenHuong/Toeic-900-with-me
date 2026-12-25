import React from 'react';
import { Home, Headphones, BookOpen, Flame, Settings } from 'lucide-react';

const MOBILE_TABS = [
  { id: 'dashboard', label: 'Tổng quan', icon: Home, color: 'text-duo-green' },
  { id: 'listening', label: 'Nghe', icon: Headphones, color: 'text-duo-blue' },
  { id: 'reading', label: 'Đọc', icon: BookOpen, color: 'text-duo-purple' },
  { id: 'review', label: 'Ôn tập', icon: Flame, color: 'text-duo-orange', showBadge: true },
  { id: 'settings', label: 'Cài đặt', icon: Settings, color: 'text-duo-snow-muted' },
];

export default function MobileBottomNav({ activePage, onNavigate, reviewCount = 0 }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-duo-light-border bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-duo-border dark:bg-duo-bg/95 dark:shadow-[0_-4px_20px_rgba(0,0,0,0.35)] md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="Điều hướng chính trên điện thoại"
    >
      <div className="grid h-16 grid-cols-5 gap-1 px-1.5 py-1.5">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active =
            activePage === tab.id || (tab.id === 'dashboard' && activePage === 'daily');
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex touch-manipulation flex-col items-center justify-center gap-0.5 rounded-xl border-2 text-[10.5px] font-extrabold transition-all active:scale-95 ${
                active
                  ? 'border-duo-blue bg-duo-blue/10 text-duo-blue'
                  : 'border-transparent text-duo-ink-muted dark:text-duo-snow-muted'
              }`}
            >
              <span className="relative">
                <Icon
                  className={`h-6 w-6 ${active ? 'text-duo-blue' : tab.color}`}
                  strokeWidth={2.5}
                />
                {tab.showBadge && reviewCount > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-duo-red px-1 text-[10px] font-black text-white">
                    {reviewCount > 99 ? '99+' : reviewCount}
                  </span>
                )}
              </span>
              <span className="max-w-full truncate px-0.5">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
