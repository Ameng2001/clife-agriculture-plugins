"use client";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { EvidenceBlock } from "@/components/EvidenceBlock";
import { VARIETIES, type Variety } from "@/lib/data";
import { cn } from "@/lib/utils";

const TRAITS: { key: keyof Variety; label: string }[] = [
  { key: "saltTol", label: "耐盐碱" },
  { key: "drought", label: "抗旱" },
  { key: "cold", label: "抗寒" },
  { key: "yield", label: "产量" },
  { key: "protein", label: "粗蛋白" },
  { key: "disease", label: "抗病" },
];

const COLORS = ["#2E9E83", "#D49A2E", "#3B82C4"];

export default function BreedingPage() {
  const [target, setTarget] = useState<keyof Variety>("saltTol");
  const [picked, setPicked] = useState<string[]>([VARIETIES[0].id, VARIETIES[1].id]);

  const sorted = [...VARIETIES].sort((a, b) => (b[target] as number) - (a[target] as number));
  const pickedVarieties = VARIETIES.filter((v) => picked.includes(v.id)).slice(0, 3);

  function toggle(id: string) {
    setPicked((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id].slice(-3));
  }

  return (
    <PageShell>
      <div className="px-8 py-6 max-w-6xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🌱</span>
          <h1 className="text-2xl font-bold text-zinc-900">草育 · 智能选种工作台</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-yu-soft text-yu">20 万份种质 · 60K 基因芯片</span>
        </div>
        <p className="text-sm text-zinc-500 mb-6">按育种目标秒级检索已审定品种，多品种性状雷达对比，辅助杂交组合设计</p>

        {/* 目标性状选择 */}
        <div className="flex items-center gap-2 mb-5 flex-wrap">
          <span className="text-sm text-zinc-500">育种目标：</span>
          {TRAITS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTarget(t.key)}
              className={cn(
                "text-sm px-3 py-1.5 rounded-full border transition-colors",
                target === t.key ? "bg-yu text-white border-yu" : "bg-white text-zinc-600 border-zinc-200 hover:border-yu"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* 排序列表 */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <div className="font-medium text-zinc-800 mb-3">按「{TRAITS.find((t) => t.key === target)?.label}」排序（点击加入对比 ≤3）</div>
            <div className="space-y-2">
              {sorted.map((v, i) => {
                const isPicked = picked.includes(v.id);
                const ci = pickedVarieties.findIndex((p) => p.id === v.id);
                return (
                  <button
                    key={v.id}
                    onClick={() => toggle(v.id)}
                    className={cn(
                      "w-full text-left border rounded-lg p-3 transition-all",
                      isPicked ? "border-yu bg-yu-soft" : "border-zinc-200 hover:border-yu/50"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-zinc-400 w-4">{i + 1}</span>
                        {isPicked && ci >= 0 && <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[ci] }} />}
                        <span className="font-medium text-zinc-800 text-sm">{v.name}</span>
                        <span className="text-[10px] text-zinc-400">{v.species}</span>
                      </div>
                      <span className="text-sm font-bold text-yu">{v[target] as number}</span>
                    </div>
                    <div className="text-[11px] text-zinc-500 mt-1 ml-6">{v.approved} · {v.note}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 雷达对比 */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <div className="font-medium text-zinc-800 mb-3">性状雷达对比</div>
            <Radar varieties={pickedVarieties} />
            <div className="flex flex-wrap gap-3 justify-center mt-3">
              {pickedVarieties.map((v, i) => (
                <div key={v.id} className="flex items-center gap-1.5 text-xs">
                  <span className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-zinc-700">{v.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 杂交推荐 */}
        {pickedVarieties.length >= 2 && (
          <div className="mt-4 border-l-4 border-yu rounded-r-xl bg-white p-5 shadow-sm">
            <div className="font-medium text-zinc-800 mb-1">🧬 杂交组合推荐</div>
            <div className="text-sm text-zinc-700">
              以 <b className="text-yu">{pickedVarieties[0].name}</b> × <b className="text-yu">{pickedVarieties[1].name}</b> 为亲本组合，
              结合 60K 液相基因芯片做基因组选择（GS），预测后代在
              「{TRAITS.find((t) => t.key === target)?.label}」与产量上协同提升，
              育种周期有望由 8–10 年压缩至 <b>3–5 年</b>。
            </div>
            <EvidenceBlock items={[
              { source: "20 万份种质资源库", detail: "亲本性状档案与配合力数据" },
              { source: "紫花苜蓿 60K 液相基因芯片", detail: "基因型-表型关联，预测杂种优势" },
              { source: "全国草品种审定名录", detail: "区域试验产量/抗性数据交叉验证" },
            ]} />
          </div>
        )}
      </div>
    </PageShell>
  );
}

function Radar({ varieties }: { varieties: Variety[] }) {
  const size = 280, cx = size / 2, cy = size / 2, R = 100;
  const axes = TRAITS;
  const n = axes.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i: number, val: number) => {
    const r = (val / 100) * R;
    return [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))];
  };
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[300px] mx-auto">
      {/* 网格 */}
      {[0.25, 0.5, 0.75, 1].map((f, gi) => (
        <polygon
          key={gi}
          points={axes.map((_, i) => {
            const x = cx + R * f * Math.cos(angle(i));
            const y = cy + R * f * Math.sin(angle(i));
            return `${x},${y}`;
          }).join(" ")}
          fill="none" stroke="#e4e4e7" strokeWidth={1}
        />
      ))}
      {/* 轴 + 标签 */}
      {axes.map((a, i) => {
        const x = cx + R * Math.cos(angle(i));
        const y = cy + R * Math.sin(angle(i));
        const lx = cx + (R + 18) * Math.cos(angle(i));
        const ly = cy + (R + 18) * Math.sin(angle(i));
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#e4e4e7" strokeWidth={1} />
            <text x={lx} y={ly} fontSize={10} fill="#71717a" textAnchor="middle" dominantBaseline="middle">{a.label}</text>
          </g>
        );
      })}
      {/* 数据多边形 */}
      {varieties.map((v, vi) => {
        const pts = axes.map((a, i) => point(i, v[a.key] as number).join(",")).join(" ");
        return <polygon key={v.id} points={pts} fill={COLORS[vi]} fillOpacity={0.14} stroke={COLORS[vi]} strokeWidth={2} />;
      })}
    </svg>
  );
}
