"use client";
import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { EvidenceBlock } from "@/components/EvidenceBlock";
import { FORAGE_SAMPLES, type ForageSample } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Loader2, ScanLine } from "lucide-react";

export default function TradePage() {
  const [sampleId, setSampleId] = useState(FORAGE_SAMPLES[1].id);
  const [result, setResult] = useState<ForageSample | null>(null);
  const [scanning, setScanning] = useState(false);

  const sample = FORAGE_SAMPLES.find((s) => s.id === sampleId)!;

  function scan() {
    setScanning(true);
    setResult(null);
    setTimeout(() => { setResult(sample); setScanning(false); }, 1100);
  }

  const metrics = result ? [
    { k: "RFV 相对饲喂价值", v: result.rfv, unit: "", max: 200 },
    { k: "粗蛋白 CP", v: result.cp, unit: "%", max: 25 },
    { k: "中性洗涤纤维 NDF", v: result.ndf, unit: "%", max: 60 },
    { k: "酸性洗涤纤维 ADF", v: result.adf, unit: "%", max: 45 },
    { k: "含水率", v: result.moisture, unit: "%", max: 20 },
  ] : [];

  return (
    <PageShell>
      <div className="px-8 py-6 max-w-4xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🧪</span>
          <h1 className="text-2xl font-bold text-zinc-900">草易 · 草产品 AI 快检定价</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-yi-soft text-yi">1 秒 12 项指标</span>
        </div>
        <p className="text-sm text-zinc-500 mb-6">近红外光谱快检，输出品质指标 + 分级 + 行情定价，让好草卖出好价、国产替代有据可依</p>

        <div className="bg-white border border-zinc-200 rounded-xl p-5 mb-5">
          <div className="text-sm font-medium text-zinc-700 mb-3">① 选择待检样本</div>
          <div className="grid grid-cols-3 gap-3">
            {FORAGE_SAMPLES.map((s) => (
              <button
                key={s.id}
                onClick={() => { setSampleId(s.id); setResult(null); }}
                className={cn(
                  "text-left border rounded-lg p-3 transition-all",
                  sampleId === s.id ? "border-yi bg-yi-soft" : "border-zinc-200 hover:border-yi/50"
                )}
              >
                <div className="font-medium text-sm text-zinc-800">{s.label}</div>
              </button>
            ))}
          </div>
          <button
            onClick={scan}
            disabled={scanning}
            className="mt-4 inline-flex items-center gap-2 bg-yi text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            {scanning ? <Loader2 size={16} className="animate-spin" /> : <ScanLine size={16} />}
            {scanning ? "近红外扫描中…" : "② AI 快检"}
          </button>
        </div>

        {result && (
          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm animate-in fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="font-bold text-lg text-zinc-900">{result.label}</div>
              <span className="text-sm px-3 py-1 rounded-full bg-yi-soft text-yi font-bold">评级 {result.grade}</span>
            </div>

            <div className="space-y-2.5 mb-5">
              {metrics.map((m) => (
                <div key={m.k} className="flex items-center gap-3">
                  <div className="text-sm w-40 text-zinc-600 shrink-0">{m.k}</div>
                  <div className="flex-1 h-2.5 rounded-full bg-zinc-100 overflow-hidden">
                    <div className="h-full rounded-full bg-yi" style={{ width: `${Math.min((m.v / m.max) * 100, 100)}%` }} />
                  </div>
                  <div className="text-sm w-16 text-right font-medium text-zinc-800">{m.v}{m.unit}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-yi-soft rounded-xl p-4 text-center">
                <div className="text-xs text-zinc-600">建议成交价</div>
                <div className="text-2xl font-bold text-yi mt-1">{result.priceLow}–{result.priceHigh}</div>
                <div className="text-xs text-zinc-500">元/吨 · 对标 NY/T 1170</div>
              </div>
              <div className="bg-emerald-50 rounded-xl p-4 text-center">
                <div className="text-xs text-zinc-600">国产替代进口测算</div>
                <div className="text-2xl font-bold text-emerald-600 mt-1">省 ~900</div>
                <div className="text-xs text-zinc-500">元/吨 · 日粮成本降 ~18%</div>
              </div>
            </div>

            <EvidenceBlock items={[
              { source: "近红外品质快检模型 v3", detail: "实验室对照 RFV 误差 < 4%" },
              { source: "NY/T 1170 苜蓿干草分级标准", detail: "RFV/CP/NDF 分级口径" },
              { source: "全国苜蓿行情库", detail: "近 30 日主产区到场价" },
            ]} />

            <div className="mt-4">
              <Link href="/trade/ration" className="text-sm px-4 py-2 rounded-lg bg-yi text-white hover:opacity-90">→ 用这批草配低成本日粮</Link>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}
