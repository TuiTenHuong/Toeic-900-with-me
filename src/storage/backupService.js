import {
  getTheme,
  setTheme,
  getGoals,
  saveGoals,
  getAttempts,
  saveRawAttempts,
  getListeningPrefs,
  saveListeningPrefs,
  getReadingHighlights,
  saveReadingHighlights,
  getReadingSessions,
  saveRawReadingSessions,
  getSrsProgress,
  saveSrsProgress,
  getCustomFlashcards,
  saveCustomFlashcards,
  getCustomQuestions,
  saveCustomQuestions,
} from './localStore';

export const SAMPLE_EXAM_TEMPLATE = {
  title: 'Mẫu Đề TOEIC 900+ (Có thể dùng cho Listening Studio & tham khảo cấu trúc)',
  description:
    'Tải file này để tự soạn thêm câu hỏi hoặc gửi cho AI điền nội dung theo đúng định dạng.',
  transcript: [
    {
      speaker: 'Man',
      text: 'Hi Elena, did the freight carrier confirm the customs clearance for the Osaka order?',
    },
    {
      speaker: 'Woman',
      text: 'Yes, they emailed the stamped invoice just ten minutes ago, so the crates are cleared for early delivery.',
    },
  ],
  questions: [
    {
      id: 'sample-p2-01',
      part: 2,
      difficulty: '900-990',
      startTime: 0,
      trapTypes: ['Câu gián tiếp', 'Paraphrase'],
      audioScript: 'When will the revised budget be shared with department heads?',
      question: 'Chọn lời đáp tự nhiên nhất cho câu hỏi vừa nghe.',
      options: [
        { key: 'A', text: 'Ms. Park still has not signed off on the Q3 figures.' },
        { key: 'B', text: 'The budget was budgeted last Tuesday.' },
        { key: 'C', text: 'About twelve printed copies should be enough.' },
      ],
      answer: 'A',
      keywords: ['signed off on', 'Q3 figures'],
      paraphraseMap: [
        {
          source: 'When will ... be shared?',
          target: "still has not signed off on",
          note: 'Trả lời gián tiếp bằng điều kiện còn đang chờ duyệt.',
        },
      ],
      explanation: 'Đáp án A nêu lý do gián tiếp vì sao chưa thể gửi dự toán.',
    },
    {
      id: 'sample-p3-01',
      part: 3,
      difficulty: '850-950',
      startTime: 12,
      trapTypes: ['Paraphrase'],
      question: 'What is indicated about the Osaka order?',
      options: [
        { key: 'A', text: 'It has passed customs inspection.' },
        { key: 'B', text: 'It will be canceled due to a delay.' },
        { key: 'C', text: 'It requires an extra storage fee.' },
        { key: 'D', text: 'It was shipped to the wrong address.' },
      ],
      answer: 'A',
      keywords: ['stamped invoice', 'cleared for early delivery'],
      paraphraseMap: [
        {
          source: 'cleared for early delivery',
          target: 'passed customs inspection',
          note: 'Diễn đạt lại trạng thái thông quan.',
        },
      ],
      explanation: 'Hóa đơn đã đóng dấu và hàng được phép giao sớm chứng tỏ đã thông quan.',
    },
    {
      id: 'sample-p5-01',
      part: 5,
      difficulty: '900-990',
      trapTypes: ['Từ vựng 900+', 'Collocation'],
      question:
        'Reimbursement of international travel costs is _______ on submitting original receipts.',
      options: [
        { key: 'A', text: 'commensurate' },
        { key: 'B', text: 'contingent' },
        { key: 'C', text: 'conducive' },
        { key: 'D', text: 'pertinent' },
      ],
      answer: 'B',
      keywords: ['contingent on'],
      paraphraseMap: [
        {
          source: 'contingent on',
          target: 'dependent on / subject to',
          note: 'Cụm collocation thường gặp ở mức 900+.',
        },
      ],
      explanation: 'Chỉ contingent đi với giới từ on mang nghĩa phụ thuộc vào điều kiện.',
    },
    {
      id: 'sample-p7-01',
      part: 7,
      difficulty: '900-990',
      trapTypes: ['Suy luận chéo', 'Paraphrase'],
      question: 'According to the notice, who qualifies for the 6-month extension?',
      options: [
        { key: 'A', text: 'All tier-one international suppliers' },
        { key: 'B', text: 'Smaller firms that submit a roadmap before the deadline' },
        { key: 'C', text: 'Vendors attending an optional Q&A session' },
        { key: 'D', text: 'Partners who pay an exemption fee' },
      ],
      answer: 'B',
      keywords: ['fewer than 50 full-time employees', 'written transition roadmap'],
      paraphraseMap: [
        {
          source: 'fewer than 50 full-time employees',
          target: 'smaller firms',
          note: 'Đối chiếu cả 2 điều kiện trong bài đọc.',
        },
      ],
      explanation: 'Chỉ doanh nghiệp quy mô nhỏ (<50 nhân sự) có nộp lộ trình trước hạn mới được gia hạn.',
    },
  ],
};

