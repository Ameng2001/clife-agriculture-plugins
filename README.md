# clife 农业大模型工程仓库

本仓库采用 **「基础大模型 + 行业应用」** 两层结构：一个可复用的农业基座（base），其上派生多个行业垂类大模型应用（apps）。结构已固化，新增应用请严格遵循下方约定，避免目录混乱。

## 顶层结构

```
clife-agriculture-plugins/
├── base/                       # 【基础大模型】可复用的农业基座
│   ├── plugins/                #   能力插件库（12 个通用农业能力插件）
│   ├── methodology/            #   通用方法论（clife 六层行业大模型架构 + brainmap）
│   │   └── brainmap/           #     平台脑图（基座能力模块索引）
│   ├── presentation/           #   基座演示/迎检材料（话术 / .pen / PPT 补充）
│   └── demo-app/               #   基座 demo app（演示基座通用能力）
│
├── apps/                       # 【行业应用层】基于 base 构建的垂类大模型应用
│   ├── app-grass/              #   问草大模型（草业 · 内蒙古草业集团）
│   │   ├── docs/               #     建设方案 + 客户需求 + diagrams/
│   │   ├── plugins/            #     应用专属插件（草育/草修/草易/草机/草碳）
│   │   └── demo-app/           #     应用 demo app
│   └── app-pepper/             #   辣椒精准种植大模型（新建）
│       ├── docs/
│       ├── plugins/
│       └── demo-app/
│
├── studio/                     # 插件开发工作台（Astra Studio：changes/archive/config）
└── README.md                   # 本文件（结构约定）
```

## 分层原则

| 层 | 职责 | 放什么 | 不放什么 |
|---|---|---|---|
| **base** | 行业无关、可被任意应用复用的农业基座 | 通用能力插件、六层架构方法论、平台脑图、基座演示物料、基座 demo | 任何单一行业/客户专属的方案、数据、插件 |
| **apps/app-\<行业\>** | 某一行业/客户的垂类大模型应用 | 该应用的建设方案、客户需求、专属插件、专属 demo、应用图表 | 可被多应用复用的通用能力（应下沉到 base） |
| **studio** | 插件研发生命周期管理 | 插件 changes/archive、studio 配置 | 成品交付物 |

## 新增一个行业应用的标准动作

1. 在 `apps/` 下新建 `app-<行业英文名>/`，固定子目录：`docs/  plugins/  demo-app/`。
2. 应用建设方案、客户需求文档、配图统一放 `apps/app-<行业>/docs/`（配图放 `docs/diagrams/`，markdown 用相对路径 `diagrams/xxx.png` 引用）。
3. 应用专属插件放 `apps/app-<行业>/plugins/`；若某能力可被多应用复用，下沉到 `base/plugins/`。
4. demo app 放 `apps/app-<行业>/demo-app/`；基座级 demo 放 `base/demo-app/`。
5. 复用 `base/methodology/` 的六层架构方法论进行特化，不要在应用内复制方法论文档，引用即可。

## 命名约定

- 应用目录：`app-<行业英文名>`（如 `app-grass`、`app-pepper`）。
- 插件目录：kebab-case（如 `crop-growth`）。
- 交付文档：`<产品名><版本>-<类型>.md/.docx`（如 `问草大模型2.0-草业大模型建设方案.md`）。
- 图片：统一放各自 `docs/diagrams/`，markdown 内用相对路径引用，保证导出 DOCX/PDF 时可解析。

## 当前内容

- **base/plugins/**：agri-knowledge-base、crop-growth、drone-smart-farm、farm-ops、farmland-asset、field-sensing、pest-disease、precision-fertigation、remote-sensing、rural-governance、soil-care、supply-chain（12 个）。
- **apps/app-grass/**：问草大模型 1.0 / 2.0 建设方案（含 .docx 与配图）、客户需求《草业垂类大模型 1.0/2.0》。
- **apps/app-pepper/**：辣椒精准种植大模型（骨架，待建设）。
