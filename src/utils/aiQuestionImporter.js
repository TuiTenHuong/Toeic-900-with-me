/**
 * AI Question Importer — generates a strict copy-paste prompt for AI models,
 * safely strips markdown ```json fences from pasted text, validates/normalizes
 * questions, and merges without overwriting existing items or duplicate IDs.
 */

export const AI_GENERATOR_PROMPT = `Hãy đóng vai chuyên gia ra đề TOEIC 990. Hãy tạo cho tôi ĐÚNG 15 câu hỏi TOEIC Listening & Reading mới hoàn toàn ở độ khó 850–990 (tập trung bẫy paraphrase, câu trả lời gián tiếp Part 2, hàm ý người nói Part 3–4, từ vựng C1/collocations/thức giả định Part 5, chèn câu logic Part 6, suy luận chéo nhiều văn bản Part 7).

Phân bổ gợi ý:
- Part 2: 3 câu (3 đáp án A, B, C)
- Part 3: 3 câu (cùng 1 setId, có transcript 4 lượt Man/Woman)
- Part 4: 2 câu (cùng 1 setId, có transcript bài nói/voicemail)
- Part 5: 3 câu (từ vựng nâng cao / bẫy ngữ pháp)
- Part 6: 2 câu (cùng 1 setId, có passageText chứa [1], [2])
- Part 7: 2 câu (cùng 1 setId, có mảng documents)

YÊU CẦU ĐỊNH DẠNG BẮT BUỘC:
- CHỈ trả về duy nhất một mảng JSON hợp lệ (không viết lời chào hay giải thích bên ngoài).
- Mỗi câu có id duy nhất theo mẫu "ai-YYYYMMDD-partX-01" (đổi YYYYMMDD theo ngày tạo).
- Trường explanation và note trong paraphraseMap viết bằng tiếng Việt súc tích, chỉ rõ vì sao đúng và các đáp án khác cài bẫy gì.

CẤU TRÚC JSON MẪU:
[
  {
    "id": "ai-20261224-p2-01",
    "part": 2,
    "difficulty": "900-990",
    "trapTypes": ["Câu gián tiếp", "Paraphrase"],
    "audioScript": "When will the compliance audit be finalized?",
    "question": "Chọn lời đáp tự nhiên nhất cho câu hỏi vừa nghe.",
    "options": [
      { "key": "A", "text": "The auditor is still waiting on the Singapore branch figures." },
      { "key": "B", "text": "We audited the final draft last quarter." },
      { "key": "C", "text": "Please comply with the dress code." }
    ],
    "answer": "A",
    "keywords": ["finalized", "still waiting on"],
    "paraphraseMap": [
      { "source": "When will ... be finalized?", "target": "still waiting on figures", "note": "Trả lời gián tiếp bằng điều kiện chưa xong." }
    ],
    "explanation": "Đáp án đúng là A vì nêu lý do chưa thể chốt kiểm toán. B bẫy lặp từ 'audit'/'final'. C bẫy từ 'comply'."
  },
  {
    "id": "ai-20261224-p3-01",
    "part": 3,
    "setId": "ai-20261224-p3-set1",
    "contextTitle": "Trao đổi lịch giao hàng thiết bị",
    "difficulty": "900-990",
    "trapTypes": ["Hàm ý", "Paraphrase"],
    "transcript": [
      { "speaker": "Man", "text": "Did the vendor confirm Thursday's delivery of the routers?" },
      { "speaker": "Woman", "text": "They said customs held the crates, so we should probably push setup to Monday." }
    ],
    "question": "What problem does the woman mention?",
    "options": [
      { "key": "A", "text": "A shipment has been delayed." },
      { "key": "B", "text": "The invoice was incorrect." },
      { "key": "C", "text": "The equipment is out of stock." },
      { "key": "D", "text": "A technician called in sick." }
    ],
    "answer": "A",
    "keywords": ["customs held the crates", "push setup to Monday"],
    "paraphraseMap": [
      { "source": "customs held the crates", "target": "shipment has been delayed", "note": "Hàng bị hải quan giữ = giao hàng bị trễ." }
    ],
    "explanation": "Đáp án đúng là A..."
  },
  {
    "id": "ai-20261224-p5-01",
    "part": 5,
    "difficulty": "900-990",
    "trapTypes": ["Từ vựng 900+", "Collocation"],
    "question": "Approval of the vendor rebate is _______ upon submitting signed delivery logs.",
    "options": [
      { "key": "A", "text": "conducive" },
      { "key": "B", "text": "contingent" },
      { "key": "C", "text": "commensurate" },
      { "key": "D", "text": "pertinent" }
    ],
    "answer": "B",
    "keywords": ["contingent upon"],
    "paraphraseMap": [
      { "source": "contingent upon", "target": "dependent on", "note": "Collocation chuẩn 900+." }
    ],
    "explanation": "Đáp án đúng là B..."
  },
  {
    "id": "ai-20261224-p6-01",
    "part": 6,
    "setId": "ai-20261224-p6-set1",
    "passageTitle": "MEMO — Cập nhật quy định hoàn phí",
    "passageText": "Starting next month, all receipts must be uploaded digitally. [1] _______, paper claims will no longer be processed.",
    "difficulty": "850-950",
    "trapTypes": ["Từ vựng 900+"],
    "question": "Select the best transition word for blank [1].",
    "options": [
      { "key": "A", "text": "Conversely" },
      { "key": "B", "text": "Accordingly" },
      { "key": "C", "text": "Nonetheless" },
      { "key": "D", "text": "Meanwhile" }
    ],
    "answer": "B",
    "keywords": ["uploaded digitally", "no longer be processed"],
    "paraphraseMap": [
      { "source": "Accordingly", "target": "As a result", "note": "Quan hệ nhân quả." }
    ],
    "explanation": "Đáp án đúng là B..."
  },
  {
    "id": "ai-20261224-p7-01",
    "part": 7,
    "setId": "ai-20261224-p7-set1",
    "passageType": "Single Passage",
    "documents": [
      { "label": "Thông báo", "title": "Updated Warranty Policy", "content": "Full coverage applies for 24 months when products are registered within 15 days of purchase..." }
    ],
    "difficulty": "900-990",
    "trapTypes": ["Suy luận chéo", "Paraphrase"],
    "question": "What must customers do to qualify for full coverage?",
    "options": [
      { "key": "A", "text": "Complete product registration promptly." },
      { "key": "B", "text": "Purchase an extended service plan." },
      { "key": "C", "text": "Return the packaging to the store." },
      { "key": "D", "text": "Submit a claim within 24 days." }
    ],
    "answer": "A",
    "keywords": ["registered within 15 days"],
    "paraphraseMap": [
      { "source": "registered within 15 days", "target": "complete registration promptly", "note": "Paraphrase điều kiện bảo hành." }
    ],
    "explanation": "Đáp án đúng là A..."
  }
]`;

