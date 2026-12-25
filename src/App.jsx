import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import MobileBottomNav from './components/layout/MobileBottomNav';
import DashboardPage from './pages/DashboardPage';
import DailyMixPage from './pages/DailyMixPage';
import ListeningPage from './pages/ListeningPage';
import ReadingPage from './pages/ReadingPage';
import ReviewPage from './pages/ReviewPage';
import SettingsPage from './pages/SettingsPage';
import { BUILTIN_QUESTION_IDS, buildQuestionBank } from './data';
import { scheduleCard } from './utils/srsAlgorithm';
import { getTodayKey, selectDailyMixIds, resolveDailyMixQuestions } from './utils/dailyMix';
import { parseAiQuestionsJson, mergeCustomQuestions } from './utils/aiQuestionImporter';
import {
  getTheme,
  setTheme as persistTheme,
  getGoals,
  saveGoals as persistGoals,
  getAttempts,
  recordAttempt,
  toggleFlagQuestion,
  clearQuestionAttempt,
  resetAttempts,
  getSrsProgress,
  saveSrsProgress,
  getCustomFlashcards,
  saveCustomFlashcards,
  getCustomQuestions,
  saveCustomQuestions,
  getDailyMixState,
  saveDailyMixState,
  getReadingSessions,
  getSfxEnabled,
  setSfxEnabled as persistSfxEnabled,
  clearAllAppData,
} from './storage/localStore';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [partFilter, setPartFilter] = useState('all');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [theme, setTheme] = useState(() => getTheme());
  const [goals, setGoals] = useState(() => getGoals());
  const [attempts, setAttempts] = useState(() => getAttempts());
  const [srsProgress, setSrsProgress] = useState(() => getSrsProgress());
  const [customFlashcards, setCustomFlashcards] = useState(() => getCustomFlashcards());
  const [customQuestions, setCustomQuestions] = useState(() => getCustomQuestions());
  const [dailyMixState, setDailyMixState] = useState(() => getDailyMixState());
  const [sfxEnabled, setSfxEnabled] = useState(() => getSfxEnabled());
  const [installPromptEvent, setInstallPromptEvent] = useState(null);

  const questionBank = useMemo(
    () => buildQuestionBank(customQuestions),
    [customQuestions]
  );

  // Ensure Daily Mix exists for today (auto-refreshes when calendar date changes)
  const todayKey = getTodayKey();
  useEffect(() => {
    if (!dailyMixState || dailyMixState.dateKey !== todayKey || !dailyMixState.questionIds?.length) {
      const fresh = selectDailyMixIds(questionBank.allQuestions, attempts, {
        count: 15,
        dateKey: todayKey,
      });
      setDailyMixState(fresh);
      saveDailyMixState(fresh);
    }
  }, [todayKey, dailyMixState, questionBank.allQuestions, attempts]);

  const dailyMixQuestions = useMemo(() => {
    if (!dailyMixState || dailyMixState.dateKey !== todayKey) return [];
    return resolveDailyMixQuestions(questionBank.allQuestions, dailyMixState.questionIds);
  }, [dailyMixState, todayKey, questionBank.allQuestions]);

  const dailyMixInfo = useMemo(
    () => ({
      total: dailyMixQuestions.length,
      completed: dailyMixQuestions.filter((q) => attempts[q.id]?.selected).length,
      newCount: dailyMixState?.newCount || 0,
      oldWrongCount: dailyMixState?.oldWrongCount || 0,
      refresherCount: dailyMixState?.refresherCount || 0,
    }),
    [dailyMixQuestions, dailyMixState, attempts]
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#131F24' : '#FFFFFF');
    }
    persistTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPwa = async () => {
    if (!installPromptEvent) return;
    try {
      await installPromptEvent.prompt();
      await installPromptEvent.userChoice;
    } finally {
      setInstallPromptEvent(null);
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      persistSfxEnabled(next);
      return next;
    });
  };

  const handleNavigate = (page, initialPart = 'all') => {
    setActivePage(page);
    setPartFilter(initialPart);
    window.scrollTo(0, 0);
  };

  const handleSaveGoals = (nextGoals) => {
    setGoals(persistGoals(nextGoals));
  };

  const handleAnswer = (questionId, selected, isCorrect) => {
    setAttempts(recordAttempt(questionId, selected, isCorrect));
  };

  const handleToggleFlag = (questionId) => {
    setAttempts(toggleFlagQuestion(questionId));
  };

  const handleResetQuestion = (questionId) => {
    setAttempts(clearQuestionAttempt(questionId));
  };

  const handleResetAll = () => {
    if (window.confirm('Bạn có chắc muốn xóa toàn bộ lịch sử làm thử hiện tại?')) {
      setAttempts(resetAttempts());
    }
  };

  const handleRegenerateDailyMix = () => {
    const fresh = selectDailyMixIds(questionBank.allQuestions, attempts, {
      count: 15,
      dateKey: todayKey,
      seedSalt: String(Date.now()),
    });
    setDailyMixState(fresh);
    saveDailyMixState(fresh);
  };

  const handleImportAiQuestions = (rawText) => {
    const parsed = parseAiQuestionsJson(rawText);
    const { merged, addedCount, duplicateCount } = mergeCustomQuestions(
      customQuestions,
      BUILTIN_QUESTION_IDS,
      parsed
    );
    if (addedCount > 0) {
      saveCustomQuestions(merged);
      setCustomQuestions(merged);
    }
    return { addedCount, duplicateCount };
  };

  const handleClearCustomQuestions = () => {
    if (
      window.confirm(
        `Xóa toàn bộ ${customQuestions.length} câu hỏi AI đã nạp thêm? (27 câu gốc vẫn giữ nguyên)`
      )
    ) {
      saveCustomQuestions([]);
      setCustomQuestions([]);
      saveDailyMixState(null);
      setDailyMixState(null);
    }
  };

  const handleRateCard = (cardId, rating) => {
    setSrsProgress((prev) => {
      const next = { ...prev, [cardId]: scheduleCard(prev[cardId], rating) };
      saveSrsProgress(next);
      return next;
    });
  };

  const handleAddCustomCard = (card) => {
    setCustomFlashcards((prev) => {
      const next = [card, ...prev];
      saveCustomFlashcards(next);
      return next;
    });
  };

  const handleDeleteCustomCard = (cardId) => {
    setCustomFlashcards((prev) => {
      const next = prev.filter((c) => c.id !== cardId);
      saveCustomFlashcards(next);
      return next;
    });
  };

  const handleResetSrs = () => {
    if (window.confirm('Bạn có chắc muốn đặt lại toàn bộ lịch ôn tập Flashcard SRS?')) {
      saveSrsProgress({});
      setSrsProgress({});
    }
  };

  const handleDataRestored = () => {
    setTheme(getTheme());
    setGoals(getGoals());
    setAttempts(getAttempts());
    setSrsProgress(getSrsProgress());
    setCustomFlashcards(getCustomFlashcards());
    setCustomQuestions(getCustomQuestions());
    setSfxEnabled(getSfxEnabled());
    setDailyMixState(getDailyMixState());
  };

  const handleClearAllData = () => {
    if (
      window.confirm(
        'Hành động này sẽ xóa toàn bộ tiến độ, câu hỏi AI đã nạp, Sổ tay Lỗi sai, Highlight và Flashcard SRS trên trình duyệt. Bạn đã xuất file sao lưu chưa?'
      )
    ) {
      clearAllAppData();
      handleDataRestored();
    }
  };

  const reviewCount = useMemo(
    () =>
      questionBank.allQuestions.filter((q) => {
        const a = attempts[q.id];
        return Boolean(a && (a.flagged || (a.selected && !a.isCorrect)));
      }).length,
    [questionBank.allQuestions, attempts]
  );

  const settingsStats = useMemo(
    () => ({
      answeredCount: Object.values(attempts).filter((a) => a && a.selected).length,
      reviewCount,
      readingSessionsCount: getReadingSessions().length,
      srsReviewedCount: Object.keys(srsProgress).length,
      totalQuestions: questionBank.allQuestions.length,
      customQuestionsCount: questionBank.customCount,
    }),
    [attempts, reviewCount, srsProgress, questionBank]
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-duo-ink dark:bg-duo-bg dark:text-duo-snow">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        reviewCount={reviewCount}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="md:pl-60 lg:pl-64 flex min-h-screen flex-col">
        <Header
          activePage={activePage}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          targetScore={goals.targetScore}
          onOpenMobile={() => setMobileOpen(true)}
        />

        <main className="flex-1 px-3.5 py-5 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-6 md:pb-8 lg:px-8">
          {activePage === 'dashboard' && (
            <DashboardPage
              goals={goals}
              onSaveGoals={handleSaveGoals}
              attempts={attempts}
              onNavigate={handleNavigate}
              questionBank={questionBank}
              dailyMixInfo={dailyMixInfo}
            />
          )}

          {activePage === 'daily' && (
            <DailyMixPage
              dateKey={todayKey}
              questions={dailyMixQuestions}
              mixMeta={dailyMixInfo}
              attempts={attempts}
              onAnswer={handleAnswer}
              onToggleFlag={handleToggleFlag}
              onResetQuestion={handleResetQuestion}
              onRegenerateMix={handleRegenerateDailyMix}
              onExit={() => handleNavigate('dashboard')}
              sfxEnabled={sfxEnabled}
              onToggleSfx={handleToggleSfx}
            />
          )}

          {activePage === 'listening' && (
            <ListeningPage
              initialPart={partFilter}
              questionBank={questionBank}
              attempts={attempts}
              onAnswer={handleAnswer}
              onToggleFlag={handleToggleFlag}
              onResetQuestion={handleResetQuestion}
              onExit={() => handleNavigate('dashboard')}
              sfxEnabled={sfxEnabled}
              onToggleSfx={handleToggleSfx}
            />
          )}

          {activePage === 'reading' && (
            <ReadingPage
              initialPart={partFilter}
              questionBank={questionBank}
              attempts={attempts}
              onAnswer={handleAnswer}
              onToggleFlag={handleToggleFlag}
              onResetQuestion={handleResetQuestion}
              onExit={() => handleNavigate('dashboard')}
              sfxEnabled={sfxEnabled}
              onToggleSfx={handleToggleSfx}
            />
          )}

          {activePage === 'review' && (
            <ReviewPage
              questionBank={questionBank}
              attempts={attempts}
              srsProgress={srsProgress}
              customFlashcards={customFlashcards}
              onRateCard={handleRateCard}
              onAddCustomCard={handleAddCustomCard}
              onDeleteCustomCard={handleDeleteCustomCard}
              onResetSrs={handleResetSrs}
              onAnswer={handleAnswer}
              onToggleFlag={handleToggleFlag}
              onResetQuestion={handleResetQuestion}
              onResetAll={handleResetAll}
              onNavigate={handleNavigate}
              sfxEnabled={sfxEnabled}
            />
          )}

          {activePage === 'settings' && (
            <SettingsPage
              theme={theme}
              onToggleTheme={handleToggleTheme}
              sfxEnabled={sfxEnabled}
              onToggleSfx={handleToggleSfx}
              stats={settingsStats}
              onDataRestored={handleDataRestored}
              onClearAllData={handleClearAllData}
              onImportAiQuestions={handleImportAiQuestions}
              onClearCustomQuestions={handleClearCustomQuestions}
              installPromptEvent={installPromptEvent}
              onInstallPwa={handleInstallPwa}
            />
          )}
        </main>
      </div>

      <MobileBottomNav
        activePage={activePage}
        onNavigate={handleNavigate}
        reviewCount={reviewCount}
      />
    </div>
  );
}
