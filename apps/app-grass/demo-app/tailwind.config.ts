import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 五大智能体配色（草业绿系矩阵）
        yu:    { DEFAULT: "#2E9E83", soft: "#E3F4EF" }, // 草育 育种 · 科技青绿
        xiu:   { DEFAULT: "#7A9E3D", soft: "#EFF4E0" }, // 草修 修复 · 生态草绿
        yi:    { DEFAULT: "#D49A2E", soft: "#FBF1DD" }, // 草易 交易 · 草产品金
        ji:    { DEFAULT: "#3B82C4", soft: "#E4EEF8" }, // 草机 装备 · 机械蓝
        tan:   { DEFAULT: "#1F9E9E", soft: "#DEF2F2" }, // 草碳 碳汇 · 碳青
        // 主品牌 - 草原绿
        brand: { DEFAULT: "#2F8B57", soft: "#E2F1E8", deep: "#1C5E39" },
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "PingFang SC", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