/**
 * Cleans pasted AI output: trims BOM, strips ```json / ``` fences,
 * and extracts the outermost JSON array or object if surrounded by extra text.
 */
export function extractJsonText(rawText = '') {
  let text = String(rawText || '').replace(/^\uFEFF/, '').trim();
  if (!text) return '';

  // Strip fenced markdown block if present (e.g. ```json ... ```)
  const fenceMatch = text.match(/```(?:json|JSON)?\s*([\s\S]*?)```/);
  if (fenceMatch && fenceMatch[1]) {
    text = fenceMatch[1].trim();
  } else {
    // Also strip lone opening/closing fences
    text = text.replace(/^```(?:json|JSON)?\s*/i, '').replace(/\s*```$/, '').trim();
  }

  if (!text.startsWith('[') && !text.startsWith('{')) {
    const firstBracket = text.indexOf('[');
    const firstBrace = text.indexOf('{');
    let startIdx = -1;
    let endChar = ']';

    if (firstBracket !== -1 && (firstBrace === -1 || firstBracket < firstBrace)) {
      startIdx = firstBracket;
      endChar = ']';
    } else if (firstBrace !== -1) {
      startIdx = firstBrace;
      endChar = '}';
    }

    if (startIdx !== -1) {
      const endIdx = text.lastIndexOf(endChar);
      if (endIdx > startIdx) {
        text = text.slice(startIdx, endIdx + 1).trim();
      }
    }
  }

  return text;
}

function normalizeOptions(rawOptions) {
  if (!Array.isArray(rawOptions)) return [];
  const keys = ['A', 'B', 'C', 'D'];
  return rawOptions
    .map((opt, idx) => {
      if (typeof opt === 'string') {
        return { key: keys[idx] || String(idx + 1), text: opt.trim() };
      }
      if (opt && typeof opt === 'object') {
        return {
          key: String(opt.key || keys[idx] || idx + 1)
            .toUpperCase()
            .trim(),
          text: String(opt.text ?? '').trim(),
        };
      }
      return null;
    })
    .filter((o) => o && o.text.length > 0);
}

/**
 * Parses raw AI JSON text into normalized flat question objects.
 * Supports:
 * - flat array of question objects
 * - wrapper object { questions: [...] }
 * - array of sets [{ setId, part, transcript/documents/passageText, questions: [...] }]
 */
