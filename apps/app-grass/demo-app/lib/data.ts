/**
 * 问草大模型 Demo 领域数据（仿真，源自方案中的 KPI / 标准 / 案例口径）
 * 真实落地时由 草业知识图谱 + ML 模型矩阵 + RAG 三通道 提供。
 */

// ---------------- 草育：品种 / 性状 ----------------
export type Variety = {
  id: string;
  name: string;
  species: string; // 物种
  approved: string; // 审定编号
  saltTol: number;  // 耐盐碱 0-100
  drought: number;  // 抗旱
  cold: number;     // 抗寒
  yield: number;    // 产量
  protein: number;  // 粗蛋白
  disease: number;  // 抗病
  note: string;
};

export const VARIETIES: Variety[] = [
  { id: "MC-2018", name: "中草 3 号", species: "紫花苜蓿", approved: "蒙审草 2018-018", saltTol: 88, drought: 72, cold: 80, yield: 78, protein: 84, disease: 70, note: "耐盐碱标杆，pH 8.8 仍正常出苗" },
  { id: "MC-2020", name: "草原 4 号", species: "紫花苜蓿", approved: "国审草 2020-031", saltTol: 70, drought: 85, cold: 78, yield: 86, protein: 80, disease: 76, note: "高产抗旱，干物质亩产 1.1 吨" },
  { id: "QM-2021", name: "腾格里无芒雀麦", species: "无芒雀麦", approved: "蒙审草 2021-007", saltTol: 65, drought: 80, cold: 92, yield: 70, protein: 75, disease: 82, note: "极耐寒，-38℃ 安全越冬" },
  { id: "YC-2019", name: "蒙农燕麦 1 号", species: "燕麦", approved: "蒙审草 2019-022", saltTol: 60, drought: 76, cold: 70, yield: 90, protein: 72, disease: 74, note: "青贮专用，生育期短" },
  { id: "YG-2022", name: "羊草中科 5 号", species: "羊草", approved: "国审草 2022-014", saltTol: 82, drought: 88, cold: 86, yield: 68, protein: 70, disease: 80, note: "乡土建群种，根茎发达固土强" },
];

// ---------------- 草修：立地类型预设 ----------------
export type SitePreset = {
  id: string;
  label: string;
  ph: number;
  rainfall: number; // 年降水 mm
  window: string;   // 最佳施工窗口
  mix: { variety: string; ratio: number }[]; // 乡土草混播配比
  seedRate: string; // 播量
  costLow: number;  // 造价区间 元/亩
  costHigh: number;
  survival: number; // 预测成活率 %
  acceptance: string[]; // 验收指标
};

export const SITE_PRESETS: SitePreset[] = [
  {
    id: "mine",
    label: "露天矿排土场 / 废弃地",
    ph: 8.2, rainfall: 320, window: "5 月中下旬（地温 ≥12℃）",
    mix: [
      { variety: "羊草中科 5 号", ratio: 40 },
      { variety: "中草 3 号（紫花苜蓿）", ratio: 30 },
      { variety: "腾格里无芒雀麦", ratio: 30 },
    ],
    seedRate: "混播 2.8 kg/亩（豆禾 3:7）",
    costLow: 1800, costHigh: 2600, survival: 86,
    acceptance: ["植被盖度 ≥ 60%", "乡土草占比 ≥ 70%", "2 年保存率 ≥ 50%"],
  },
  {
    id: "saline",
    label: "苏打盐碱地（pH 8.5+）",
    ph: 8.7, rainfall: 280, window: "6 月上旬（雨季前抢墒）",
    mix: [
      { variety: "中草 3 号（紫花苜蓿）", ratio: 45 },
      { variety: "羊草中科 5 号", ratio: 35 },
      { variety: "腾格里无芒雀麦", ratio: 20 },
    ],
    seedRate: "混播 3.2 kg/亩 + 包衣抗盐",
    costLow: 2200, costHigh: 3100, survival: 79,
    acceptance: ["出苗率 ≥ 65%", "脱盐层厚度 ≥ 20cm", "当年盖度 ≥ 45%"],
  },
  {
    id: "sand",
    label: "流动 / 半固定沙地",
    ph: 7.6, rainfall: 250, window: "4 月底（春汛保墒）",
    mix: [
      { variety: "羊草中科 5 号", ratio: 50 },
      { variety: "草原 4 号（紫花苜蓿）", ratio: 25 },
      { variety: "腾格里无芒雀麦", ratio: 25 },
    ],
    seedRate: "撒播 2.5 kg/亩 + 沙障固定",
    costLow: 1500, costHigh: 2200, survival: 82,
    acceptance: ["流沙固定率 ≥ 80%", "盖度 ≥ 40%", "风蚀量下降 ≥ 50%"],
  },
  {
    id: "pv",
    label: "光伏 / 风电迹地（板下修复）",
    ph: 7.9, rainfall: 300, window: "5 月（结合组件安装期）",
    mix: [
      { variety: "羊草中科 5 号", ratio: 45 },
      { variety: "腾格里无芒雀麦", ratio: 35 },
      { variety: "中草 3 号（紫花苜蓿）", ratio: 20 },
    ],
    seedRate: "混播 2.6 kg/亩（耐遮阴组合）",
    costLow: 1600, costHigh: 2400, survival: 84,
    acceptance: ["板下盖度 ≥ 55%", "耐遮阴种占比 ≥ 60%", "兼顾固碳 ≥ 0.3 tCO₂/亩·年"],
  },
];

