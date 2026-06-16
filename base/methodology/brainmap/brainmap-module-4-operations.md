# 模块 4：农事运营（农事管理大模型）

## 包含 plugin
- `farm-ops` — 农事派工/农机调度/SOP/回执

## 在体系中的位置
**汇聚点**：上游 soil-care.improve / pest-disease.control / precision-fertigation.dispatch / farmland-asset.plan-renovation 都通过 `farm-ops.plan-task` 落到执行。

## Skills (6+1)
- plan-task：聚合上游决策生成农事任务
- dispatch-machinery：农机调度（无人机/拖拉机/作业队）
- approve-large-task (HIL)：大额或特殊作业审批
- collect-receipt：GPS 轨迹 + 亩数 + 作业时长
- check-sop-compliance：用药/施肥规范校验
- generate-ops-report：农事日报/周报

## MCP
- agri-machinery：农机/飞防 API（执行 + 状态回执）

## SOP 合规
按知识库中的 **施肥决策规则 / 施药决策规则 / 灌溉决策规则**实时校验作业指令；不符合规则自动拒绝并标注理由。

## 价值
把分散在多个 plugin 的"决策"统一变为"可追溯执行"——派单到验收闭环。
