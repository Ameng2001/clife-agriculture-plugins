"use client";
import { PageShell } from "@/components/PageShell";
import { MONITOR } from "@/lib/data";
import { TrendingUp, AlertTriangle } from "lucide-react";

export default function MonitorPage() {
  const maxCover = 60;
  return (
    <PageShell>
      <div className="px-8 py-6 max-w-6xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🏛</span>
          <h1 className="text-2xl font-bold text-zinc-900">草原态势监测看板</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-brand-soft text-brand">草修 + 草碳 协同</span>
        </div>
        <p className="text-sm text-zinc-500 mb-6">辖区 {MONITOR.total} 万亩 · 天空地一体化监测 · 数据可下钻、可溯源</p>

        {/* 指标横幅 */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {MONITOR.banner.map((b, i) => (
            <div key={i} className="bg-white border border-zinc-200 rounded-xl p-4">
              <div className="text-xs text-zinc-500">{b.label}</div>
              <div className="text-xl font-bold text-zinc-900 mt-1">{b.value}</div>
              <div className="text-[11px] text-zinc-400 mt-1">{b.note}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* 退化分布 */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <div className="font-medium text-zinc-800 mb-4">退化等级分布</div>
            <div className="flex h-6 rounded-full overflow-hidden mb-4">
              {MONITOR.degradeDist.map((d, i) => (
                <div key={i} style={{ width: `${d.pct}%`, background: d.color }} title={`${d.level} ${d.pct}%`} />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MONITOR.degradeDist.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-sm" style={{ background: d.color }} />
                  <span className="text-zinc-700">{d.level}</span>
                  <span className="text-zinc-400 ml-auto">{d.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* 盖度趋势 */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <div className="flex items-center gap-2 font-medium text-zinc-800 mb-4">
              近 5 年综合植被盖度
              <span className="inline-flex items-center gap-0.5 text-xs text-brand"><TrendingUp size={13} /> +10pct</span>
            </div>
            <div className="flex items-end justify-between h-40 gap-3">
              {MONITOR.trend.map((t, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="text-xs font-medium text-zinc-700">{t.cover}%</div>
                  <div className="w-full rounded-t-md bg-gradient-to-t from-brand to-brand/60" style={{ height: `${(t.cover / maxCover) * 100}%` }} />
                  <div className="text-[11px] text-zinc-400">{t.year}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 预警 */}
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-amber-600 mt-0.5 shrink-0" />
          <div className="text-sm text-amber-800">
            <b>超载预警</b>：实际载畜 71.5 万羊单位，超理论值 13%。建议对 5 个重点旗县启动夏季减畜 + 划区轮牧，
            并对重度退化区 142 万亩实施禁牧。<span className="text-amber-600">结论已生成评审报告，可一键下发。</span>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
