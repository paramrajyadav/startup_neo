import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { DUBBING_CLIPS } from '../../data/solutionsData';

const WAVEFORM_BARS = [
  24, 42, 68, 52, 85, 62, 34, 74, 92, 58, 40, 78, 88, 48, 30, 66,
  82, 54, 72, 95, 60, 44, 76, 84, 50, 38, 64, 90, 56, 46, 70, 36,
  62, 80, 44, 28,
];

function parseDurationSeconds(duration: string): number {
  const parts = duration.split(':').map((n) => Number(n));
  if (parts.length !== 2 || parts.some((n) => Number.isNaN(n))) return 24;
  return Math.max(1, parts[0] * 60 + parts[1]);
}

function formatSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function DubbingPreview() {
  const [clipId, setClipId] = useState(DUBBING_CLIPS[0].id);
  const [langCode, setLangCode] = useState('es');
  const [preserveTone, setPreserveTone] = useState(true);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const activeClip = DUBBING_CLIPS.find((c) => c.id === clipId) ?? DUBBING_CLIPS[0];
  const activeLang = activeClip.languages[langCode] ?? activeClip.languages.es;
  const languageOptions = Object.values(activeClip.languages);
  const durationSeconds = parseDurationSeconds(activeClip.duration);
  const elapsedSeconds = (progress / 100) * durationSeconds;
  const currentTimeLabel = formatSeconds(elapsedSeconds);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const stepMs = 100;
    const stepPct = (stepMs / (durationSeconds * 1000)) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + stepPct >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + stepPct;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, durationSeconds]);

  const activeSegment =
    activeLang.segments.find(
      (seg) => progress >= seg.startPct && progress < seg.endPct
    ) ?? activeLang.segments[activeLang.segments.length - 1];

  const handleTogglePlay = () => {
    if (progress >= 100) {
      setProgress(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
    stopSpeech();
  };

  const handleSpeakSample = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice('Browser speech preview is not supported on this device.');
      return;
    }
    setSpeechNotice(null);
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(activeSegment.text);
    utterance.lang = activeLang.bcp47;
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeechNotice(`No ${activeLang.label} voice is available in this browser.`);
    };
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleClipChange = (nextId: string) => {
    setClipId(nextId);
    setIsPlaying(false);
    setProgress(0);
    setSpeechNotice(null);
    stopSpeech();
  };

  const handleLangChange = (nextLang: string) => {
    setLangCode(nextLang);
    setSpeechNotice(null);
    stopSpeech();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]">
      {/* Controls column */}
      <div className="lg:col-span-4 p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6 bg-[#FAFAFA]">
        <div>
          <label
            htmlFor="dub-clip-select"
            className="block text-xs font-medium text-[#667085] mb-2"
          >
            Source recording
          </label>
          <select
            id="dub-clip-select"
            value={clipId}
            onChange={(e) => handleClipChange(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base sm:text-sm text-[#0F1419] bg-white border border-[#D0D5DD] rounded-lg"
          >
            {DUBBING_CLIPS.map((clip) => (
              <option key={clip.id} value={clip.id}>
                {clip.title} ({clip.duration})
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-[#667085]">
            {activeClip.speaker} · {activeClip.sourceInfo}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-[#667085] mb-2">
            Target language
          </p>
          <div className="flex flex-wrap gap-1.5">
            {languageOptions.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleLangChange(lang.code)}
                className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  langCode === lang.code
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white text-[#475467] border border-[#E4E7EC] hover:border-[#D0D5DD] hover:text-[#0F1419]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#E4E7EC] space-y-2">
          <label className="flex items-center justify-between gap-4 py-1 text-sm text-[#0F1419] cursor-pointer">
            <span>Preserve speaker timbre</span>
            <input
              type="checkbox"
              checked={preserveTone}
              onChange={(e) => setPreserveTone(e.target.checked)}
              className="w-4 h-4 accent-[#1D4ED8] rounded"
            />
          </label>
          <label className="flex items-center justify-between gap-4 py-1 text-sm text-[#0F1419] cursor-pointer">
            <span>Show synced subtitles</span>
            <input
              type="checkbox"
              checked={showSubtitles}
              onChange={(e) => setShowSubtitles(e.target.checked)}
              className="w-4 h-4 accent-[#1D4ED8] rounded"
            />
          </label>
        </div>
      </div>

      {/* Player & transcript column */}
      <div className="lg:col-span-8 p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-6 sm:gap-8 bg-white">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0F1419]">
                {activeClip.title}
              </h3>
              <p className="text-xs text-[#667085] mt-0.5">
                Output: {activeLang.label} · {preserveTone ? 'Original tone matched' : 'Neutral studio voice'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSpeakSample}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0F1419] bg-[#F2F4F7] hover:bg-[#E4E7EC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  Stop audio
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Read active line
                </>
              )}
            </button>
          </div>

          {speechNotice && (
            <p role="status" className="mb-4 text-xs text-[#667085]">
              {speechNotice}
            </p>
          )}

          {/* Interactive waveform timeline */}
          <div className="py-4 sm:py-5 px-3 sm:px-4 bg-[#FAFAFA] border border-[#E4E7EC] rounded-lg">
            <div
              className="h-16 sm:h-20 flex items-center justify-between gap-0.5 sm:gap-1 cursor-pointer touch-pan-y"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                setProgress(pct);
              }}
              role="slider"
              aria-label="Audio playback progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              aria-valuetext={`${currentTimeLabel} of ${activeClip.duration}`}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') setProgress((p) => Math.min(100, p + 5));
                if (e.key === 'ArrowLeft') setProgress((p) => Math.max(0, p - 5));
              }}
            >
              {WAVEFORM_BARS.map((height, idx) => {
                const barPct = (idx / WAVEFORM_BARS.length) * 100;
                const played = barPct <= progress;
                const scaledHeight = preserveTone ? height : Math.max(24, height * 0.72);
                return (
                  <span
                    key={idx}
                    className={`flex-1 rounded-sm transition-colors duration-150 ${
                      played ? 'bg-[#1D4ED8]' : 'bg-[#D0D5DD]'
                    }`}
                    style={{ height: `${scaledHeight}%` }}
                  />
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      {progress >= 100 ? 'Replay' : 'Play preview'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset playback"
                  className="inline-flex items-center justify-center w-9 h-8 text-[#475467] hover:text-[#0F1419] hover:bg-[#F2F4F7] rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <span className="font-mono text-xs text-[#667085] tabular-nums">
                {currentTimeLabel} / {activeClip.duration}
              </span>
            </div>
          </div>
        </div>

        {/* Synced subtitle segments */}
        {showSubtitles ? (
          <div className="divide-y divide-[#E4E7EC] border-t border-[#E4E7EC]">
            {activeLang.segments.map((seg) => {
              const isCurrent = seg.time === activeSegment.time;
              return (
                <button
                  key={seg.time}
                  type="button"
                  onClick={() => setProgress(seg.startPct + 1)}
                  className={`w-full text-left py-3.5 px-2 flex items-baseline gap-4 transition-colors cursor-pointer ${
                    isCurrent ? 'bg-[#1D4ED8]/[0.04]' : 'hover:bg-[#FAFAFA]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      isCurrent ? 'text-[#1D4ED8] font-medium' : 'text-[#667085]'
                    }`}
                  >
                    {seg.time}
                  </span>
                  <span
                    className={`text-sm leading-relaxed ${
                      isCurrent ? 'text-[#0F1419] font-medium' : 'text-[#475467]'
                    }`}
                  >
                    {seg.text}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-[#667085] pt-4 border-t border-[#E4E7EC]">
            Subtitles are hidden for clean voiceover-only export.
          </p>
        )}
      </div>
    </div>
  );
}
