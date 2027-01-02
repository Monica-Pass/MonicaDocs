import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "en-US",
  description: "Monica is an open-source, local-first password manager.",
  markdown: {
    container: {
      tipLabel: "TIP",
      warningLabel: "WARNING",
      dangerLabel: "DANGER",
      infoLabel: "INFO",
      detailsLabel: "Details",
    },
  },
  themeConfig: {
    darkModeSwitchLabel: "Appearance",
    sidebarMenuLabel: "Menu",
    returnToTopLabel: "Return to top",
    lastUpdatedText: "Last updated",
    outline: { level: [2, 4], label: "On this page" },
    docFooter: { prev: "Previous page", next: "Next page" },
    nav: [
      { text: "Home", link: "/en/" },
      { text: "Ecosystem", link: "/en/ecosystem" },
      { text: "Download", link: "/en/download" },
      { text: "Guide", link: "/en/guide/intro" },
      {
        text: "Wiki",
        items: [
          { text: "User Wiki", link: "/en/reference/catalogue" },
          { text: "Developer Wiki", link: "/en/reference/developer" },
        ],
      },
      {
        text: "Features",
        items: [
          { text: "Archives", link: "/en/archives" },
          { text: "Commit history", link: "/en/commits" },
          { text: "Overview", link: "/en/articleOverview" },
          { text: "Friends", link: "/en/friends" },
        ],
      },
      { text: "Sponsor", link: "/en/personal/" },
    ],
    editLink: {
      text: "Edit this page on GitHub",
      pattern: "https://github.com/Monica-Pass/MonicaDocs/edit/main/:path",
    },
  },
});
