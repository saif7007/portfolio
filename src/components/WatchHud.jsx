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
  },
  {
    id: 'work',
    code: '01',
    label: 'Live Work Reel',
    caption: 'Watching auto-playing UI reels and live data-flow architecture across Hotel and TRAXX DHL.',
  },
  {
    id: 'designs',
    code: '02',
    label: 'Interactive Designs',
    caption: 'Reusable Mouse Hover Effects and Side Menu components ready to test and copy.',
  },
  {
    id: 'about',
    code: '03',
    label: 'Engineering Lens',
    caption: 'Auto-simulating interface, API, and workflow layers engineered at RCS Tech LLP.',
  },
  {
    id: 'skills',
    code: '04',
    label: 'Neural Stack',
    caption: 'Interactive capability matrix: React, Next.js, Node.js, MongoDB, SQL, and Three.js.',
  },
  {
    id: 'experience',
    code: '05',
    label: 'Mission Log',
    caption: 'RCS Tech LLP serving DHL and RBL Bank, Aptech Instructor, and Dashamlav operations.',
  },
  {
    id: 'background',
    code: '06',
    label: 'AI Ops Sandbox',
    caption: 'Stress-testing multi-stage AI triage and fault recovery under live load.',
  },
  {
    id: 'contact',
    code: '07',
    label: 'AI Dispatch',
    caption: 'Generate a tailored inquiry or interview brief in one click.',
  },
];

export default function WatchHud({
  activeSection,
  isTourPlaying,
  onToggleTour,
  onNavigate,
  onOpenAi,
  xrayMode,
  onToggleXray,
  onSetTheme,
}) {
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [heardCommand, setHeardCommand] = useState('');
  const recognitionRef = useRef(null);

  const currentIndex = Math.max(
    0,
    TOUR_CHAPTERS.findIndex((chapter) => chapter.id === activeSection),
  );
  const currentChapter = TOUR_CHAPTERS[currentIndex];

  const speechAvailable =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    if (!isTourPlaying) return undefined;

    const timer = window.setInterval(() => {
      const nextIndex = (currentIndex + 1) % TOUR_CHAPTERS.length;
      onNavigate(TOUR_CHAPTERS[nextIndex].id, { keepTour: true });
      if (nextIndex === 0) {
        onToggleTour(false);
      }
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isTourPlaying, currentIndex, onNavigate, onToggleTour]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
    if (!voiceEnabled || !isTourPlaying) {
      window.speechSynthesis.cancel();
      return undefined;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${currentChapter.label}. ${currentChapter.caption}`,
    );
    utterance.rate = 1.04;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);

    return () => window.speechSynthesis.cancel();
  }, [voiceEnabled, isTourPlaying, currentChapter]);

  useEffect(() => () => {
    recognitionRef.current?.stop();
  }, []);

  const executeVoiceCommand = (transcript) => {
    const cmd = transcript.toLowerCase();
    setHeardCommand(`"${transcript}"`);
    window.setTimeout(() => setHeardCommand(''), 3200);

    if (cmd.includes('work') || cmd.includes('project') || cmd.includes('hotel') || cmd.includes('traxx')) {
      onNavigate('work');
    } else if (cmd.includes('design') || cmd.includes('hover') || cmd.includes('menu') || cmd.includes('sidebar')) {
      onNavigate('designs');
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
      onNavigate('work', { keepTour: true });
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
    rec.lang = 'en-US';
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
            title={voiceEnabled ? 'AI Voice Narration On' : 'AI Voice Narration'}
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
              title='Voice Command (say "Show work", "X-Ray", "Contact")'
            >
              {isListening ? <Mic size={14} /> : <MicOff size={14} />}
            </button>
          )}
        </div>
      </div>

      <div className="watch-hud-caption">
        <div className="hud-equalizer" aria-hidden="true">
          <span className={isTourPlaying || isListening ? 'eq-bar is-active' : 'eq-bar'} />
          <span className={isTourPlaying || isListening ? 'eq-bar is-active' : 'eq-bar'} />
          <span className={isTourPlaying || isListening ? 'eq-bar is-active' : 'eq-bar'} />
        </div>
        <span className="hud-chapter-badge">
          {isListening ? 'MIC // LISTENING' : `${currentChapter.code} // ${currentChapter.label}`}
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
