import { AGENTS, type AgentId } from "@/lib/agents";
import { cn } from "@/lib/utils";

export function AgentAvatar({ id, size = 36, showName = false }: { id: AgentId; size?: number; showName?: boolean }) {
  const a = AGENTS[id];
  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={cn("inline-flex items-center justify-center rounded-full shrink-0")}
        style={{ width: size, height: size, background: a.bg, fontSize: size * 0.5 }}
        title={`${a.name} · ${a.role}`}
      >
        {a.emoji}
      </span>
      {showName && (
        <span className="text-sm">
          <span className="font-medium" style={{ color: a.color }}>{a.name}</span>
          <span className="text-zinc-400 text-xs ml-1">· {a.role}</span>
        </span>
      )}
    </div>
  );
}
