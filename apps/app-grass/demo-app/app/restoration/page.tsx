"use client";
import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { EvidenceBlock } from "@/components/EvidenceBlock";
import { SITE_PRESETS, type SitePreset } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Loader2, Wand2 } from "lucide-react";

export default function RestorationPage() {
  const [siteId, setSiteId] = useState(SITE_PRESETS[0].id);
  const [plan, setPlan] = useState<SitePreset | null>(null);
  const [loading, setLoading] = useState(false);

  const site = SITE_PRESETS.find((s) => s.id === siteId)!;

  function generate() {
    setLoading(true);
    setPlan(null);
    setTimeout(() => { setPlan(site); setLoading(false); }, 900);
  }

  return (
    <PageShell>
      <div className="px-8 py-6 max-w-5xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🌾</span>
          <h1 className="text-2xl font-bold text-zinc-900">草修 · 一地一方生成器</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-xiu-soft text-xiu">分钟级出方案</span>
        </div>
        <p className="text-sm text-zinc-500 mb-6">选择立地类型，AI 检索乡土草种库 + 10 万+ 修复案例，生成可投标的修复方案</p>

        {/* 立地选择 */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 mb-5">
          <div className="text-sm font-medium text-zinc-700 mb-3">① 选择立地类型</div>
          <div className="grid grid-cols-2 gap-3">
            {SITE_PRESETS.map((s) => (
              <button
                key={s.id}
                onClick={() => { setSiteId(s.id); setPlan(null); }}
                className={cn(
                  "text-left border rounded-lg p-3 transition-all",
                  siteId === s.id ? "border-xiu bg-xiu-soft" : "border-zinc-200 hover:border-xiu/50"
                )}
              >
                <div className="font-medium text-sm text-zinc-800">{s.label}</div>
                <div className="text-[11px] text-zinc-500 mt-1">pH {s.ph} · 年降水 {s.rainfall}mm</div>
              </button>
            ))}
          </div>
          <button
            onClick={generate}
            disabled={loading}
            className="mt-4 inline-flex items-center gap-2 bg-xiu text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
            {loading ? "正在生成一地一方…" : "② 生成修复方案"}
          </button>
        </div>

        {/* 方案输出 */}
        {plan && (
          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm animate-in fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="font-bold text-lg text-zinc-900">{plan.label} · 修复方案</div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-xiu-soft text-xiu font-medium">预测成活率 {plan.survival}%</span>
            </div>

            <Section title="乡土草混播配比">
              <div className="space-y-2">
                {plan.mix.map((m, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <div className="text-sm w-44 text-zinc-700 shrink-0">{m.variety}</div>
                    <div className="flex-1 h-3 rounded-full bg-zinc-100 overflow-hidden">
                      <div className="h-full rounded-full bg-xiu" style={{ width: `${m.ratio}%` }} />
                    </div>
                    <div className="text-sm w-10 text-right font-medium text-zinc-700">{m.ratio}%</div>
                  </div>
                ))}
              </div>
              <div className="text-[11px] text-zinc-400 mt-2">乡土草种占比 ≥ 70%，符合 GB/T 31755 退化草原修复技术规范</div>
            </Section>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <KV label="播量" value={plan.seedRate} />
              <KV label="最佳施工窗口" value={plan.window} />
              <KV label="造价区间" value={`${plan.costLow}–${plan.costHigh} 元/亩`} accent="#7A9E3D" />
              <KV label="预测成活率" value={`${plan.survival}%`} accent="#7A9E3D" />
            </div>

            <Section title="验收指标" className="mt-4">
              <div className="flex flex-wrap gap-2">
                {plan.acceptance.map((a, j) => (
                  <span key={j} className="text-xs px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-700">✓ {a}</span>
                ))}
              </div>
            </Section>

            <EvidenceBlock items={[
              { source: "蒙草生态修复案例库", detail: "10 万+ 同类立地配比与成活率回归" },
              { source: "乡土草种数据库", detail: "区域适生区 + 混播相容性矩阵" },
              { source: "GB/T 31755 退化草原修复技术规范", detail: "盖度/保存率验收口径" },
            ]} />

            <div className="mt-4 flex gap-2">
              <Link href="/restoration/grazing" className="text-sm px-4 py-2 rounded-lg border border-zinc-200 text-zinc-700 hover:border-xiu">→ 配套载畜量核算</Link>
              <Link href="/chat?q=这套方案造价能再压一点吗&auto=1" className="text-sm px-4 py-2 rounded-lg bg-xiu text-white hover:opacity-90">追问草修智能体</Link>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}

function Section({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="text-sm font-medium text-zinc-700 mb-2">{title}</div>
      {children}
    </div>
  );
}

function KV({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="bg-zinc-50 rounded-lg px-3 py-2">
      <div className="text-[11px] text-zinc-500">{label}</div>
      <div className="text-sm font-medium mt-0.5" style={{ color: accent || "#27272a" }}>{value}</div>
    </div>
  );
}
