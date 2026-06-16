/**
 * 五大智能体矩阵 —— 问草大模型 1.0 的专家智能体群
 * 草育（育种）/ 草修（修复）/ 草易（交易）/ 草机（装备）/ 草碳（碳汇）
 * 每个智能体职能、配色与触发关键词稳定，对应方案第八章「五大智能体矩阵」。
 */
export type AgentId = "yu" | "xiu" | "yi" | "ji" | "tan";

export type Agent = {
  id: AgentId;
  emoji: string;
  name: string;
  fullName: string;
  role: string;
  color: string;
  bg: string;
  motto: string;
  triggers: RegExp;
};

export const AGENTS: Record<AgentId, Agent> = {
  yu: {
    id: "yu",
    emoji: "🌱",
    name: "草育",
    fullName: "问草大模型 · 智能育种智能体",
    role: "育种专家",
    color: "#2E9E83",
    bg: "#E3F4EF",
    motto: "20 万份种质在手，把 8 年的育种路压成 3 年。",
    triggers: /(种质|品种|性状|杂交|选种|育种|审定|耐盐碱|抗病|基因|亲本|GS|株系)/,
  },
  xiu: {
    id: "xiu",
    emoji: "🌾",
    name: "草修",
    fullName: "问草大模型 · 生态修复智能体",
    role: "修复方案师",
    color: "#7A9E3D",
    bg: "#EFF4E0",
    motto: "一地一方，分钟级出可投标的修复方案。",
    triggers: /(修复|退化|载畜|放牧|禁牧|一地一方|盐碱|矿山|沙化|边坡|混播|配比|播量|造价|验收|乡土)/,
  },
  yi: {
    id: "yi",
    emoji: "🧪",
    name: "草易",
    fullName: "问草大模型 · 草产品交易智能体",
    role: "品质与交易官",
    color: "#D49A2E",
    bg: "#FBF1DD",
    motto: "一秒出 12 项指标，让好草卖出好价。",
    triggers: /(快检|检测|评级|定价|行情|价格|日粮|配方|验质|采购|苜蓿|RFV|粗蛋白|交易|库存|储草)/,
  },
  ji: {
    id: "ji",
    emoji: "🚜",
    name: "草机",
    fullName: "问草大模型 · 智能装备智能体",
    role: "作业调度员",
    color: "#3B82C4",
    bg: "#E4EEF8",
    motto: "什么时候割、怎么浇最省，参数我来给。",
    triggers: /(装备|灌溉|水肥|刈割|作业|无人|播种|收获|节水|参数|农机|窗口期)/,
  },
  tan: {
    id: "tan",
    emoji: "🌍",
    name: "草碳",
    fullName: "问草大模型 · 草原碳汇智能体",
    role: "碳汇核算师",
    color: "#1F9E9E",
    bg: "#DEF2F2",
    motto: "每亩固碳几何、用什么方法学，给你可备案的凭证。",
    triggers: /(碳汇|固碳|GEP|方法学|备案|光伏|CCER|碳资产|生态价值|遮阴|核证)/,
  },
};

export const AGENT_IDS: AgentId[] = ["yu", "xiu", "yi", "ji", "tan"];
export const AGENT_LIST: Agent[] = AGENT_IDS.map((id) => AGENTS[id]);

/** 关键词路由：问题 → 最匹配的智能体 */
export function routeAgent(q: string): AgentId {
  for (const id of AGENT_IDS) {
    if (AGENTS[id].triggers.test(q)) return id;
  }
  return "xiu";
}
