<script setup lang="ts">
import { computed, reactive } from "vue";
import { useData, withBase } from "vitepress";

type LocaleKey = "zh" | "en" | "ja" | "ru" | "vi";

type LinkItem = {
  name: string;
  desc: Record<LocaleKey, string>;
  href: string;
  avatar?: string;
};

type FriendLinksCopy = {
  title: string;
  lead: string;
  open: string;
  noteTitle: string;
  noteDesc: string;
  githubCta: string;
};

const { page } = useData();

function resolveLocale(relativePath: string): LocaleKey {
  const match = relativePath.match(/^(en|ja|ru|vi)\//);
  return match ? (match[1] as LocaleKey) : "zh";
}

const localeKey = computed(() => resolveLocale(page.value.relativePath));

const githubIssuesUrl = "https://github.com/Monica-Pass/MonicaDocs/issues";

const links: LinkItem[] = [
  {
    name: "Monica Steam",
    desc: {
      zh: "独立、原生、面向 Steam 的 Android 客户端。",
      en: "An independent, native, Steam-oriented Android client.",
      ja: "Steam に特化した独立・ネイティブの Android クライアント。",
      ru: "Независимый нативный Android-клиент, ориентированный на Steam.",
      vi: "Ứng dụng Android độc lập, nguyên bản, hướng tới Steam.",
    },
    href: "https://monica-steam.github.io/",
    avatar: "/friends/monica_steam.png",
  },
  {
    name: "BetterHeybox",
    desc: {
      zh: "增强小黑盒功能的 LSPosed 模块。",
      en: "An LSPosed module that adds more features to Heybox.",
      ja: "小黑盒（Heybox）を強化する LSPosed モジュール。",
      ru: "Модуль LSPosed, добавляющий больше функций в Heybox.",
      vi: "Mô-đun LSPosed bổ sung tính năng cho Heybox.",
    },
    href: "https://github.com/Mrmiaomrzh/BetterHeybox",
  },
  {
    name: "Adai Blog",
    desc: {
      zh: "分享，学习有趣的知识",
      en: "Sharing and learning interesting knowledge.",
      ja: "面白い知識を共有し、学ぶブログ。",
      ru: "Блог о том, как делиться интересными знаниями и изучать их.",
      vi: "Chia sẻ và học hỏi những kiến thức thú vị.",
    },
    href: "https://adaiblog.github.io/",
    avatar: "https://adaiblog.github.io/img/adai.png",
  },
];

const copy: Record<LocaleKey, FriendLinksCopy> = {
  zh: {
    title: "友链",
    lead: "Monica 相关站点与朋友们的链接，欢迎交换友链。",
    open: "访问 ↗",
    noteTitle: "申请友链",
    noteDesc: "欢迎与本站互换友链。可在 GitHub 上发起 Issue 或 PR，附上站点名称与链接即可。",
    githubCta: "前往 GitHub 提交 →",
  },
  en: {
    title: "Friend Links",
    lead: "Links to Monica-related sites and friends. Exchanges are welcome.",
    open: "Visit ↗",
    noteTitle: "Link exchange",
    noteDesc: "Feel free to exchange links with us. Open an issue or PR on GitHub with your site name and URL.",
    githubCta: "Open an issue on GitHub →",
  },
  ja: {
    title: "リンク",
    lead: "Monica 関連サイトや仲間のリンク集です。相互リンク大歓迎。",
    open: "開く ↗",
    noteTitle: "相互リンク",
    noteDesc: "相互リンクを歓迎します。サイト名と URL を添えて、GitHub で Issue または PR をお送りください。",
    githubCta: "GitHub で送信 →",
  },
  ru: {
    title: "Дружеские ссылки",
    lead: "Ссылки на сайты, связанные с Monica, и друзей. Обмен ссылками приветствуется.",
    open: "Открыть ↗",
    noteTitle: "Обмен ссылками",
    noteDesc: "Приглашаем обменяться ссылками. Откройте issue или PR на GitHub, указав название и адрес сайта.",
    githubCta: "Открыть issue на GitHub →",
  },
  vi: {
    title: "Liên kết bạn bè",
    lead: "Liên kết đến các trang liên quan đến Monica và bạn bè. Hoan nghênh trao đổi liên kết.",
    open: "Mở ↗",
    noteTitle: "Trao đổi liên kết",
    noteDesc: "Hoan nghênh trao đổi liên kết. Hãy mở issue hoặc PR trên GitHub kèm tên và địa chỉ trang web.",
    githubCta: "Mở issue trên GitHub →",
  },
};

const brokenAvatars = reactive(new Set<string>());
const currentCopy = computed(() => copy[localeKey.value]);
</script>

<template>
  <section class="friend-links" aria-labelledby="friend-links-title">
    <header class="section-hero friend-links__hero">
      <div class="section-heading">
        <h1 id="friend-links-title">{{ currentCopy.title }}</h1>
        <p class="friend-links__lead">{{ currentCopy.lead }}</p>
      </div>
    </header>

    <div class="friend-links__grid">
      <a
        v-for="link in links"
        :key="link.href"
        class="friend-card"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          v-if="link.avatar && !brokenAvatars.has(link.href)"
          @error="brokenAvatars.add(link.href)"
          class="friend-card__avatar"
          :src="withBase(link.avatar)"
          alt=""
          loading="lazy"
        />
        <span v-else class="friend-card__avatar friend-card__avatar--fallback">{{ link.name.charAt(0) }}</span>
        <div class="friend-card__body">
          <h2>{{ link.name }}</h2>
          <p>{{ link.desc[localeKey] }}</p>
        </div>
        <span class="friend-card__arrow">{{ currentCopy.open }}</span>
      </a>
    </div>

    <section class="friend-links__note" :aria-label="currentCopy.noteTitle">
      <h2>{{ currentCopy.noteTitle }}</h2>
      <p>{{ currentCopy.noteDesc }}</p>
      <a class="friend-links__cta" :href="githubIssuesUrl" target="_blank" rel="noopener noreferrer">
        <i class="ri-github-fill" aria-hidden="true" /> {{ currentCopy.githubCta }}
      </a>
    </section>
  </section>
</template>

<style>
.friend-links {
  display: grid;
  gap: 14px;
  width: min(94%, 1180px);
  overflow-wrap: anywhere;
  margin: 16px auto 72px;
  color: var(--vp-c-text-1);
}

.friend-links__lead {
  margin-top: 12px;
  max-width: 640px;
  color: var(--vp-c-text-2);
  font-size: 1.05rem;
  line-height: 1.75;
}

.friend-links__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 310px), 1fr));
  gap: 8px;
}

