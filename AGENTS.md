# AGENTS.md — FreedomTOT KB 工程与内容贡献规范

本仓库是 **FreedomTOT** 的个人通用技术知识库（基于 **AstroPaper v7** + Tailwind v4 + MDX + Pagefind），托管于 GitHub Pages：
- **在线站点**：`https://freedom-lwx.github.io/freedomtot-kb/`
- **GitHub 仓库**：`https://github.com/freedom-lwx/freedomtot-kb`
- **部署子路径（Base Path）**：`/freedomtot-kb`（由 `.github/workflows/deploy.yml` 在推送 `main` 时自动构建发布）

任何 AI Agent（Antigravity、Claude Code、Codex、Cursor、Windsurf、Copilot 等）在任意电脑上向本知识库添加或修改知识内容时，**必须严格遵循以下规范**。

---

## 一、目录组织规范

```text
freedomtot-kb/
├── src/content/posts/             # 全部知识文章（按领域建子目录）
│   ├── ai-infra/                  # AI 基础设施、大模型训推、容错、超节点、算子与通信
│   ├── distributed-systems/       # 分布式共识、存储、调度与一致性（按需新建）
│   ├── cloud-native/              # K8s、云原生网络、可观测性与基础设施（按需新建）
│   ├── engineering/               # 通用工程实践、性能调优、架构方法论（按需新建）
│   └── guide/                     # 知识库维护指南与写作模板
├── public/assets/<topic-slug>/    # 专题静态附件（交互式 HTML 图解、高清矢量 PDF、原图）
├── prompts/                       # 通用 AI 提示词与标准交互图模板
│   ├── add-note-prompt.md         # 可直接复制的通用 Prompt 集合
│   └── interactive-diagram-template.html  # 零依赖交互图标准骨架（支持 ?embed=1 与深浅主题联动）
└── astro-paper.config.ts          # 站点配置（请勿随意改动）
```

### 命名约定
- **领域目录**：全小写英文 kebab-case（如 `ai-infra`、`distributed-systems`、`llm-inference`）。
- **文章文件名**：全小写英文 kebab-case，语义清晰（如 `kv-cache-offloading.mdx`），避免中文文件名以防 URL 编码过长。
- **附件目录**：与文章 slug 对齐，放在 `public/assets/<topic-slug>/` 下。

---

## 二、文章 Frontmatter 与正文格式规范

### 1. 必填 Frontmatter Schema（来自 `src/content.config.ts`）

```yaml
---
author: FreedomTOT
pubDatetime: 2026-12-05T10:00:00Z   # 必须为合法 ISO 8601 UTC 时间（带 Z），不可加引号
modDatetime:                        # 可选：更新文章时填写 UTC ISO 时间
title: "清晰、直击核心的中文标题"
featured: false                     # 核心重磅专题可设为 true（置顶于首页精选区）
draft: false                        # 草稿设为 true，正式发布必须为 false
tags:
  - ai-infra                        # 第一个 tag 建议与领域目录一致
  - 大模型训练                      # 支持中英文 tag（2~5 个为宜，避免过度碎片化）
description: "1~2 句话提炼核心结论与价值，会直接显示在首页卡片和搜索引擎摘要中。"
---
```

### 2. 正文写作风格
- **结论前置**：开篇先用一句话或简明定位表说清核心关系与适用边界，避免铺垫冗长背景。
- **结构化层次**：统一从二级标题 `##` 开始（`#` 保留给文章标题），`##` / `###` 会自动生成 AstroPaper 右侧目录（TOC）。
- **善用 Callout 提示块**（已内置 `rehype-callouts`）：
  - `> [!TIP] 标题`：配套资源、最佳实践、快捷技巧
  - `> [!NOTE] 标题`：背景补充、术语边界
  - `> [!WARNING] 标题`：生产避坑点、约束红线
- **中英文排版**：中英文/数字之间保持适当空格；公式或特殊符号尽量清晰，复杂架构关系优先配对比表格或交互式 SVG 图解。

---

## 三、静态附件与子路径红线（最容易踩坑！）

