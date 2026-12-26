import React, { useEffect, useState } from 'react';
import { Code2, RotateCcw } from 'lucide-react';

const PROJECT_SNIPPETS = [
  {
    id: 'app',
    label: 'App.jsx',
    path: 'client/src/App.jsx',
    lines: [
      'export default function App() {',
      '  return (',
      '    <div className="relative min-h-screen bg-[#080809] text-[#F5F2EB]">',
      '      <BlueprintBackground />',
      '      <CustomCursor />',
      '      <Navbar />',
      '      <Routes>',
      '        <Route path="/" element={<HomePage />} />',
      '        <Route path="/projects/:slug" element={<ProjectDetailPage />} />',
      '        <Route path="/resume" element={<ResumePage />} />',
      '        <Route path="*" element={<NotFoundPage />} />',
      '      </Routes>',
      '      <Footer />',
      '    </div>',
      '  );',
      '}',
    ],
  },
  {
    id: 'api',
    label: 'contactRoutes.js',
    path: 'server/src/routes/contactRoutes.js',
    lines: [
      "router.post('/', contactRateLimiter, async (req, res) => {",
      '  const validation = validateContactPayload(req.body);',
      '  if (validation.isSpam) {',
      "    return res.status(400).json({ success: false });",
      '  }',
      '  if (!validation.isValid) {',
      '    return res.status(400).json({ fieldErrors: validation.errors });',
      '  }',
      '  const { name, email, subject, message } = validation.data;',
      '  const emailResult = await sendContactEmail({',
      '    name, email, subject, message,',
      '  });',
      '});',
    ],
  },
];

export default function HeroCodeEditor() {
  const [activeTabId, setActiveTabId] = useState(PROJECT_SNIPPETS[0].id);
  const [charCount, setCharCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  const activeSnippet =
    PROJECT_SNIPPETS.find((s) => s.id === activeTabId) || PROJECT_SNIPPETS[0];
  const fullText = activeSnippet.lines.join('\n');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCharCount(fullText.length);
      setIsDone(true);
      return;
    }

    setCharCount(0);
    setIsDone(false);

    const timer = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= fullText.length) {
          clearInterval(timer);
          setIsDone(true);
          return prev;
        }
        return prev + 3;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [fullText, replaySeed]);

  const visibleLines = fullText.slice(0, charCount).split('\n');

  return (
    <div className="w-full border border-[#F5F2EB]/15 bg-[#0C0C0E]/95 transition-colors duration-300 hover:border-[#C8B89A]/35">
      {/* Editor Title & File Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F2EB]/10 bg-[#101013] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <Code2 className="mr-1 h-3.5 w-3.5 shrink-0 text-[#C8B89A]" />
          <div role="tablist" aria-label="Portfolio source code snippets" className="flex flex-wrap gap-1.5">
            {PROJECT_SNIPPETS.map((snippet) => {
              const active = snippet.id === activeSnippet.id;
              return (
                <button
                  key={snippet.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTabId(snippet.id)}
                  className={`font-mono-tech border px-2 py-0.5 text-[10.5px] transition-colors ${
                    active
                      ? 'border-[#C8B89A]/50 bg-[#080809] text-[#F5F2EB]'
                      : 'border-transparent text-[#9A9892] hover:text-[#F5F2EB]'
                  }`}
                >
                  {snippet.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#C8B89A]/85 uppercase">
            {isDone ? 'Ready' : 'Typing'}
          </span>
          <button
            type="button"
            onClick={() => setReplaySeed((s) => s + 1)}
            aria-label="Replay code editor animation"
            title="Replay"
            className="text-[#9A9892] transition-colors hover:text-[#F5F2EB]"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Sub-header File Path */}
      <div className="flex items-center justify-between border-b border-[#F5F2EB]/[0.06] px-3.5 py-1.5">
        <span className="font-mono-tech truncate text-[10px] text-[#6B6964]">
          {activeSnippet.path}
        </span>
        <span className="font-mono-tech shrink-0 text-[10px] text-[#6B6964]">
          UTF-8
        </span>
      </div>

      {/* Code Lines */}
      <div className="font-mono-tech overflow-x-auto px-3.5 py-3.5 text-[11px] leading-[1.65] sm:text-[11.5px]">
        {visibleLines.map((line, idx) => (
          <div key={idx} className="flex items-start gap-3 whitespace-pre">
            <span className="w-4 shrink-0 select-none text-right text-[10px] text-[#6B6964]">
              {idx + 1}
            </span>
            <code className="text-[#E6E1D6]">
              {syntaxHighlight(line)}
              {idx === visibleLines.length - 1 && (
                <span
                  aria-hidden="true"
                  className="animate-caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-[2px] bg-[#C8B89A]"
                />
              )}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}

function syntaxHighlight(line) {
  const tokenRegex =
    /(\b(?:export|default|function|return|const|async|await|if|router)\b|"[^"]*"|'[^']*'|`[^`]*`|<\/?[A-Za-z][A-Za-z0-9]*)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`t-${lastIndex}`} className="text-[#E6E1D6]">
          {line.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    let cls = 'text-[#E6E1D6]';
    if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      cls = 'text-[#C8B89A]';
    } else if (token.startsWith('<')) {
      cls = 'text-[#F5F2EB] font-medium';
    } else if (
      ['export', 'default', 'function', 'return', 'const', 'async', 'await', 'if'].includes(token)
    ) {
      cls = 'text-[#9A9892]';
    } else if (token === 'router') {
      cls = 'text-[#C8B89A]';
    }

    parts.push(
      <span key={`m-${match.index}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(
      <span key={`t-${lastIndex}`} className="text-[#E6E1D6]">
        {line.slice(lastIndex)}
      </span>
    );
  }

  return parts.length > 0 ? parts : line;
}
