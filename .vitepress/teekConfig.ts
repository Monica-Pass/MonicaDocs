import { defineTeekConfig } from "vitepress-theme-teek/config";
import { version } from "vitepress-theme-teek/es/version";

export const excludedDocs = ["**/README.md", "**/README.en.md", "**/CLAUDE.md"];

export const teekConfig = defineTeekConfig({
  teekHome: false, // 是否开启博客首页
  vpHome: true, // 是否隐藏 VP 首页
  sidebarTrigger: true, // 是否开启侧边栏折叠功能
  author: { name: "JoyinJoester", link: "https://github.com/JoyinJoester" },
  footerInfo: {
    theme: {
      name: `Web Theme By Teek@${version}`,
    },
    copyright: {
      createYear: 2025,
      suffix: "Monica Team. All rights reserved.",
    },
  },
  codeBlock: {
    copiedDone: (TkMessage) => TkMessage.success("复制成功！"),
  },
  toComment: { enabled: false },
  articleShare: { enabled: true },
  themeEnhance: {
    enabled: true,
    position: "top",
    themeColor: {
      defaultColorName: "vp-primary",
    },
  },
  vitePlugins: {
    fileContentLoaderIgnore: excludedDocs,
    // The generated reference/ prefix would take precedence over both Wiki menus.
    sidebar: false,
    // VitePress rewrites already include the locale. Teek would prepend it again.
    permalink: false,
  },
});
