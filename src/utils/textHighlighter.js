/**
 * Pure character-offset highlight engine (zero direct DOM mutation).
 * Ranges are kept sorted and non-overlapping: [{ id, start, end }].
 */

export function addHighlightRange(ranges = [], rawStart, rawEnd) {
  const start = Math.floor(Math.min(rawStart, rawEnd));
  const end = Math.floor(Math.max(rawStart, rawEnd));
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
    return ranges;
  }

  const next = [];
  let mergedStart = start;
  let mergedEnd = end;

  for (const r of ranges) {
    if (r.end < mergedStart) {
      next.push(r);
    } else if (r.start > mergedEnd) {
      next.push(r);
    } else {
      mergedStart = Math.min(mergedStart, r.start);
      mergedEnd = Math.max(mergedEnd, r.end);
    }
  }

  next.push({
    id: `hl-${mergedStart}-${mergedEnd}`,
    start: mergedStart,
    end: mergedEnd,
  });

  next.sort((a, b) => a.start - b.start);
  return next;
}

export function removeHighlightRange(ranges = [], id) {
  return ranges.filter((r) => r.id !== id);
}

export function segmentTextWithHighlights(text = '', ranges = []) {
  if (!text) return [];
  if (!ranges || ranges.length === 0) {
    return [{ text, highlighted: false, id: null }];
  }

  const len = text.length;
  const sorted = [...ranges]
    .map((r) => ({
      ...r,
      start: Math.max(0, Math.min(len, r.start)),
      end: Math.max(0, Math.min(len, r.end)),
    }))
    .filter((r) => r.end > r.start)
    .sort((a, b) => a.start - b.start);

  const segments = [];
  let cursor = 0;

  for (const r of sorted) {
    if (r.start > cursor) {
      segments.push({ text: text.slice(cursor, r.start), highlighted: false, id: null });
    }
    if (r.end > Math.max(cursor, r.start)) {
      const segStart = Math.max(cursor, r.start);
      segments.push({ text: text.slice(segStart, r.end), highlighted: true, id: r.id });
      cursor = r.end;
    }
  }

  if (cursor < len) {
    segments.push({ text: text.slice(cursor), highlighted: false, id: null });
  }

  return segments;
}
