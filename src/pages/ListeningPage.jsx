import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Headphones,
  Upload,
  Filter,
  FileText,
  Keyboard,
  Play,
  Highlighter,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PART_2_QUESTIONS, PART_34_SETS, LISTENING_PARTS } from '../data';
import { getListeningPrefs, saveListeningPrefs } from '../storage/localStore';
import {
  saveCustomListeningPack,
  listCustomListeningPacks,
  deleteCustomListeningPack,
} from '../storage/indexedDb';
import {
  ACCENT_OPTIONS,
  SPEECH_RATES,
  subscribeVoices,
  speakSequence,
  stopSpeaking,
} from '../utils/speechEngine';
import { playCorrectSound, playWrongSound } from '../utils/soundEffects';
import QuestionCard, { DataTable, HighlightedText } from '../components/common/QuestionCard';
import LessonTopBar from '../components/common/LessonTopBar';
import FeedbackBanner from '../components/common/FeedbackBanner';
import WebSpeechControls from '../components/listening/WebSpeechControls';
import Mp3Player from '../components/listening/Mp3Player';
import DictationBox from '../components/listening/DictationBox';
import CustomUploadPanel from '../components/listening/CustomUploadPanel';

function Part2StudioCard({
  question,
  indexLabel,
  prefs,
  attempt,
  isPlaying,
  activeKey,
  onPlaySequence,
  onPlaySingleSentence,
  onStopAudio,
  onAnswer,
  onChecked,
  onToggleFlag,
  onResetQuestion,
}) {
  const [showTranscript, setShowTranscript] = useState(false);
  const [showDictation, setShowDictation] = useState(false);

  const buildItems = () => {
    const items = [{ text: question.audioScript, speaker: 'Woman', pauseAfterMs: 650 }];
    if (prefs.readPart2Options) {
      for (const opt of question.options || []) {
        items.push({
          text: `${opt.key}. ${opt.text}`,
          speaker: 'Man',
          pauseAfterMs: 550,
        });
      }
    }
    return items;
  };

  const dictationSentences = [
    { label: 'Câu hỏi', text: question.audioScript, speaker: 'Woman' },
    ...(question.options || []).map((opt) => ({
      label: `Đáp án ${opt.key}`,
      text: opt.text,
      speaker: 'Man',
    })),
  ];

  const isThisPlaying = isPlaying && activeKey === question.id;

  return (
    <div className="duo-card space-y-3 bg-duo-light-hover/50 p-3.5 dark:bg-duo-bg/50 sm:p-4">
      <WebSpeechControls
        totalLines={buildItems().length}
        accent={prefs.accent}
        rate={prefs.rate}
        isPlaying={isThisPlaying}
        activeLineIndex={isThisPlaying ? 0 : -1}
        onPlay={() => onPlaySequence(question.id, buildItems())}
        onStop={onStopAudio}
        label={prefs.readPart2Options ? 'Nghe câu hỏi + A/B/C' : 'Nghe câu hỏi'}
      />

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setShowTranscript((s) => !s)}
          className={`btn-3d px-3 py-1.5 text-xs ${showTranscript ? 'btn-blue' : 'btn-ghost'}`}
        >
          <FileText className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>{showTranscript ? 'Ẩn Transcript' : 'Transcript'}</span>
        </button>

        <button
          onClick={() => setShowDictation((s) => !s)}
          className={`btn-3d px-3 py-1.5 text-xs ${showDictation ? 'btn-purple' : 'btn-ghost'}`}
        >
          <Keyboard className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Dictation</span>
        </button>
      </div>

      {showTranscript && (
        <div className="duo-card px-4 py-3 text-sm font-bold leading-relaxed">
          <span className="mb-1 block text-[11px] font-black uppercase tracking-wide text-duo-blue">
            Audio Script
          </span>
          “
          <HighlightedText
            text={question.audioScript}
            keywords={question.keywords}
            enabled={prefs.highlightKeywords}
          />
          ”
        </div>
      )}

      {showDictation && (
        <DictationBox
          sentences={dictationSentences}
          defaultIndex={0}
          rate={prefs.rate}
          isSpeaking={isPlaying && activeKey === `dict-${question.id}`}
          onPlaySentence={(sentence, customRate) =>
            onPlaySingleSentence(`dict-${question.id}`, sentence, customRate)
          }
          onStopAudio={onStopAudio}
        />
      )}

      <QuestionCard
        question={question}
        attempt={attempt}
        onAnswer={onAnswer}
        onChecked={onChecked}
        onToggleFlag={onToggleFlag}
        onResetQuestion={onResetQuestion}
        hideAudioSection={true}
        highlightKeywordsEnabled={prefs.highlightKeywords}
        indexLabel={indexLabel}
      />
    </div>
  );
}