.friend-card {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  column-gap: 14px;
  align-items: start;
  padding: 26px;
  background: var(--card-fill, var(--m-mint));
  color: var(--card-ink, var(--m-mint-ink));
  border-radius: 32px;
  transition: border-radius var(--m-spring), background-color var(--m-motion);
}
.friend-card:nth-child(3n + 2) { --card-fill: var(--m-peach); --card-ink: var(--m-peach-ink); --shape: var(--shape-flower); }
.friend-card:nth-child(3n) { --card-fill: var(--m-yellow); --card-ink: var(--m-yellow-ink); --shape: var(--shape-clover); }
.friend-card:is(:hover, :focus-visible) {
  border-radius: 16px;
  color: var(--m-on-primary-container);
  background: var(--m-primary-container);
}
.friend-card:is(:hover, :focus-visible) .friend-card__avatar {
  clip-path: var(--shape-pillow);
  rotate: -8deg;
}
.friend-card:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.friend-card__avatar {
  grid-row: 1 / span 2;
  width: 60px;
  height: 60px;
  object-fit: cover;
  clip-path: var(--shape, var(--shape-cookie));
  transition: clip-path var(--m-morph), rotate var(--m-spring);
}

.friend-card__avatar--fallback {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--m-panel);
  color: var(--m-on-primary-container);
  font-size: 26px;
  font-weight: 700;
}

.friend-card__body h2 {
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.3;
}

.friend-card__body p {
  margin-top: 6px;
  font-size: 0.9rem;
  line-height: 1.6;
}

.friend-card__arrow {
  grid-column: 2;
  margin-top: 16px;
  font-size: 0.85rem;
  font-weight: 600;
}

.friend-links__note {
  padding: clamp(22px, 3vw, 40px);
  background: var(--m-surface);
  border-radius: 24px 24px var(--m-radius) var(--m-radius);
}

.friend-links__note h2 {
  font-size: 1.2rem;
}

.friend-links__note p {
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
  line-height: 1.7;
}

.friend-links__cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  margin-top: 12px;
  padding: 8px 22px;
  background: var(--m-action);
  border-radius: var(--monica-cta-radius, 25px);
  color: var(--m-on-action);
  font-size: 0.9rem;
  font-weight: 600;
  transition: border-radius var(--m-spring);
}

.friend-links__cta:is(:hover, :focus-visible) {
  border-radius: 12px;
}

</style>
