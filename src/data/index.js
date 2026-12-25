import { part2Questions } from './part2';
import { part3Sets } from './part3';
import { part4Sets } from './part4';
import { part5Questions } from './part5';
import { part6Sets } from './part6';
import { part7Sets } from './part7';

export const PART_INFO = {
  2: {
    part: 2,
    skill: 'listening',
    name: 'Part 2 — Hỏi & Đáp',
    shortName: 'Part 2',
    targetPace: 15,
    focus: 'Câu trả lời gián tiếp, bẫy đồng âm & câu trần thuật',
    accent: 'blue',
  },
  3: {
    part: 3,
    skill: 'listening',
    name: 'Part 3 — Hội thoại',
    shortName: 'Part 3',
    targetPace: 25,
    focus: 'Hàm ý người nói, paraphrase & đọc bảng biểu kèm audio',
    accent: 'indigo',
  },
  4: {
    part: 4,
    skill: 'listening',
    name: 'Part 4 — Bài nói ngắn',
    shortName: 'Part 4',
    targetPace: 25,
    focus: 'Suy luận giọng điệu, thông tin đổi lịch & từ đồng nghĩa',
    accent: 'violet',
  },
  5: {
    part: 5,
    skill: 'reading',
    name: 'Part 5 — Hoàn thành câu',
    shortName: 'Part 5',
    targetPace: 25,
    focus: 'Từ vựng 900+, collocations & thức giả định / liên từ khó',
    accent: 'emerald',
  },
  6: {
    part: 6,
    skill: 'reading',
    name: 'Part 6 — Hoàn thành đoạn văn',
    shortName: 'Part 6',
    targetPace: 35,
    focus: 'Từ nối logic xuyên câu & kỹ thuật điền câu phù hợp ngữ cảnh',
    accent: 'teal',
  },
  7: {
    part: 7,
    skill: 'reading',
    name: 'Part 7 — Đọc hiểu',
    shortName: 'Part 7',
    targetPace: 55,
    focus: 'Từ vựng ngữ cảnh, bẫy toán học & suy luận chéo nhiều văn bản',
    accent: 'amber',
  },
};

export const LISTENING_PARTS = [2, 3, 4];
export const READING_PARTS = [5, 6, 7];
export const ALL_PARTS = [2, 3, 4, 5, 6, 7];

function normalizePart2List(list) {
  return (list || []).map((q) => ({
    ...q,
    part: 2,
    skill: 'listening',
    contextTitle: q.contextTitle || 'Câu hỏi phản xạ Part 2',
  }));
}

function normalizePart34Sets(sets) {
  const out = [];
  for (const set of sets || []) {
    for (const q of set.questions || []) {
      out.push({
        ...q,
        setId: set.setId,
        part: set.part,
        skill: 'listening',
        contextTitle: set.contextTitle,
        transcript: set.transcript,
        graphic: set.graphic || null,
      });
    }
  }
  return out;
}

function normalizePart5List(list) {
  return (list || []).map((q) => ({
    ...q,
    part: 5,
    skill: 'reading',
    contextTitle: q.contextTitle || 'Hoàn thành câu nâng cao',
  }));
}

function normalizePart6Sets(sets) {
  const out = [];
  for (const set of sets || []) {
    for (const q of set.questions || []) {
      out.push({
        ...q,
        setId: set.setId,
        part: 6,
        skill: 'reading',
        contextTitle: set.passageTitle,
        passageTitle: set.passageTitle,
        passageText: set.passageText,
      });
    }
  }
  return out;
}

function normalizePart7Sets(sets) {
  const out = [];
  for (const set of sets || []) {
    const docs = set.documents || [];
    for (const q of set.questions || []) {
      out.push({
        ...q,
        setId: set.setId,
        part: 7,
        skill: 'reading',
        passageType: set.passageType || (docs.length >= 3 ? 'Triple Passage' : docs.length === 2 ? 'Double Passage' : 'Single Passage'),
        contextTitle: `${set.passageType || 'Reading'} — ${docs[0]?.title || ''}`,
        documents: docs,
      });
    }
  }
  return out;
}

const BUILTIN_PART2 = normalizePart2List(part2Questions);
const BUILTIN_PART34_SETS = [...part3Sets, ...part4Sets];
const BUILTIN_PART5 = normalizePart5List(part5Questions);
const BUILTIN_PART6_SETS = [...part6Sets];
const BUILTIN_PART7_SETS = [...part7Sets];

export const ALL_QUESTIONS = [
  ...BUILTIN_PART2,
  ...normalizePart34Sets(BUILTIN_PART34_SETS),
  ...BUILTIN_PART5,
  ...normalizePart6Sets(BUILTIN_PART6_SETS),
  ...normalizePart7Sets(BUILTIN_PART7_SETS),
];

export const BUILTIN_QUESTION_IDS = new Set(ALL_QUESTIONS.map((q) => q.id));