本项目部署在子路径 **`/freedomtot-kb`**，**严禁在文章中硬编码 `/assets/...`、`/posts/...` 等根相对路径**！

### 正确引用方式（使用 `.mdx` + `getAssetPath`）
只要文章需要链接 PDF、图片或内嵌交互式 HTML，请使用 `.mdx` 后缀，并在 Frontmatter 下方引入 `getAssetPath`：

```mdx
import { getAssetPath } from "@/utils/withBase";

> [!TIP] 配套资料
> - **高清矢量 PDF**：<a href={getAssetPath("assets/<topic-slug>/diagram.pdf")} target="_blank" rel="noopener">在线预览 / 下载 PDF</a>
> - **交互图解全屏入口**：<a href={getAssetPath("assets/<topic-slug>/interactive.html")} target="_blank" rel="noopener">全屏打开交互图</a>

<div class="my-6">
  <iframe
    src={getAssetPath("assets/<topic-slug>/interactive.html?embed=1")}
    title="交互式架构图"
    loading="lazy"
    class="w-full rounded-lg border border-border"
    style="height: 520px;"
  ></iframe>
</div>
```

---

## 四、交互式 HTML 图解与矢量 PDF 制作规范

### 1. 交互式 HTML 图解（放入 `public/assets/<topic-slug>/`）
必须以 `prompts/interactive-diagram-template.html` 为骨架，严格满足：
- **零外部 CDN 依赖**：全部 CSS、JS、SVG 内联，保证断网双击或任意网络环境均可秒开。
- **支持 `?embed=1` 嵌入模式**：URL 带 `?embed=1` 时自动隐藏顶栏与外边距，无缝融入 AstroPaper 正文。
- **自动同步深浅主题**：嵌入模式下通过 `MutationObserver` 监听父窗口 `document.documentElement` 的 `data-theme`（`light`/`dark`），独立打开时读取 `localStorage.getItem("theme")`。
- **SVG 视觉质量**：矢量清晰，字号 ≥ 12px，严格检查文字长度与方框宽度，杜绝文字重叠、溢框或连线穿字。

### 2. 高清矢量 PDF（可选，按需生成）
当专题需要跨电脑传输或打印分享时：
- 使用独立打印 HTML（`@page { size: 297mm 210mm; margin: 0; }`，A4 横版，零外部 CDN，全矢量 SVG，`-webkit-print-color-adjust: exact`）；
- 通过本机 Chrome/Chromium headless 导出：
  ```bash
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    --headless=new --disable-gpu --no-sandbox \
    --user-data-dir=/tmp/chrome-pdf-profile \
    --no-pdf-header-footer \
    --print-to-pdf="public/assets/<topic-slug>/<name>.pdf" \
    "file:///abs/path/to/print-source.html"
  ```
- **导出后必须逐页视觉检查**，确认无空白尾页、无文字穿线或截断。

---

## 五、本地构建校验与推送流程（必做）

1. **Node 版本要求**：Astro 7 要求 **Node.js `>= 22.23.4`（推荐 Node 24）**。若默认 `node -v` 过低，请先切换至 Node 24（如 `nvm use 24` 或 `export PATH="/usr/local/bin:$PATH"`）。
2. **本地完整构建自检**：
   ```bash
   npm install        # 仅首次克隆或依赖变更时执行
   npm run build      # 依次执行 astro check → astro build → pagefind 索引
   ```
   必须确认 `astro check` 为 **0 errors**，且 `dist/` 中生成的 HTML 不含未带 `/freedomtot-kb` 前缀的站内绝对路径。
3. **禁止提交构建产物**：`dist/`、`node_modules/`、`.astro/`、`public/pagefind/` 均已在 `.gitignore` 中排除，切勿强制 `git add -f`。
4. **提交并推送**：
   ```bash
   git add .
   git commit -m "docs(<domain>): add <topic-title>"
   git -c http.postBuffer=524288000 -c http.version=HTTP/1.1 push origin main
   ```
   推送后 `.github/workflows/deploy.yml` 会在约 1 分钟内自动构建并发布到 https://freedom-lwx.github.io/freedomtot-kb/。
