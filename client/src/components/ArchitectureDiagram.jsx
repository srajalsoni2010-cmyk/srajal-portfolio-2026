import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';

export default function ArchitectureDiagram({ architecture }) {
  const [selectedId, setSelectedId] = useState(architecture?.nodes?.[0]?.id || null);

  if (!architecture || !architecture.nodes?.length) return null;

  const activeNode =
    architecture.nodes.find((node) => node.id === selectedId) || architecture.nodes[0];

  return (
    <div className="border border-[var(--border-card)] bg-[var(--bg-surface-2)] p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-heading)] uppercase">
            Interactive System Architecture
          </h3>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
          Select a node to inspect
        </span>
      </div>

      <p className="mb-6 text-sm text-[var(--text-secondary)]">{architecture.summary}</p>

      {/* Node Flow */}
      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {architecture.nodes.map((node, index) => {
          const isSelected = node.id === activeNode.id;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`flex-1 border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface-3)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="font-mono-tech block text-[10px] tracking-[0.14em] text-[var(--accent)] uppercase">
                  {node.layer}
                </span>
                <span className="mt-1.5 block text-sm font-medium text-[var(--text-heading)]">
                  {node.title}
                </span>
              </button>
              {index < architecture.nodes.length - 1 && (
                <div className="flex items-center justify-center text-[var(--text-muted)]">
                  <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" aria-hidden="true" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Detail Panel */}
      <div className="mt-5 border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--accent)] uppercase">
          Active Layer // {activeNode.layer}
        </span>
        <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">{activeNode.title}</p>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeNode.detail}</p>
      </div>
    </div>
  );
}
