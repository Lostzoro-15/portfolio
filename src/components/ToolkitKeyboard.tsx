import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toolkitData } from '../data.js';

function ToolSvgIcon({ id }: { id: string }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path
            d="M12 3c-3.5 0-3.3 1.5-3.3 1.5v1.6h3.4v.5H7.2S4.5 6.3 4.5 9.8s2.4 3.4 2.4 3.4h1.4v-1.7s-.1-2.4 2.3-2.4h3.9s2.2 0 2.2-2.1V4.8S17 3 12 3zm-1.8 1.3a.7.7 0 110 1.4.7.7 0 010-1.4z"
            fill="#6c63ff"
          />
          <path
            d="M12 21c3.5 0 3.3-1.5 3.3-1.5v-1.6h-3.4v-.5h4.9s2.7.3 2.7-3.2-2.4-3.4-2.4-3.4h-1.4v1.7s.1 2.4-2.3 2.4H9.5s-2.2 0-2.2 2.1v2.2S7 21 12 21zm1.8-1.3a.7.7 0 110-1.4.7.7 0 010 1.4z"
            fill="#603cba"
          />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 12h9v4a4.5 4.5 0 01-9 0v-4z" stroke="#6c63ff" />
          <path d="M15 13h2a2 2 0 010 4h-2" stroke="#603cba" />
          <path d="M9 5c1 1.5-1 2.5 0 4M12.5 4.5c1 1.5-1 2.5 0 4" stroke="#6c63ff" strokeLinecap="round" />
          <path d="M5 20h12" stroke="#603cba" strokeLinecap="round" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="#6c63ff" />
          <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" stroke="#6c63ff" />
          <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" stroke="#603cba" />
        </svg>
      );
    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="#603cba" />
          <path d="M4 10h16M4 15h16M10 4v16" stroke="#6c63ff" />
        </svg>
      );
    case 'powerbi':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#a8a2ff" />
          <rect x="10.25" y="9" width="3.5" height="11" rx="1" fill="#6c63ff" />
          <rect x="16.5" y="4" width="3.5" height="16" rx="1" fill="#603cba" />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="#6c63ff" strokeLinejoin="round" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="#603cba" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="6" y="4" width="3" height="7" rx="1" fill="#6c63ff" />
          <rect x="6" y="13" width="3" height="7" rx="1" fill="#603cba" />
          <rect x="11" y="7" width="3" height="10" rx="1" fill="#a8a2ff" />
          <rect x="16" y="4" width="3" height="16" rx="1" fill="#6c63ff" />
        </svg>
      );
    case 'sklearn':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <circle cx="8" cy="14" r="3.5" stroke="#6c63ff" />
          <circle cx="16" cy="9" r="3.5" stroke="#603cba" />
          <path d="M5 19c4-3 10-7 15-12" stroke="#6c63ff" strokeLinecap="round" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#6c63ff" fillOpacity="0.18" stroke="#6c63ff" strokeWidth="1.6" />
          <path d="M13 5.5L8.5 13h3.8L11 18.5 15.8 11h-3.8L13 5.5z" fill="#603cba" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
          <rect x="6" y="9" width="3" height="3" rx="0.6" stroke="#6c63ff" />
          <rect x="10" y="9" width="3" height="3" rx="0.6" stroke="#6c63ff" />
          <rect x="14" y="9" width="3" height="3" rx="0.6" stroke="#6c63ff" />
          <rect x="10" y="5.5" width="3" height="3" rx="0.6" stroke="#603cba" />
          <path d="M4 13.5h15.5c-.5 3.5-3.2 5.5-7.8 5.5-4.8 0-7.7-2.2-7.7-5.5z" stroke="#603cba" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <path d="M6.5 15.5a4 4 0 01-.4-7.9A5.2 5.2 0 0116.2 7a4 4 0 011.3 7.8" stroke="#6c63ff" strokeLinecap="round" />
          <path d="M6 18.2c3.8 2 8.2 2 12 0" stroke="#603cba" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" stroke="#6c63ff" />
          <circle cx="7" cy="18" r="2.2" stroke="#603cba" />
          <circle cx="17" cy="12" r="2.2" stroke="#6c63ff" />
          <path d="M7 8.2v7.6M9 7.5l6 3.5" stroke="#603cba" strokeLinecap="round" />
        </svg>
      );
  }
}

