---
title: "关于 FreedomTOT KB"
description: "关于 FreedomTOT 以及这个基于 AstroPaper 构建的个人通用技术知识库。"
---

**FreedomTOT KB** 是个人长期维护的通用技术知识库与博客，基于极简开源主题 [AstroPaper](https://github.com/satnaing/astro-paper) 构建，托管于 GitHub Pages。

## 这里沉淀什么

- **AI Infra 与大模型系统**：千卡/万卡分布式训练容错、超节点（SuperNode / SuperPoD）互联、算力调度与推理解码优化
- **分布式与云原生架构**：高可用设计、存储与缓存权衡、集群可观测与稳定性实践
- **架构图解与资料归档**：每篇核心专题均配套**可交互 SVG 架构图**与**高清矢量 PDF**，方便跨设备查阅与分享

## 如何新增知识内容

1. 在 `src/content/posts/` 下按领域建目录（例如 `ai-infra/`、`distributed-systems/`、`notes/`），直接新增 `.md` 或 `.mdx` 文件；
2. 配套的 PDF 或独立交互式 HTML 图解放入 `public/assets/<专题名>/`；
3. 提交并 `git push` 至 `main` 分支，GitHub Actions 会自动编译并发布最新站点与 Pagefind 全文检索索引。