// ---------------- 草易：饲草快检样本 ----------------
export type ForageSample = {
  id: string;
  label: string;
  rfv: number;   // 相对饲喂价值
  cp: number;    // 粗蛋白 %
  ndf: number;   // 中性洗涤纤维 %
  adf: number;   // 酸性洗涤纤维 %
  moisture: number; // 含水率 %
  grade: string; // 评级
  priceLow: number; // 建议价 元/吨
  priceHigh: number;
};

export const FORAGE_SAMPLES: ForageSample[] = [
  { id: "s1", label: "进口苜蓿（美国特级）", rfv: 185, cp: 22.1, ndf: 36, adf: 28, moisture: 11, grade: "特级", priceLow: 3600, priceHigh: 3900 },
  { id: "s2", label: "国产苜蓿（一级·待检）", rfv: 158, cp: 19.4, ndf: 41, adf: 32, moisture: 13, grade: "一级", priceLow: 2700, priceHigh: 2950 },
  { id: "s3", label: "国产苜蓿（二级）", rfv: 132, cp: 16.8, ndf: 46, adf: 36, moisture: 14, grade: "二级", priceLow: 2100, priceHigh: 2350 },
];

// ---------------- 草碳：碳汇地块 ----------------
export type CarbonParcel = {
  id: string;
  label: string;
  area: number;          // 亩
  perMu: number;         // 每亩年固碳 tCO₂
  method: string;        // 方法学
  period: number;        // 计入期 年
  devCost: number;       // 开发成本 万元
  revenuePerTon: number; // 碳价 元/吨
};

export const CARBON_PARCELS: CarbonParcel[] = [
  { id: "c1", label: "退化草原修复后碳汇", area: 50000, perMu: 0.32, method: "CCER 草原碳汇方法学（AR-CM-001）", period: 20, devCost: 180, revenuePerTon: 75 },
  { id: "c2", label: "光伏廊道板下固碳", area: 12000, perMu: 0.28, method: "VCS VM0042 农业土壤碳", period: 30, devCost: 95, revenuePerTon: 68 },
  { id: "c3", label: "围封禁牧自然恢复", area: 80000, perMu: 0.26, method: "CCER 草原碳汇方法学（AR-CM-001）", period: 20, devCost: 220, revenuePerTon: 75 },
];

// ---------------- 监管：辖区草原态势 ----------------
export const MONITOR = {
  total: 1280, // 万亩
  degradeDist: [
    { level: "未退化", pct: 38, color: "#2F8B57" },
    { level: "轻度退化", pct: 31, color: "#7A9E3D" },
    { level: "中度退化", pct: 21, color: "#D49A2E" },
    { level: "重度退化", pct: 10, color: "#C1452E" },
  ],
  trend: [ // 近 5 年综合植被盖度
    { year: "2021", cover: 41 },
    { year: "2022", cover: 43 },
    { year: "2023", cover: 44 },
    { year: "2024", cover: 47 },
    { year: "2025", cover: 51 },
  ],
  banner: [
    { label: "理论载畜量", value: "63.2 万羊单位", note: "实际 71.5 万 · 超载 13%" },
    { label: "建议禁牧面积", value: "142 万亩", note: "重度退化区全覆盖" },
    { label: "碳汇适宜面积", value: "930 万亩", note: "年均固碳潜力 248 万 tCO₂" },
    { label: "在建修复项目", value: "37 个", note: "AI 评审通过率 100%" },
  ],
};

// ---------------- 信任体系：数据凭证链 ----------------
export const TRUST_LEDGER = [
  { id: "TX-20260711-0481", agent: "草修", query: "锡盟某矿山排土场一地一方", source: "蒙草修复案例库 #10342 + 乡土草种数据库", verify: "专家复核（苏和研究员）· 配比符合 GB/T 31755", time: "2026-07-11 09:24" },
  { id: "TX-20260711-0488", agent: "草易", query: "国产苜蓿样本 AI 快检定价", source: "近红外光谱模型 v3 + 全国苜蓿行情库", verify: "对照实验室 RFV 误差 < 4%", time: "2026-07-11 10:02" },
  { id: "TX-20260711-0495", agent: "草碳", query: "5 万亩退化草原碳汇测算", source: "CCER 草原碳汇方法学 AR-CM-001 + 遥感反演", verify: "第三方核证机构预审通过", time: "2026-07-11 11:18" },
  { id: "TX-20260711-0502", agent: "草育", query: "耐盐碱苜蓿品种性状对比", source: "20 万份种质库 + 60K 液相基因芯片", verify: "审定数据交叉验证一致", time: "2026-07-11 13:40" },
];
