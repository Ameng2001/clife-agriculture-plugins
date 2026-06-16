# Skill Map: farm-ops

> Role: add-on / 农事运营调度
> Traits: `stateful`, `hil-gated`（大额作业审批）

## Skills

| Skill | 说明 | 复杂度 | 依赖 | HIL |
|-------|------|--------|------|-----|
| plan-task | 农事任务规划（聚合 crop/soil/pest 上游决策） | M | crop-growth, soil-care, pest-disease | — |
| dispatch-machinery | 农机调度（无人机/拖拉机/作业队） | M | MCP: agri-machinery | — |
| approve-large-task | 大额/特殊作业审批 | S | — | ✅ |
| collect-receipt | GPS 轨迹/亩数/作业时长回执 | S | MCP | — |
| check-sop-compliance | SOP 合规校验（用药/施肥规范） | M | kb | — |
| generate-ops-report | 农事日报/周报 | S | — | — |

## Pipelines
single

## 上游
soil-care.dispatch-improvement / pest-disease.dispatch-spray / precision-fertigation.dispatch-fertigation 都通过 farm-ops.plan-task 落到执行
