import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "文章",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    sharePostIntro: "分享这篇文章：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "通过邮件分享",
    tagLabel: "标签",
    backToTop: "返回顶部",
    tableOfContents: "文章目录",
    goBack: "返回",
    editPage: "编辑此页",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "第",
  },
  home: {
    socialLinks: "链接",
    featured: "精选专题",
    recentPosts: "最新文章",
    allPosts: "全部文章",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "包含该标签的全部文章：",

    tagsTitle: "标签",
    tagsDesc: "按领域与关键词浏览全部知识笔记。",

    postsTitle: "全部文章",
    postsDesc: "沉淀在这里的所有技术文章、架构图解与工程笔记。",

    archivesTitle: "时间归档",
    archivesDesc: "按发布时间线归档的全部文章。",

    searchTitle: "全站搜索",
    searchDesc: "快速检索文章标题、正文关键词与技术概念...",
  },
  a11y: {
    skipToContent: "跳至正文",
    skipTableOfContents: "跳过目录",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换深浅主题",
    searchPlaceholder: "搜索文章...",
    noResults: "未找到匹配结果",
    goToPreviousPage: "上一页",
    goToNextPage: "下一页",
  },
  notFound: {
    title: "404 未找到页面",
    message: "抱歉，该页面不存在",
    goHome: "返回首页",
  },
} satisfies UIStrings;
