import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { AGENT_LIST } from "@/lib/agents";
import { Sprout, Mountain, FlaskConical, Globe2 } from "lucide-react";

const PRESETS = [
  { label: "🌾 矿山排土场一地一方", href: "/restoration", icon: Mountain },
  { label: "🧪 苜蓿 AI 快检定价", href: "/trade", icon: FlaskConical },
  { label: "🌍 5 万亩草原碳汇测算", href: "/carbon", icon: Globe2 },
  { label: "🌱 耐盐碱品种智能选种", href: "/breeding", icon: Sprout },
];

const QUICK = [
  "锡盟一处矿山排土场怎么修复",
  "这车国产苜蓿值不值这个价",
  "耐盐碱的苜蓿有哪些已审定品种",
  "5 万亩退化草原能开发多少碳汇",
  "苜蓿一年割几茬、哪天割品质最好",
];

export default function Home() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 min-h-screen hero-gradient flex flex-col items-center justify-center px-6 relative">
        <div className="text-center max-w-2xl w-full">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-brand/20 text-xs text-brand mb-4">
            🇨🇳 国内首个草业垂类大模型
          </div>
          <h1 className="text-5xl font-bold text-zinc-900 mb-3 tracking-tight">
            一问得方案，<span className="text-brand">一问选草种</span>
          </h1>
          <div className="text-zinc-500 text-sm mb-8">
            20 万份种质 · 10 万+ 修复案例 · 500+ 标准 · 五大智能体协同 · 来源可查·过程可溯·结果可验
          </div>

          <Link href="/chat" className="block">
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-brand transition-all cursor-text">
              <div className="text-zinc-400 text-sm text-left">向草育 / 草修 / 草易 / 草机 / 草碳 提问…</div>
            </div>
          </Link>

          <div className="grid grid-cols-2 gap-3 mt-5">
            {PRESETS.map((p, i) => (
              <Link
                key={i}
                href={p.href}
                className="border border-zinc-200 rounded-xl px-4 py-3.5 bg-white hover:border-brand hover:bg-brand-soft transition-all text-sm font-medium text-zinc-700 text-left"
              >
                {p.label}
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {QUICK.map((q, i) => (
              <Link
                key={i}
                href={`/chat?q=${encodeURIComponent(q)}&auto=1`}
                className="text-xs px-3 py-1.5 rounded-full border border-zinc-200 text-zinc-600 hover:bg-white hover:border-brand hover:text-brand"
              >
                {q}
              </Link>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <div className="flex items-center gap-3 bg-white/80 backdrop-blur border border-zinc-200 rounded-full px-5 py-2.5">
            <span className="text-xs text-zinc-500 mr-1">五大智能体矩阵</span>
            {AGENT_LIST.map((a) => (
              <div key={a.id} title={`${a.name} · ${a.role} —— ${a.motto}`} className="flex items-center gap-1 hover:scale-110 transition-transform">
                <span className="inline-flex items-center justify-center rounded-full w-7 h-7" style={{ background: a.bg }}>
                  {a.emoji}
                </span>
                <span className="text-xs font-medium" style={{ color: a.color }}>{a.name}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
