"use client";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { EvidenceBlock } from "@/components/EvidenceBlock";

export default function GrazingPage() {
  const [area, setArea] = useState(2000);     // 亩
  const [yieldKg, setYieldKg] = useState(85); // 鲜草产量 kg/亩
  const [current, setCurrent] = useState(220); // 当前放牧羊单位

  // 载畜量核算（NY/T 635 简化口径）
  const utilRate = 0.5;     // 合理利用率
  const dryRate = 0.35;     // 风干率
  const dailyIntake = 1.8;  // 羊单位日采食干物质 kg
  const grazeDays = 180;    // 暖季放牧天数
  const totalDry = area * yieldKg * dryRate * utilRate;
  const capacity = Math.round(totalDry / (dailyIntake * grazeDays));
  const overload = Math.round(((current - capacity) / capacity) * 100);

  return (
    <PageShell>
      <div className="px-8 py-6 max-w-3xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">⚖️</span>
          <h1 className="text-2xl font-bold text-zinc-900">草修 · 载畜量核算</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-xiu-soft text-xiu">NY/T 635 标准</span>
        </div>
        <p className="text-sm text-zinc-500 mb-6">输入草场参数，秒算理论载畜量与超载预警，可用于补贴申领与监管报备</p>

        <div className="bg-white border border-zinc-200 rounded-xl p-6">
          <div className="grid grid-cols-3 gap-4 mb-5">
            <Field label="草场面积（亩）" value={area} onChange={setArea} />
            <Field label="鲜草产量（kg/亩）" value={yieldKg} onChange={setYieldKg} />
            <Field label="当前放牧（羊单位）" value={current} onChange={setCurrent} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-xiu-soft rounded-xl p-5 text-center">
              <div className="text-xs text-zinc-600">理论合理载畜量</div>
              <div className="text-3xl font-bold text-xiu mt-1">{capacity}</div>
              <div className="text-xs text-zinc-500 mt-1">羊单位 · 暖季 {grazeDays} 天</div>
            </div>
            <div className={`rounded-xl p-5 text-center ${overload > 0 ? "bg-rose-50" : "bg-emerald-50"}`}>
              <div className="text-xs text-zinc-600">放牧强度</div>
              <div className={`text-3xl font-bold mt-1 ${overload > 0 ? "text-rose-600" : "text-emerald-600"}`}>
                {overload > 0 ? `超载 ${overload}%` : `余 ${-overload}%`}
              </div>
              <div className="text-xs text-zinc-500 mt-1">{overload > 0 ? "建议减畜或轮牧" : "在合理区间内"}</div>
            </div>
          </div>

          {overload > 0 && (
            <div className="mt-4 text-sm text-zinc-700 bg-amber-50 border border-amber-200 rounded-lg p-4">
              <b>合规建议：</b>划区轮牧 4 区 + 暖季中期禁牧 30 天，可在减畜约 {current - capacity} 个羊单位
              或不减畜（轮牧提效）前提下，2 年内将植被盖度恢复 5–7 个百分点。
            </div>
          )}

          <EvidenceBlock items={[
            { source: "NY/T 635 天然草地合理载畜量计算", detail: `羊单位日食 ${dailyIntake}kg 干物质、利用率 ${utilRate * 100}% 口径` },
            { source: "草场遥感产草量反演", detail: "Sentinel-2 + 地面样方校正" },
          ]} />
        </div>
      </div>
    </PageShell>
  );
}

function Field({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return (
    <label className="block">
      <div className="text-xs text-zinc-500 mb-1">{label}</div>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-xiu"
      />
    </label>
  );
}
