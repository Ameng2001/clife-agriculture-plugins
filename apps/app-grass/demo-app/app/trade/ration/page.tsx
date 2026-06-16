"use client";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { EvidenceBlock } from "@/components/EvidenceBlock";
import { cn } from "@/lib/utils";

const HERDS = [
  { id: "milk", label: "泌乳奶牛（单产 32kg）", before: 62.4, after: 51.1, ratio: "国产一级苜蓿 6.5kg + 青贮玉米 22kg + 燕麦草 2kg + 精料 9.8kg", note: "料奶比 0.42 → 0.39，进口替代 60%" },
  { id: "beef", label: "育肥肉牛（日增重 1.5kg）", before: 38.2, after: 32.5, ratio: "羊草 4kg + 青贮玉米 16kg + 苜蓿 2kg + 精料 6.2kg", note: "日增重 +11.5%，料肉比改善 8%" },
  { id: "sheep", label: "育肥肉羊（80 只群）", before: 9.6, after: 8.1, ratio: "苜蓿颗粒 0.6kg + 燕麦草 0.8kg + 精料 0.5kg", note: "出栏提前 9 天" },
];

export default function RationPage() {
  const [herdId, setHerdId] = useState("milk");
  const h = HERDS.find((x) => x.id === herdId)!;
  const save = (((h.before - h.after) / h.before) * 100).toFixed(0);

  return (
    <PageShell>
      <div className="px-8 py-6 max-w-3xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🥗</span>
          <h1 className="text-2xl font-bold text-zinc-900">草易 · 智能日粮配方</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-yi-soft text-yi">最小成本线性规划</span>
        </div>
        <p className="text-sm text-zinc-500 mb-6">按牛群结构与在库饲草品质，配科学又省钱的日粮，量化国产替代效益</p>

        <div className="flex gap-2 mb-5 flex-wrap">
          {HERDS.map((x) => (
            <button
              key={x.id}
              onClick={() => setHerdId(x.id)}
              className={cn(
                "text-sm px-3 py-1.5 rounded-full border transition-colors",
                herdId === x.id ? "bg-yi text-white border-yi" : "bg-white text-zinc-600 border-zinc-200 hover:border-yi"
              )}
            >
              {x.label}
            </button>
          ))}
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-6">
          <div className="text-sm font-medium text-zinc-700 mb-2">推荐配方（每头/天）</div>
          <div className="text-sm text-zinc-800 bg-zinc-50 rounded-lg p-3 mb-4">{h.ratio}</div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-zinc-50 rounded-lg p-4 text-center">
              <div className="text-xs text-zinc-500">现行成本</div>
              <div className="text-xl font-bold text-zinc-400 line-through mt-1">¥{h.before}</div>
            </div>
            <div className="bg-yi-soft rounded-lg p-4 text-center">
              <div className="text-xs text-zinc-600">优化后成本</div>
              <div className="text-xl font-bold text-yi mt-1">¥{h.after}</div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-4 text-center">
              <div className="text-xs text-zinc-600">降本</div>
              <div className="text-xl font-bold text-emerald-600 mt-1">↓ {save}%</div>
            </div>
          </div>

          <div className="text-sm text-zinc-600 mt-4">📌 {h.note}</div>

          <EvidenceBlock items={[
            { source: "日粮最小成本线性规划模型", detail: "NRC 营养需要约束 + 蛋白/能量平衡校验" },
            { source: "在库饲草快检结果", detail: "苜蓿 RFV 158 / 青贮干物质 32%" },
          ]} />
        </div>
      </div>
    </PageShell>
  );
}
