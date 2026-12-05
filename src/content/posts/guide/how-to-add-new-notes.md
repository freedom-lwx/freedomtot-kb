---
author: FreedomTOT
pubDatetime: 2026-12-04T02:00:00Z
modDatetime: 2026-12-05T14:20:00Z
title: "如何在 FreedomTOT KB 中持续累积新笔记与交互图解"
featured: false
draft: false
tags:
  - guide
  - knowledge-base
  - prompt
description: "FreedomTOT KB 的跨电脑维护与 AI 提示词速查：提供 Agent 自动入库规范、3 套可直接复制的跨电脑通用 Prompt 模板、交互图与 PDF 嵌入方法。"
---

这是一份面向自己的跨电脑知识沉淀指南。仓库根目录已内置 **`AGENTS.md`**、**`CLAUDE.md`** 与 **`.github/copilot-instructions.md`**，在任何电脑上只要克隆本仓库并用 AI Agent 打开，Agent 会自动识别并严格按统一格式入库；即使在没有本地环境的电脑上，也可以直接复制下方的 Prompt 让网页版 AI 按格式生成内容。

---

## 一、跨电脑通用 AI 提示词（点代码块右上角一键复制）

### 1. 在新电脑用 AI Coding Agent 自动整理、配图并推送（推荐）

适用工具：Antigravity / Claude Code / Codex / Cursor / Windsurf / Copilot 等。打开 `freedomtot-kb` 目录后直接粘贴：

````text
请先阅读仓库根目录的 AGENTS.md 规范，然后把下面这段技术内容整理成一篇高质量知识笔记加入本知识库：
- 所属领域目录：<例如 ai-infra / distributed-systems / cloud-native / engineering>
- 建议文件名（英文 slug）：<例如 kv-cache-offloading>
- 是否需要制作交互式架构图（HTML 内嵌）：<是 / 否>
- 是否需要同步导出高清矢量 PDF：<是 / 否>
- 完成后请在本地运行 npm run build 做完整校验（注意 Node >= 22.23.4），确认 0 errors 且无子路径死链后提交并推送到 GitHub main 分支。

以下是待整理的原始资料/讨论内容：
<<<
在此粘贴你的笔记、聊天记录、报错排查过程或论文要点
>>>
````

### 2. 刚在对话里深聊完一个技术专题，直接“一键沉淀入库”

当你在任意一台电脑的 Agent 对话里刚聊透了一个复杂专题，直接发这一句：

````text
请读取我本地的知识库仓库 freedomtot-kb（如尚未克隆请先 git clone https://github.com/freedom-lwx/freedomtot-kb.git）根目录的 AGENTS.md 规范，把我们刚才讨论的完整技术内容沉淀为一篇结构化 MDX 文章入库：
1. 结论前置、补充对比表格与生产避坑点；
2. 参考 prompts/interactive-diagram-template.html 为核心机制制作 1~2 张零依赖可交互 SVG 图解，放入 public/assets/<slug>/ 并在正文中用 getAssetPath + iframe (?embed=1) 内嵌；
3. 如内容较长，同步生成一份 A4 横版高清矢量 PDF 放到同目录并在文章顶部提供预览/下载入口；
4. 用 Node >= 22.23.4 运行 npm run build 校验通过后 commit 并 push 到 origin main，确认 GitHub Actions 部署成功。
````

### 3. 没有本地环境，用网页版 AI 生成标准文章（去 GitHub 网页直接上传）

适用工具：ChatGPT / Gemini / Claude / DeepSeek 网页端。生成后直接在 GitHub 仓库对应目录点 `Add file → Create new file` 提交即可触发自动上线：

````text
你现在是我的个人技术知识库（FreedomTOT KB，基于 AstroPaper v7，部署在 GitHub Pages 子路径 /freedomtot-kb）的技术编辑。
请将我提供的原始资料整理为一篇可直接提交的 Markdown 文章，并严格遵守以下要求：

1. 给出建议的仓库保存路径：src/content/posts/<领域英文目录>/<英文kebab-case文件名>.md（领域可选 ai-infra / distributed-systems / cloud-native / engineering / notes）。
2. 文件顶部必须包含完全合法的 Frontmatter（pubDatetime 使用当前 UTC 时间，不加引号）：
---
author: FreedomTOT
pubDatetime: 2026-12-05T10:00:00Z
title: "清晰凝练的中文标题"
featured: false
draft: false
tags:
  - <领域英文tag>
  - <2到4个核心中文或英文关键词>
description: "1~2 句话提炼文章核心结论。"
---
3. 正文风格要求：
   - 一级标题留给 title，正文从 `##` 开始（自动生成右侧目录）；
   - 结论前置，善用对比表格、流程图和 Callout 块（`> [!TIP]`、`> [!NOTE]`、`> [!WARNING]`）；
   - 结尾总结「工程落地要点 / 避坑指南」；
   - 不要出现硬编码的根路径链接（如 `/assets/...`）。
4. 最后直接输出完整的 Markdown 代码块，方便我一键复制到 GitHub 网页提交。

原始资料如下：
<<<
在此粘贴你的原始笔记或资料
>>>
````

---

## 二、仓库内置的 AI 规范与模板文件

如果你在其它电脑克隆了仓库，以下文件已经自动为各类 AI 工具做好了上下文约束：

| 文件 | 作用 |
| :--- | :--- |
| `AGENTS.md` | 通用 Agent 总规范（目录、Frontmatter、子路径红线、交互图/PDF 制作与构建自检） |
| `CLAUDE.md` | Claude Code 自动读取入口（指向 `AGENTS.md`） |
| `.github/copilot-instructions.md` | GitHub Copilot 自动读取入口 |
| `prompts/add-note-prompt.md` | 本页 3 套通用 Prompt 的离线 Markdown 版本 |
| `prompts/interactive-diagram-template.html` | 零依赖交互图标准骨架（内置 `?embed=1` 嵌入模式与父页深浅主题自动联动） |

---

## 三、手动新增文章与附件速查

### 1. 目录与 Frontmatter

所有知识笔记按领域存放在 `src/content/posts/` 下（目录名自动成为 URL 路径，例如 `/posts/ai-infra/...`）：

```text
src/content/posts/
├── ai-infra/              # AI 基础设施、大模型训推与容错架构
├── distributed-systems/   # 分布式一致性、存储与调度
├── cloud-native/          # Kubernetes、网络与可观测
└── guide/                 # 维护模板与提示词指南
```

> [!NOTE]
> - 设为 `featured: true` 会固定展示在首页「精选专题」区；
> - 设为 `draft: true` 仅在本地 `npm run dev` 预览，不会发布到线上；
> - 二级 `##`、三级 `###` 标题会自动生成右侧「文章目录（TOC）」。

### 2. 附带高清 PDF 与内嵌交互式 HTML 图解

将附件放入 `public/assets/<专题名>/` 目录，在 `.mdx` 文章中引入 `getAssetPath` 自动适配 `/freedomtot-kb` 子路径（严禁硬编码 `/assets/...`）：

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

### 3. 本地校验与推送

```bash
# 确保 Node >= 22.23.4（推荐 Node 24）
npm run build
git add .
git commit -m "docs(ai-infra): add new topic"
git -c http.postBuffer=524288000 -c http.version=HTTP/1.1 push origin main
```

推送后 GitHub Actions 会在约 1 分钟内自动完成类型检查、静态构建与 Pagefind 中文搜索索引更新。