export function downloadJsonFile(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function buildBackupPayload() {
  return {
    app: 'TOEIC 950+ Studio',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: {
      theme: getTheme(),
      goals: getGoals(),
      attempts: getAttempts(),
      listeningPrefs: getListeningPrefs(),
      readingHighlights: getReadingHighlights(),
      readingSessions: getReadingSessions(),
      srsProgress: getSrsProgress(),
      customFlashcards: getCustomFlashcards(),
      customQuestions: getCustomQuestions(),
    },
  };
}

export function exportBackupJson() {
  const payload = buildBackupPayload();
  const dateStamp = new Date().toISOString().slice(0, 10);
  downloadJsonFile(payload, `toeic950-backup-${dateStamp}.json`);
  return payload;
}

export function downloadSampleExamTemplate() {
  downloadJsonFile(SAMPLE_EXAM_TEMPLATE, 'toeic950-sample-exam-template.json');
}

export function importBackupJson(rawText) {
  const parsed = JSON.parse(rawText);
  if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
    throw new Error('File sao lưu không đúng định dạng của TOEIC 950+ Studio (thiếu trường "data").');
  }

  const d = parsed.data;

  if (d.theme === 'light' || d.theme === 'dark') setTheme(d.theme);
  if (d.goals && typeof d.goals === 'object') saveGoals(d.goals);
  if (d.attempts && typeof d.attempts === 'object') saveRawAttempts(d.attempts);
  if (d.listeningPrefs && typeof d.listeningPrefs === 'object') saveListeningPrefs(d.listeningPrefs);
  if (d.readingHighlights && typeof d.readingHighlights === 'object') {
    saveReadingHighlights(d.readingHighlights);
  }
  if (Array.isArray(d.readingSessions)) saveRawReadingSessions(d.readingSessions);
  if (d.srsProgress && typeof d.srsProgress === 'object') saveSrsProgress(d.srsProgress);
  if (Array.isArray(d.customFlashcards)) saveCustomFlashcards(d.customFlashcards);
  if (Array.isArray(d.customQuestions)) saveCustomQuestions(d.customQuestions);

  return {
    attemptsCount: d.attempts && typeof d.attempts === 'object' ? Object.keys(d.attempts).length : 0,
    sessionsCount: Array.isArray(d.readingSessions) ? d.readingSessions.length : 0,
    srsCount: d.srsProgress && typeof d.srsProgress === 'object' ? Object.keys(d.srsProgress).length : 0,
    customCardsCount: Array.isArray(d.customFlashcards) ? d.customFlashcards.length : 0,
    customQuestionsCount: Array.isArray(d.customQuestions) ? d.customQuestions.length : 0,
  };
}
