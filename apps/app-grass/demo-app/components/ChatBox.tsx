"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import { AgentAvatar } from "./AgentAvatar";
import { EvidenceBlock, type Evidence } from "./EvidenceBlock";
import { AGENTS, type AgentId } from "@/lib/agents";

type Msg = {
  role: "user" | "ai";
  text: string;
  agent?: AgentId;
  thinking?: string;
  evidence?: Evidence[];
  cards?: any[];
  followups?: string[];
};

export function ChatBox({ initial, autoSend = false }: { initial?: string; autoSend?: boolean }) {
  const [input, setInput] = useState(initial || "");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const sentOnceRef = useRef(false);

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (autoSend && initial && !sentOnceRef.current) {
      sentOnceRef.current = true;
      send(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: text }),
      });
      const ai = await r.json();
      setMessages((m) => [
        ...m,
        { role: "ai", text: ai.content, agent: ai.agent, thinking: ai.thinking, evidence: ai.evidence, cards: ai.cards, followups: ai.followups },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div ref={ref} className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {messages.length === 0 && (
          <div className="text-center text-zinc-400 mt-10 text-sm">
            <Sparkles className="inline-block mb-2" size={28} />
            <div>向草育 / 草修 / 草易 / 草机 / 草碳 五大智能体任意提问</div>
          </div>
        )}
        {messages.map((m, i) => (
          <MessageItem key={i} msg={m} onFollow={(t) => send(t)} />
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-zinc-400 text-sm">
            <span className="w-2 h-2 bg-brand rounded-full animate-pulse" />
            <span>智能体正在分析…</span>
          </div>
        )}
      </div>

      <div className="border-t border-zinc-100 px-6 py-4 bg-white">
        <form
          onSubmit={(e) => { e.preventDefault(); send(input); }}
          className="flex gap-2 items-end"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
            }}
            placeholder="请输入您的问题…（Enter 发送 · Shift+Enter 换行）"
            rows={1}
            className="flex-1 resize-none border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-brand text-white rounded-lg p-2 disabled:opacity-40 hover:bg-brand-deep"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}

function MessageItem({ msg, onFollow }: { msg: Msg; onFollow: (t: string) => void }) {
  if (msg.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="bg-brand text-white rounded-2xl rounded-br-md px-4 py-2.5 text-sm max-w-[80%]">
          {msg.text}
        </div>
      </div>
    );
  }
  const a = msg.agent ? AGENTS[msg.agent] : undefined;
  return (
    <div className="flex gap-3">
      {msg.agent && <AgentAvatar id={msg.agent} size={32} />}
      <div className="flex-1 min-w-0">
        {a && (
          <div className="text-xs mb-1.5">
            <span className="font-medium" style={{ color: a.color }}>{a.name}</span>
            <span className="text-zinc-400 ml-1">· {a.role}</span>
          </div>
        )}
        {msg.thinking && (
          <div className="text-xs text-zinc-400 italic mb-2 px-3 py-1.5 bg-zinc-50 rounded-md">
            💭 {msg.thinking}
          </div>
        )}
        <div className="text-sm text-zinc-800 whitespace-pre-wrap leading-relaxed">{msg.text}</div>
        {msg.cards && msg.cards.length > 0 && <CardsRender cards={msg.cards} />}
        {msg.evidence && <EvidenceBlock items={msg.evidence} />}
        {msg.followups && msg.followups.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {msg.followups.map((f, i) => (
              <button
                key={i}
                onClick={() => onFollow(f)}
                className="text-xs px-2.5 py-1 rounded-full border border-zinc-200 text-zinc-600 hover:bg-brand-soft hover:border-brand hover:text-brand transition-colors"
              >
                {f}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CardsRender({ cards }: { cards: any[] }) {
  return (
    <div className="mt-3 space-y-2">
      {cards.map((c, i) => {
        if (c.type === "mix-plan") {
          const s = c.site;
          return (
            <div key={i} className="border-l-4 border-xiu rounded-r-lg p-4 bg-white shadow-sm">
              <div className="font-bold text-zinc-900 mb-2">{s.label} · 一地一方</div>
              <div className="space-y-1.5">
                {s.mix.map((m: any, j: number) => (
                  <div key={j} className="flex items-center gap-2">
                    <div className="text-xs w-40 text-zinc-700 shrink-0">{m.variety}</div>
                    <div className="flex-1 h-2.5 rounded-full bg-zinc-100 overflow-hidden">
                      <div className="h-full rounded-full bg-xiu" style={{ width: `${m.ratio}%` }} />
                    </div>
                    <div className="text-xs w-9 text-right text-zinc-600">{m.ratio}%</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                <Stat label="播量" value={s.seedRate} />
                <Stat label="施工窗口" value={s.window} />
                <Stat label="造价区间" value={`${s.costLow}–${s.costHigh} 元/亩`} />
                <Stat label="预测成活率" value={`${s.survival}%`} accent="#7A9E3D" />
              </div>
            </div>
          );
        }
        if (c.type === "forage") {
          const s = c.sample;
          const dims = [
            { k: "RFV", v: s.rfv, max: 200 },
            { k: "粗蛋白", v: s.cp, max: 25 },
            { k: "NDF", v: s.ndf, max: 60 },
            { k: "ADF", v: s.adf, max: 45 },
          ];
          return (
            <div key={i} className="border-l-4 border-yi rounded-r-lg p-4 bg-white shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="font-bold text-zinc-900">{s.label}</div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-yi-soft text-yi font-medium">评级 {s.grade}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 mb-3">
                {dims.map((d) => (
                  <div key={d.k} className="text-center">
                    <div className="text-[10px] text-zinc-500">{d.k}</div>
                    <div className="text-sm font-bold text-zinc-800">{d.v}</div>
                  </div>
                ))}
              </div>
              <div className="text-sm font-medium text-yi">建议成交价 {s.priceLow}–{s.priceHigh} 元/吨</div>
            </div>
          );
        }
        if (c.type === "varieties") {
          return (
            <div key={i} className="space-y-2">
              {c.list.map((v: any, j: number) => (
                <div key={j} className="border border-zinc-200 rounded-lg p-3 bg-white hover:border-yu transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-zinc-800">{v.name}</div>
                    <span className="text-[10px] text-zinc-500">{v.approved}</span>
                  </div>
                  <div className="mt-1.5 flex gap-3 text-xs text-zinc-600">
                    <span>耐盐碱 <b className="text-yu">{v.saltTol}</b></span>
                    <span>抗旱 <b>{v.drought}</b></span>
                    <span>产量 <b>{v.yield}</b></span>
                    <span>粗蛋白 <b>{v.protein}</b></span>
                  </div>
                </div>
              ))}
            </div>
          );
        }
        if (c.type === "carbon") {
          const p = c.parcel;
          return (
            <div key={i} className="border-l-4 border-tan rounded-r-lg p-4 bg-white shadow-sm">
              <div className="font-bold text-zinc-900 mb-2">{p.label}</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Stat label="年固碳总量" value={`${c.totalTon.toLocaleString()} tCO₂`} accent="#1F9E9E" />
                <Stat label="预期年收益" value={`${c.annualRev} 万元`} accent="#1F9E9E" />
                <Stat label="方法学" value={p.method} />
                <Stat label="计入期" value={`${p.period} 年`} />
              </div>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="bg-zinc-50 rounded-md px-2.5 py-1.5">
      <div className="text-[10px] text-zinc-500">{label}</div>
      <div className="text-xs font-medium mt-0.5" style={{ color: accent || "#27272a" }}>{value}</div>
    </div>
  );
}
