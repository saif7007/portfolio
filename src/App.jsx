import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioLines, Bot, Code2, FileText, Menu, Moon, Palette, Sun, X } from 'lucide-react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Background from './components/Background';
import Contact from './components/Contact';
import SceneEnhancement from './components/SceneEnhancement';
import WatchHud from './components/WatchHud';
import AIConcierge from './components/AIConcierge';
import ResumeModal from './components/ResumeModal';
import { registerWebMcpTools } from './utils/webmcp';
import { applyVibeTheme, VIBES } from './utils/vibes';
import { playSfx } from './utils/sfx';

const SIGNAL_TICKER = [
  'RCS TECH LLP · DELHI',
  'TRAXX GLOBAL LOGISTICS',
  'DHL ASSET TELEMETRY',
  'RBL BANK CLIENT OPS',
  'REACT 19 + THREE.JS',
  'NODE.JS + EXPRESS + MONGODB',
  'WEBMCP AGENT READY',
  '34 INTERACTIVE UI COMPONENTS',
];

const navigation = [
  ['Lens', 'about'],
  ['Work', 'work'],
  ['Experience', 'experience'],
  ['Stack', 'skills'],
  ['AI Lab', 'background'],
  ['Contact', 'contact'],
];

function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [persona, setPersona] = useState('recruiter');
  const [workTab, setWorkTab] = useState('projects');
  const [isTourPlaying, setIsTourPlaying] = useState(false);
  const [contactPrefill, setContactPrefill] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('saif-theme') ?? 'dark');
  const [vibe, setVibe] = useState(() => localStorage.getItem('saif-vibe') ?? 'mint');
  const [vibeOpen, setVibeOpen] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const spotlightRef = useRef(null);
  const glideFrameRef = useRef(null);
  const isGlidingRef = useRef(false);
  const glideTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('saif-theme', theme);
    applyVibeTheme(vibe, theme);
  }, [theme, vibe]);

  useEffect(() => {
    localStorage.setItem('saif-vibe', vibe);
  }, [vibe]);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        if (isGlidingRef.current) return;
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const cancelGlide = () => {
      if (glideFrameRef.current) {
        window.cancelAnimationFrame(glideFrameRef.current);
        glideFrameRef.current = null;
      }
      isGlidingRef.current = false;
    };
    window.addEventListener('wheel', cancelGlide, { passive: true });
    window.addEventListener('touchstart', cancelGlide, { passive: true });
    return () => {
      cancelGlide();
      if (glideTimerRef.current) window.clearTimeout(glideTimerRef.current);
      window.removeEventListener('wheel', cancelGlide);
      window.removeEventListener('touchstart', cancelGlide);
    };
  }, []);

  // Magnetic neural cursor spotlight (updates CSS vars without re-renders)
  useEffect(() => {
    const updateSpotlight = (event) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.setProperty('--mx', `${event.clientX}px`);
      spotlightRef.current.style.setProperty('--my', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', updateSpotlight, { passive: true });
    return () => window.removeEventListener('pointermove', updateSpotlight);
  }, []);

  // Global Cmd/Ctrl+K shortcut to open Saif-AI
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setAiOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const smoothGlideTo = useCallback((id) => {
    const targetEl = document.getElementById(id);
    if (!targetEl) return;

    if (glideFrameRef.current) window.cancelAnimationFrame(glideFrameRef.current);
    if (glideTimerRef.current) window.clearTimeout(glideTimerRef.current);

    setActiveSection(id);
    isGlidingRef.current = true;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetTop = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 12);
    if (prefersReduced) {
      window.scrollTo({ top: targetTop, behavior: 'auto' });
      isGlidingRef.current = false;
      return;
    }

    const startY = window.scrollY;
    const distance = targetTop - startY;
    const duration = Math.min(1250, Math.max(700, Math.abs(distance) * 0.48));
    let startTime = null;

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      const nextY = startY + distance * easeInOutCubic(progress);
      window.scrollTo({ top: nextY, behavior: 'instant' });

      if (progress < 1) {
        glideFrameRef.current = window.requestAnimationFrame(step);
      } else {
        glideFrameRef.current = null;
        glideTimerRef.current = window.setTimeout(() => {
          isGlidingRef.current = false;
        }, 120);
      }
    };

    glideFrameRef.current = window.requestAnimationFrame(step);
  }, []);

  const navigateTo = useCallback((id, options = {}) => {
    smoothGlideTo(id);
    setMenuOpen(false);
    if (!options.keepTour) {
      setIsTourPlaying(false);
    }
  }, [smoothGlideTo]);

  // Register WebMCP browser context tools when navigator.modelContext is supported
  useEffect(() => registerWebMcpTools({ navigateTo, setPersona }), [navigateTo]);

  const handleStartTour = useCallback(() => {
    setIsTourPlaying(true);
    smoothGlideTo('about');
  }, [smoothGlideTo]);

  return (
    <div className={xrayMode ? 'site-shell is-xray' : 'site-shell'}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="neural-scanlines" aria-hidden="true" />
      <div ref={spotlightRef} className="neural-spotlight" aria-hidden="true" />
      <SceneEnhancement
        theme={theme}
        vibe={vibe}
        aiActive={aiOpen || isTourPlaying}
        xrayMode={xrayMode}
      />

      <div className="header-wrapper">
        <header className="site-header">
          <button
            className="wordmark"
            type="button"
            onClick={() => navigateTo('top')}
            aria-label="Back to top"
          >
            <span className="wordmark-mark">SK</span>
            <span>SAIF KHAN</span>
          </button>

          <nav
            id="main-navigation"
            className={menuOpen ? 'main-nav is-open' : 'main-nav'}
            aria-label="Primary navigation"
          >
            {navigation.map(([label, id]) => (
              <button
                className={activeSection === id ? 'nav-link is-active' : 'nav-link'}
                key={id}
                type="button"
                onClick={() => navigateTo(id)}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <div className="vibe-picker-wrap">
              <button
                className={vibeOpen ? 'nav-xray-trigger is-active' : 'nav-xray-trigger'}
                type="button"
                onClick={() => {
                  playSfx('click', sfxEnabled);
                  setVibeOpen((prev) => !prev);
                }}
                aria-expanded={vibeOpen}
                title="Switch Live 3D & UI Color Vibe"
              >
                <Palette size={14} aria-hidden="true" />
                <span>Vibe</span>
              </button>

              {vibeOpen && (
                <div className="vibe-popover" role="menu" aria-label="Choose color vibe">
                  {Object.values(VIBES).map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      className={vibe === v.id ? 'vibe-option is-active' : 'vibe-option'}
                      onClick={() => {
                        playSfx('chime', sfxEnabled);
                        setVibe(v.id);
                        setVibeOpen(false);
                      }}
                    >
                      <span className="vibe-swatch" style={{ background: v.swatch }} aria-hidden="true" />
                      <span>{v.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              className={sfxEnabled ? 'nav-xray-trigger is-active' : 'nav-xray-trigger'}
              type="button"
              onClick={() => {
                const next = !sfxEnabled;
                setSfxEnabled(next);
                playSfx(next ? 'toggle-on' : 'toggle-off', true);
              }}
              aria-pressed={sfxEnabled}
              title={sfxEnabled ? 'Tactile UI Sound FX: ON' : 'Enable Tactile UI Sound FX'}
            >
              <AudioLines size={14} aria-hidden="true" />
              <span>SFX</span>
            </button>

            <button
              className={xrayMode ? 'nav-xray-trigger is-active' : 'nav-xray-trigger'}
              type="button"
              onClick={() => {
                const next = !xrayMode;
                playSfx(next ? 'toggle-on' : 'toggle-off', sfxEnabled);
                setXrayMode(next);
              }}
              aria-pressed={xrayMode}
              title="Toggle live architecture X-Ray overlay"
            >
              <Code2 size={14} aria-hidden="true" />
              <span>X-Ray</span>
            </button>

            <button
              className="nav-ai-trigger"
              type="button"
              onClick={() => {
                playSfx('chime', sfxEnabled);
                setAiOpen(true);
              }}
              aria-label="Open Saif AI assistant"
              title="Ask Saif AI (Ctrl+K)"
            >
              <Bot size={15} aria-hidden="true" />
              <span>AI</span>
            </button>

            <button
              className="theme-toggle"
              type="button"
              onClick={() => {
                playSfx('click', sfxEnabled);
                setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
              }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            <button
              className="nav-resume"
              type="button"
              onClick={() => setResumeOpen(true)}
            >
              <FileText size={14} aria-hidden="true" /> CV / PDF
            </button>

            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              <span className="sr-only">{menuOpen ? 'Close' : 'Open'} navigation</span>
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </header>
      </div>

      <main>
        <Hero
          onExplore={() => navigateTo('work')}
          onStartTour={handleStartTour}
          onOpenAi={() => setAiOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          persona={persona}
          onSelectPersona={(nextPersona) => {
            playSfx('click', sfxEnabled);
            setPersona(nextPersona);
          }}
        />
        <div className="signal-marquee" aria-hidden="true">
          <div className="signal-marquee-track">
            {[...SIGNAL_TICKER, ...SIGNAL_TICKER].map((item, idx) => (
              <span className="signal-marquee-item" key={`${item}-${idx}`}>
                <span className="marquee-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <About />
        <Projects
          persona={persona}
          workTab={workTab}
          onChangeWorkTab={setWorkTab}
        />
        <Experience />
        <Skills />
        <Background />
        <Contact prefill={contactPrefill} />
      </main>

      <WatchHud
        activeSection={activeSection}
        isTourPlaying={isTourPlaying}
        onToggleTour={setIsTourPlaying}
        onNavigate={navigateTo}
        onOpenAi={() => setAiOpen(true)}
        xrayMode={xrayMode}
        onToggleXray={() => setXrayMode((prev) => !prev)}
        onSetTheme={setTheme}
        onOpenDesigns={() => {
          setWorkTab('designs');
          navigateTo('work');
        }}
        onOpenBackend={() => {
          setWorkTab('backend');
          navigateTo('work');
        }}
      />

      <AIConcierge
        isOpen={aiOpen}
        onClose={() => setAiOpen(false)}
        onNavigate={navigateTo}
        onStartTour={handleStartTour}
        onPrefillContact={(preset) => setContactPrefill({ ...preset, _ts: Date.now() })}
        onSetPersona={setPersona}
        onOpenResume={() => {
          setAiOpen(false);
          setResumeOpen(true);
        }}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        initialFocus={persona === 'architect' ? 'enterprise' : persona === 'client' ? 'frontend' : 'general'}
      />
    </div>
  );
}

export default App;
