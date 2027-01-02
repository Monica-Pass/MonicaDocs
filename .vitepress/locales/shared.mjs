import { defineConfig } from "vitepress";
import llmstxt from "vitepress-plugin-llms";

export default defineConfig({
  title: "Monica",
  cleanUrls: false,
  lastUpdated: true,
  sitemap: {
    hostname: "https://Monica-Pass.github.io/MonicaDocs/",
    transformItems: (items) => {
      const permalinkItemBak = [];
      const permalinks = globalThis.VITEPRESS_CONFIG?.site?.themeConfig?.permalinks;
      items.forEach((item) => {
        const permalink = permalinks?.map[item.url];
        if (permalink) permalinkItemBak.push({ url: permalink, lastmod: item.lastmod });
      });
      return [...items, ...permalinkItemBak];
    },
  },
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/MonicaDocs/monica-m3e.svg" }],
    ["meta", { property: "og:type", content: "website" }],
  ],
  markdown: {
    lineNumbers: true,
    image: { lazyLoading: true },
  },
  themeConfig: {
    logo: { src: "/monica-m3e.svg", width: 36, height: 31, alt: "" },
    socialLinks: [{ icon: "github", link: "https://github.com/Monica-Pass/Monica" }],
    search: {
      provider: "local",
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: "搜索", buttonAriaLabel: "搜索文档" },
              modal: {
                displayDetails: "显示详细内容", resetButtonTitle: "清空搜索", backButtonTitle: "关闭搜索", noResultsText: "未找到相关内容",
                footer: { selectText: "选择", navigateText: "切换结果", closeText: "关闭" },
              },
            },
          },
          ja: {
            translations: {
              button: { buttonText: "検索", buttonAriaLabel: "ドキュメントを検索" },
              modal: {
                displayDetails: "詳細を表示", resetButtonTitle: "検索をクリア", backButtonTitle: "検索を閉じる", noResultsText: "検索結果がありません",
                footer: { selectText: "選択", navigateText: "移動", closeText: "閉じる" },
              },
            },
          },
          ru: {
            translations: {
              button: { buttonText: "Поиск", buttonAriaLabel: "Поиск по документации" },
              modal: {
                displayDetails: "Показать подробности", resetButtonTitle: "Очистить", backButtonTitle: "Закрыть поиск", noResultsText: "Ничего не найдено",
                footer: { selectText: "выбрать", navigateText: "перейти", closeText: "закрыть" },
              },
            },
          },
          vi: {
            translations: {
              button: { buttonText: "Tìm kiếm", buttonAriaLabel: "Tìm tài liệu" },
              modal: {
                displayDetails: "Hiện chi tiết", resetButtonTitle: "Xóa tìm kiếm", backButtonTitle: "Đóng tìm kiếm", noResultsText: "Không tìm thấy kết quả",
                footer: { selectText: "chọn", navigateText: "di chuyển", closeText: "đóng" },
              },
            },
          },
        },
      },
    },
  },
  vite: {
    // The LLMS plugin regenerates Markdown in dist while the dev server may be running.
    server: { watch: { ignored: ["**/.vitepress/dist/**"] } },
    plugins: [llmstxt()],
  },
});
