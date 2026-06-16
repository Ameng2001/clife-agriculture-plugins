# 模块 3：精准种植（种植好作物）

> 对应 clife「智慧种植大模型」+「藏粮于技」

## 包含 plugin
- `precision-fertigation` — 水肥一体
- `crop-growth` — 生长周期
- `pest-disease` — 病虫草害

## precision-fertigation (8+1 skills)
- compute-water-demand：ETc + 苗情/墒情修正
- compute-nutrient-demand：按生育期养分曲线
- generate-fertigation-plan：量/时/比/方式
- approve-fertigation (HIL)：异常量级
- dispatch-fertigation：水肥一体机指令
- collect-execution-receipt：流量/EC/压力
- monitor-effect：24-72h 对比
- learn-from-feedback：模型迭代

**核心模型**：作物耗水 ETc · 养分需求曲线 · 苗情修正系数 · 灌溉决策规则。

## crop-growth (6+1 skills)
- recommend-cultivation：品种/茬口/行距
- detect-phenology：生育期判定
- monitor-vigor：长势监测
- forecast-yield：产量预测
- judge-harvest：收获成熟度
- log-field-op：农事日志

**最佳生长曲线 ↔ 最优品质**（对应附件）：通过种植模型 + 知识图谱 + 机器学习持续进化。

## pest-disease (8+1 skills, multi-pipeline)

### Pipeline warn
diagnose-from-image → forecast-outbreak → evaluate-severity

**识别能力**：常见病害 / 虫害 / 杂草（图像 + 光谱）+ 气象-寄主-虫源耦合预测。

### Pipeline control
generate-control-plan → validate-pesticide (HIL) → dispatch-spray → evaluate-effect → update-resistance

**防治四级**：农业 / 物理 / 生物 / 化学
**合规校验**：农药登记 + 安全间隔 + 最大残留 + 禁用清单 + 抗药性

## 闭环价值
field-sensing → crop-growth.detect-phenology → precision-fertigation 自动水肥；同时 pest-disease.forecast 预警 → 防治方案 → 通过 farm-ops 派工。
