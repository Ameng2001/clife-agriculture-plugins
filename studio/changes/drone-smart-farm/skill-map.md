# Skill Map: drone-smart-farm

> Role: core / 无人机智能农场（飞防 / 巡田 / 测绘 / 飞播 / 机群协同）
> Traits: `stateful`, `hil-gated`（航线/作业审批）, `kb-dependent`, `multi-pipeline`, `expert-scoped`

## Pipelines
- **mission-plan**：任务规划（航线 / 安全 / 资源）
- **execute**：执行（飞防 / 巡田 / 测绘 / 飞播）
- **post-mission**：后处理（影像 / 回执 / 评估）

## Skills（mission-plan）

| Skill | 说明 | 复杂度 | 依赖 | HIL |
|-------|------|--------|------|-----|
| plan-flight-mission | 航线规划（栅格/折返/三维避障） | L | farmland-asset | — |
| optimize-flight-mission | 多机/多任务航线优化 | L | — | — |
| approve-flight-mission | 大型/夜间/临空管控区审批 | S | — | ✅ |
| check-airspace | 空域合规校验（民航/低空） | M | MCP: airspace | — |
| check-weather-window | 风速/温度/能见度作业窗口 | S | field-sensing | — |

## Skills（execute）

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| dispatch-uav-fleet | 机群调度（多架协同） | M | farm-ops |
| execute-aerial-spray | 精准飞防（变量喷洒） | M | pest-disease |
| execute-aerial-seeding | 飞播 | M | crop-growth |
| execute-aerial-survey | 巡田航拍 | S | — |
| execute-aerial-mapping | 高精度正射影像/三维测绘 | L | remote-sensing |
| monitor-flight-status | 实时飞行状态监控 | M | MCP: uav-telemetry |
| handle-emergency | 失联/低电/侵入应急处置 | M | — |

## Skills（post-mission）

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| collect-mission-receipt | 作业回执（亩数/药量/航迹） | S | farm-ops |
| analyze-mission-result | 影像 → 处方图 / 缺苗图 / 灾损图 | L | remote-sensing |
| maintain-uav-fleet | 机队运维（电池/桨叶/校准） | M | — |
| coordinate-ground-machinery | 与地面农机协同（飞前/飞后衔接） | M | farm-ops |

## 数据流
任务来源（pest-disease.dispatch-spray / farmland-asset.plan-renovation / 巡田计划）→ mission-plan（HIL 审批）→ execute → post-mission → 影像回流到 remote-sensing → 处方图回流到 precision-fertigation/pest-disease → farm-ops 归档

## MCP
- uav-telemetry（无人机遥测）
- airspace（空域管理）
- 与 farm-ops.dispatch-machinery 共用 agri-machinery 接口
