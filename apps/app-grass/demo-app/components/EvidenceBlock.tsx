"use client";
import { useState } from "react";
import { ChevronDown, FileText, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export type Evidence = { source: string; detail: string };

export function EvidenceBlock({ items, defaultOpen = false }: { items: Evidence[]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-3">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-xs text-brand hover:text-brand-deep"
      >
        <ShieldCheck size={14} />
        数据依据 · 来源可查 ({items.length})
        <ChevronDown size={13} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="evidence-block mt-2">
          {items.map((it, i) => (
            <div key={i} className="flex items-start gap-2 py-1 border-b border-zinc-100 last:border-0">
              <FileText size={13} className="mt-1 text-zinc-400 shrink-0" />
              <div>
                <code className="text-[11px]">{it.source}</code>
                <div className="text-zinc-600 mt-0.5">{it.detail}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
