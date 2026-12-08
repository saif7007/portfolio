import { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Mic,
  MicOff,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion } from 'framer-motion';

const TOUR_CHAPTERS = [
  {
    id: 'top',
    code: '00',
    label: 'Command Center',
    caption: 'AI telemetry online. Full-stack systems engineered for production reliability.',
    spoken: "Welcome. You are viewing Saif Khan's interactive production portfolio.",
  },
  {
    id: 'about',
    code: '01',
    label: 'Engineering Lens',
    caption: 'Auto-simulating interface, API, and workflow layers engineered at RCS Tech LLP.',
    spoken:
      'Here is how Saif approaches engineering, turning complex workflows into clear interfaces and resilient APIs.',
  },
  {
    id: 'work',
    code: '02',
    label: 'Work & UI Lab',
    caption: 'Watching project reels, live micro-apps, and reusable UI components.',
    spoken:
      "Now exploring Saif's shipped systems, live interactive micro-apps, and reusable UI components.",
  },
  {
    id: 'experience',
    code: '03',
    label: 'Mission Log',
    caption: 'RCS Tech LLP serving DHL and RBL Bank, Aptech Instructor, and Dashamlav operations.',
    spoken:
      'Next is his production track record across RCS Tech, DHL, RBL Bank, Aptech Learning, and Dashamlav.',
  },
  {
    id: 'skills',
    code: '04',
    label: 'Neural Stack',
    caption: 'Interactive capability matrix: React, Next.js, Node.js, MongoDB, SQL, and Three.js.',
    spoken:
      'Here is the full-stack matrix behind these systems, from React and Three.js to Node and MongoDB.',
  },
  {
    id: 'background',
    code: '05',
    label: 'AI Ops Sandbox',
    caption: 'Stress-testing multi-stage AI triage and fault recovery under live load.',
    spoken:
      'In this live sandbox, you can adjust traffic load or inject faults and watch AI guardrails recover smoothly.',
  },
  {
    id: 'contact',
    code: '06',
    label: 'AI Dispatch',
    caption: 'Generate a tailored inquiry or interview brief in one click.',
    spoken:
      'And finally, you can generate an instant project brief or export a tailored resume anytime.',
  },
];

function pickBestAgentVoice(voices) {
  if (!voices || voices.length === 0) return null;

  const englishVoices = voices.filter((v) => /^en[-_]/i.test(v.lang));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  const neerjaExpressive = pool.find(
    (v) => /neerja.*expressive|en-in-neerjaexpressiveneural/i.test(`${v.name} ${v.voiceURI}`),
  );
  if (neerjaExpressive) return neerjaExpressive;

  const neerjaNeural = pool.find(
    (v) =>
      /neerja/i.test(`${v.name} ${v.voiceURI}`) &&
      /(online|natural|neural)/i.test(`${v.name} ${v.voiceURI}`),
  );
  if (neerjaNeural) return neerjaNeural;

  const anyNeerja = pool.find((v) => /neerja/i.test(`${v.name} ${v.voiceURI}`));
  if (anyNeerja) return anyNeerja;

  const indianNeural = pool.find(
    (v) => /^en[-_]in$/i.test(v.lang) && /(online|natural|neural|google)/i.test(v.name),
  );
  if (indianNeural) return indianNeural;

  const anyIndianEnglish = pool.find((v) => /^en[-_]in$/i.test(v.lang));
  if (anyIndianEnglish) return anyIndianEnglish;

  const anyEdgeOnline = pool.find(
    (v) => /microsoft/i.test(v.name) && /(online|natural|neural)/i.test(v.name),
  );
  if (anyEdgeOnline) return anyEdgeOnline;

  const googleVoice = pool.find((v) => /google (us|uk) english/i.test(v.name));
  if (googleVoice) return googleVoice;

  const nonLegacy = pool.find((v) => !/(david|zira|mark)/i.test(v.name));
  return nonLegacy || pool[0];
}

