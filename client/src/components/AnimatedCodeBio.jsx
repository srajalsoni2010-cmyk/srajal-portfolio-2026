import React, { useEffect, useState } from 'react';
import { RotateCcw, Terminal } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';

/**
 * AnimatedCodeBio
 * Compact animated code snippet at the top of the portfolio introducing
 * Srajal Soni's engineering identity, education, and discipline.
 */
export default function AnimatedCodeBio() {
  const { filename, lines } = portfolioConfig.heroCodeSnippet;
  const fullText = lines.join('\n');

  const [charCount, setCharCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCharCount(fullText.length);
      setIsDone(true);
      return;
    }

    setCharCount(0);
    setIsDone(false);

    const interval = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= fullText.length) {
          clearInterval(interval);
          setIsDone(true);
          return prev;
        }
        return prev + 2;
      });
    }, 26);

    return () => clearInterval(interval);
  }, [fullText, cycle]);

  const visibleText = fullText.slice(0, charCount);
  const visibleLines = visibleText.split('\n');

  return (
    <div className="border border-[#F5F2EB]/12 bg-[#0D0D0F]/95">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-[#F5F2EB]/10 px-3.5 py-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-[#C8B89A]" />
          <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[#9A9892]">
            {filename}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C8B89A]/80 uppercase">
            {isDone ? 'Executed' : 'Running'}
          </span>
          <button
            type="button"
            onClick={() => setCycle((c) => c + 1)}
            aria-label="Replay animated bio code"
            title="Replay snippet"
            className="text-[#9A9892] transition-colors hover:text-[#F5F2EB]"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Animated Code Body */}
      <div className="font-mono-tech overflow-x-auto px-4 py-3 text-[11.5px] leading-6 sm:text-xs">
        {visibleLines.map((line, idx) => (
          <div key={idx} className="flex items-start gap-3 whitespace-pre">
            <span className="w-4 shrink-0 select-none text-right text-[10px] text-[#6B6964]">
              {idx + 1}
            </span>
            <code className="text-[#E6E1D6]">
              {highlightLine(line)}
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

function highlightLine(line) {
  // Subtle monochrome + champagne syntax coloring
  const keyMatch = line.match(/^(\s*)([a-zA-Z_]+)(:)(.*)$/);
  if (keyMatch) {
    const [, indent, key, colon, rest] = keyMatch;
    return (
      <>
        <span>{indent}</span>
        <span className="text-[#C8B89A]">{key}</span>
        <span className="text-[#9A9892]">{colon}</span>
        <span className="text-[#F5F2EB]/90">{rest}</span>
      </>
    );
  }

  if (line.startsWith('const ')) {
    return (
      <>
        <span className="text-[#9A9892]">const </span>
        <span className="text-[#F5F2EB]">developer</span>
        <span className="text-[#9A9892]"> = {'{'}</span>
      </>
    );
  }

  return <span className="text-[#9A9892]">{line}</span>;
}
