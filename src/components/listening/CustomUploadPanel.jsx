import React, { useState, useRef } from 'react';
import {
  Upload,
  FileAudio,
  FileJson,
  Download,
  Trash2,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  HardDrive,
} from 'lucide-react';

const SAMPLE_JSON_TEMPLATE = {
  title: 'Đề nghe tự nạp — Mẫu Part 3 (ETS Practice)',
  transcript: [
    {
      speaker: 'Man',
      text: 'Hi Sarah, did the vendor confirm whether the upgraded routers will arrive before Thursday?',
    },
    {
      speaker: 'Woman',
      text: 'Not quite — they emailed saying customs delayed the shipment by two days, so we should probably push the installation window to Monday.',
    },
  ],
  questions: [
    {
      id: 'custom-q1',
      part: 3,
      difficulty: '850-950',
      startTime: 0,
      trapTypes: ['Paraphrase', 'Hàm ý'],
      question: 'What problem does the woman mention?',
      options: [
        { key: 'A', text: 'The delivery has been postponed.' },
        { key: 'B', text: 'The order was placed twice.' },
        { key: 'C', text: 'The routers are incompatible.' },
        { key: 'D', text: 'The vendor overcharged the company.' },
      ],
      answer: 'A',
      keywords: ['customs delayed the shipment', 'push the installation window'],
      paraphraseMap: [
        {
          source: 'delayed the shipment by two days',
          target: 'delivery has been postponed',
          note: 'Cặp từ đồng nghĩa thường gặp nhất ở Part 3.',
        },
      ],
      explanation:
        'Người phụ nữ báo lô hàng bị hải quan giữ chậm 2 ngày nên cần dời lịch lắp đặt sang thứ Hai.',
    },
    {
      id: 'custom-q2',
      part: 3,
      difficulty: '900-990',
      startTime: 18,
      trapTypes: ['Paraphrase'],
      question: 'What does the woman suggest doing?',
      options: [
        { key: 'A', text: 'Canceling the hardware upgrade' },
        { key: 'B', text: 'Rescheduling the setup to next week' },
        { key: 'C', text: 'Calling the customs office directly' },
        { key: 'D', text: 'Purchasing local routers instead' },
      ],
      answer: 'B',
      keywords: ['push the installation window to Monday'],
      paraphraseMap: [
        {
          source: 'push the installation window to Monday',
          target: 'rescheduling the setup to next week',
          note: "'installation' ↔ 'setup'; 'push to Monday' ↔ 'reschedule to next week'.",
        },
      ],
      explanation: 'Đáp án đúng là B vì cô ấy đề xuất dời khung giờ lắp đặt sang thứ Hai tuần tới.',
    },
  ],
};

