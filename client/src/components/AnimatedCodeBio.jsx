import React, { useEffect, useState } from 'react';
import { RotateCcw, Terminal } from 'lucide-react';

const PROFILE_CODE_LINES = [
  'const developer = {',
  '  name: "Srajal Soni",',
  '  role: "Product Engineer",',
  '  focus: "Full-Stack Development",',
  '  location: "Jabalpur, India",',
  '  education: "B.Tech CSE",',
  '  institute: "Shri Ram Institute of Technology",',
  '  mainProject: "CampusStay",',
  '  skills: [',
  '    "React.js",',
  '    "JavaScript",',
  '    "Node.js",',
  '    "Express.js",',
  '    "MongoDB",',
  '  ],',
  '};',
];

const FULL_PROFILE_TEXT = PROFILE_CODE_LINES.join('\n');

export default function AnimatedCodeBio() {
  const [charCount, setCharCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCharCount(FULL_PROFILE_TEXT.length);
      setIsDone(true);
      return;
    }

    setCharCount(0);
    setIsDone(false);

    const interval = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= FULL_PROFILE_TEXT.length) {
          clearInterval(interval);
          setIsDone(true);
          return prev;
        }
        return prev + 3;
      });
    }, 22);

    return () => clearInterval(interval);
  }, [cycle]);

  const visibleLines = FULL_PROFILE_TEXT.slice(0, charCount).split('\n');

  return (
    <div
      aria-label="Developer profile code editor panel"
      className="w-full border border-[var(--border-card)] bg-[var(--bg-surface)] transition-colors duration-300 hover:border-[var(--accent)]"
    >
      {/* IDE Window Titlebar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          {/* Subtle minimal window dots */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-inset)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-inset)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)]" />
          </div>

          <div className="flex min-w-0 items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-0.5">
            <Terminal className="h-3 w-3 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span className="font-mono-tech truncate text-[11px] tracking-[0.06em] text-[var(--text-primary)]">
              srajal.profile.js
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--accent)] uppercase">
            {isDone ? 'Ready' : 'Typing'}
          </span>
          <button
            type="button"
            onClick={() => setCycle((c) => c + 1)}
            aria-label="Replay profile code animation"
            title="Replay"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-heading)] focus-visible:text-[var(--accent)] focus-visible:outline-none"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Editor Code Body */}
      <div className="font-mono-tech overflow-x-auto bg-[var(--bg-surface)] px-3 py-4 text-[11px] leading-[1.65] sm:px-4 sm:text-xs">
        {visibleLines.map((line, idx) => (
          <div key={idx} className="flex items-start gap-3 whitespace-pre">
            <span className="w-5 shrink-0 select-none border-r border-[var(--border-subtle)] pr-2.5 text-right text-[10px] text-[var(--text-muted)]">
              {idx + 1}
            </span>
            <code className="text-[var(--text-primary)]">
              {highlightLine(line)}
              {idx === visibleLines.length - 1 && (
                <span
                  aria-hidden="true"
                  className="animate-caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-[2px] bg-[var(--accent)]"
                />
              )}
            </code>
          </div>
        ))}
      </div>

      {/* Editor Status Footer */}
      <div className="font-mono-tech flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3.5 py-1.5 text-[10px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
        <span>JavaScript · UTF-8</span>
        <span>Ln {visibleLines.length}/{PROFILE_CODE_LINES.length}</span>
      </div>
    </div>
  );
}

function highlightLine(line) {
  if (line.startsWith('const ')) {
    const rest = line.slice('const '.length);
    const eqIndex = rest.indexOf(' = ');
    if (eqIndex !== -1) {
      const varName = rest.slice(0, eqIndex);
      const tail = rest.slice(eqIndex);
      return (
        <>
          <span className="text-[var(--text-secondary)]">const </span>
          <span className="font-medium text-[var(--text-heading)]">{varName}</span>
          <span className="text-[var(--text-secondary)]">{tail}</span>
        </>
      );
    }
  }

  const propMatch = line.match(/^(\s*)([a-zA-Z_]+)(:\s*)(.*)$/);
  if (propMatch) {
    const [, indent, key, sep, val] = propMatch;
    return (
      <>
        <span>{indent}</span>
        <span className="text-[var(--accent)]">{key}</span>
        <span className="text-[var(--text-secondary)]">{sep}</span>
        {highlightValue(val)}
      </>
    );
  }

  const stringMatch = line.match(/^(\s*)("[^"]*")(.*)$/);
  if (stringMatch) {
    const [, indent, str, trail] = stringMatch;
    return (
      <>
        <span>{indent}</span>
        <span className="text-[var(--text-primary)]">{str}</span>
        <span className="text-[var(--text-secondary)]">{trail}</span>
      </>
    );
  }

  return <span className="text-[var(--text-secondary)]">{line}</span>;
}

function highlightValue(val) {
  const strMatch = val.match(/^("[^"]*")(.*)$/);
  if (strMatch) {
    const [, str, trail] = strMatch;
    return (
      <>
        <span className="text-[var(--text-heading)]">{str}</span>
        <span className="text-[var(--text-secondary)]">{trail}</span>
      </>
    );
  }
  return <span className="text-[var(--text-secondary)]">{val}</span>;
}
