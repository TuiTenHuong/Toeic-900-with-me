import React from 'react';
import {
  Home,
  Headphones,
  BookOpen,
  Flame,
  Settings,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import OwlMascot from '../common/OwlMascot';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tổng quan', icon: Home, color: 'text-duo-green' },
  { id: 'listening', label: 'Listening', icon: Headphones, color: 'text-duo-blue' },
  { id: 'reading', label: 'Reading', icon: BookOpen, color: 'text-duo-purple' },
  {
    id: 'review',
    label: 'Sổ tay & SRS',
    icon: Flame,
    color: 'text-duo-orange',
    badgeType: 'reviewCount',
  },
  { id: 'settings', label: 'Cài đặt', icon: Settings, color: 'text-duo-snow-muted' },
];

export default function Sidebar({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  reviewCount,
  mobileOpen,
  onCloseMobile,
}) {
  const sidebarContent = (
    <div className="flex h-full flex-col border-r-2 border-duo-light-border bg-white dark:border-duo-border dark:bg-duo-bg">
      {/* Brand */}
      <div className="flex h-20 items-center justify-between px-5">
        <button onClick={() => onNavigate('dashboard')} className="flex items-center gap-2">
          <OwlMascot className="h-10 w-10" animated={false} />
          <span className="text-2xl font-black tracking-tight text-duo-green">toeic950</span>
        </button>
        <button
          onClick={onCloseMobile}
          className="rounded-xl p-2 text-duo-ink-muted hover:bg-duo-light-hover dark:text-duo-snow-muted dark:hover:bg-duo-card lg:hidden"
          aria-label="Đóng menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          const showBadge = item.badgeType === 'reviewCount' && reviewCount > 0;

          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                onCloseMobile();
              }}
              className={`flex w-full items-center gap-3 rounded-2xl border-2 px-3.5 py-3 text-left text-[14px] font-extrabold uppercase tracking-wide transition-colors ${
                isActive
                  ? 'border-duo-blue bg-duo-blue/10 text-duo-blue'
                  : 'border-transparent text-duo-ink-muted hover:bg-duo-light-hover dark:text-duo-snow-muted dark:hover:bg-duo-card'
              }`}
            >
              <Icon
                className={`h-6 w-6 shrink-0 ${isActive ? 'text-duo-blue' : item.color}`}
                strokeWidth={2.5}
              />
              <span className="flex-1 whitespace-nowrap truncate">{item.label}</span>
              {showBadge && (
                <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-duo-red px-1.5 text-xs font-black text-white">
                  {reviewCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="space-y-3 p-4">
        <button
          onClick={onToggleTheme}
          className="duo-tile flex w-full items-center justify-between px-4 py-3 text-sm font-extrabold"
        >
          <span className="flex items-center gap-2.5">
            {theme === 'dark' ? (
              <Moon className="h-5 w-5 text-duo-purple" strokeWidth={2.5} />
            ) : (
              <Sun className="h-5 w-5 text-duo-yellow" strokeWidth={2.5} />
            )}
            <span>{theme === 'dark' ? 'Chế độ Tối' : 'Chế độ Sáng'}</span>
          </span>
          <span className="text-xs font-black uppercase text-duo-blue">Đổi</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Tablet & Desktop Sidebar (>= 768px) */}
      <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:z-30 md:block md:w-60 lg:w-64">
        {sidebarContent}
      </aside>
    </>
  );
}
