function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Splits text into matched/unmatched segments for safe React rendering (no dangerouslySetInnerHTML).
 */
export function splitTextByKeywords(text, keywords = []) {
  if (!text) return [];
  const cleaned = Array.from(
    new Set(
      (keywords || [])
        .map((k) => (typeof k === 'string' ? k.trim() : ''))
        .filter((k) => k.length > 0 && !k.includes('...'))
    )
  ).sort((a, b) => b.length - a.length);

  if (cleaned.length === 0) {
    return [{ text, matched: false }];
  }

  const pattern = cleaned.map(escapeRegExp).join('|');
  const regex = new RegExp(`(${pattern})`, 'gi');
  const lowerSet = new Set(cleaned.map((k) => k.toLowerCase()));

  const parts = text.split(regex).filter((part) => part.length > 0);
  return parts.map((part) => ({
    text: part,
    matched: lowerSet.has(part.toLowerCase()),
  }));
}
