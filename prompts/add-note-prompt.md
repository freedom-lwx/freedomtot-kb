# FreedomTOT KB 跨电脑通用 AI 提示词集合

不管你在哪台电脑、使用哪种 AI 工具（本地 Coding Agent 或网页版对话 AI），都可以直接复制下面对应场景的 Prompt，把零散资料、技术讨论或代码研究按统一格式沉淀进 `freedomtot-kb`。

---

## 场景一：其它电脑上使用 AI Coding Agent（推荐，全自动入库并推送）

先在新电脑克隆仓库并用 Antigravity / Claude Code / Codex / Cursor 等打开 `freedomtot-kb` 目录，然后直接粘贴：

```text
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
```

---

## 场景二：刚在某个 AI 对话里深聊完一个专题，一键整理进本地知识库

当你已经在另一台电脑的 Agent 对话里和 AI 讨论透了一个技术主题，直接发这一句：

```text
请把我本地的知识库仓库 freedomtot-kb（如本地还没有请先 git clone https://github.com/freedom-lwx/freedomtot-kb.git）的 AGENTS.md 规范读一遍，然后把我们刚才讨论的完整技术内容沉淀为一篇结构化 MDX 文章入库：
1. 结论前置、补充对比表格与生产避坑点；
2. 参考 prompts/interactive-diagram-template.html 为核心机制制作 1~2 张零依赖可交互 SVG 图解，放入 public/assets/<slug>/ 并在文章正文中用 getAssetPath + iframe (?embed=1) 内嵌；
3. 如内容较长，同步生成一份 A4 横版高清矢量 PDF 放到同目录并在文章顶部提供预览/下载入口；
4. 运行 npm run build 校验通过后 commit 并 push 到 origin main，确认 GitHub Actions 部署成功。
```

---

## 场景三：没有本地开发环境，仅用网页版 AI（ChatGPT / Gemini / Claude / DeepSeek）生成标准文章

如果你在不能装 Node 的电脑上，只想让网页版 AI 输出标准文件，再直接去 GitHub 网页上传（上传后 GitHub Actions 会自动构建上线）：

```text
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
   - 一级标题留给 title，正文从 `##` 开始（自动生成文章目录）；
   - 结论前置，善用对比表格、流程图（纯文本或 Mermaid）和 Callout 块（`> [!TIP]`、`> [!NOTE]`、`> [!WARNING]`）；
   - 结尾总结「工程落地要点 / 避坑指南」；
   - 不要出现硬编码的根路径链接（如 `/assets/...`）。
4. 最后直接输出完整的 Markdown 代码块，方便我一键复制到 GitHub 网页创建文件提交。

原始资料如下：
<<<
在此粘贴你的原始笔记或资料
>>>
```
