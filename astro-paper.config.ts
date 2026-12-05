import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://freedom-lwx.github.io",
    title: "FreedomTOT KB",
    description:
      "FreedomTOT 的个人技术知识库与博客 —— 持续沉淀 AI Infra、大模型训推架构、分布式系统与工程图解。",
    author: "FreedomTOT",
    profile: "https://github.com/freedom-lwx",
    ogImage: "default-og.jpg",
    lang: "zh",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/freedom-lwx/freedomtot-kb/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/freedom-lwx/freedomtot-kb" },
    { name: "mail", url: "mailto:822236252@qq.com" },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=分享一篇文章&body=" },
  ],
});