export function parseAiQuestionsJson(rawText) {
  const cleaned = extractJsonText(rawText);
  if (!cleaned) {
    throw new Error('Ô nhập đang trống. Hãy dán đoạn JSON do AI tạo ra.');
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Cú pháp JSON chưa hợp lệ: ${err.message}`);
  }

  let rawQuestions = [];
  if (Array.isArray(parsed)) {
    const looksLikeSets = parsed.some((item) => item && Array.isArray(item.questions));
    if (looksLikeSets) {
      for (const set of parsed) {
        for (const q of set.questions || []) {
          rawQuestions.push({
            ...q,
            setId: q.setId || set.setId,
            part: q.part ?? set.part,
            contextTitle: q.contextTitle || set.contextTitle || set.passageTitle,
            transcript: q.transcript || set.transcript,
            graphic: q.graphic || set.graphic,
            passageTitle: q.passageTitle || set.passageTitle,
            passageText: q.passageText || set.passageText,
            passageType: q.passageType || set.passageType,
            documents: q.documents || set.documents,
          });
        }
      }
    } else {
      rawQuestions = parsed;
    }
  } else if (parsed && typeof parsed === 'object') {
    if (Array.isArray(parsed.questions)) {
      rawQuestions = parsed.questions.map((q) => ({
        ...q,
        transcript: q.transcript || parsed.transcript,
        documents: q.documents || parsed.documents,
        passageTitle: q.passageTitle || parsed.passageTitle || parsed.title,
        passageText: q.passageText || parsed.passageText,
      }));
    } else if (parsed.question && Array.isArray(parsed.options)) {
      rawQuestions = [parsed];
    } else {
      throw new Error('Không tìm thấy mảng câu hỏi "questions" trong JSON.');
    }
  } else {
    throw new Error('Dữ liệu JSON phải là mảng câu hỏi [...] hoặc đối tượng { questions: [...] }.');
  }

  if (rawQuestions.length === 0) {
    throw new Error('Không có câu hỏi nào trong JSON vừa dán.');
  }

  const normalized = [];
  for (let i = 0; i < rawQuestions.length; i++) {
    const q = rawQuestions[i];
    if (!q || typeof q !== 'object') {
      throw new Error(`Câu #${i + 1} không hợp lệ.`);
    }

    const part = Number(q.part);
    if (![2, 3, 4, 5, 6, 7].includes(part)) {
      throw new Error(`Câu #${i + 1}: trường "part" phải từ 2 đến 7 (đang nhận: ${q.part}).`);
    }

    const options = normalizeOptions(q.options);
    if (options.length < 3) {
      throw new Error(`Câu #${i + 1}: cần ít nhất 3 đáp án trong mảng "options".`);
    }

    const answer = String(q.answer || '')
      .toUpperCase()
      .trim();
    if (!options.some((o) => o.key === answer)) {
      throw new Error(`Câu #${i + 1}: đáp án "${answer}" không khớp với danh sách A/B/C/D.`);
    }

    const promptText = String(
      q.question || (part === 2 ? 'Chọn lời đáp tự nhiên nhất cho câu hỏi vừa nghe.' : '')
    ).trim();
    if (!promptText) {
      throw new Error(`Câu #${i + 1}: thiếu nội dung trường "question".`);
    }

    const id = String(q.id || `ai-${Date.now()}-${part}-${i + 1}`).trim();
    normalized.push({
      id,
      part,
      skill: part <= 4 ? 'listening' : 'reading',
      difficulty: q.difficulty || '850-990',
      trapTypes: Array.isArray(q.trapTypes) ? q.trapTypes : [],
      setId: q.setId || null,
      contextTitle: q.contextTitle || null,
      audioScript: q.audioScript || null,
      transcript: Array.isArray(q.transcript) ? q.transcript : null,
      graphic: q.graphic || null,
      passageTitle: q.passageTitle || null,
      passageText: q.passageText || null,
      passageType: q.passageType || null,
      documents: Array.isArray(q.documents) ? q.documents : null,
      question: promptText,
      options,
      answer,
      keywords: Array.isArray(q.keywords) ? q.keywords : [],
      paraphraseMap: Array.isArray(q.paraphraseMap) ? q.paraphraseMap : [],
      explanation: q.explanation || 'Chưa có giải thích chi tiết.',
      isCustom: true,
    });
  }

  return normalized;
}

/**
 * Merges incoming questions into existing custom bank without overwriting old ones
 * and skipping any duplicate IDs (against built-in IDs, existing custom IDs, or within batch).
 */
export function mergeCustomQuestions(existingCustom = [], builtInIds = new Set(), incoming = []) {
  const seen = new Set(builtInIds);
  for (const q of existingCustom || []) {
    if (q?.id) seen.add(q.id);
  }

  const additions = [];
  let duplicateCount = 0;

  for (const q of incoming || []) {
    if (!q?.id || seen.has(q.id)) {
      duplicateCount += 1;
      continue;
    }
    seen.add(q.id);
    additions.push(q);
  }

  return {
    merged: [...(existingCustom || []), ...additions],
    addedCount: additions.length,
    duplicateCount,
  };
}
