import React from 'react';
import {
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Webhook,
} from 'lucide-react';

/**
 * Crisp monochrome/champagne technology badges & icons.
 * Uses clean geometric SVGs for recognizable developer technologies without extra icon bloat.
 */
export default function TechIcon({ iconKey, className = 'h-5 w-5 text-[#C8B89A]' }) {
  switch (iconKey) {
    case 'html':
      return <FileCode2 className={className} />;
    case 'css':
      return <Layers className={className} />;
    case 'javascript':
      return (
        <span className="font-mono-tech inline-flex h-5 w-5 items-center justify-center border border-[#C8B89A]/50 text-[10px] font-semibold text-[#C8B89A]">
          JS
        </span>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
          <path d="M6.5 10c1-2.5 2.7-3.8 5.2-3.8 3.2 0 3.7 2.4 5.3 2.8 1.1.3 2-.1 2.8-1-.9 2.5-2.6 3.8-5.1 3.8-3.2 0-3.8-2.4-5.4-2.8-1.1-.3-2 .1-2.8 1Z" />
          <path d="M3.7 16c1-2.5 2.7-3.8 5.2-3.8 3.2 0 3.7 2.4 5.3 2.8 1.1.3 2-.1 2.8-1-.9 2.5-2.6 3.8-5.1 3.8-3.2 0-3.8-2.4-5.4-2.8-1.1-.3-2 .1-2.8 1Z" />
        </svg>
      );
    case 'nodejs':
      return <Server className={className} />;
    case 'express':
      return (
        <span className="font-mono-tech inline-flex h-5 w-5 items-center justify-center border border-[#C8B89A]/50 text-[9px] font-medium text-[#C8B89A]">
          EX
        </span>
      );
    case 'python':
      return <Code2 className={className} />;
    case 'api':
      return <Webhook className={className} />;
    case 'mongodb':
      return <Database className={className} />;
    case 'mysql':
      return (
        <span className="font-mono-tech inline-flex h-5 w-5 items-center justify-center border border-[#C8B89A]/50 text-[9px] font-medium text-[#C8B89A]">
          SQL
        </span>
      );
    case 'git':
      return <GitBranch className={className} />;
    case 'github':
      return <Github className={className} />;
    case 'vscode':
      return <Terminal className={className} />;
    case 'antigravity':
      return <Sparkles className={className} />;
    case 'replit':
      return <Globe className={className} />;
    case 'cursor':
      return <Cpu className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
