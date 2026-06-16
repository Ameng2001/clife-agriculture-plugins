"use client";
import { Sidebar } from "@/components/Sidebar";
import { ChatBox } from "@/components/ChatBox";
import { TopBar } from "@/components/TopBar";
import { useRole } from "@/components/RoleContext";
import Link from "next/link";

const QUICK_BY_ROLE: Record<string, string[]> = {
  herder: ["这片草轻度还是中度退化", "6 月能放多少羊", "这车苜蓿值不值这个价", "怎么申领禁牧休牧补贴"],
  contractor: ["矿山排土场选哪几种乡土草混播", "这套方案造价落在哪个区间", "几月施工成活率最高", "验收看哪几项指标能过"],
  grower: ["今年种苜蓿还是燕麦收益高", "苜蓿一年割几茬、哪天割品质最好", "旱情下怎么浇最省"],
  rancher: ["这批苜蓿评几级、值不值", "按我牛群怎么配最省又达标", "国产替进口能替多少", "今冬要存多少吨干草"],
  regulator: ["近 5 年辖区退化怎么变", "这片该不该禁牧", "载畜量怎么算合规", "适不适合搞碳汇"],
  breeder: ["耐盐碱已审定品种有哪些、性状怎么比", "这两个亲本杂交大概率出什么优势", "怎么关联筛出目标株系"],
  carbon: ["每亩年固碳多少、用什么方法学", "开发这块碳汇流程多久", "光伏廊道选什么草耐遮阴固碳好"],
};

export default function ChatPage({ searchParams }: { searchParams: { q?: string; auto?: string } }) {
  const { role } = useRole();
  const presets = QUICK_BY_ROLE[role] || QUICK_BY_ROLE.regulator;
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <TopBar />
        <header className="border-b border-zinc-100 px-6 py-3 bg-white">
          <div className="flex items-center gap-2">
            <span className="text-lg">💬</span>
            <span className="font-medium text-zinc-800">持续问答</span>
            <span className="text-xs text-zinc-400 ml-2">· 五大智能体自动路由 · 每条回复附数据依据</span>
          </div>
          {!searchParams.q && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {presets.map((q, i) => (
                <Link key={i} href={`/chat?q=${encodeURIComponent(q)}&auto=1`}
                  className="text-xs px-2.5 py-1 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition">
                  {q}
                </Link>
              ))}
            </div>
          )}
        </header>
        <ChatBox initial={searchParams.q} autoSend={searchParams.auto === "1"} />
      </main>
    </div>
  );
}
