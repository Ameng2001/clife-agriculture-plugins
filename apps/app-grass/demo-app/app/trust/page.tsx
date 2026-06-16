"use client";
import { PageShell } from "@/components/PageShell";
import { TRUST_LEDGER } from "@/lib/data";
import { AGENTS, type AgentId } from "@/lib/agents";
import { Search, GitBranch, BadgeCheck } from "lucide-react";

const AGENT_BY_NAME: Record<string, AgentId> = { 草育: "yu", 草修: "xiu", 草易: "yi", 草机: "ji", 草碳: "tan" };

export default function TrustPage() {
  return (
    <PageShell>
      <div className="px-8 py-6 max-w-5xl">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">🛡️</span>
          <h1 className="text-2xl font-bold text-zinc-900">信任体系 · 数据溯源凭证</h1>
        </div>
        <p className="text-sm text-zinc-500 mb-6">客户核心诉求的工程化落地：每一次回答都留痕，可查来源、可溯过程、可验结果 + 专家背书</p>

        {/* 三可原则 */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Principle icon={Search} color="#2F8B57" title="来源可查" desc="每条回答附知识库出处、案例编号与标准条款" />
          <Principle icon={GitBranch} color="#1F9E9E" title="过程可溯" desc="检索-推理-计算全链路留痕，可回放可纠偏" />
          <Principle icon={BadgeCheck} color="#7A9E3D" title="结果可验" desc="对照实验/专家复核/第三方核证，误差可量化" />
        </div>

        {/* 凭证流水 */}
        <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-zinc-100 font-medium text-zinc-800 text-sm">近期智能体调用凭证链</div>
          <div className="divide-y divide-zinc-100">
            {TRUST_LEDGER.map((t) => {
              const aid = AGENT_BY_NAME[t.agent];
              const a = AGENTS[aid];
              return (
                <div key={t.id} className="px-5 py-3.5 flex items-start gap-3 hover:bg-zinc-50">
                  <span className="inline-flex items-center justify-center rounded-full w-8 h-8 shrink-0 mt-0.5" style={{ background: a.bg }}>{a.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm" style={{ color: a.color }}>{a.name}</span>
                      <span className="text-sm text-zinc-700 truncate">{t.query}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-0.5 mt-1.5 text-xs text-zinc-500">
                      <div><span className="text-zinc-400">来源：</span>{t.source}</div>
                      <div><span className="text-zinc-400">验证：</span>{t.verify}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <code className="text-[10px] text-zinc-400">{t.id}</code>
                    <div className="text-[10px] text-zinc-400 mt-0.5">{t.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 text-xs text-zinc-400">
          注：所有知识查询必经知识库、写入必经人审（HIL 信任网关），输出可生成符合第三方核证要求的溯源凭证 —— 信任建立后，产品化收入自然翻倍。
        </div>
      </div>
    </PageShell>
  );
}

function Principle({ icon: Icon, color, title, desc }: { icon: any; color: string; title: string; desc: string }) {
  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg" style={{ background: `${color}1a` }}>
          <Icon size={18} style={{ color }} />
        </span>
        <span className="font-bold text-zinc-800">{title}</span>
      </div>
      <div className="text-xs text-zinc-500 leading-relaxed">{desc}</div>
    </div>
  );
}
