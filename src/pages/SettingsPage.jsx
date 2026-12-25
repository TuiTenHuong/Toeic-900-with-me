import React, { useState, useRef } from 'react';
import {
  Download,
  Upload,
  FileJson,
  Smartphone,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Database,
  Sparkles,
  Copy,
  Check,
  Plus,
} from 'lucide-react';
import {
  SAMPLE_EXAM_TEMPLATE,
  exportBackupJson,
  importBackupJson,
  downloadSampleExamTemplate,
} from '../storage/backupService';
import { AI_GENERATOR_PROMPT } from '../utils/aiQuestionImporter';

export default function SettingsPage({
  theme,
  onToggleTheme,
  sfxEnabled = true,
  onToggleSfx,
  stats,
  onDataRestored,
  onClearAllData,
  onImportAiQuestions,
  onClearCustomQuestions,
  installPromptEvent,
  onInstallPwa,
}) {
  const fileInputRef = useRef(null);
  const [status, setStatus] = useState(null);
  const [showSchema, setShowSchema] = useState(false);

  // AI Quick-Import state
  const [aiJsonInput, setAiJsonInput] = useState('');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [aiStatus, setAiStatus] = useState(null);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AI_GENERATOR_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2200);
    } catch {
      // Fallback copy method
      const ta = document.createElement('textarea');
      ta.value = AI_GENERATOR_PROMPT;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2200);
    }
  };

  const handleImportAi = () => {
    setAiStatus(null);
    try {
      const { addedCount, duplicateCount } = onImportAiQuestions(aiJsonInput);
      if (addedCount > 0) {
        setAiJsonInput('');
        setAiStatus({
          type: 'success',
          text:
            duplicateCount > 0
              ? `Đã thêm thành công ${addedCount} câu hỏi mới! (Tự bỏ qua ${duplicateCount} câu trùng ID.)`
              : `Đã thêm thành công ${addedCount} câu hỏi mới!`,
        });
      } else {
        setAiStatus({
          type: 'error',
          text: `Không có câu hỏi mới nào được thêm (tất cả ${duplicateCount} câu đều bị trùng ID với kho đề hiện có).`,
        });
      }
    } catch (err) {
      setAiStatus({
        type: 'error',
        text: err?.message || 'Không thể đọc JSON. Hãy kiểm tra lại nội dung vừa dán.',
      });
    }
  };

  const handleExport = () => {
    try {
      exportBackupJson();
      setStatus({
        type: 'success',
        text: 'Đã tải xuống file sao lưu JSON thành công!',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Không thể xuất file sao lưu. Vui lòng thử lại.',
      });
    }
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus(null);
    try {
      const rawText = await file.text();
      const summary = importBackupJson(rawText);
      onDataRestored();
      setStatus({
        type: 'success',
        text: `Đã khôi phục: ${summary.attemptsCount} câu đã làm, ${summary.sessionsCount} lượt Reading, ${summary.srsCount} thẻ SRS và ${summary.customCardsCount} thẻ tự thêm.`,
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err?.message || 'File JSON không hợp lệ. Hãy chọn đúng file sao lưu.',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {status && (
        <div
          className={`flex items-start gap-2.5 rounded-2xl border-2 px-4 py-3 text-sm font-bold ${
            status.type === 'success'
              ? 'border-duo-green/50 bg-duo-green/15 text-[#2E6B00] dark:text-[#D7FFB8]'
              : 'border-duo-red/50 bg-duo-red/15 text-duo-red'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.5} />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.5} />
          )}
          <span>{status.text}</span>
        </div>
      )}

      {/* 1. AI Quick-Import Question Bank */}
      <section className="duo-card space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="icon-block h-12 w-12 bg-duo-green border-b-duo-green-dark">
              <Sparkles className="h-6 w-6" strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold">Nạp nhanh đề mới từ AI</h2>
              <p className="text-xs font-bold text-muted">
                Copy prompt gửi cho ChatGPT / Gemini / Claude, rồi dán JSON trả về vào ô dưới (tự lọc bỏ dấu <code className="font-mono">```json</code>).
              </p>
            </div>
          </div>
          <span className="rounded-xl bg-duo-green/15 px-3 py-1 font-mono text-xs font-black text-duo-green">
            Kho: {stats.totalQuestions || 0} câu
            {stats.customQuestionsCount > 0 ? ` (+${stats.customQuestionsCount} AI)` : ''}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button onClick={handleCopyPrompt} className="btn-3d btn-purple px-5 py-2.5 text-xs">
            {copiedPrompt ? (
              <Check className="h-4 w-4" strokeWidth={3} />
            ) : (
              <Copy className="h-4 w-4" strokeWidth={2.5} />
            )}
            <span>{copiedPrompt ? 'Đã copy Prompt!' : 'Copy Prompt chuẩn cho AI'}</span>
          </button>

          {stats.customQuestionsCount > 0 && onClearCustomQuestions && (
            <button onClick={onClearCustomQuestions} className="btn-3d btn-ghost px-4 py-2.5 text-xs text-duo-red">
              <Trash2 className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>Xóa {stats.customQuestionsCount} câu AI</span>
            </button>
          )}
        </div>

        <textarea
          rows={7}
          value={aiJsonInput}
          onChange={(e) => {
            setAiJsonInput(e.target.value);
            if (aiStatus) setAiStatus(null);
          }}
          placeholder='Dán đoạn JSON do AI trả về tại đây (có dính ```json ... ``` ở đầu/cuối cũng tự xử lý)…'
          className="duo-input font-mono text-xs leading-relaxed"
        />

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            onClick={handleImportAi}
            disabled={!aiJsonInput.trim()}
            className="btn-3d btn-green px-6 py-2.5 text-xs"
          >
            <Plus className="h-4 w-4" strokeWidth={3} />
            <span>Nạp thêm vào kho đề</span>
          </button>
          <span className="text-[11px] font-bold text-muted">
            Tự động giữ nguyên đề cũ & bỏ qua câu trùng ID
          </span>
        </div>

        {aiStatus && (
          <div
            className={`flex items-start gap-2.5 rounded-2xl border-2 px-4 py-3 text-sm font-bold ${
              aiStatus.type === 'success'
                ? 'border-duo-green/50 bg-duo-green/15 text-[#2E6B00] dark:text-[#D7FFB8]'
                : 'border-duo-red/50 bg-duo-red/15 text-duo-red'
            }`}
          >
            {aiStatus.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.5} />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.5} />
            )}
            <span>{aiStatus.text}</span>
          </div>
        )}
      </section>

      {/* 2. Export / Import Backup */}
      <section className="duo-card space-y-4 p-5">
        <div className="flex items-start gap-3.5">
          <div className="icon-block h-12 w-12 bg-duo-blue border-b-duo-blue-dark">
            <Database className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold">Sao lưu & Khôi phục</h2>
            <p className="text-xs font-bold text-muted">
              Xuất file JSON định kỳ để không mất tiến độ khi đổi trình duyệt hoặc máy.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-3 dark:border-duo-border dark:bg-duo-bg">
            <div className="text-[11px] font-extrabold uppercase text-muted">Đã làm</div>
            <div className="font-mono text-xl font-black">{stats.answeredCount}</div>
          </div>
          <div className="rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-3 dark:border-duo-border dark:bg-duo-bg">
            <div className="text-[11px] font-extrabold uppercase text-muted">Lỗi sai</div>
            <div className="font-mono text-xl font-black text-duo-red">{stats.reviewCount}</div>
          </div>
          <div className="rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-3 dark:border-duo-border dark:bg-duo-bg">
            <div className="text-[11px] font-extrabold uppercase text-muted">Reading</div>
            <div className="font-mono text-xl font-black text-duo-purple">
              {stats.readingSessionsCount}
            </div>
          </div>
          <div className="rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-3 dark:border-duo-border dark:bg-duo-bg">
            <div className="text-[11px] font-extrabold uppercase text-muted">Thẻ SRS</div>
            <div className="font-mono text-xl font-black text-duo-orange">
              {stats.srsReviewedCount}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button onClick={handleExport} className="btn-3d btn-green px-5 py-2.5 text-xs">
            <Download className="h-4 w-4" strokeWidth={2.5} />
            <span>Xuất dữ liệu (.json)</span>
          </button>

          <label className="btn-3d btn-blue cursor-pointer px-5 py-2.5 text-xs">
            <Upload className="h-4 w-4" strokeWidth={2.5} />
            <span>Nhập dữ liệu (.json)</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>
        </div>
      </section>

      {/* 2. Sample Exam JSON Template */}
      <section className="duo-card space-y-4 p-5">
        <div className="flex items-start gap-3.5">
          <div className="icon-block h-12 w-12 bg-duo-purple border-b-duo-purple-dark">
            <FileJson className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold">File mẫu JSON đề thi</h2>
            <p className="text-xs font-bold text-muted">
              Tải mẫu chuẩn Part 2, 3, 5, 7 để tự thêm đề hoặc nhờ AI điền nội dung.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={downloadSampleExamTemplate}
            className="btn-3d btn-purple px-5 py-2.5 text-xs"
          >
            <Download className="h-4 w-4" strokeWidth={2.5} />
            <span>Tải file mẫu JSON đề thi</span>
          </button>

          <button
            onClick={() => setShowSchema((s) => !s)}
            className="btn-3d btn-ghost px-4 py-2.5 text-xs"
          >
            <span>{showSchema ? 'Ẩn xem trước' : 'Xem cấu trúc'}</span>
            {showSchema ? (
              <ChevronUp className="h-4 w-4" strokeWidth={2.5} />
            ) : (
              <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
            )}
          </button>
        </div>

        {showSchema && (
          <pre className="max-h-72 overflow-auto rounded-2xl border-2 border-duo-light-border bg-duo-light-hover p-3.5 font-mono text-[11px] leading-relaxed dark:border-duo-border dark:bg-duo-bg">
            {JSON.stringify(SAMPLE_EXAM_TEMPLATE, null, 2)}
          </pre>
        )}
      </section>

      {/* 3. PWA, Sound FX & Theme */}
      <section className="duo-card space-y-4 p-5">
        <div className="flex items-start gap-3.5">
          <div className="icon-block h-12 w-12 bg-duo-orange border-b-duo-orange-dark">
            <Smartphone className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold">Ghim ứng dụng (PWA) & Âm thanh</h2>
            <p className="text-xs font-bold text-muted">
              Cài đặt lên màn hình chính điện thoại để mở nhanh như app thật.
            </p>
          </div>
        </div>

        {installPromptEvent && (
          <button onClick={onInstallPwa} className="btn-3d btn-orange px-5 py-2.5 text-xs">
            <Smartphone className="h-4 w-4" strokeWidth={2.5} />
            <span>Cài đặt TOEIC 950+ ra màn hình chính</span>
          </button>
        )}

        <div className="grid gap-3 text-xs font-bold sm:grid-cols-2">
          <div className="rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-3.5 dark:border-duo-border dark:bg-duo-bg">
            <div className="mb-1 text-sm font-extrabold">iPhone (Safari)</div>
            <span className="text-muted">
              Bấm <strong>Chia sẻ</strong> → chọn <strong>Thêm vào MH chính</strong>.
            </span>
          </div>
          <div className="rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-3.5 dark:border-duo-border dark:bg-duo-bg">
            <div className="mb-1 text-sm font-extrabold">Android (Chrome)</div>
            <span className="text-muted">
              Bấm menu <strong>⋮</strong> → chọn <strong>Cài đặt ứng dụng</strong>.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t-2 border-duo-light-border pt-4 dark:border-duo-border">
          <div className="flex flex-wrap gap-2">
            <button onClick={onToggleTheme} className="btn-3d btn-ghost px-4 py-2 text-xs">
              {theme === 'dark' ? (
                <Moon className="h-4 w-4 text-duo-purple" strokeWidth={2.5} />
              ) : (
                <Sun className="h-4 w-4 text-duo-yellow" strokeWidth={2.5} />
              )}
              <span>{theme === 'dark' ? 'Giao diện Tối' : 'Giao diện Sáng'}</span>
            </button>

            <button
              onClick={onToggleSfx}
              className={`btn-3d px-4 py-2 text-xs ${sfxEnabled ? 'btn-green' : 'btn-ghost'}`}
            >
              {sfxEnabled ? (
                <Volume2 className="h-4 w-4" strokeWidth={2.5} />
              ) : (
                <VolumeX className="h-4 w-4" strokeWidth={2.5} />
              )}
              <span>{sfxEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
            </button>
          </div>

          <button onClick={onClearAllData} className="btn-3d btn-red px-4 py-2 text-xs">
            <Trash2 className="h-4 w-4" strokeWidth={2.5} />
            <span>Xóa dữ liệu</span>
          </button>
        </div>
      </section>
    </div>
  );
}
