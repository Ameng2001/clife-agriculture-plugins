"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Check } from "lucide-react";
import { useRole } from "./RoleContext";
import { ROLE_LIST, ROLES } from "@/lib/role";
import { cn } from "@/lib/utils";

export function RoleSwitcher({ compact = false }: { compact?: boolean }) {
  const { role, setRole } = useRole();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const cur = ROLES[role];

  function pick(r: typeof role) {
    setRole(r);
    setOpen(false);
    router.push(ROLES[r].homePath);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-2 rounded-full border transition-colors w-full",
          compact ? "px-2 py-1" : "px-3 py-1.5",
          "border-zinc-200 hover:border-brand bg-white"
        )}
      >
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ background: cur.bgColor }}
        >
          {cur.shortName}
        </div>
        {!compact && (
          <div className="text-left flex-1 min-w-0">
            <div className="text-sm font-medium text-zinc-800">{cur.fullName}</div>
            <div className="text-[10px] text-zinc-500 truncate">{cur.org}</div>
          </div>
        )}
        <ChevronDown size={14} className={cn("text-zinc-400 transition-transform shrink-0", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute right-0 bottom-full mb-1 w-72 bg-white border border-zinc-200 rounded-xl shadow-lg overflow-hidden z-50">
          <div className="px-3 py-2 text-xs text-zinc-500 border-b">切换用户视角（七类核心用户 · 演示用）</div>
          {ROLE_LIST.map((r) => (
            <button
              key={r.id}
              onClick={() => pick(r.id)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2.5 hover:bg-zinc-50 text-left",
                role === r.id && "bg-brand-soft"
              )}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm shrink-0"
                style={{ background: r.bgColor }}
              >
                {r.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium text-zinc-800">{r.fullName}</span>
                  <span className="text-[10px] text-zinc-400">{r.label}</span>
                  {role === r.id && <Check size={12} className="text-brand" />}
                </div>
                <div className="text-[10px] text-zinc-500 truncate">{r.description}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
