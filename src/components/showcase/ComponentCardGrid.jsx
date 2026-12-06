import { useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';

export default function ComponentCardGrid({ items, variantClass = '' }) {
  const [openCodeId, setOpenCodeId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const copySnippet = async (id, code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className={`showcase-grid ${variantClass}`.trim()}>
      {items.map(({ id, title, tag, Component, code }) => (
        <article className="bento-card showcase-card" key={id}>
          <div className="showcase-card-head">
            <div>
              <span className="showcase-tag">{tag}</span>
              <h3>{title}</h3>
            </div>
            <div className="showcase-card-actions">
              <button
                type="button"
                className="showcase-icon-btn"
                onClick={() => setOpenCodeId((prev) => (prev === id ? null : id))}
                aria-expanded={openCodeId === id}
                title="Toggle code snippet"
              >
                <Code2 size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="showcase-icon-btn"
                onClick={() => copySnippet(id, code)}
                title="Copy reusable code"
              >
                {copiedId === id ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className={variantClass === 'is-menus' ? 'showcase-stage is-menu-stage' : 'showcase-stage'}>
            <Component />
          </div>

          {openCodeId === id && <pre className="showcase-code-drawer">{code}</pre>}
        </article>
      ))}
    </div>
  );
}