function Part34StudioSet({
  set,
  prefs,
  attempts,
  isPlaying,
  activeKey,
  activeLineIndex,
  onPlaySequence,
  onPlaySingleSentence,
  onStopAudio,
  onAnswer,
  onChecked,
  onToggleFlag,
  onResetQuestion,
}) {
  const [showTranscript, setShowTranscript] = useState(false);
  const [showDictation, setShowDictation] = useState(false);

  const isThisSetPlaying = isPlaying && activeKey === set.setId;
  const allKeywords = useMemo(
    () => Array.from(new Set((set.questions || []).flatMap((q) => q.keywords || []))),
    [set.questions]
  );

  const dictationSentences = useMemo(
    () =>
      (set.transcript || []).map((line, i) => ({
        label: `Lượt ${i + 1} (${line.speaker.split(' ')[0]})`,
        text: line.text,
        speaker: line.speaker,
      })),
    [set.transcript]
  );

  const defaultDictIdx = useMemo(() => {
    const idx = (set.transcript || []).findIndex((line) =>
      allKeywords.some((kw) => kw && line.text.toLowerCase().includes(kw.toLowerCase()))
    );
    return idx >= 0 ? idx : 0;
  }, [set.transcript, allKeywords]);

  const handlePlaySet = () => {
    const items = (set.transcript || []).map((line) => ({
      text: line.text,
      speaker: line.speaker,
      pauseAfterMs: 420,
    }));
    onPlaySequence(set.setId, items);
  };

  return (
    <section className="duo-card space-y-4 bg-duo-light-hover/50 p-4 dark:bg-duo-bg/50">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xl border-2 border-duo-blue/40 bg-duo-blue/15 px-2.5 py-0.5 text-xs font-black uppercase text-duo-blue">
            Part {set.part}
          </span>
          <h3 className="text-base font-extrabold">{set.contextTitle}</h3>
        </div>
        <span className="font-mono text-xs font-extrabold text-muted">
          {set.questions.length} câu hỏi
        </span>
      </div>

      <WebSpeechControls
        totalLines={set.transcript?.length || 0}
        accent={prefs.accent}
        rate={prefs.rate}
        isPlaying={isThisSetPlaying}
        activeLineIndex={isThisSetPlaying ? activeLineIndex : -1}
        onPlay={handlePlaySet}
        onStop={onStopAudio}
        label={set.part === 3 ? 'Nghe cả đoạn hội thoại' : 'Nghe cả bài nói'}
      />

      {set.graphic && <DataTable table={set.graphic} />}

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setShowTranscript((s) => !s)}
          className={`btn-3d px-3.5 py-2 text-xs ${showTranscript ? 'btn-blue' : 'btn-ghost'}`}
        >
          <FileText className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>{showTranscript ? 'Ẩn Transcript' : 'Hiện Transcript'}</span>
        </button>

        <button
          onClick={() => setShowDictation((s) => !s)}
          className={`btn-3d px-3.5 py-2 text-xs ${showDictation ? 'btn-purple' : 'btn-ghost'}`}
        >
          <Keyboard className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Dictation câu khó</span>
        </button>
      </div>

      {showTranscript && (
        <div className="duo-card space-y-2.5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-black uppercase tracking-wider text-muted">
            <span>Transcript (bấm vào từng câu để nghe lại)</span>
            {prefs.highlightKeywords && (
              <span className="inline-flex items-center gap-1 text-duo-yellow">
                <Highlighter className="h-3.5 w-3.5" strokeWidth={2.5} />
                Đang highlight từ khóa
              </span>
            )}
          </div>
          <div className="space-y-2">
            {set.transcript.map((line, i) => {
              const lineActive = isThisSetPlaying && activeLineIndex === i;
              return (
                <div
                  key={i}
                  onClick={() =>
                    onPlaySingleSentence(
                      `${set.setId}-line-${i}`,
                      { text: line.text, speaker: line.speaker },
                      prefs.rate
                    )
                  }
                  className={`group flex cursor-pointer items-start gap-2 rounded-xl border-2 px-3 py-2 transition-colors ${
                    lineActive
                      ? 'border-duo-blue bg-duo-blue/10'
                      : 'border-transparent hover:bg-duo-light-hover dark:hover:bg-duo-bg'
                  }`}
                >
                  <Play className="mt-1 h-3.5 w-3.5 shrink-0 text-duo-blue" />
                  <p className="text-[14px] font-semibold leading-relaxed">
                    <span className="mr-1.5 font-extrabold text-duo-blue">{line.speaker}:</span>
                    <HighlightedText
                      text={line.text}
                      keywords={allKeywords}
                      enabled={prefs.highlightKeywords}
                    />
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showDictation && (
        <DictationBox
          sentences={dictationSentences}
          defaultIndex={defaultDictIdx}
          rate={prefs.rate}
          isSpeaking={isPlaying && activeKey === `dict-${set.setId}`}
          onPlaySentence={(sentence, customRate) =>
            onPlaySingleSentence(`dict-${set.setId}`, sentence, customRate)
          }
          onStopAudio={onStopAudio}
        />
      )}

      <div className="space-y-3.5">
        {set.questions.map((q, idx) => {
          const normalized = {
            ...q,
            setId: set.setId,
            part: set.part,
            skill: 'listening',
            contextTitle: set.contextTitle,
            transcript: set.transcript,
            graphic: set.graphic,
          };
          return (
            <QuestionCard
              key={q.id}
              question={normalized}
              attempt={attempts[q.id]}
              onAnswer={onAnswer}
              onChecked={onChecked}
              onToggleFlag={onToggleFlag}
              onResetQuestion={onResetQuestion}
              hideAudioSection={true}
              highlightKeywordsEnabled={prefs.highlightKeywords}
              indexLabel={`Q${idx + 1}`}
            />
          );
        })}
      </div>
    </section>
  );
}

export default function ListeningPage({
  initialPart = 'all',
  questionBank,
  attempts,
  onAnswer,
  onToggleFlag,
  onResetQuestion,
  onExit,
  sfxEnabled = true,
  onToggleSfx,
}) {
  const activePart2 = questionBank?.part2Questions || PART_2_QUESTIONS;
  const activePart34Sets = questionBank?.part34Sets || PART_34_SETS;
  const [mode, setMode] = useState('tts');
  const [selectedPart, setSelectedPart] = useState(initialPart);
  const [selectedTrap, setSelectedTrap] = useState('all');
  const [prefs, setPrefs] = useState(() => getListeningPrefs());

  // Session stopwatch
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Feedback banner
  const [feedback, setFeedback] = useState(null);

  // Web Speech playback state
  const [activeKey, setActiveKey] = useState(null);
  const [activeLineIndex, setActiveLineIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  // Custom MP3 + JSON packs state
  const [savedPacks, setSavedPacks] = useState([]);
  const [activePack, setActivePack] = useState(null);
  const [activeAudioUrl, setActiveAudioUrl] = useState('');
  const [showCustomTranscript, setShowCustomTranscript] = useState(false);
  const [showCustomDictation, setShowCustomDictation] = useState(false);
  const mp3PlayerRef = useRef(null);

  useEffect(() => {
    setSelectedPart(initialPart);
  }, [initialPart]);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    const unsub = subscribeVoices(() => {});
    return () => {
      unsub();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    listCustomListeningPacks().then((packs) => {
      if (mounted) setSavedPacks(packs);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!activePack?.audioBlob) {
      setActiveAudioUrl('');
      return undefined;
    }
    const url = URL.createObjectURL(activePack.audioBlob);
    setActiveAudioUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [activePack]);

  useEffect(() => {
    stopSpeaking();
    setIsPlaying(false);
    setActiveKey(null);
    setActiveLineIndex(-1);
    setFeedback(null);
  }, [mode, selectedPart, selectedTrap]);

  const updatePref = (partial) => {
    setPrefs((prev) => saveListeningPrefs({ ...prev, ...partial }));
  };

  const handleStopAudio = () => {
    stopSpeaking();
    setIsPlaying(false);
    setActiveKey(null);
    setActiveLineIndex(-1);
  };

  const handlePlaySequence = (key, items) => {
    if (!timerRunning) setTimerRunning(true);
    setActiveKey(key);
    setActiveLineIndex(0);
    setIsPlaying(true);

    speakSequence(items, {
      accent: prefs.accent,
      rate: prefs.rate,
      onItemStart: (idx) => setActiveLineIndex(idx),
      onEnd: () => {
        setIsPlaying(false);
        setActiveKey(null);
        setActiveLineIndex(-1);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveKey(null);
        setActiveLineIndex(-1);
      },
    });
  };

  const handlePlaySingleSentence = (key, sentence, customRate) => {
    if (!timerRunning) setTimerRunning(true);
    setActiveKey(key);
    setActiveLineIndex(0);
    setIsPlaying(true);

    speakSequence([{ text: sentence.text, speaker: sentence.speaker || '', pauseAfterMs: 120 }], {
      accent: prefs.accent,
      rate: customRate || prefs.rate,
      onEnd: () => {
        setIsPlaying(false);
        setActiveKey(null);
        setActiveLineIndex(-1);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveKey(null);
        setActiveLineIndex(-1);
      },
    });
  };

  const handleQuestionChecked = (question, selected, isCorrect) => {
    if (!timerRunning) setTimerRunning(true);
    if (sfxEnabled) {
      if (isCorrect) playCorrectSound();
      else playWrongSound();
    }
    setFeedback({ question, selected, isCorrect });
  };

  const handlePackCreated = async (pack) => {
    await saveCustomListeningPack(pack);
    setSavedPacks((prev) => [pack, ...prev.filter((p) => p.id !== pack.id)]);
    setActivePack(pack);
    setShowCustomTranscript(false);
    setShowCustomDictation(false);
  };

  const handleDeletePack = async (id) => {
    await deleteCustomListeningPack(id);
    setSavedPacks((prev) => prev.filter((p) => p.id !== id));
    if (activePack?.id === id) setActivePack(null);
  };

  const handleJumpToTime = (seconds) => {
    if (!mp3PlayerRef.current) return;
    mp3PlayerRef.current.seekTo(seconds);
    mp3PlayerRef.current.play();
  };

  const availableTraps = useMemo(() => {
    const allTags = [
      ...activePart2.flatMap((q) => q.trapTypes || []),
      ...activePart34Sets.flatMap((s) => s.questions.flatMap((q) => q.trapTypes || [])),
    ];
    return Array.from(new Set(allTags)).sort((a, b) => a.localeCompare(b, 'vi'));
  }, [activePart2, activePart34Sets]);

  const filteredPart2 = useMemo(() => {
    if (selectedPart !== 'all' && Number(selectedPart) !== 2) return [];
    return activePart2.filter(
      (q) => selectedTrap === 'all' || (q.trapTypes || []).includes(selectedTrap)
    );
  }, [activePart2, selectedPart, selectedTrap]);

  const filteredPart34Sets = useMemo(() => {
    return activePart34Sets.filter(
      (s) => selectedPart === 'all' || s.part === Number(selectedPart)
    )
      .map((s) => ({
        ...s,
        questions:
          selectedTrap === 'all'
            ? s.questions
            : s.questions.filter((q) => (q.trapTypes || []).includes(selectedTrap)),
      }))
      .filter((s) => s.questions.length > 0);
  }, [activePart34Sets, selectedPart, selectedTrap]);

  const visibleQuestionList = useMemo(() => {
    if (mode === 'mp3') return activePack?.questions || [];
    return [
      ...filteredPart2,
      ...filteredPart34Sets.flatMap((s) => s.questions),
    ];
  }, [mode, activePack, filteredPart2, filteredPart34Sets]);

  const answeredInView = visibleQuestionList.filter((q) => attempts[q.id]?.selected).length;

  const handleContinueFeedback = () => {
    const currentId = feedback?.question?.id;
    setFeedback(null);
    if (!currentId) return;
    const idx = visibleQuestionList.findIndex((q) => q.id === currentId);
    const nextQ = visibleQuestionList[idx + 1];
    if (nextQ) {
      const el = document.getElementById(`q-card-${nextQ.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const customKeywords = useMemo(
    () => Array.from(new Set((activePack?.questions || []).flatMap((q) => q.keywords || []))),
    [activePack]
  );

  const customDictationSentences = useMemo(() => {
    if (!activePack?.transcript?.length) return [];
    return activePack.transcript.map((line, i) => ({
      label: `Lượt ${i + 1}`,
      text: line.text,
      speaker: line.speaker || 'Speaker',
    }));
  }, [activePack]);

  return (
    <div className={`mx-auto max-w-4xl space-y-5 ${feedback ? 'pb-36' : ''}`}>
      {/* Lesson Top Bar */}
      <LessonTopBar
        onExit={onExit}
        answeredCount={answeredInView}
        totalCount={visibleQuestionList.length}
        elapsedSeconds={elapsedSeconds}
        timerRunning={timerRunning}
        onToggleTimer={() => setTimerRunning((r) => !r)}
        accentColor="blue"
        sfxEnabled={sfxEnabled}
        onToggleSfx={onToggleSfx}
      />

      {/* Mode Switcher */}
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          onClick={() => setMode('tts')}
          className={`duo-tile flex items-center gap-3.5 p-4 text-left ${
            mode === 'tts' ? '!border-duo-blue !border-b-duo-blue-dark !bg-duo-blue/10' : ''
          }`}
        >
          <div className="icon-block h-12 w-12 bg-duo-blue border-b-duo-blue-dark">
            <Headphones className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-extrabold sm:text-base">Giọng đọc máy (TTS)</div>
            <div className="truncate text-xs font-bold text-muted">
              12 câu 850–990 · US / UK / AU
            </div>
          </div>
        </button>

        <button
          onClick={() => setMode('mp3')}
          className={`duo-tile flex items-center gap-3.5 p-4 text-left ${
            mode === 'mp3' ? '!border-duo-purple !border-b-duo-purple-dark !bg-duo-purple/10' : ''
          }`}
        >
          <div className="icon-block h-12 w-12 bg-duo-purple border-b-duo-purple-dark">
            <Upload className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-extrabold sm:text-base">Nạp MP3 + JSON</div>
            <div className="truncate text-xs font-bold text-muted">
              Tua -5s/+5s · Lưu IndexedDB
            </div>
          </div>
        </button>
      </div>

      {/* MODE 1: Web Speech API */}
      {mode === 'tts' && (
        <div className="space-y-5">
          {/* Voice & Speed Bar */}
          <div className="duo-card space-y-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wide text-muted">
                  Giọng đọc:
                </span>
                <div className="flex items-center gap-1 rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-1 dark:border-duo-border dark:bg-duo-bg">
                  {ACCENT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => updatePref({ accent: opt.id })}
                      className={`rounded-lg px-3 py-1 text-xs font-extrabold transition-colors ${
                        prefs.accent === opt.id
                          ? 'bg-duo-blue text-white'
                          : 'text-muted hover:text-duo-ink dark:hover:text-duo-snow'
                      }`}
                      title={opt.label}
                    >
                      {opt.short}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wide text-muted">
                  Tốc độ:
                </span>
                <div className="flex items-center gap-1 rounded-xl border-2 border-duo-light-border bg-duo-light-hover p-1 dark:border-duo-border dark:bg-duo-bg">
                  {SPEECH_RATES.map((r) => (
                    <button
                      key={r}
                      onClick={() => updatePref({ rate: r })}
                      className={`rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold transition-colors ${
                        Number(prefs.rate) === r
                          ? 'bg-duo-green text-white'
                          : 'text-muted hover:text-duo-ink dark:hover:text-duo-snow'
                      }`}
                    >
                      {r}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t-2 border-duo-light-border pt-3 text-xs font-bold dark:border-duo-border">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={prefs.highlightKeywords}
                  onChange={(e) => updatePref({ highlightKeywords: e.target.checked })}
                  className="h-4 w-4 accent-duo-yellow"
                />
                <span>Highlight từ khóa Transcript</span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={prefs.readPart2Options}
                  onChange={(e) => updatePref({ readPart2Options: e.target.checked })}
                  className="h-4 w-4 accent-duo-blue"
                />
                <span>Đọc cả đáp án A/B/C (Part 2)</span>
              </label>
            </div>
          </div>

          {/* Part & Trap Filters */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedPart('all')}
                className={`btn-3d px-3.5 py-2 text-xs ${
                  selectedPart === 'all' ? 'btn-blue' : 'btn-ghost'
                }`}
              >
                Tất cả (
                {activePart2.length +
                  activePart34Sets.reduce((sum, s) => sum + (s.questions?.length || 0), 0)}
                )
              </button>
              {LISTENING_PARTS.map((p) => {
                const count =
                  p === 2
                    ? activePart2.length
                    : activePart34Sets
                        .filter((s) => s.part === p)
                        .reduce((sum, s) => sum + (s.questions?.length || 0), 0);
                const active = Number(selectedPart) === p;
                return (
                  <button
                    key={p}
                    onClick={() => setSelectedPart(p)}
                    className={`btn-3d px-3.5 py-2 text-xs ${active ? 'btn-blue' : 'btn-ghost'}`}
                  >
                    Part {p} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 shrink-0 text-muted" strokeWidth={2.5} />
              <select
                value={selectedTrap}
                onChange={(e) => setSelectedTrap(e.target.value)}
                className="duo-input w-auto py-2 text-xs"
              >
                <option value="all">Tất cả dạng bẫy</option>
                {availableTraps.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Part 2 Items */}
          {filteredPart2.length > 0 && (
            <div className="space-y-5">
              {filteredPart2.map((q, idx) => (
                <Part2StudioCard
                  key={q.id}
                  question={q}
                  indexLabel={`#${idx + 1}`}
                  prefs={prefs}
                  attempt={attempts[q.id]}
                  isPlaying={isPlaying}
                  activeKey={activeKey}
                  onPlaySequence={handlePlaySequence}
                  onPlaySingleSentence={handlePlaySingleSentence}
                  onStopAudio={handleStopAudio}
                  onAnswer={onAnswer}
                  onChecked={handleQuestionChecked}
                  onToggleFlag={onToggleFlag}
                  onResetQuestion={onResetQuestion}
                />
              ))}
            </div>
          )}

          {/* Part 3–4 Grouped Sets */}
          {filteredPart34Sets.length > 0 && (
            <div className="space-y-5">
              {filteredPart34Sets.map((set) => (
                <Part34StudioSet
                  key={set.setId}
                  set={set}
                  prefs={prefs}
                  attempts={attempts}
                  isPlaying={isPlaying}
                  activeKey={activeKey}
                  activeLineIndex={activeLineIndex}
                  onPlaySequence={handlePlaySequence}
                  onPlaySingleSentence={handlePlaySingleSentence}
                  onStopAudio={handleStopAudio}
                  onAnswer={onAnswer}
                  onChecked={handleQuestionChecked}
                  onToggleFlag={onToggleFlag}
                  onResetQuestion={onResetQuestion}
                />
              ))}
            </div>
          )}

          {visibleQuestionList.length === 0 && (
            <div className="duo-card border-dashed p-8 text-center text-sm font-bold text-muted">
              Không có câu hỏi nào khớp với bộ lọc hiện tại.
            </div>
          )}
        </div>
      )}

      {/* MODE 2: Local MP3 + JSON Upload */}
      {mode === 'mp3' && (
        <div className="space-y-5">
          <CustomUploadPanel
            savedPacks={savedPacks}
            activePackId={activePack?.id}
            onPackCreated={handlePackCreated}
            onSelectPack={(pack) => {
              setActivePack(pack);
              setShowCustomTranscript(false);
              setShowCustomDictation(false);
            }}
            onDeletePack={handleDeletePack}
          />

          {activePack && activeAudioUrl && (
            <div className="space-y-4">
              <div className="sticky top-[132px] z-10">
                <Mp3Player
                  ref={mp3PlayerRef}
                  audioUrl={activeAudioUrl}
                  fileName={`${activePack.title} (${activePack.audioFileName})`}
                  rate={prefs.rate}
                  onRateChange={(r) => updatePref({ rate: r })}
                />
              </div>

              {activePack.transcript && activePack.transcript.length > 0 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setShowCustomTranscript((s) => !s)}
                      className={`btn-3d px-3.5 py-2 text-xs ${
                        showCustomTranscript ? 'btn-blue' : 'btn-ghost'
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5" strokeWidth={2.5} />
                      <span>{showCustomTranscript ? 'Ẩn Transcript' : 'Hiện Transcript'}</span>
                      {showCustomTranscript ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      onClick={() => setShowCustomDictation((s) => !s)}
                      className={`btn-3d px-3.5 py-2 text-xs ${
                        showCustomDictation ? 'btn-purple' : 'btn-ghost'
                      }`}
                    >
                      <Keyboard className="h-3.5 w-3.5" strokeWidth={2.5} />
                      <span>Dictation</span>
                    </button>
                  </div>

                  {showCustomTranscript && (
                    <div className="duo-card space-y-2 p-4">
                      {activePack.transcript.map((line, i) => (
                        <p key={i} className="text-[14px] font-semibold leading-relaxed">
                          <span className="mr-1.5 font-extrabold text-duo-blue">
                            {line.speaker || `Speaker ${i + 1}`}:
                          </span>
                          <HighlightedText
                            text={line.text}
                            keywords={customKeywords}
                            enabled={prefs.highlightKeywords}
                          />
                        </p>
                      ))}
                    </div>
                  )}

                  {showCustomDictation && (
                    <DictationBox
                      sentences={customDictationSentences}
                      defaultIndex={0}
                      rate={prefs.rate}
                      isSpeaking={isPlaying && activeKey === 'custom-dict'}
                      onPlaySentence={(sentence, customRate) =>
                        handlePlaySingleSentence('custom-dict', sentence, customRate)
                      }
                      onStopAudio={handleStopAudio}
                    />
                  )}
                </div>
              )}

              {activePack.questions && activePack.questions.length > 0 ? (
                <div className="space-y-4">
                  {activePack.questions.map((q, idx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      attempt={attempts[q.id]}
                      onAnswer={onAnswer}
                      onChecked={handleQuestionChecked}
                      onToggleFlag={onToggleFlag}
                      onResetQuestion={onResetQuestion}
                      hideAudioSection={true}
                      highlightKeywordsEnabled={prefs.highlightKeywords}
                      onJumpToTime={handleJumpToTime}
                      indexLabel={`Q${idx + 1}`}
                    />
                  ))}
                </div>
              ) : (
                <div className="duo-card border-dashed p-6 text-center text-xs font-bold text-muted">
                  Bộ này chỉ có file MP3. Dùng trình phát phía trên để tua -5s / +5s và chỉnh tốc độ 0.9x–1.25x.
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Duolingo Sliding Feedback Banner */}
      <FeedbackBanner
        feedback={feedback}
        onContinue={handleContinueFeedback}
        onClose={() => setFeedback(null)}
      />
    </div>
  );
}
