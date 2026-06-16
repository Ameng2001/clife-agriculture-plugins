/**
 * 角色系统 —— 七类核心用户（对应方案第二章 Persona）
 * 牧民 / 施工方 / 种植基地 / 养殖牧场 / 林草监管 / 育种科研 / 碳汇企业
 */
export type Role =
  | "herder"
  | "contractor"
  | "grower"
  | "rancher"
  | "regulator"
  | "breeder"
  | "carbon";

export const ROLES: Record<Role, {
  id: Role;
  label: string;
  icon: string;
  shortName: string;
  fullName: string;
  org: string;
  bgColor: string;
  color: string;
  description: string;
  homePath: string;
}> = {
  herder: {
    id: "herder",
    label: "牧民视角",
    icon: "🐑",
    shortName: "牧",
    fullName: "巴特尔",
    org: "锡林郭勒 · 家庭牧场",
    bgColor: "#7A9E3D",
    color: "#4E6722",
    description: "草场管护 · 载畜核算 · 采购验质",
    homePath: "/restoration/grazing",
  },
  contractor: {
    id: "contractor",
    label: "施工方视角",
    icon: "👷",
    shortName: "工",
    fullName: "王工",
    org: "北方生态修复总包",
    bgColor: "#8A6E3D",
    color: "#5E4A22",
    description: "一地一方 · 造价 · 验收达标",
    homePath: "/restoration",
  },
  grower: {
    id: "grower",
    label: "种植基地视角",
    icon: "🌾",
    shortName: "种",
    fullName: "李场长",
    org: "敕勒川饲草种植合作社",
    bgColor: "#D49A2E",
    color: "#8A6418",
    description: "选种收益 · 水肥刈割 · 行情研判",
    homePath: "/machine",
  },
  rancher: {
    id: "rancher",
    label: "养殖牧场视角",
    icon: "🐂",
    shortName: "养",
    fullName: "赵牧场主",
    org: "万头规模化奶牛牧场",
    bgColor: "#C16A3A",
    color: "#8A451F",
    description: "饲草验质 · 日粮配方 · 国产替代",
    homePath: "/trade",
  },
  regulator: {
    id: "regulator",
    label: "林草监管视角",
    icon: "🏛",
    shortName: "监",
    fullName: "苏科长",
    org: "盟林业和草原局",
    bgColor: "#2F8B57",
    color: "#1C5E39",
    description: "退化监测 · 载畜核算 · 项目评审",
    homePath: "/monitor",
  },
  breeder: {
    id: "breeder",
    label: "育种科研视角",
    icon: "🔬",
    shortName: "研",
    fullName: "陈研究员",
    org: "国家草业技术创新中心",
    bgColor: "#2E9E83",
    color: "#1B6151",
    description: "种质检索 · 性状对比 · 杂交设计",
    homePath: "/breeding",
  },
  carbon: {
    id: "carbon",
    label: "碳汇企业视角",
    icon: "🌍",
    shortName: "碳",
    fullName: "周总",
    org: "草原碳资产运营公司",
    bgColor: "#1F9E9E",
    color: "#12605F",
    description: "碳汇测算 · 方法学 · GEP 备案",
    homePath: "/carbon",
  },
};

export const ROLE_LIST = Object.values(ROLES);
export const DEFAULT_ROLE: Role = "regulator";
