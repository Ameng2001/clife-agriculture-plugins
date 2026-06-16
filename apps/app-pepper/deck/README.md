# C-Life 辣椒大模型 · 演讲 deck

刘亚猛在 6/25 辣椒产业大会第 7 项发言（15 min，辣椒精准种植专家受众，**重点技术方案**）的 HTML 演示。

## 打开 / 演讲
- 浏览器打开 `index.html`
- 键盘：`← →` 翻页 · `S` 演讲者视图（当前页/下一页/逐字稿/计时器）· `T` 切主题 · `F` 全屏 · `O` 总览
- 每页 `<aside class="notes">` 内含 150–300 字**逐字稿**，按 S 在演讲者窗口查看

## 结构（16 页）
封面 → 议程 → 痛点 → 定位 →〔技术骨架〕六层架构 → **核心范式(本体大模型)** → 三大基础模型 → 数据五源 → 知识图谱+算子 → 模型矩阵 →〔信任与落地〕信任体系(防幻觉) → 七大智能体 → 产销中台 → 收尾。

## 设计
- 参照 `kindergarten-bench-plugins/.../ppt/saihan-share` 的形式：**全部图示用原生 HTML/CSS 组件**（`.arch` 分层架构 / `.flow` 步骤 / `.agents` 卡片 / `.vs` 对照 / `.metrics` 指标 / `.rm` 三端中台 / `.callout`），**不嵌入位图**——投影更清晰、可随主题自适应。
- 主题 `trooly-green`（Trooly 浅绿，inline `<style>` 覆盖，移植自 saihan-share 调色板）。
- 基于 html-ppt-skill 的 `base.css` + `runtime.js`，自包含 `assets/`，离线可用。
- 注：建设方案 `docs/` 仍保留浅色 fireworks 图（`.md/.docx` 使用），deck 本身不再引用。
