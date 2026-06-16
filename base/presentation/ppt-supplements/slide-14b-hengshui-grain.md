# Slide 14b · 衡水粮油大模型 · 全栈式技术架构

> 把"天数地数作物数"的设备拼贴升级为完整数据→模型→应用链路。

## 关键信息
- 国内首个全栈式粮（小米/玉米）油（花生）大模型
- 旱作农业范式：数据采集 → 多模融合 → 农事决策 → AI助农 App / 处方图

## 架构图（Mermaid）

```mermaid
flowchart LR
  subgraph TIAN[天]
    T1[高分卫星]
    T2[气象卫星]
  end

  subgraph KONG[空]
    K1[无人机多光谱]
    K2[无人机 RGB]
  end

  subgraph DI[地]
    G1[气象站]
    G2[虫情仪]
    G3[营养仪]
    G4[土壤墒情仪]
    G5[土壤分析仪]
    G6[摄像头]
  end

  subgraph FUSION[多模融合数据中台]
    F1[多光谱 / 高光谱]
    F2[立体影像]
    F3[大气环境]
    F4[土壤成分]
    F5[叶绿素]
    F6[虫情病害]
    F7[农事作业]
  end

  subgraph MODELS[粮油垂直模型集群]
    P1[土壤 / 健康 / 遥感]
    P2[非粮化 / 撂荒]
    P3[浇水 / 施肥]
    P4[小气候 / 灾害]
    P5[病虫害]
    P6[品质 / 产量]
    P7[生育期]
  end

  subgraph SERV[场景服务]
    A1[资源动态展示]
    A2[土壤质量分析]
    A3[长势 / 产量预估]
    A4[病虫害预防]
    A5[施肥指导]
    A6[处方图 + AI助农 App]
    A7[溯源码]
  end

  TIAN --> FUSION
  KONG --> FUSION
  DI --> FUSION
  FUSION --> MODELS --> SERV
```