const keycapThemeMap: Record<string, { idle: string; pressed: string; label: string }> = {
  classic: {
    idle: 'border-slate-200 bg-white shadow-[0_6px_0_0_#cbd5e1] hover:border-[#6c63ff]/70 hover:shadow-[0_2px_0_0_#6c63ff] active:shadow-[0_1px_0_0_#603cba] dark:border-slate-700 dark:bg-[#171c28] dark:shadow-[0_6px_0_0_#0f131d] dark:hover:border-[#8e88ff]/70 dark:hover:shadow-[0_2px_0_0_#6c63ff]',
    pressed: 'border-[#6c63ff] bg-violet-50 shadow-[0_2px_0_0_#603cba] dark:border-[#8e88ff] dark:bg-[#262f45] dark:shadow-[0_2px_0_0_#4c3096]',
    label: 'text-slate-800 dark:text-slate-100',
  },
  violet: {
    idle: 'border-[#6c63ff]/35 bg-violet-50/90 shadow-[0_6px_0_0_#a59eff] hover:border-[#603cba] hover:shadow-[0_2px_0_0_#603cba] active:shadow-[0_1px_0_0_#603cba] dark:border-[#6c63ff]/50 dark:bg-[#231f42] dark:shadow-[0_6px_0_0_#130f2b] dark:hover:border-[#8e88ff] dark:hover:shadow-[0_2px_0_0_#6c63ff]',
    pressed: 'border-[#603cba] bg-violet-100 shadow-[0_2px_0_0_#603cba] dark:border-[#a8a2ff] dark:bg-[#2e2859] dark:shadow-[0_2px_0_0_#6c63ff]',
    label: 'text-[#603cba] dark:text-violet-100',
  },
  midnight: {
    idle: 'border-slate-700 bg-slate-900 shadow-[0_6px_0_0_#0f172a] hover:border-[#6c63ff] hover:shadow-[0_2px_0_0_#6c63ff] active:shadow-[0_1px_0_0_#603cba]',
    pressed: 'border-[#6c63ff] bg-slate-800 shadow-[0_2px_0_0_#603cba]',
    label: 'text-slate-100',
  },
};

