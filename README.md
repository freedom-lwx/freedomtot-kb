# FreedomTOT KB

**FreedomTOT** 的个人通用技术知识库与极简博客，基于 [AstroPaper](https://github.com/satnaing/astro-paper) 构建，通过 GitHub Actions 自动编译并托管于 GitHub Pages。

- **在线站点**：https://freedom-lwx.github.io/freedomtot-kb/
- **技术栈**：Astro + Tailwind CSS v4 + MDX + Pagefind 全站检索 + 交互式 SVG 图解 + 高清矢量 PDF

## 目录结构

```text
freedomtot-kb/
├── astro-paper.config.ts           # 站点标题、作者、社交链接与功能开关
├── astro.config.ts                 # Astro 与 /freedomtot-kb 子路径配置
├── src/
│   ├── content/
│   │   ├── posts/                  # 按领域存放 Markdown / MDX 知识笔记
│   │   │   ├── ai-infra/           # AI 基础设施与大模型工程专题
│   │   │   └── guide/              # 知识库维护与写作模板
│   │   └── pages/about.md          # 关于页面
│   └── i18n/lang/zh.ts             # 中文界面文案
└── public/
    └── assets/                     # 静态附件（独立交互 HTML 图解、高清矢量 PDF）
```

## 本地开发与新增内容

```bash
npm install
npm run dev      # 本地预览 http://localhost:4321/freedomtot-kb/
npm run build    # 构建静态站点并生成 Pagefind 搜索索引
```

新增文章只需在 `src/content/posts/<领域>/` 下创建 `.md` 或 `.mdx` 文件并推送到 `main` 分支，GitHub Actions 将自动重新构建并发布。
