---
author: FreedomTOT
pubDatetime: 2026-12-04T02:00:00Z
title: "如何在 FreedomTOT KB 中持续累积新笔记与交互图解"
featured: false
draft: false
tags:
  - guide
  - knowledge-base
description: "FreedomTOT KB 的极简维护速查：按领域组织 Markdown/MDX 文章、嵌入交互式 HTML 图解与高清 PDF，以及 GitHub Actions 自动构建上线流程。"
---

这是一篇面向自己的维护速查模板，记录如何在 **FreedomTOT KB**（基于 AstroPaper）里长期、低摩擦地沉淀技术知识。

## 1. 按领域目录新增文章

所有知识笔记统一存放在 `src/content/posts/` 下，可直接按技术领域建子目录（子目录名会自动映射为文章 URL 路径，例如 `/posts/ai-infra/...`）：

```text
src/content/posts/
├── ai-infra/              # AI 基础设施、大模型训推与容错架构
├── distributed-systems/   # 分布式一致性、存储与调度
├── cloud-native/          # Kubernetes、网络与可观测
└── guide/                 # 维护模板与工具指南
```

新增任意 `.md` 或 `.mdx` 文件，顶部按如下 Frontmatter 格式填写即可：

```yaml
---
author: FreedomTOT
pubDatetime: 2026-12-05T10:00:00Z
title: "你的文章标题"
featured: false
draft: false
tags:
  - ai-infra
  - 架构设计
description: "一两句话概括核心结论，会显示在首页列表与搜索结果中。"
---
```

> [!NOTE]
> - 设为 `featured: true` 会固定展示在首页「精选专题」区；
> - 设为 `draft: true` 会仅在本地 `npm run dev` 预览，不会发布到线上站点；
> - 文章内所有二级、三级标题会自动生成右侧「文章目录（TOC）」。

## 2. 附带高清 PDF 与内嵌交互式 HTML 图解

将静态附件放入 `public/assets/<专题名>/` 目录，在 `.mdx` 文章顶部引入 `getAssetPath` 工具即可自动适配 GitHub Pages 子路径：

```tsx
import { getAssetPath } from "@/utils/withBase";

<a href={getAssetPath("assets/my-topic/architecture.pdf")} target="_blank">
  在线预览 / 下载 PDF
</a>

<iframe
  src={getAssetPath("assets/my-topic/interactive-diagram.html?embed=1")}
  class="w-full rounded-lg border border-border"
  style="height: 520px;"
/>
```

## 3. 一键自动上线

本地修改完成后直接提交推送到 `main` 分支：

```bash
git add .
git commit -m "docs: add new note on ..."
git push origin main
```

GitHub Actions 会自动完成 `astro check` → `astro build` → Pagefind 全站检索索引生成，并自动更新线上站点。
