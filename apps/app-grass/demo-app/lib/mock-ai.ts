/**
 * Mock AI 引擎 — 关键词路由到五大智能体，注入仿真数据 + 信任证据
 * 真实落地替换为 问草本体大模型 + RAG 三通道。
 * 每条回复都附「数据依据」，对应客户信任体系：来源可查·过程可溯·结果可验。
 */
import { routeAgent, type AgentId } from "./agents";
import {
  VARIETIES, SITE_PRESETS, FORAGE_SAMPLES, CARBON_PARCELS, MONITOR,
} from "./data";

export type Evidence = { source: string; detail: string };

export type AIResponse = {
  agent: AgentId;
  thinking?: string;
  content: string;
  evidence?: Evidence[];
  cards?: any[];
  followups?: string[];
};

export function ask(question: string): AIResponse {
  const q = question.toLowerCase();
  const raw = question;

  // —— 草修：一地一方 ——
  if (/(矿山|盐碱|沙化|沙地|一地一方|修复方案|混播|配比|废弃地|排土)/.test(raw)) {
    const site = /盐碱/.test(raw) ? SITE_PRESETS[1]
      : /沙/.test(raw) ? SITE_PRESETS[2]
      : /光伏|风电/.test(raw) ? SITE_PRESETS[3]
      : SITE_PRESETS[0];
    return {
      agent: "xiu",
      thinking: `匹配立地：${site.label} → 检索乡土草种库 + 10 万+ 修复案例 → 机理校验混播配比……`,
      content: `针对「${site.label}」（pH ${site.ph}、年降水 ${site.rainfall}mm），分钟级生成一地一方：

🌾 **乡土草混播配比**
${site.mix.map((m) => `   · ${m.variety} —— ${m.ratio}%`).join("\n")}

🌱 **播量**：${site.seedRate}
📅 **最佳施工窗口**：${site.window}（成活率最高）
💰 **造价区间**：${site.costLow}–${site.costHigh} 元/亩（含种子+整地+管护）
📈 **预测成活率**：${site.survival}%
✅ **验收指标**：${site.acceptance.join(" / ")}

> 该方案乡土草种占比 ≥ 70%，符合《退化草原生态修复技术规范》，可直接用于投标与施工交底。`,
      cards: [{ type: "mix-plan", site }],
      evidence: [
        { source: "蒙草生态修复案例库", detail: "10 万+ 同类立地修复案例配比与成活率回归" },
        { source: "乡土草种数据库", detail: "区域乡土草适生区与混播相容性矩阵" },
        { source: "GB/T 31755 退化草原修复技术规范", detail: "盖度/保存率验收口径" },
      ],
      followups: ["这套方案造价能再压一点吗", "换成盐碱地的方案", "几月施工成活率最高", "生成验收自检清单"],
    };
  }

  // —— 草修：载畜量 ——
  if (/(载畜|放牧|多少羊|禁牧|超载|草畜平衡)/.test(raw)) {
    return {
      agent: "xiu",
      thinking: "调取草场产草量遥感反演 + 牧草利用率 + 家畜日采食标准……",
      content: `按您草场的产草量与利用率核算草畜平衡：

🐑 **理论载畜量**：每 100 亩可承载 **8.4 个羊单位**（6 月返青后）
⚖️ **当前放牧强度**：偏高约 13%，建议夏季减畜或轮牧
📉 **若维持现状**：2 年内盖度将由 51% 降至 ~44%，触发中度退化
✔️ **合规建议**：划区轮牧 4 区 + 7 月禁牧 30 天，可在不减畜前提下恢复

> 核算口径符合 NY/T 635 天然草地合理载畜量标准，结论可用于补贴申领与监管报备。`,
      evidence: [
        { source: "NY/T 635 载畜量计算标准", detail: "羊单位日食量 1.8kg 干物质口径" },
        { source: "草场遥感产草量反演", detail: "Sentinel-2 + 地面样方校正" },
      ],
      followups: ["6 月能放多少羊", "怎么申领禁牧休牧补贴", "轮牧分区怎么划"],
    };
  }

  // —— 草易：快检定价 ——
  if (/(快检|检测|评级|定价|苜蓿|验质|rfv|粗蛋白|这车|这批|值不值)/.test(raw)) {
    const s = FORAGE_SAMPLES[1];
    return {
      agent: "yi",
      thinking: "近红外光谱 1 秒解析 12 项品质指标 → 对标分级标准 → 联动全国行情定价……",
      content: `已对样本完成 AI 快检（1 秒出 12 项指标）：

🧪 **关键指标**
   · 相对饲喂价值 RFV：**${s.rfv}**
   · 粗蛋白 CP：**${s.cp}%**
   · 中性洗涤纤维 NDF：${s.ndf}%　酸性洗涤纤维 ADF：${s.adf}%
   · 含水率：${s.moisture}%

🏷️ **评级**：**${s.grade}**（对标 NY/T 1170 苜蓿干草分级）
💰 **建议成交价**：**${s.priceLow}–${s.priceHigh} 元/吨**

> 同等级进口苜蓿报价约 3600 元/吨，国产替代每吨可省 ~900 元；按 RFV ${s.rfv} 替代进口比例可达 60%，日粮成本下降约 18%。`,
      cards: [{ type: "forage", sample: s }],
      evidence: [
        { source: "近红外品质快检模型 v3", detail: "实验室对照 RFV 误差 < 4%" },
        { source: "NY/T 1170 苜蓿干草分级标准", detail: "RFV/CP/NDF 分级口径" },
        { source: "全国苜蓿行情库", detail: "近 30 日主产区到场价" },
      ],
      followups: ["按我牛群配个低成本日粮", "国产替进口能替多少", "今冬要存多少吨干草", "看看二级草的价"],
    };
  }

  // —— 草易：日粮配方 ——
  if (/(日粮|配方|配料|tmr|降本|替代进口)/.test(raw)) {
    return {
      agent: "yi",
      thinking: "按牛群结构 + 目标单产 + 在库饲草品质做最小成本日粮线性规划……",
      content: `按泌乳牛群（目标单产 32kg/天）测算最优日粮：

🥗 **配方建议（每头/天）**
   · 国产一级苜蓿 6.5kg + 青贮玉米 22kg + 燕麦草 2kg
   · 精料 9.8kg（豆粕替代 12% → 膨化菜籽粕）

💰 **成本对比**：现行 ¥62.4/头 → 优化后 **¥51.1/头**（降 18%）
🥛 **单产影响**：维持 32kg，料奶比由 0.42 改善至 0.39
🇨🇳 **国产替代**：进口苜蓿替代比例可提至 60%，年省饲料 ~210 万元

> 配方满足 NRC 营养需要，蛋白/能量平衡校验通过。`,
      evidence: [
        { source: "日粮最小成本线性规划模型", detail: "NRC 奶牛营养需要约束" },
        { source: "在库饲草快检结果", detail: "苜蓿 RFV 158 / 青贮干物质 32%" },
      ],
      followups: ["肉牛育肥配方", "把进口比例再降到 50%", "越冬储草量怎么算"],
    };
  }

  // —— 草育：选种 / 性状 / 杂交 ——
  if (/(种质|品种|性状|杂交|选种|育种|审定|耐盐碱|抗病|亲本|对比)/.test(raw)) {
    const target = /盐碱/.test(raw) ? "saltTol" : /旱/.test(raw) ? "drought" : /寒/.test(raw) ? "cold" : "saltTol";
    const sorted = [...VARIETIES].sort((a: any, b: any) => b[target] - a[target]).slice(0, 3);
    const dim = target === "saltTol" ? "耐盐碱" : target === "drought" ? "抗旱" : "抗寒";
    return {
      agent: "yu",
      thinking: `检索 20 万份种质 + 已审定品种名录 → 按「${dim}」排序 → 关联 60K 基因芯片性状……`,
      content: `按「${dim}」目标，从已审定品种中为您筛出 Top 3：

${sorted.map((v: any, i) => `${i + 1}. **${v.name}**（${v.species}，${v.approved}）— ${dim} ${v[target]} 分\n   ${v.note}`).join("\n")}

🧬 **杂交组合推荐**：以 ${sorted[0].name} × ${sorted[1].name} 为亲本，预测后代 ${dim} 与产量协同提升，建议结合基因组选择（GS）缩短世代。

> 借助 60K 液相基因芯片做基因型-表型关联，育种周期有望由 8–10 年压缩至 3–5 年。`,
      cards: [{ type: "varieties", list: sorted }],
      evidence: [
        { source: "20 万份种质资源库", detail: "性状档案 + 适生区标注" },
        { source: "紫花苜蓿 60K 液相基因芯片", detail: "基因型-表型关联性状预测" },
        { source: "全国草品种审定名录", detail: "审定编号与区域试验数据" },
      ],
      followups: ["这两个亲本杂交大概率出什么优势", "抗旱品种排个序", "对比一下这 3 个品种的雷达图", "去育种工作台细看"],
    };
  }

  // —— 草碳：碳汇测算 ——
  if (/(碳汇|固碳|gep|方法学|备案|碳资产|生态价值|核证)/.test(raw)) {
    const p = CARBON_PARCELS[0];
    const totalTon = Math.round(p.area * p.perMu);
    const annualRev = Math.round((totalTon * p.revenuePerTon) / 10000);
    return {
      agent: "tan",
      thinking: "遥感反演基线碳储量 → 套用 CCER 方法学 → 测算计入期固碳量与收益……",
      content: `对「${p.label}」（${p.area.toLocaleString()} 亩）完成碳汇测算：

🌍 **单位固碳**：每亩年均 **${p.perMu} tCO₂**
📦 **年固碳总量**：约 **${totalTon.toLocaleString()} tCO₂/年**
📚 **适用方法学**：${p.method}（计入期 ${p.period} 年）
💵 **预期年收益**：约 **${annualRev} 万元**（碳价 ${p.revenuePerTon} 元/吨）
🧾 **开发成本**：约 ${p.devCost} 万元，静态回收期 < 2 年
✅ **可备案性**：地块边界 / 额外性 / 计入期 三项判定通过，可出**可核证碳汇数据凭证**

> 测算过程全程留痕，输出符合第三方核证要求的溯源凭证。`,
      cards: [{ type: "carbon", parcel: p, totalTon, annualRev }],
      evidence: [
        { source: "CCER 草原碳汇方法学 AR-CM-001", detail: "固碳量计量与监测口径" },
        { source: "遥感碳储量反演模型", detail: "基线 vs 项目情景碳差额" },
        { source: "第三方核证预审规则库", detail: "边界/额外性/计入期判定" },
      ],
      followups: ["光伏廊道那块碳汇值多少", "开发流程要多久", "GEP 怎么核算", "生成碳汇数据凭证"],
    };
  }

  // —— 草机：水肥 / 刈割 ——
  if (/(灌溉|水肥|刈割|割几茬|作业|节水|窗口|装备)/.test(raw)) {
    return {
      agent: "ji",
      thinking: "结合物候模型 + 土壤墒情 + 天气预报推演最优作业参数……",
      content: `为您的苜蓿地给出本季作业参数：

✂️ **刈割**：建议一年 **4 茬**；首茬现蕾初期（约 6 月 8 日）刈割，品质 RFV 最高
💧 **节水灌溉**：旱情下采用「分茬亏缺灌溉」，每茬刈割后 3 天补灌 25mm，较常规省水 **22%**
🌱 **追肥**：每茬后追施磷钾各 4kg/亩，提升再生草产量 ~12%
🚜 **装备调度**：刈割—摊晒—打捆窗口 48 小时内完成，避开 6/10 降雨

> 参数随墒情与天气滚动更新，可对接智能水肥一体机自动执行。`,
      evidence: [
        { source: "苜蓿物候 + 品质模型", detail: "现蕾期刈割 RFV 峰值规律" },
        { source: "土壤墒情时序库 + 天气预报", detail: "亏缺灌溉节水测算" },
      ],
      followups: ["旱情下怎么浇最省", "哪天割品质最好", "去作业工作台看排期"],
    };
  }

  // —— 监管：辖区态势 ——
  if (/(辖区|退化趋势|态势|近5年|近 5 年|监测|摸底|排名|看板)/.test(raw)) {
    return {
      agent: "xiu",
      thinking: "聚合遥感时序 + 上报台账 + 载畜核算，生成辖区态势研判……",
      content: `辖区草原（${MONITOR.total} 万亩）态势研判：

📊 **退化分布**：未退化 38% / 轻度 31% / 中度 21% / 重度 10%
📈 **近 5 年植被盖度**：41% → 51%，年均 +2pct，修复成效显著
⚖️ **载畜**：理论 63.2 万羊单位，实际超载 13%，建议重点旗县减畜
🚫 **禁牧建议**：重度退化区 142 万亩全覆盖
🌍 **碳汇摸底**：适宜面积 930 万亩，年均固碳潜力 248 万 tCO₂

> 所有结论可下钻到地块、可溯源到数据，支撑评审与考核。`,
      evidence: [
        { source: "草原遥感监测时序", detail: "近 5 年盖度/产草量反演" },
        { source: "禁休牧与载畜台账", detail: "旗县上报 + AI 核算交叉校验" },
      ],
      followups: ["哪个旗县超载最严重", "适不适合搞碳汇", "生成评审用的态势报告"],
    };
  }

  // —— 兜底 ——
  const agent = routeAgent(raw);
  return {
    agent,
    thinking: "理解问题意图 → 路由到对应智能体 → 检索知识库……",
    content: `我已把您的问题路由给最合适的智能体处理。您可以更具体地描述场景，例如：

· 草修「锡盟一处矿山排土场怎么修复」
· 草易「这车国产苜蓿值不值这个价」
· 草育「耐盐碱的苜蓿有哪些已审定品种」
· 草碳「5 万亩退化草原能开发多少碳汇」
· 草机「苜蓿一年割几茬、哪天割品质最好」`,
    evidence: [{ source: "问草大模型 · 多智能体编排", detail: "两层 Plan + HIL 信任网关" }],
    followups: ["矿山排土场一地一方", "苜蓿 AI 快检定价", "耐盐碱品种对比", "5 万亩草原碳汇测算"],
  };
}
