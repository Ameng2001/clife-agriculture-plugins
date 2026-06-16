"use client";
import { PageShell } from "@/components/PageShell";
import { EvidenceBlock } from "@/components/EvidenceBlock";
import { Scissors, Droplets, Sprout, Truck } from "lucide-react";

const CUTS = [
  { n: "首茬", date: "6 月 8 日", stage: "现蕾初期", rfv: 168, note: "品质峰值，优先收" },
  { n: "二茬", date: "7 月 18 日", stage: "现蕾期", rfv: 158, note: "雨季抢晴打捆" },
  { n: "三茬", date: "8 月 26 日", stage: "初花期", rfv: 150, note: "兼顾再生" },
  { n: "四茬", date: "10 月 5 日", stage: "初花前", rfv: 142, note: "霜前留茬越冬" },
];

export default function MachinePage() {
  return (
    <PageShell>
      <div className="px-8 py-6 max-w-4xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🚜</span>
          <h1 className="text-2xl font-bold text-zinc-900">草机 · 智能作业调度</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-ji-soft text-ji">物候 + 墒情 + 天气</span>
        </div>
        <p className="text-sm text-zinc-500 mb-6">苜蓿水肥、刈割、收获参数随墒情与天气滚动更新，可对接智能水肥一体机自动执行</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <Card icon={Scissors} color="#3B82C4" title="刈割排期" lines={["建议全年 4 茬", "首茬现蕾初期（6/8）品质最高", "刈割—摊晒—打捆 48h 内完成"]} />
          <Card icon={Droplets} color="#1F9E9E" title="节水灌溉" lines={["分茬亏缺灌溉策略", "每茬刈后 3 天补灌 25mm", "较常规省水 22%"]} />
          <Card icon={Sprout} color="#2E9E83" title="精准追肥" lines={["每茬后追磷钾各 4kg/亩", "再生草产量 +12%", "随叶面诊断动态调整"]} />
          <Card icon={Truck} color="#7A9E3D" title="装备调度" lines={["避开 6/10 降雨窗口", "打捆机 + 运输车协同排班", "误工率下降 30%"]} />
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-5">
          <div className="font-medium text-zinc-800 mb-3">本季刈割窗口（品质 RFV 预测）</div>
          <div className="grid grid-cols-4 gap-3">
            {CUTS.map((c) => (
              <div key={c.n} className="border border-zinc-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm text-zinc-800">{c.n}</span>
                  <span className="text-xs font-bold text-ji">{c.rfv}</span>
                </div>
                <div className="text-xs text-zinc-500 mt-1">{c.date} · {c.stage}</div>
                <div className="text-[11px] text-zinc-400 mt-1">{c.note}</div>
              </div>
            ))}
          </div>
          <EvidenceBlock items={[
            { source: "苜蓿物候 + 品质模型", detail: "现蕾期刈割 RFV 峰值规律" },
            { source: "土壤墒情时序库 + 天气预报", detail: "亏缺灌溉节水测算" },
          ]} />
        </div>
      </div>
    </PageShell>
  );
}

function Card({ icon: Icon, color, title, lines }: { icon: any; color: string; title: string; lines: string[] }) {
  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={18} style={{ color }} />
        <span className="font-medium text-zinc-800">{title}</span>
      </div>
      <ul className="space-y-1">
        {lines.map((l, i) => (
          <li key={i} className="text-sm text-zinc-600 flex gap-1.5"><span style={{ color }}>·</span>{l}</li>
        ))}
      </ul>
    </div>
  );
}
