# GitHub Copilot Instructions

请严格遵循仓库根目录的 `AGENTS.md` 规范：
- 新文章存放于 `src/content/posts/<domain>/<slug>.md` 或 `.mdx`，Frontmatter 必须符合 `src/content.config.ts` Schema（`author: FreedomTOT`、UTC `pubDatetime`、`title`、`tags`、`description`）。
- 站点部署在子路径 `/freedomtot-kb`，所有静态附件放 `public/assets/<slug>/` 并使用 `.mdx` 中的 `getAssetPath("assets/...")` 引用，严禁硬编码根相对路径。
- 交互式 HTML 图解必须参考 `prompts/interactive-diagram-template.html`，保持零外部 CDN 依赖并支持 `?embed=1` 与父页面深浅主题联动。
- 提交前必须使用 Node >= 22.23.4 运行 `npm run build` 验证 `astro check` 0 errors。