export default function ToolkitKeyboard() {
  const [muted, setMuted] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [inspectedKey, setInspectedKey] = useState<string | null>(null);
  const [keycapTheme, setKeycapTheme] = useState<string>('classic');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastClickRef = useRef<number>(0);
  const activeTimerRef = useRef<number | null>(null);

  const inspectedTool = toolkitData.keys.find((k) => k.id === inspectedKey) ?? null;

  const ensureAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  useEffect(() => {
    const unlockOnGesture = () => {
      ensureAudioContext();
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      if (activeTimerRef.current !== null) {
        window.clearTimeout(activeTimerRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [ensureAudioContext]);

  const playMechanicalClick = useCallback(
    (forceUnlock = false) => {
      if (muted) return;
      const nowMs = performance.now();
      if (nowMs - lastClickRef.current < 38) return;
      lastClickRef.current = nowMs;

      const ctx = forceUnlock ? ensureAudioContext() : audioCtxRef.current;
      if (!ctx || ctx.state !== 'running') return;

      const now = ctx.currentTime;

      const bufferSize = Math.floor(ctx.sampleRate * 0.018);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(2200, now);
      bandpass.Q.setValueAtTime(1.4, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.18, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

      whiteNoise.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      whiteNoise.start(now);

      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.025);

      oscGain.gain.setValueAtTime(0.12, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.028);
    },
    [ensureAudioContext, muted]
  );

  const handleKeyInteraction = (id: string, isClick: boolean) => {
    setActiveKey(id);
    setInspectedKey(id);
    playMechanicalClick(isClick);
    if (activeTimerRef.current !== null) {
      window.clearTimeout(activeTimerRef.current);
    }
    activeTimerRef.current = window.setTimeout(() => {
      setActiveKey((prev) => (prev === id ? null : prev));
    }, 150);
  };

  const activeThemeClasses = keycapThemeMap[keycapTheme] ?? keycapThemeMap.classic;

  return (
    <section
      id="skills"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-slate-50/75 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#131823]"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left column: text, interactive inspector HUD & controls */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="text-left lg:col-span-5"
          >
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {toolkitData.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {toolkitData.subheading}
            </p>

            {/* nareshkhatri.dev-inspired Live Keycap Spotlight */}
            <div className="glass-card mt-5 min-h-[82px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-colors dark:border-white/[0.08] dark:bg-[#0b0f19]/78">
              {inspectedTool ? (
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#6c63ff] dark:text-[#a8a2ff]">
                      [{inspectedTool.code}]
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {inspectedTool.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {inspectedTool.role}
                  </p>
                </div>
              ) : (
                <p className="flex h-full items-center text-xs text-slate-500 dark:text-slate-400">
                  {toolkitData.inspectorPlaceholder}
                </p>
              )}
            </div>

            {/* Sound toggle + Keycap finish customizer */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  ensureAudioContext();
                  setMuted((prev) => !prev);
                }}
                className="icon-label min-h-[40px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:scale-[1.03] hover:border-[#6c63ff] hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap dark:border-slate-700 dark:bg-[#1d2333] dark:text-slate-100 dark:hover:border-[#8e88ff]"
              >
                {muted ? (
                  <>
                    <VolumeX className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    <span>{toolkitData.soundToggleLabels.unmute}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-[#6c63ff]" aria-hidden="true" />
                    <span>{toolkitData.soundToggleLabels.mute}</span>
                  </>
                )}
              </button>

              <div
                role="group"
                aria-label={toolkitData.themesLabel}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-[#1d2333]"
              >
                {toolkitData.themes.map((t) => {
                  const selected = keycapTheme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setKeycapTheme(t.id);
                        playMechanicalClick(true);
                      }}
                      className={`min-h-[32px] rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        selected
                          ? 'bg-[#6c63ff] text-white'
                          : 'text-slate-600 hover:text-[#603cba] dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {toolkitData.soundHint}
            </p>
          </motion.div>

          {/* Right column: 3D-tilted mechanical keyboard */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="keyboard-perspective lg:col-span-7"
          >
            <div className="keyboard-deck rounded-3xl border border-slate-300/80 bg-slate-200/85 p-4 shadow-[0_24px_40px_-18px_rgba(96,60,186,0.28)] sm:p-6 dark:border-white/[0.08] dark:bg-[#0b0f19]/78 dark:shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)]">
              <div className="grid grid-cols-2 gap-3 min-[420px]:grid-cols-3 sm:grid-cols-4 sm:gap-3.5">
                {toolkitData.keys.map((tool) => {
                  const isPressed = activeKey === tool.id;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onMouseEnter={() => handleKeyInteraction(tool.id, false)}
                      onFocus={() => setInspectedKey(tool.id)}
                      onClick={() => handleKeyInteraction(tool.id, true)}
                      aria-label={tool.label}
                      className={`group relative flex min-h-[82px] flex-col items-center justify-center rounded-xl border px-2 py-3 text-center transition-all duration-100 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] sm:min-h-[88px] ${
                        isPressed
                          ? `translate-y-[4px] ${activeThemeClasses.pressed}`
                          : `hover:translate-y-[4px] active:translate-y-[5px] ${activeThemeClasses.idle}`
                      }`}
                    >
                      <span className="font-mono text-[10px] font-semibold text-slate-400 dark:text-slate-400">
                        {tool.code}
                      </span>
                      <div className="mt-1 transition-transform duration-100 group-hover:scale-105">
                        <ToolSvgIcon id={tool.id} />
                      </div>
                      <span
                        className={`mt-1.5 text-xs font-semibold whitespace-nowrap ${activeThemeClasses.label}`}
                      >
                        {tool.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
