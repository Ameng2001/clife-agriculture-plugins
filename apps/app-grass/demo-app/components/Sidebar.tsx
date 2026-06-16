"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Plus, Sprout, Mountain, FlaskConical, Tractor, Globe2,
  LayoutDashboard, ShieldCheck, Leaf,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { RoleSwitcher } from "./RoleSwitcher";

const NAV: { section: string; items: { href: string; label: string; icon: any; color?: string }[] }[] = [
  {
    section: "",
    items: [
      { href: "/chat", label: "新建会话", icon: Plus },
      { href: "/monitor", label: "草原态势看板", icon: LayoutDashboard },
    ],
  },
  {
    section: "五大智能体矩阵",
    items: [
      { href: "/breeding", label: "草育 · 智能选种", icon: Sprout, color: "#2E9E83" },
      { href: "/restoration", label: "草修 · 一地一方", icon: Mountain, color: "#7A9E3D" },
      { href: "/trade", label: "草易 · 快检定价", icon: FlaskConical, color: "#D49A2E" },
      { href: "/machine", label: "草机 · 作业调度", icon: Tractor, color: "#3B82C4" },
      { href: "/carbon", label: "草碳 · 碳汇测算", icon: Globe2, color: "#1F9E9E" },
    ],
  },
  {
    section: "信任体系",
    items: [
      { href: "/trust", label: "数据溯源凭证", icon: ShieldCheck },
    ],
  },
];

const RECENT = [
  { href: "/restoration", label: "矿山排土场一地一方" },
  { href: "/trade", label: "国产苜蓿 AI 快检" },
  { href: "/carbon", label: "5 万亩草原碳汇测算" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-60 shrink-0 border-r border-zinc-100 bg-white h-screen sticky top-0 flex flex-col">
      <div className="px-4 py-4 border-b border-zinc-100">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-md flex items-center justify-center bg-brand text-white">
            <Leaf size={16} />
          </span>
          <span className="font-bold text-lg text-brand">问草大模型</span>
        </Link>
        <div className="mt-1 text-xs text-zinc-400">内蒙古草业集团 · 1.0 首发版</div>
      </div>

      <nav className="px-2 py-3 space-y-3 flex-1 overflow-y-auto">
        {NAV.map((grp, gi) => (
          <div key={gi}>
            {grp.section && (
              <div className="px-3 mb-1 text-[10px] uppercase tracking-wider text-zinc-400">{grp.section}</div>
            )}
            <div className="space-y-0.5">
              {grp.items.map((n) => {
                const Icon = n.icon;
                const active = pathname === n.href || (n.href !== "/chat" && pathname.startsWith(n.href + "/"));
                const primary = n.href === "/chat";
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-md text-sm",
                      primary
                        ? "bg-brand text-white hover:bg-brand-deep"
                        : active
                          ? "bg-brand-soft text-brand font-medium"
                          : "text-zinc-700 hover:bg-zinc-50"
                    )}
                  >
                    <Icon size={16} style={!primary && n.color ? { color: n.color } : undefined} />
                    <span>{n.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        <div>
          <div className="px-3 mb-1 text-[10px] uppercase tracking-wider text-zinc-400">最近</div>
          <div className="space-y-0.5">
            {RECENT.map((r, i) => (
              <Link key={i} href={r.href} className="block px-3 py-1.5 rounded-md text-sm text-zinc-600 hover:bg-zinc-50 truncate">
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="mt-auto px-3 py-3 border-t border-zinc-100">
        <RoleSwitcher />
      </div>
    </aside>
  );
}
