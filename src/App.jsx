import { useCallback, useEffect, useRef, useState } from 'react';
import { Bot, Code2, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import InteractiveDesigns from './components/InteractiveDesigns';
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

const navigation = [
  ['Work', 'work'],
  ['Interactive Designs', 'designs'],
  ['Lens', 'about'],
  ['Stack', 'skills'],
  ['Experience', 'experience'],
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
  const [isTourPlaying, setIsTourPlaying] = useState(false);
  const [contactPrefill, setContactPrefill] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('saif-theme') ?? 'dark');
  const spotlightRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('saif-theme', theme);
  }, [theme]);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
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

  const navigateTo = useCallback((id, options = {}) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
    if (!options.keepTour) {
      setIsTourPlaying(false);
    }
  }, []);

  // Register WebMCP browser context tools when navigator.modelContext is supported
  useEffect(() => registerWebMcpTools({ navigateTo, setPersona }), [navigateTo]);

  const handleStartTour = useCallback(() => {
    setIsTourPlaying(true);
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className={xrayMode ? 'site-shell is-xray' : 'site-shell'}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="neural-scanlines" aria-hidden="true" />
      <div ref={spotlightRef} className="neural-spotlight" aria-hidden="true" />
      <SceneEnhancement theme={theme} aiActive={aiOpen || isTourPlaying} xrayMode={xrayMode} />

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
            <button
              className={xrayMode ? 'nav-xray-trigger is-active' : 'nav-xray-trigger'}
              type="button"
              onClick={() => setXrayMode((prev) => !prev)}
              aria-pressed={xrayMode}
              title="Toggle live architecture X-Ray overlay"
            >
              <Code2 size={14} aria-hidden="true" />
              <span>X-Ray</span>
            </button>

            <button
              className="nav-ai-trigger"
              type="button"
              onClick={() => setAiOpen(true)}
              aria-label="Open Saif AI assistant"
              title="Ask Saif AI (Ctrl+K)"
            >
              <Bot size={15} aria-hidden="true" />
              <span>AI</span>
            </button>

            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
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
          onSelectPersona={setPersona}
        />
        <Projects persona={persona} />
        <InteractiveDesigns />
        <About />
        <Skills />
        <Experience />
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
