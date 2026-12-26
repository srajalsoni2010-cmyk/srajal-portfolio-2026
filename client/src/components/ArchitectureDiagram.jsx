import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';

export default function ArchitectureDiagram({ architecture }) {
  const [selectedId, setSelectedId] = useState(architecture?.nodes?.[0]?.id || null);

  if (!architecture || !architecture.nodes?.length) return null;

  const activeNode =
    architecture.nodes.find((node) => node.id === selectedId) || architecture.nodes[0];

  return (
    <div className="border border-[#F5F2EB]/15 bg-[#0D0D10] p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F2EB]/10 pb-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#C8B89A]" />
          <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[#F5F2EB] uppercase">
            Interactive System Architecture
          </h3>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9A9892] uppercase">
          Select a node to inspect
        </span>
      </div>

      <p className="mb-6 text-sm text-[#9A9892]">{architecture.summary}</p>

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
                    ? 'border-[#C8B89A] bg-[#16161A]'
                    : 'border-[#F5F2EB]/12 bg-[#101013] hover:border-[#F5F2EB]/30'
                }`}
              >
                <span className="font-mono-tech block text-[10px] tracking-[0.14em] text-[#C8B89A] uppercase">
                  {node.layer}
                </span>
                <span className="mt-1.5 block text-sm font-medium text-[#FFFFFF]">
                  {node.title}
                </span>
              </button>
              {index < architecture.nodes.length - 1 && (
                <div className="flex items-center justify-center text-[#6B6964]">
                  <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Detail Panel */}
      <div className="mt-5 border border-[#F5F2EB]/10 bg-[#080809] p-4">
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C8B89A] uppercase">
          Active Layer // {activeNode.layer}
        </span>
        <p className="mt-1 text-sm font-medium text-[#F5F2EB]">{activeNode.title}</p>
        <p className="mt-1 text-sm text-[#9A9892]">{activeNode.detail}</p>
      </div>
    </div>
  );
}
