"use client";
import { ShieldCheck } from "lucide-react";

export function TopBar() {
  return (
    <div className="flex items-center gap-3 px-6 py-3 bg-white border-b border-zinc-100 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="flex-1" />
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-soft border border-brand/20">
        <ShieldCheck size={14} className="text-brand" />
        <span className="text-xs font-medium text-brand">来源可查 · 过程可溯 · 结果可验</span>
      </div>
    </div>
  );
}
