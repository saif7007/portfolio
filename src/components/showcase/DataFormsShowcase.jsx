import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, FileUp, Pencil, Plus, RotateCcw, X } from 'lucide-react';
import ComponentCardGrid from './ComponentCardGrid';

function TagInputDemo() {
  const [tags, setTags] = useState(['React', 'Node.js']);
  const [draft, setDraft] = useState('');
  const suggestions = ['Docker', 'Redis', 'GraphQL', 'Three.js'].filter((s) => !tags.includes(s));

  const addTag = (value) => {
    const clean = value.trim();
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setDraft('');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && draft.trim()) {
      event.preventDefault();
      addTag(draft);
    } else if (event.key === 'Backspace' && !draft && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  return (
    <div className="df-stage">
      <div className="tag-input-box">
        {tags.map((tag) => (
          <span className="tag-pill" key={tag}>
            <span>{tag}</span>
            <button
              type="button"
              onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
              aria-label={`Remove ${tag}`}
            >
              <X size={11} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type & Enter..."
          aria-label="Add skill tag"
        />
      </div>

      {suggestions.length > 0 && (
        <div className="tag-suggestions">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              className="tag-suggest-btn"
              onClick={() => addTag(item)}
            >
              <Plus size={11} aria-hidden="true" /> {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function FileDropzoneDemo() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!file || progress >= 100) return undefined;
    const timer = window.setInterval(() => {
      setProgress((prev) => Math.min(100, prev + 20));
    }, 160);
    return () => window.clearInterval(timer);
  }, [file, progress]);

  const startUpload = (name, sizeKb) => {
    setFile({ name, sizeKb });
    setProgress(20);
  };

  const handleFileInput = (event) => {
    const picked = event.target.files?.[0];
    if (picked) {
      startUpload(picked.name, Math.max(1, Math.round(picked.size / 1024)));
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) {
      startUpload(dropped.name, Math.max(1, Math.round(dropped.size / 1024)));
    } else {
      startUpload('architecture-spec.pdf', 248);
    }
  };

  return (
    <div className="df-stage">
      {!file ? (
        <div
          className={dragging ? 'dropzone-box is-dragging' : 'dropzone-box'}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            className="sr-only"
            onChange={handleFileInput}
            aria-label="Choose file to upload"
          />
          <FileUp size={20} aria-hidden="true" />
          <strong>Drop file or choose upload</strong>
          <div className="dropzone-btn-row">
            <button
              type="button"
              className="sandbox-ctrl-btn"
              onClick={() => inputRef.current?.click()}
            >
              Browse File
            </button>
            <button
              type="button"
              className="sandbox-ctrl-btn"
              onClick={() => startUpload('telemetry-report.csv', 184)}
            >
              Simulate Sample
            </button>
          </div>
        </div>
      ) : (
        <div className="dropzone-progress-card">
          <div className="dropzone-file-row">
            <div>
              <strong>{file.name}</strong>
              <span>{file.sizeKb} KB · {progress === 100 ? 'Uploaded' : `${progress}%`}</span>
            </div>
            <button
              type="button"
              className="showcase-icon-btn"
              onClick={() => {
                setFile(null);
                setProgress(0);
              }}
              aria-label="Reset upload"
            >
              <RotateCcw size={13} />
            </button>
          </div>
          <div className="ai-fit-track">
            <div className="ai-fit-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}

function OtpInputDemo() {
  const [digits, setDigits] = useState(['2', '0', '', '']);
  const refs = useRef([]);

  const updateDigit = (idx, value) => {
    const char = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = char;
    setDigits(next);
    if (char && idx < 3) {
      refs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, event) => {
    if (event.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const complete = digits.every((d) => d !== '');

  return (
    <div className="df-stage is-centered">
      <div className="otp-row" role="group" aria-label="4-digit verification code">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => updateDigit(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className={digit ? 'otp-cell is-filled' : 'otp-cell'}
            aria-label={`Digit ${idx + 1}`}
          />
        ))}
      </div>
      <div className="otp-status-row">
        <span className={complete ? 'otp-badge is-ok' : 'otp-badge'}>
          {complete ? (
            <>
              <CheckCircle2 size={12} aria-hidden="true" /> Code Verified ({digits.join('')})
            </>
          ) : (
            'Enter 4 digits to verify'
          )}
        </span>
        <button
          type="button"
          className="sandbox-ctrl-btn"
          onClick={() => {
            setDigits(['', '', '', '']);
            refs.current[0]?.focus();
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

function InlineEditCellDemo() {
  const [value, setValue] = useState('https://api.nexus.dev/v2/ops');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [savedFlash, setSavedFlash] = useState(false);

  const commit = () => {
    if (draft.trim()) setValue(draft.trim());
    setEditing(false);
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1400);
  };

  return (
    <div className="df-stage">
      <span className="demo-badge">CLICK CELL TO EDIT INLINE</span>
      {editing ? (
        <div className="inline-edit-active">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit();
              if (e.key === 'Escape') {
                setDraft(value);
                setEditing(false);
              }
            }}
            autoFocus
            aria-label="Edit endpoint URL"
          />
          <button type="button" className="showcase-icon-btn" onClick={commit} aria-label="Save">
            <Check size={13} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="inline-edit-display"
          onClick={() => {
            setDraft(value);
            setEditing(true);
          }}
        >
          <code>{value}</code>
          <span className="inline-edit-hint">
            {savedFlash ? (
              <>
                <Check size={12} aria-hidden="true" /> Saved
              </>
            ) : (
              <>
                <Pencil size={12} aria-hidden="true" /> Edit
              </>
            )}
          </span>
        </button>
      )}
    </div>
  );
}

const DATA_FORM_VARIANTS = [
  {
    id: 'tag-input',
    title: '01 · Smart Tag & Pill Input',
    tag: 'SaaS Forms',
    Component: TagInputDemo,
    code: `// Press Enter to add pill, Backspace on empty input removes last tag
if (e.key === 'Enter' && draft.trim()) addTag(draft);
if (e.key === 'Backspace' && !draft) setTags((t) => t.slice(0, -1));`,
  },
  {
    id: 'file-dropzone',
    title: '02 · Drag & Drop Upload Zone',
    tag: 'File Handling',
    Component: FileDropzoneDemo,
    code: `<div onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
  <input type="file" onChange={handleFileInput} hidden />
  {progress > 0 && <ProgressBar width={progress} />}
</div>`,
  },
  {
    id: 'otp-input',
    title: '03 · Auto-Focus 4-Digit OTP Input',
    tag: 'Auth Flow',
    Component: OtpInputDemo,
    code: `// Auto-advance focus when a digit is entered; Backspace moves back
if (char && idx < length - 1) refs.current[idx + 1]?.focus();`,
  },
  {
    id: 'inline-edit',
    title: '04 · Inline Click-to-Edit Cell',
    tag: 'Table / Notion UX',
    Component: InlineEditCellDemo,
    code: `// Toggle between display button and focused input with Enter/Esc shortcuts
onKeyDown={(e) => e.key === 'Enter' ? save() : e.key === 'Escape' && cancel()}`,
  },
];

export default function DataFormsShowcase() {
  return <ComponentCardGrid items={DATA_FORM_VARIANTS} variantClass="is-menus" />;
}

