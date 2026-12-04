# FreedomTOT Knowledge Base (`freedomtot-kb`)

**FreedomTOT** 的个人通用技术知识管理库，用于长期沉淀架构设计、原理拆解、高清图解 PDF、交互式可视化页面与工程实践笔记。

> **在线门户（GitHub Pages）**：可直接在线浏览门户与所有交互式架构图解  
> `https://freedom-lwx.github.io/freedomtot-kb/`

---

## 目录规范（可持续扩展）

每个技术领域对应 `topics/<domain>/`，每个独立专题自包含于 `topics/<domain>/<topic>/` 下，便于按需检索、分享与版本管理：

```text
freedomtot-kb/
├── README.md                  # 知识库总索引（本文件）
├── index.html                 # 静态知识库门户（支持 GitHub Pages 在线检索与浏览）
└── topics/
    ├── ai-infra/              # AI 基础设施、大模型训推、集群容错与超节点架构
    │   └── llm-training-ha/   # 云端大模型训练高可用全景（断点续训 / Step快恢 / 临终遗言 / 跨超节点）
    ├── distributed-systems/   # （预留）分布式共识、存储、调度与一致性
    ├── cloud-native/          # （预留）Kubernetes、网络、可观测性与云架构
    └── engineering-notes/     # （预留）通用工程方法论、性能调优与踩坑记录
```

### 新增专题约定
1. 在 `topics/<domain>/<topic-slug>/` 下新建目录；
2. 至少包含一份 `README.md`，按需附带高清矢量 `.pdf` 与独立交互式 `.html` 图解；
3. 将新专题条目补充到根目录 `README.md` 索引表以及 `index.html` 的 `TOPICS` 数据数组即可。

---

## 知识专题索引

### AI Infra（AI 基础设施与大模型工程）

| 专题 | 核心内容 | 文档 | 交互图解 | 矢量 PDF |
| :--- | :--- | :--- | :--- | :--- |
| **云端大模型训练高可用（HA）全景** | 断点续训层级辨析（L0~L4）、共享底座（状态冗余 + Step 对齐）、Step 快恢与临终遗言（TTP）四步组装、跨超节点（SuperNode）特殊挑战与避坑指南 | [笔记全文](./topics/ai-infra/llm-training-ha/README.md) | [高可用全景](./topics/ai-infra/llm-training-ha/interactive-panorama.html) · [底座与组装](./topics/ai-infra/llm-training-ha/interactive-architecture.html) | [7页高清矢量 PDF](./topics/ai-infra/llm-training-ha/llm-training-ha-architecture.pdf) |
