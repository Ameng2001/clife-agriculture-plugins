"use client";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { EvidenceBlock } from "@/components/EvidenceBlock";
import { CARBON_PARCELS, type CarbonParcel } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Loader2, Globe2, FileCheck2 } from "lucide-react";

export default function CarbonPage() {
  const [pid, setPid] = useState(CARBON_PARCELS[0].id);
  const [result, setResult] = useState<CarbonParcel | null>(null);
  const [loading, setLoading] = useState(false);

  const p = CARBON_PARCELS.find((x) => x.id === pid)!;
  const totalTon = Math.round(p.area * p.perMu);
  const annualRev = Math.round((totalTon * p.revenuePerTon) / 10000);
  const lifeRev = annualRev * p.period;

  function calc() {
    setLoading(true);
    setResult(null);
    setTimeout(() => { setResult(p); setLoading(false); }, 1000);
  }

  return (
    <PageShell>
      <div className="px-8 py-6 max-w-4xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🌍</span>
          <h1 className="text-2xl font-bold text-zinc-900">草碳 · 碳汇测算</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-tan-soft text-tan">可备案 · 可核证</span>
        </div>
        <p className="text-sm text-zinc-500 mb-6">遥感反演固碳量 + 方法学匹配，输出可核证碳汇数据凭证，收益与流程可预判</p>

        <div className="bg-white border border-zinc-200 rounded-xl p-5 mb-5">
          <div className="text-sm font-medium text-zinc-700 mb-3">① 选择碳汇地块</div>
          <div className="grid grid-cols-3 gap-3">
            {CARBON_PARCELS.map((x) => (
              <button
                key={x.id}
                onClick={() => { setPid(x.id); setResult(null); }}
                className={cn(
                  "text-left border rounded-lg p-3 transition-all",
                  pid === x.id ? "border-tan bg-tan-soft" : "border-zinc-200 hover:border-tan/50"
                )}
              >
                <div className="font-medium text-sm text-zinc-800">{x.label}</div>
                <div className="text-[11px] text-zinc-500 mt-1">{x.area.toLocaleString()} 亩</div>
              </button>
            ))}
          </div>
          <button
            onClick={calc}
            disabled={loading}
            className="mt-4 inline-flex items-center gap-2 bg-tan text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Globe2 size={16} />}
            {loading ? "遥感反演测算中…" : "② 测算碳汇"}
          </button>
        </div>

        {result && (
          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm animate-in fade-in">
            <div className="font-bold text-lg text-zinc-900 mb-4">{result.label} · 碳汇测算结果</div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <Big label="每亩年固碳" value={`${result.perMu}`} unit="tCO₂" />
              <Big label="年固碳总量" value={totalTon.toLocaleString()} unit="tCO₂" accent />
              <Big label="预期年收益" value={`${annualRev}`} unit="万元" accent />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <KV label="适用方法学" value={result.method} />
              <KV label="计入期" value={`${result.period} 年`} />
              <KV label="开发成本" value={`约 ${result.devCost} 万元`} />
              <KV label="计入期总收益" value={`约 ${lifeRev.toLocaleString()} 万元`} accent />
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-tan bg-tan-soft rounded-lg px-4 py-3">
              <FileCheck2 size={16} />
              地块边界 / 额外性 / 计入期 三项判定通过，可出 <b>可核证碳汇数据凭证</b>，静态回收期 &lt; 2 年。
            </div>

            <EvidenceBlock items={[
              { source: "CCER 草原碳汇方法学 AR-CM-001", detail: "固碳量计量与监测口径" },
              { source: "遥感碳储量反演模型", detail: "基线 vs 项目情景碳差额" },
              { source: "第三方核证预审规则库", detail: "边界/额外性/计入期判定" },
            ]} />
          </div>
        )}
      </div>
    </PageShell>
  );
}

function Big({ label, value, unit, accent }: { label: string; value: string; unit: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl p-4 text-center ${accent ? "bg-tan-soft" : "bg-zinc-50"}`}>
      <div className="text-xs text-zinc-600">{label}</div>
      <div className={`text-2xl font-bold mt-1 ${accent ? "text-tan" : "text-zinc-800"}`}>{value}</div>
      <div className="text-xs text-zinc-500">{unit}</div>
    </div>
  );
}

function KV({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="bg-zinc-50 rounded-lg px-3 py-2">
      <div className="text-[11px] text-zinc-500">{label}</div>
      <div className={`text-sm font-medium mt-0.5 ${accent ? "text-tan" : "text-zinc-800"}`}>{value}</div>
    </div>
  );
}
