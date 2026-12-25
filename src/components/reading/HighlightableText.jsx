import React, { useRef, useState, useEffect } from 'react';
import { segmentTextWithHighlights } from '../../utils/textHighlighter';

function getTextOffset(container, targetNode, targetOffset) {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  let total = 0;
  let current = walker.nextNode();
  while (current) {
    if (current === targetNode) {
      return total + targetOffset;
    }
    total += current.textContent.length;
    current = walker.nextNode();
  }
  return null;
}

function getSelectionOffsets(container) {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return null;

  const selectedStr = selection.toString();
  if (!selectedStr || !selectedStr.trim()) return null;

  const range = selection.getRangeAt(0);
  if (!container.contains(range.startContainer) || !container.contains(range.endContainer)) {
    return null;
  }

  const start = getTextOffset(container, range.startContainer, range.startOffset);
  const end = getTextOffset(container, range.endContainer, range.endOffset);
  if (start === null || end === null || end <= start) return null;
  return { start, end };
}

export default function HighlightableText({
  text = '',
  highlights = [],
  enabled = true,
  onAddHighlight,
  onRemoveHighlight,
  className = '',
}) {
  const containerRef = useRef(null);
  const lastTouchAtRef = useRef(0);
  const [pendingTouchRange, setPendingTouchRange] = useState(null);

  useEffect(() => {
    if (!enabled) {
      setPendingTouchRange(null);
      return undefined;
    }

    const handleSelectionChange = () => {
      if (!containerRef.current) return;
      const isRecentTouch = Date.now() - lastTouchAtRef.current < 15000;
      const offsets = getSelectionOffsets(containerRef.current);
      if (!offsets) {
        setPendingTouchRange(null);
        return;
      }
      if (isRecentTouch) {
        setPendingTouchRange(offsets);
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => document.removeEventListener('selectionchange', handleSelectionChange);
  }, [enabled]);

  const handleTouchStart = () => {
    lastTouchAtRef.current = Date.now();
  };

  const handleMouseUp = () => {
    if (!enabled || !onAddHighlight || !containerRef.current) return;
    // Skip instant highlight right after touch so native mobile handles stay open
    if (Date.now() - lastTouchAtRef.current < 500) return;

    const offsets = getSelectionOffsets(containerRef.current);
    if (!offsets) return;

    onAddHighlight(offsets.start, offsets.end);
    window.getSelection()?.removeAllRanges();
  };

  const handleApplyTouchHighlight = () => {
    if (!pendingTouchRange || !onAddHighlight) return;
    onAddHighlight(pendingTouchRange.start, pendingTouchRange.end);
    setPendingTouchRange(null);
    window.getSelection()?.removeAllRanges();
  };

  const handleMarkClick = (e, id) => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) return;
    e.stopPropagation();
    if (onRemoveHighlight) onRemoveHighlight(id);
  };

  const segments = segmentTextWithHighlights(text, highlights);

  return (
    <div className="space-y-2.5">
      {enabled && pendingTouchRange && (
        <div className="sticky top-[7.5rem] z-10 flex justify-end lg:hidden">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onTouchStart={(e) => e.stopPropagation()}
            onClick={handleApplyTouchHighlight}
            className="inline-flex touch-manipulation items-center gap-1.5 rounded-xl border-2 border-b-[3px] border-[#E5B400] border-b-[#B58E00] bg-[#FACC15] px-3 py-1.5 text-xs font-black text-[#131F24] shadow-md transition-all active:translate-y-0.5 active:border-b-0"
          >
            <span>✨ Tô vàng đoạn đang chọn</span>
          </button>
        </div>
      )}

      <div
        ref={containerRef}
        onTouchStart={handleTouchStart}
        onMouseUp={handleMouseUp}
        className={`whitespace-pre-line ${
          enabled ? 'cursor-text selection:bg-[#FACC15]/60 selection:text-[#131F24]' : ''
        } ${className}`}
      >
        {segments.map((seg, idx) =>
          seg.highlighted ? (
            <mark
              key={`${seg.id}-${idx}`}
              onClick={(e) => handleMarkClick(e, seg.id)}
              title="Bấm để xóa highlight"
              className="cursor-pointer rounded-sm bg-[#FFF07C] px-0.5 font-bold text-[#1C1917] transition-colors hover:bg-[#FFE047] dark:bg-[#FACC15] dark:text-[#131F24] dark:hover:bg-[#FDE047]"
            >
              {seg.text}
            </mark>
          ) : (
            <React.Fragment key={idx}>{seg.text}</React.Fragment>
          )
        )}
      </div>
    </div>
  );
}