function formatFileSize(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function normalizeOptions(rawOptions) {
  if (!Array.isArray(rawOptions)) return [];
  const keys = ['A', 'B', 'C', 'D'];
  return rawOptions.map((opt, idx) => {
    if (typeof opt === 'string') {
      return { key: keys[idx] || String(idx + 1), text: opt };
    }
    return {
      key: opt.key || keys[idx] || String(idx + 1),
      text: opt.text || String(opt),
    };
  });
}

function parseCustomJson(rawText, fallbackTitle) {
  const parsed = JSON.parse(rawText);
  let title = fallbackTitle;
  let transcript = [];
  let rawQuestions = [];

  if (Array.isArray(parsed)) {
    const looksLikeSets = parsed.some((item) => item && Array.isArray(item.questions));
    if (looksLikeSets) {
      for (const set of parsed) {
        if (Array.isArray(set.transcript)) {
          transcript.push(...set.transcript);
        }
        for (const q of set.questions || []) {
          rawQuestions.push({
            ...q,
            part: q.part || set.part || 3,
            contextTitle: q.contextTitle || set.contextTitle || title,
            transcript: q.transcript || set.transcript || null,
            graphic: q.graphic || set.graphic || null,
          });
        }
      }
      title = parsed[0]?.contextTitle || fallbackTitle;
    } else {
      rawQuestions = parsed;
    }
  } else if (parsed && typeof parsed === 'object') {
    if (parsed.title) title = parsed.title;
    if (Array.isArray(parsed.transcript)) transcript = parsed.transcript;
    if (Array.isArray(parsed.questions)) {
      rawQuestions = parsed.questions;
    } else {
      throw new Error('File JSON phải chứa mảng "questions" hoặc là một danh sách câu hỏi.');
    }
  } else {
    throw new Error('Cấu trúc JSON không hợp lệ.');
  }

  const stamp = Date.now();
  const questions = rawQuestions.map((q, idx) => {
    if (!q || !q.question || !Array.isArray(q.options) || !q.answer) {
      throw new Error(
        `Câu #${idx + 1} bị thiếu trường bắt buộc (cần có: question, options, answer).`
      );
    }
    return {
      id: q.id ? `custom-${q.id}` : `custom-${stamp}-${idx + 1}`,
      part: Number(q.part) || 3,
      skill: 'listening',
      difficulty: q.difficulty || 'Tự nạp',
      trapTypes: Array.isArray(q.trapTypes) ? q.trapTypes : [],
      startTime:
        q.startTime != null && Number.isFinite(Number(q.startTime)) ? Number(q.startTime) : null,
      audioScript: q.audioScript || null,
      transcript: Array.isArray(q.transcript) ? q.transcript : null,
      graphic: q.graphic || null,
      question: q.question,
      options: normalizeOptions(q.options),
      answer: String(q.answer).toUpperCase().trim(),
      keywords: Array.isArray(q.keywords) ? q.keywords : [],
      paraphraseMap: Array.isArray(q.paraphraseMap) ? q.paraphraseMap : [],
      explanation: q.explanation || 'Chưa có giải thích cho câu hỏi này.',
    };
  });

  return { title, transcript, questions };
}

export default function CustomUploadPanel({
  savedPacks = [],
  activePackId,
  onPackCreated,
  onSelectPack,
  onDeletePack,
}) {
  const audioInputRef = useRef(null);
  const jsonInputRef = useRef(null);

  const [audioFile, setAudioFile] = useState(null);
  const [jsonFile, setJsonFile] = useState(null);
  const [packTitle, setPackTitle] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showTemplate, setShowTemplate] = useState(false);

  const handleDownloadTemplate = () => {
    const blob = new Blob([JSON.stringify(SAMPLE_JSON_TEMPLATE, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'toeic-listening-template.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!audioFile) {
      setError('Vui lòng chọn ít nhất 1 file âm thanh (MP3/WAV/M4A).');
      return;
    }

    setLoading(true);
    try {
      const baseName = audioFile.name.replace(/\.[^.]+$/, '');
      let title = packTitle.trim() || baseName;
      let transcript = [];
      let questions = [];

      if (jsonFile) {
        const text = await jsonFile.text();
        const parsed = parseCustomJson(text, title);
        title = packTitle.trim() || parsed.title || baseName;
        transcript = parsed.transcript;
        questions = parsed.questions;
      }

      const pack = {
        id: `pack-${Date.now()}`,
        title,
        createdAt: new Date().toISOString(),
        audioBlob: audioFile,
        audioFileName: audioFile.name,
        audioSize: audioFile.size,
        transcript,
        questions,
      };

      await onPackCreated(pack);
      setAudioFile(null);
      setJsonFile(null);
      setPackTitle('');
      if (audioInputRef.current) audioInputRef.current.value = '';
      if (jsonInputRef.current) jsonInputRef.current.value = '';
      setSuccessMsg(
        questions.length > 0
          ? `Đã nạp "${title}" (${questions.length} câu hỏi) và lưu cục bộ trong trình duyệt.`
          : `Đã nạp audio "${title}" để luyện nghe tốc độ & tua -5s/+5s.`
      );
    } catch (err) {
      setError(err?.message || 'Không thể đọc file đề JSON. Vui lòng kiểm tra lại định dạng.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="duo-card space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold">Nạp MP3 + file đề JSON từ máy</h2>
            <p className="mt-0.5 text-xs font-bold text-muted">
              Lưu thẳng vào IndexedDB trên trình duyệt, không tải lên máy chủ ngoài.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadTemplate}
            className="btn-3d btn-ghost px-3.5 py-2 text-xs"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Tải JSON mẫu</span>
          </button>
        </div>

        {/* File Pickers */}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-duo-blue/50 bg-duo-blue/5 p-5 text-center transition-colors hover:bg-duo-blue/10">
            <input
              ref={audioInputRef}
              type="file"
              accept="audio/*,.mp3,.wav,.m4a,.ogg"
              onChange={(e) => {
                setAudioFile(e.target.files?.[0] || null);
                setError('');
                setSuccessMsg('');
              }}
              className="hidden"
            />
            <FileAudio className="mb-2 h-7 w-7 text-duo-blue" strokeWidth={2.5} />
            {audioFile ? (
              <>
                <span className="max-w-full truncate px-2 text-xs font-extrabold">
                  {audioFile.name}
                </span>
                <span className="mt-0.5 font-mono text-[11px] font-bold text-duo-blue">
                  {formatFileSize(audioFile.size)} · Bấm đổi
                </span>
              </>
            ) : (
              <>
                <span className="text-xs font-extrabold">1. Chọn file MP3 / WAV</span>
                <span className="mt-0.5 text-[11px] font-bold text-muted">Bắt buộc</span>
              </>
            )}
          </label>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-duo-purple/50 bg-duo-purple/5 p-5 text-center transition-colors hover:bg-duo-purple/10">
            <input
              ref={jsonInputRef}
              type="file"
              accept=".json,application/json"
              onChange={(e) => {
                setJsonFile(e.target.files?.[0] || null);
                setError('');
                setSuccessMsg('');
              }}
              className="hidden"
            />
            <FileJson className="mb-2 h-7 w-7 text-duo-purple" strokeWidth={2.5} />
            {jsonFile ? (
              <>
                <span className="max-w-full truncate px-2 text-xs font-extrabold">
                  {jsonFile.name}
                </span>
                <span className="mt-0.5 font-mono text-[11px] font-bold text-duo-purple">
                  {formatFileSize(jsonFile.size)} · Bấm đổi
                </span>
              </>
            ) : (
              <>
                <span className="text-xs font-extrabold">2. Chọn file đề (.json)</span>
                <span className="mt-0.5 text-[11px] font-bold text-muted">Tùy chọn</span>
              </>
            )}
          </label>
        </div>

        {/* Title + Submit */}
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={packTitle}
            onChange={(e) => setPackTitle(e.target.value)}
            placeholder="Đặt tên bộ đề (tùy chọn, ví dụ: ETS Test 1 — Part 3)"
            className="duo-input text-xs"
          />
          <button
            type="submit"
            disabled={loading || !audioFile}
            className="btn-3d btn-green shrink-0 px-5 py-2.5 text-xs"
          >
            <Upload className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>{loading ? 'Đang nạp…' : 'Nạp & Lưu'}</span>
          </button>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-xl border-2 border-duo-red/40 bg-duo-red/10 px-3.5 py-2.5 text-xs font-bold text-duo-red">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-start gap-2 rounded-xl border-2 border-duo-green/40 bg-duo-green/10 px-3.5 py-2.5 text-xs font-bold text-duo-green">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* JSON structure hint */}
        <div className="border-t-2 border-duo-light-border pt-2.5 dark:border-duo-border">
          <button
            type="button"
            onClick={() => setShowTemplate((s) => !s)}
            className="inline-flex items-center gap-1 text-xs font-extrabold text-duo-blue hover:underline"
          >
            <span>{showTemplate ? 'Ẩn cấu trúc JSON mẫu' : 'Xem cấu trúc JSON mẫu'}</span>
            {showTemplate ? (
              <ChevronUp className="h-3.5 w-3.5" strokeWidth={2.5} />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" strokeWidth={2.5} />
            )}
          </button>
          {showTemplate && (
            <pre className="mt-2 max-h-60 overflow-auto rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-3 font-mono text-[11px] leading-relaxed dark:border-duo-border dark:bg-duo-bg">
              {JSON.stringify(SAMPLE_JSON_TEMPLATE, null, 2)}
            </pre>
          )}
        </div>
      </form>

      {/* Saved packs list */}
      {savedPacks.length > 0 && (
        <div className="duo-card space-y-2.5 p-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-muted">
            <HardDrive className="h-4 w-4 text-duo-blue" strokeWidth={2.5} />
            <span>Bộ đề đã lưu trên máy ({savedPacks.length})</span>
          </div>
          <div className="grid gap-2">
            {savedPacks.map((pack) => {
              const isActive = pack.id === activePackId;
              return (
                <div
                  key={pack.id}
                  className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 text-xs transition-colors ${
                    isActive
                      ? 'border-duo-blue bg-duo-blue/10'
                      : 'border-duo-light-border hover:bg-duo-light-hover dark:border-duo-border dark:hover:bg-duo-card-hover'
                  }`}
                >
                  <button
                    onClick={() => onSelectPack(pack)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="truncate font-extrabold">{pack.title}</div>
                    <div className="flex flex-wrap gap-x-2 text-[11px] font-bold text-muted">
                      <span className="truncate">{pack.audioFileName}</span>
                      <span className="font-mono">{formatFileSize(pack.audioSize)}</span>
                      <span>
                        {pack.questions?.length > 0
                          ? `${pack.questions.length} câu hỏi`
                          : 'Chỉ audio'}
                      </span>
                    </div>
                  </button>
                  <button
                    onClick={() => onDeletePack(pack.id)}
                    className="shrink-0 rounded-lg p-1.5 text-muted hover:bg-duo-red/15 hover:text-duo-red"
                    title="Xóa bộ đề này"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
