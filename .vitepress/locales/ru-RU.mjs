import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "ru-RU",
  description: "Monica — это локальный менеджер паролей с открытым исходным кодом.",
  markdown: {
    container: {
      tipLabel: "Подсказка",
      warningLabel: "Предупреждение",
      dangerLabel: "Опасность",
      infoLabel: "Информация",
      detailsLabel: "Подробнее",
    },
  },
  themeConfig: {
    darkModeSwitchLabel: "Тема",
    sidebarMenuLabel: "Меню",
    returnToTopLabel: "Вернуться наверх",
    lastUpdatedText: "Последнее обновление",
    outline: { level: [2, 4], label: "Навигация по странице" },
    docFooter: { prev: "Предыдущая страница", next: "Следующая страница" },
    nav: [
      { text: "Главная", link: "/ru/" },
      { text: "Эко-система", link: "/ru/ecosystem" },
      { text: "Скачать", link: "/ru/download" },
      { text: "Руководство", link: "/ru/guide/intro" },
      {
        text: "Вики",
        items: [
          { text: "Вики для пользователей", link: "/ru/reference/catalogue" },
          { text: "Вики для разработчиков", link: "/ru/reference/developer" },
        ],
      },
      {
        text: "Страницы",
        items: [
          { text: "Архив", link: "/ru/archives" },
          { text: "История коммитов", link: "/ru/commits" },
          { text: "Список статей", link: "/ru/articleOverview" },
          { text: "Друзья", link: "/ru/friends" },
        ],
      },
      { text: "Донат", link: "/ru/personal/" },
    ],
    editLink: {
      text: "Редактировать эту страницу на GitHub",
      pattern: "https://github.com/Monica-Pass/MonicaDocs/edit/main/:path",
    },
  },
});