export const PART_2_QUESTIONS = BUILTIN_PART2;
export const PART_34_SETS = BUILTIN_PART34_SETS;
export const PART_5_QUESTIONS = BUILTIN_PART5;
export const PART_6_SETS = BUILTIN_PART6_SETS;
export const PART_7_SETS = BUILTIN_PART7_SETS;

/**
 * Merges built-in per-Part files with AI-imported custom questions stored in LocalStorage.
 */
export function buildQuestionBank(customQuestions = []) {
  const seen = new Set(BUILTIN_QUESTION_IDS);
  const validCustom = [];

  for (const q of customQuestions || []) {
    if (!q || !q.id || seen.has(q.id)) continue;
    seen.add(q.id);
    validCustom.push(q);
  }

  const customP2 = [];
  const customP34Map = new Map();
  const customP5 = [];
  const customP6Map = new Map();
  const customP7Map = new Map();

  for (const q of validCustom) {
    const part = Number(q.part);
    if (part === 2) {
      customP2.push({
        ...q,
        part: 2,
        skill: 'listening',
        isCustom: true,
        contextTitle: q.contextTitle || 'Câu hỏi Part 2 (AI)',
      });
    } else if (part === 3 || part === 4) {
      const sid = q.setId || `ai-p${part}-${q.id}`;
      if (!customP34Map.has(sid)) {
        customP34Map.set(sid, {
          setId: sid,
          part,
          isCustom: true,
          contextTitle: q.contextTitle || `Part ${part} (AI nhập thêm)`,
          transcript: Array.isArray(q.transcript) ? q.transcript : [],
          graphic: q.graphic || null,
          questions: [],
        });
      }
      customP34Map.get(sid).questions.push({ ...q, part, isCustom: true });
    } else if (part === 5) {
      customP5.push({
        ...q,
        part: 5,
        skill: 'reading',
        isCustom: true,
        contextTitle: q.contextTitle || 'Hoàn thành câu Part 5 (AI)',
      });
    } else if (part === 6) {
      const sid = q.setId || `ai-p6-${q.id}`;
      if (!customP6Map.has(sid)) {
        customP6Map.set(sid, {
          setId: sid,
          isCustom: true,
          passageTitle: q.passageTitle || q.contextTitle || 'Đoạn văn Part 6 (AI)',
          passageText: q.passageText || '',
          questions: [],
        });
      }
      customP6Map.get(sid).questions.push({ ...q, part: 6, isCustom: true });
    } else if (part === 7) {
      const sid = q.setId || `ai-p7-${q.id}`;
      if (!customP7Map.has(sid)) {
        const docs =
          Array.isArray(q.documents) && q.documents.length > 0
            ? q.documents
            : [
                {
                  label: 'Văn bản',
                  title: q.passageTitle || q.contextTitle || 'Bài đọc Part 7 (AI)',
                  content: q.passageText || '',
                },
              ];
        const passageType =
          q.passageType ||
          (docs.length >= 3
            ? 'Triple Passage'
            : docs.length === 2
              ? 'Double Passage'
              : 'Single Passage');
        customP7Map.set(sid, {
          setId: sid,
          part: 7,
          isCustom: true,
          passageType,
          documents: docs,
          questions: [],
        });
      }
      customP7Map.get(sid).questions.push({ ...q, part: 7, isCustom: true });
    }
  }

  const mergedP2 = [...BUILTIN_PART2, ...customP2];
  const mergedP34Sets = [...BUILTIN_PART34_SETS, ...Array.from(customP34Map.values())];
  const mergedP5 = [...BUILTIN_PART5, ...customP5];
  const mergedP6Sets = [...BUILTIN_PART6_SETS, ...Array.from(customP6Map.values())];
  const mergedP7Sets = [...BUILTIN_PART7_SETS, ...Array.from(customP7Map.values())];

  const allQuestions = [
    ...mergedP2,
    ...normalizePart34Sets(mergedP34Sets),
    ...mergedP5,
    ...normalizePart6Sets(mergedP6Sets),
    ...normalizePart7Sets(mergedP7Sets),
  ];

  return {
    allQuestions,
    part2Questions: mergedP2,
    part34Sets: mergedP34Sets,
    part5Questions: mergedP5,
    part6Sets: mergedP6Sets,
    part7Sets: mergedP7Sets,
    builtInCount: ALL_QUESTIONS.length,
    customCount: validCustom.length,
  };
}

export const TRAP_TAGS = Array.from(
  new Set(ALL_QUESTIONS.flatMap((q) => q.trapTypes || []))
).sort((a, b) => a.localeCompare(b, 'vi'));

export function getQuestionsByPart(part) {
  return ALL_QUESTIONS.filter((q) => q.part === part);
}

export function getQuestionsBySkill(skill) {
  return ALL_QUESTIONS.filter((q) => q.skill === skill);
}
