# FreedomTOT KB

**FreedomTOT** 的个人通用技术知识库与极简博客，基于 [AstroPaper](https://github.com/satnaing/astro-paper) 构建，通过 GitHub Actions 自动编译并托管于 GitHub Pages。

- **在线站点**：https://freedom-lwx.github.io/freedomtot-kb/
- **跨电脑 AI 写作与入库提示词**：https://freedom-lwx.github.io/freedomtot-kb/posts/guide/how-to-add-new-notes/
- **技术栈**：Astro + Tailwind CSS v4 + MDX + Pagefind 全站检索 + 交互式 SVG 图解 + 高清矢量 PDF

## 目录结构

```text
freedomtot-kb/
├── AGENTS.md                       # 跨 Agent 通用工程与内容贡献规范（自动生效）
├── CLAUDE.md                       # Claude Code 指令入口
├── prompts/                        # 跨电脑可复用 Prompt 与交互图标准骨架模板
│   ├── add-note-prompt.md          # 3 套即贴即用 Prompt 集合
│   └── interactive-diagram-template.html
├── astro-paper.config.ts           # 站点标题、作者、社交链接与功能开关
├── astro.config.ts                 # Astro 与 /freedomtot-kb 子路径配置
├── src/
│   ├── content/
│   │   ├── posts/                  # 按领域存放 Markdown / MDX 知识笔记
│   │   │   ├── ai-infra/           # AI 基础设施与大模型工程专题
│   │   │   └── guide/              # 知识库维护与 AI 提示词速查
│   │   └── pages/about.md          # 关于页面
│   └── i18n/lang/zh.ts             # 中文界面文案
└── public/
    └── assets/                     # 静态附件（独立交互 HTML 图解、高清矢量 PDF）
```

## 跨电脑使用方式

- **有本地环境 + AI Coding Agent**：`git clone https://github.com/freedom-lwx/freedomtot-kb.git` 后用 Antigravity / Claude Code / Codex / Cursor 打开，Agent 会自动遵循 `AGENTS.md` 按格式新增文章、内嵌交互图与 PDF 并执行 `npm run build` 校验。
- **仅网页版 AI**：打开 [写作与提示词指南](https://freedom-lwx.github.io/freedomtot-kb/posts/guide/how-to-add-new-notes/) 或 [`prompts/add-note-prompt.md`](./prompts/add-note-prompt.md) 复制模板生成标准 Markdown，直接在 GitHub 网页提交即可自动上线。

## 本地开发命令（需 Node >= 22.23.4，推荐 Node 24）

```bash
npm install
npm run dev      # 本地预览 http://localhost:4321/freedomtot-kb/
npm run build    # 构建静态站点并生成 Pagefind 搜索索引
```