export default function WatchHud({
  activeSection,
  isTourPlaying,
  onToggleTour,
  onNavigate,
  onOpenAi,
  xrayMode,
  onToggleXray,
  onSetTheme,
  onOpenDesigns,
  onOpenBackend,
}) {
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [heardCommand, setHeardCommand] = useState('');
  const recognitionRef = useRef(null);
  const audioRef = useRef(null);

  const currentIndex = Math.max(
    0,
    TOUR_CHAPTERS.findIndex((chapter) => chapter.id === activeSection),
  );
  const currentChapter = TOUR_CHAPTERS[currentIndex];

  const speechAvailable =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;

    const refreshVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const best = pickBestAgentVoice(voices);
      if (best) setSelectedVoice(best);
    };

    refreshVoice();
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoice);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoice);
    };
  }, []);

  // Synchronized Tour & Edge en-IN-NeerjaExpressiveNeural Audio Pacing
  useEffect(() => {
    const stopAudio = () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
    };

    if (!isTourPlaying) {
      stopAudio();
      return undefined;
    }

    let cancelled = false;
    let speakDelayTimer = null;
    let breathTimer = null;
    let safetyTimer = null;

    const advanceToNext = () => {
      if (cancelled) return;
      const nextIndex = (currentIndex + 1) % TOUR_CHAPTERS.length;
      onNavigate(TOUR_CHAPTERS[nextIndex].id, { keepTour: true });
      if (nextIndex === 0) {
        onToggleTour(false);
      }
    };

    if (!voiceEnabled) {
      stopAudio();
      const silentTimer = window.setTimeout(advanceToNext, 6500);
      return () => {
        cancelled = true;
        window.clearTimeout(silentTimer);
      };
    }

    stopAudio();

    const speakWithBrowserFallback = () => {
      if (cancelled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        breathTimer = window.setTimeout(advanceToNext, 4500);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(currentChapter.spoken);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang || 'en-IN';
      } else {
        utterance.lang = 'en-IN';
      }
      utterance.rate = 0.99;
      utterance.pitch = 1.0;
      utterance.onstart = () => {
        if (!cancelled) setIsSpeaking(true);
      };
      utterance.onend = () => {
        if (cancelled) return;
        setIsSpeaking(false);
        if (safetyTimer) window.clearTimeout(safetyTimer);
        breathTimer = window.setTimeout(advanceToNext, 1350);
      };
      utterance.onerror = () => {
        if (cancelled) return;
        setIsSpeaking(false);
        if (safetyTimer) window.clearTimeout(safetyTimer);
        breathTimer = window.setTimeout(advanceToNext, 2200);
      };
      window.speechSynthesis.speak(utterance);
    };

    // Wait briefly for the smooth scroll glide to settle before speaking
    speakDelayTimer = window.setTimeout(() => {
      if (cancelled) return;

      const audioUrl = `${import.meta.env.BASE_URL}audio/tour-${currentChapter.id}.mp3`;
      const audio = new Audio(audioUrl);
      audio.volume = 0.96;
      audioRef.current = audio;

      audio.onplaying = () => {
        if (!cancelled) setIsSpeaking(true);
      };

      audio.onended = () => {
        if (cancelled) return;
        setIsSpeaking(false);
        if (safetyTimer) window.clearTimeout(safetyTimer);
        // Calm pause after speech finishes before gliding to the next chapter
        breathTimer = window.setTimeout(advanceToNext, 1350);
      };

      audio.onerror = () => {
        if (cancelled) return;
        speakWithBrowserFallback();
      };

      audio.play().catch(() => {
        if (!cancelled) speakWithBrowserFallback();
      });

      safetyTimer = window.setTimeout(() => {
        if (!cancelled) {
          setIsSpeaking(false);
          advanceToNext();
        }
      }, 12000);
    }, 480);

    return () => {
      cancelled = true;
      if (speakDelayTimer) window.clearTimeout(speakDelayTimer);
      if (breathTimer) window.clearTimeout(breathTimer);
      if (safetyTimer) window.clearTimeout(safetyTimer);
      stopAudio();
    };
  }, [isTourPlaying, voiceEnabled, currentIndex, currentChapter, selectedVoice, onNavigate, onToggleTour]);

  useEffect(() => () => {
    recognitionRef.current?.stop();
  }, []);

  const executeVoiceCommand = (transcript) => {
    const cmd = transcript.toLowerCase();
    setHeardCommand(`"${transcript}"`);
    window.setTimeout(() => setHeardCommand(''), 3200);

    if (
      cmd.includes('component') ||
      cmd.includes('design') ||
      cmd.includes('hover') ||
      cmd.includes('menu') ||
      cmd.includes('sidebar')
    ) {
      onOpenDesigns?.();
    } else if (cmd.includes('backend') || cmd.includes('rate') || cmd.includes('redis') || cmd.includes('jwt')) {
      onOpenBackend?.();
    } else if (cmd.includes('work') || cmd.includes('project') || cmd.includes('hotel') || cmd.includes('traxx')) {
      onNavigate('work');
    } else if (cmd.includes('lens') || cmd.includes('about')) {
      onNavigate('about');
    } else if (cmd.includes('stack') || cmd.includes('skill')) {
      onNavigate('skills');
    } else if (cmd.includes('experience') || cmd.includes('mission') || cmd.includes('dhl') || cmd.includes('rbl')) {
      onNavigate('experience');
    } else if (cmd.includes('sandbox') || cmd.includes('lab') || cmd.includes('ops')) {
      onNavigate('background');
    } else if (cmd.includes('contact') || cmd.includes('hire')) {
      onNavigate('contact');
    } else if (cmd.includes('top') || cmd.includes('home')) {
      onNavigate('top');
    } else if (cmd.includes('ray') || cmd.includes('blueprint')) {
      onToggleXray();
    } else if (cmd.includes('light')) {
      onSetTheme?.('light');
    } else if (cmd.includes('dark')) {
      onSetTheme?.('dark');
    } else if (cmd.includes('stop') || cmd.includes('pause')) {
      onToggleTour(false);
    } else if (cmd.includes('watch') || cmd.includes('tour') || cmd.includes('play')) {
      onToggleTour(true);
      onNavigate('about', { keepTour: true });
    } else if (cmd.includes('ask') || cmd.includes('assistant') || cmd.includes('ai')) {
      onOpenAi();
    }
  };

  const toggleMic = () => {
    if (!speechAvailable) return;
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRec();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) executeVoiceCommand(transcript);
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);

    recognitionRef.current = rec;
    setIsListening(true);
    rec.start();
  };

  const stepChapter = (delta) => {
    const nextIndex = (currentIndex + delta + TOUR_CHAPTERS.length) % TOUR_CHAPTERS.length;
    onNavigate(TOUR_CHAPTERS[nextIndex].id, { keepTour: isTourPlaying });
  };

  return (
    <div className="watch-hud-wrapper">
      <motion.div
        className="watch-hud"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.35 }}
        role="region"
        aria-label="AI Director Watch Mode controls"
      >
        <div className="watch-hud-controls">
          <button
            type="button"
            className={`hud-play-btn ${isTourPlaying ? 'is-playing' : ''}`}
            onClick={() => onToggleTour(!isTourPlaying)}
            aria-label={isTourPlaying ? 'Pause guided tour' : 'Play guided tour'}
          >
            {isTourPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{isTourPlaying ? 'Watching' : 'Watch Tour'}</span>
          </button>

          <div className="hud-step-buttons">
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => stepChapter(-1)}
              aria-label="Previous chapter"
              title="Previous scene"
            >
              <SkipBack size={14} />
            </button>
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => stepChapter(1)}
              aria-label="Next chapter"
              title="Next scene"
            >
              <SkipForward size={14} />
            </button>
            <button
              type="button"
              className={voiceEnabled ? 'hud-icon-btn is-active' : 'hud-icon-btn'}
              onClick={() => setVoiceEnabled((prev) => !prev)}
              aria-pressed={voiceEnabled}
              aria-label={voiceEnabled ? 'Mute AI voice narration' : 'Enable AI voice narration'}
              title="AI Voice: Edge en-IN-NeerjaExpressiveNeural"
            >
              {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>
            {speechAvailable && (
              <button
                type="button"
                className={isListening ? 'hud-icon-btn is-listening' : 'hud-icon-btn'}
                onClick={toggleMic}
                aria-pressed={isListening}
                aria-label={isListening ? 'Stop voice command' : 'Speak voice command'}
                title='Voice Command (say "Show work", "UI components", "X-Ray")'
              >
                {isListening ? <Mic size={14} /> : <MicOff size={14} />}
              </button>
            )}
          </div>
        </div>

        <div className="watch-hud-caption">
          <div className="hud-equalizer" aria-hidden="true">
            <span className={isSpeaking || isTourPlaying || isListening ? 'eq-bar is-active' : 'eq-bar'} />
            <span className={isSpeaking || isTourPlaying || isListening ? 'eq-bar is-active' : 'eq-bar'} />
            <span className={isSpeaking || isTourPlaying || isListening ? 'eq-bar is-active' : 'eq-bar'} />
          </div>
          <span className="hud-chapter-badge">
            {isListening
              ? 'MIC // LISTENING'
              : isSpeaking
                ? `${currentChapter.code} // NEERJA AI`
                : `${currentChapter.code} // ${currentChapter.label}`}
          </span>
          <span className="hud-caption-text">
            {heardCommand ? `Command: ${heardCommand}` : currentChapter.caption}
          </span>
        </div>

        <div className="watch-hud-right">
          <div className="hud-dots" aria-label="Scene progress">
            {TOUR_CHAPTERS.map((chapter, idx) => (
              <button
                key={chapter.id}
                type="button"
                className={idx === currentIndex ? 'hud-dot is-active' : 'hud-dot'}
                onClick={() => onNavigate(chapter.id, { keepTour: isTourPlaying })}
                aria-label={`Jump to ${chapter.label}`}
                title={chapter.label}
              />
            ))}
          </div>

          <button
            type="button"
            className={xrayMode ? 'hud-icon-btn is-active' : 'hud-icon-btn'}
            onClick={onToggleXray}
            aria-pressed={xrayMode}
            aria-label="Toggle X-Ray Blueprint overlay"
            title="X-Ray Blueprint Mode"
          >
            <Code2 size={14} />
          </button>

          <button type="button" className="hud-ai-btn" onClick={onOpenAi}>
            <Sparkles size={14} aria-hidden="true" />
            <span>Ask AI</span>
            <kbd>⌘K</kbd>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
