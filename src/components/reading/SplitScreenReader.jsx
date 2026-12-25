import React, { useState, useRef, useEffect } from 'react';
import {
  Highlighter,
  Trash2,
  Columns2,
  ScrollText,
  Layers,
  FileText,
  ListChecks,
} from 'lucide-react';
import HighlightableText from './HighlightableText';
import QuestionCard, { DataTable } from '../common/QuestionCard';

export default function SplitScreenReader({
  set,
  highlightsMap = {},
  highlightEnabled = true,
  onToggleHighlightMode,
  onAddHighlight,
  onRemoveHighlight,
  onClearSetHighlights,
  attempts = {},
  draftAnswers = {},
  revealResult = true,
  checkMode = true,
  onAnswer,
  onChecked,
  onToggleFlag,
  onResetQuestion,
}) {
  const [activeDocIdx, setActiveDocIdx] = useState(0);
  const [viewMode, setViewMode] = useState('tabs');
  const [mobilePane, setMobilePane] = useState('passage');
  const [isInView, setIsInView] = useState(false);

  const sectionRef = useRef(null);
  const scrollMemoryRef = useRef({ passage: null, questions: null });
  const didMountRef = useRef(false);

  const docs = set.documents || [];
  const isMultiDoc = docs.length > 1;
  const blockKeys = docs.map((_, idx) => `${set.setId}-doc-${idx}`);
  const totalHighlights = blockKeys.reduce(
    (sum, key) => sum + ((highlightsMap[key] || []).length || 0),
    0
  );
  const answeredInSet = (set.questions || []).filter((q) =>
    Boolean(draftAnswers[q.id] || attempts[q.id]?.selected)
  ).length;

  useEffect(() => {
    setActiveDocIdx(0);
    setMobilePane('passage');
    scrollMemoryRef.current = { passage: null, questions: null };
  }, [set.setId]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsInView(Boolean(entry && entry.isIntersecting));
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [set.setId]);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return undefined;
    }
    if (typeof window === 'undefined' || window.innerWidth >= 1024) return undefined;

    const rafId = window.requestAnimationFrame(() => {
      const savedY = scrollMemoryRef.current[mobilePane];
      if (typeof savedY === 'number') {
        window.scrollTo({ top: savedY, behavior: 'auto' });
      } else if (sectionRef.current) {
        const top = Math.max(
          0,
          sectionRef.current.getBoundingClientRect().top + window.scrollY - 72
        );
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [mobilePane]);

  const handleSwitchMobilePane = (nextPane) => {
    if (nextPane === mobilePane) return;
    if (typeof window !== 'undefined') {
      scrollMemoryRef.current[mobilePane] = window.scrollY;
    }
    setMobilePane(nextPane);
  };

  const renderDocBlock = (doc, idx, showHeaderLabel = false) => {
    const blockKey = `${set.setId}-doc-${idx}`;
    const docHighlights = highlightsMap[blockKey] || [];
    return (
      <div key={blockKey} className="space-y-3">
        {showHeaderLabel && (
          <div className="flex items-center justify-between border-b-2 border-duo-light-border pb-1.5 dark:border-duo-border">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-duo-purple">
              <Layers className="h-3.5 w-3.5" strokeWidth={2.5} />
              {doc.label}
            </span>
            {docHighlights.length > 0 && (
              <span className="inline-flex items-center rounded-full bg-[#FACC15] px-2 py-0.5 font-mono text-[10.5px] font-black text-[#131F24]">
                {docHighlights.length} highlight
              </span>
            )}
          </div>
        )}
        <h3 className="text-base font-extrabold text-duo-ink dark:text-duo-snow">{doc.title}</h3>
        <HighlightableText
          text={doc.content}
          highlights={docHighlights}
          enabled={highlightEnabled}
          onAddHighlight={(start, end) => onAddHighlight(blockKey, start, end)}
          onRemoveHighlight={(id) => onRemoveHighlight(blockKey, id)}
          className="text-[14.5px] font-semibold leading-7 text-duo-ink dark:text-duo-snow"
        />
        {doc.table && <DataTable table={doc.table} />}
      </div>
    );
  };

  return (
    <section ref={sectionRef} className="duo-card overflow-x-clip">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-t-[14px] border-b-2 border-duo-light-border bg-duo-light-hover px-4 py-3 dark:border-duo-border dark:bg-duo-bg">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 rounded-xl border-2 border-duo-purple/40 bg-duo-purple/15 px-2.5 py-0.5 text-[11px] font-black uppercase text-duo-purple">
            {set.badgeLabel}
          </span>
          <span className="truncate text-sm font-extrabold">{set.title}</span>
          <span className="hidden shrink-0 font-mono text-xs font-bold text-muted sm:inline">
            · {set.questions.length} câu
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isMultiDoc && (
            <div className="flex items-center gap-1 rounded-xl border-2 border-duo-light-border bg-white p-0.5 dark:border-duo-border dark:bg-duo-card">
              <button
                onClick={() => setViewMode('tabs')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold transition-colors ${
                  viewMode === 'tabs' ? 'bg-duo-purple text-white' : 'text-muted'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" strokeWidth={2.5} />
                <span>Tab</span>
              </button>
              <button
                onClick={() => setViewMode('scroll')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold transition-colors ${
                  viewMode === 'scroll' ? 'bg-duo-purple text-white' : 'text-muted'
                }`}
              >
                <ScrollText className="h-3.5 w-3.5" strokeWidth={2.5} />
                <span>Cuộn nối tiếp</span>
              </button>
            </div>
          )}

          <button
            onClick={onToggleHighlightMode}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 border-b-[3px] px-3 py-1.5 text-xs font-extrabold transition-all active:translate-y-0.5 active:border-b-0 ${
              highlightEnabled
                ? 'border-[#E5B400] border-b-[#B58E00] bg-[#FACC15] text-[#131F24]'
                : 'border-duo-light-border bg-white text-muted dark:border-duo-border dark:bg-duo-card'
            }`}
          >
            <Highlighter className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>{highlightEnabled ? 'Bút vàng: Bật' : 'Bút vàng: Tắt'}</span>
          </button>

          {totalHighlights > 0 && (
            <button
              onClick={() => onClearSetHighlights(blockKeys)}
              className="inline-flex items-center gap-1 rounded-xl border-2 border-b-[3px] border-duo-red/40 bg-duo-red/10 px-2.5 py-1.5 text-xs font-extrabold text-duo-red transition-all active:translate-y-0.5 active:border-b-0"
              title="Xóa toàn bộ highlight trong bài đọc này"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span className="font-mono">{totalHighlights}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Sticky 2-Tab Switcher (< 1024px) */}
      <div className="sticky top-16 z-20 grid grid-cols-2 gap-2 border-b-2 border-duo-light-border bg-duo-light-hover/95 p-2 backdrop-blur-md dark:border-duo-border dark:bg-duo-bg/95 lg:hidden">
        <button
          type="button"
          onClick={() => handleSwitchMobilePane('passage')}
          aria-pressed={mobilePane === 'passage'}
          className={`flex touch-manipulation items-center justify-center gap-1.5 rounded-xl border-2 border-b-[3px] px-2 py-2 text-xs font-extrabold transition-all active:translate-y-0.5 active:border-b-0 ${
            mobilePane === 'passage'
              ? 'border-duo-purple border-b-duo-purple-dark bg-duo-purple text-white'
              : 'border-duo-light-border bg-white text-muted dark:border-duo-border dark:bg-duo-card'
          }`}
        >
          <span>📄 Bài đọc</span>
          {isMultiDoc && (
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-black ${
                mobilePane === 'passage'
                  ? 'bg-white/20 text-white'
                  : 'bg-duo-purple/15 text-duo-purple'
              }`}
            >
              {docs.length} VB
            </span>
          )}
          {totalHighlights > 0 && (
            <span className="rounded-full bg-[#FACC15] px-1.5 py-0.5 font-mono text-[10px] font-black text-[#131F24]">
              {totalHighlights}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleSwitchMobilePane('questions')}
          aria-pressed={mobilePane === 'questions'}
          className={`flex touch-manipulation items-center justify-center gap-1.5 rounded-xl border-2 border-b-[3px] px-2 py-2 text-xs font-extrabold transition-all active:translate-y-0.5 active:border-b-0 ${
            mobilePane === 'questions'
              ? 'border-duo-purple border-b-duo-purple-dark bg-duo-purple text-white'
              : 'border-duo-light-border bg-white text-muted dark:border-duo-border dark:bg-duo-card'
          }`}
        >
          <span>📝 Câu hỏi</span>
          <span
            className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-black ${
              mobilePane === 'questions'
                ? 'bg-white/20 text-white'
                : 'bg-duo-light-hover text-muted dark:bg-duo-bg'
            }`}
          >
            {answeredInSet}/{set.questions.length}
          </span>
        </button>
      </div>

      {/* Split-Screen Body (Independently Scrollable Panes) */}
      <div className="grid grid-cols-1 divide-y-2 divide-duo-light-border dark:divide-duo-border lg:h-[calc(100vh-15.5rem)] lg:min-h-[520px] lg:max-h-[760px] lg:grid-cols-2 lg:divide-x-2 lg:divide-y-0">
        {/* Left Pane: Passage */}
        <div
          className={`${
            mobilePane === 'questions' ? 'hidden lg:flex' : 'flex'
          } min-h-0 flex-col bg-white dark:bg-duo-card`}
        >
          {isMultiDoc && viewMode === 'tabs' && (
            <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b-2 border-duo-light-border bg-duo-light-hover px-3 pt-2 dark:border-duo-border dark:bg-duo-bg">
              {docs.map((d, idx) => {
                const count = (highlightsMap[`${set.setId}-doc-${idx}`] || []).length;
                const active = activeDocIdx === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveDocIdx(idx)}
                    className={`-mb-[2px] inline-flex items-center gap-1.5 whitespace-nowrap rounded-t-xl border-2 border-b-0 px-3.5 py-2 text-xs font-extrabold transition-colors ${
                      active
                        ? 'border-duo-light-border bg-white text-duo-purple dark:border-duo-border dark:bg-duo-card'
                        : 'border-transparent text-muted hover:text-duo-ink dark:hover:text-duo-snow'
                    }`}
                  >
                    <span>{d.label}</span>
                    {count > 0 && (
                      <span
                        className="h-2 w-2 rounded-full bg-[#FACC15]"
                        title={`${count} highlight`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex-1 space-y-6 overflow-y-auto p-5">
            {isMultiDoc && viewMode === 'scroll'
              ? docs.map((doc, idx) => renderDocBlock(doc, idx, true))
              : renderDocBlock(docs[activeDocIdx] || docs[0], isMultiDoc ? activeDocIdx : 0, false)}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-2 border-t-2 border-duo-light-border bg-duo-light-hover px-4 py-2 text-xs font-bold text-muted dark:border-duo-border dark:bg-duo-bg">
            <span>Bôi đen chữ để tô vàng • Bấm lại vùng vàng để xóa</span>
            {isMultiDoc && <span className="shrink-0 font-mono">{docs.length} văn bản</span>}
          </div>
        </div>

        {/* Right Pane: Independently Scrollable Questions */}
        <div
          className={`${
            mobilePane === 'passage' ? 'hidden lg:block' : 'block'
          } min-h-0 space-y-4 overflow-y-auto bg-duo-light-hover/55 p-4 dark:bg-duo-bg/55`}
        >
          {set.questions.map((q, idx) => {
            const normalized = {
              ...q,
              setId: set.setId,
              part: set.part,
              skill: 'reading',
              documents: docs,
            };
            return (
              <QuestionCard
                key={q.id}
                question={normalized}
                attempt={attempts[q.id]}
                revealResult={revealResult}
                checkMode={checkMode}
                selectedOverride={draftAnswers[q.id] || null}
                onAnswer={onAnswer}
                onChecked={onChecked}
                onToggleFlag={onToggleFlag}
                onResetQuestion={onResetQuestion}
                hidePassage={true}
                indexLabel={`Q${idx + 1}`}
              />
            );
          })}
        </div>
      </div>

      {/* Floating Quick-Switch Pill on Mobile / Tablet */}
      {isInView && (
        <button
          type="button"
          onClick={() =>
            handleSwitchMobilePane(mobilePane === 'passage' ? 'questions' : 'passage')
          }
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-30 inline-flex touch-manipulation items-center gap-2 rounded-full border-2 border-b-4 border-duo-purple border-b-duo-purple-dark bg-duo-purple px-4 py-2.5 text-xs font-black uppercase tracking-wide text-white shadow-lg transition-all hover:brightness-110 active:translate-y-1 active:border-b-0 md:bottom-6 lg:hidden"
          aria-label={
            mobilePane === 'passage' ? 'Chuyển sang danh sách câu hỏi' : 'Quay lại bài đọc'
          }
        >
          {mobilePane === 'passage' ? (
            <>
              <ListChecks className="h-4 w-4 shrink-0" strokeWidth={2.5} />
              <span>
                Câu hỏi ({answeredInSet}/{set.questions.length})
              </span>
            </>
          ) : (
            <>
              <FileText className="h-4 w-4 shrink-0" strokeWidth={2.5} />
              <span>Bài đọc</span>
            </>
          )}
        </button>
      )}
    </section>
  );
}
