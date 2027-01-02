<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";

type LocaleKey = "zh" | "en" | "ja" | "ru" | "vi";
type CardKey = "android" | "ios" | "windows" | "cloud" | "browser" | "wear";
type CardConfig = {
  key: CardKey;
  shape: string;
  tone: string;
  href: string;
  external?: boolean;
};
type CardCopy = {
  title: string;
  kicker: string;
  description: string;
};

type EcosystemCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  metrics: Array<{ value: string; label: string }>;
  cards: Record<CardKey, CardCopy>;
  principlesTitle: string;
  readMore: string;
  principles: Array<{ title: string; description: string }>;
};

const { page } = useData();

function resolveLocale(relativePath: string): LocaleKey {
  const match = relativePath.match(/^(en|ja|ru|vi)\//);
  return match ? (match[1] as LocaleKey) : "zh";
}

const localeKey = computed(() => resolveLocale(page.value.relativePath));
const localePrefix = computed(() => (localeKey.value === "zh" ? "" : `/${localeKey.value}`));
const pageLink = (path: string) => withBase(`${localePrefix.value}${path}.html`);

const cardConfigs: Record<CardKey, CardConfig> = {
  android: { key: "android", shape: "cookie", tone: "mint", href: "/ecosystem/AndroidReadme" },
  ios: { key: "ios", shape: "clover", tone: "peach", href: "/ecosystem/iOSReadme" },
  windows: { key: "windows", shape: "pillow", tone: "primary", href: "/ecosystem/WindowsReadme" },
  cloud: { key: "cloud", shape: "flower", tone: "yellow", href: "/ecosystem/MonicaCloudReadme" },
  browser: { key: "browser", shape: "sunny", tone: "mint", href: "/ecosystem/BrowserReadme" },
  wear: { key: "wear", shape: "gem", tone: "peach", href: "https://github.com/Monica-Pass/Monica-for-Wear", external: true },
};

const cardOrder: CardKey[] = ["android", "ios", "windows", "cloud", "browser", "wear"];

const copy: Record<LocaleKey, EcosystemCopy> = {
  zh: {
    eyebrow: "Monica Ecosystem",
    title: "一个本地优先的密码管理生态",
    lead: "从 Android、iOS、Wear 到 Windows，Monica 把安全、可迁移和跨端协作放在同一张地图上。这里是所有客户端与技术路线的入口。",
    primaryCta: "查看 Android 客户端",
    secondaryCta: "Monica 用户 Wiki",
    metrics: [
      { value: "6", label: "生态方向" },
      { value: "Local", label: "本地优先" },
      { value: "MDBX", label: "数据加密" },
    ],
    cards: {
      android: {
        title: "Monica for Android",
        kicker: "Android",
        description: "聚合 Bitwarden 同步能力与 KeePass 数据兼容，面向日常高频密码管理。",
      },
      ios: {
        title: "Monica for iOS",
        kicker: "iOS",
        description: "围绕本地保险库、恢复性和系统体验，在 iPhone 上开发安全密码管理，目前处于开发与真机验收阶段。",
      },
      windows: {
        title: "Monica by Avalonia",
        kicker: "跨桌面平台",
        description: "Windows x64 · Linux x64 · macOS arm64 / x64",
      },
      cloud: {
        title: "Monica Cloud",
        kicker: "Cloud",
        description: "零知识同步服务与 Web 保险库：自托管核心 v0.1.0 已发布，官方托管与多端接入推进中。",
      },
      browser: {
        title: "Monica for Extension",
        kicker: "Browser",
        description: "浏览器端扩展，在网页中完成账号密码的智能自动填充与快捷访问。",
      },
      wear: {
        title: "Monica for Wear",
        kicker: "Wear OS",
        description: "独立运行的 Wear OS 验证器与 Steam Guard 客户端，支持本地加密与 Android 局域网同步。",
      },
    },
    principlesTitle: "设计原则",
    readMore: "查看详情",
    principles: [
      { title: "本地可控", description: "核心数据优先掌握在用户设备中，减少对单一云端的依赖。" },
      { title: "开放迁移", description: "兼容成熟密码库生态，让数据迁移更自由。" },
      { title: "跨端一致", description: "各平台结合自身特点，围绕本地优先的方向持续探索。" },
    ],
  },
  en: {
    eyebrow: "Monica Ecosystem",
    title: "A local-first password ecosystem",
    lead: "From Android and iOS to Wear and Windows, Monica connects security, portability, and cross-device workflows in one map. This is the gateway to every client and technical track.",
    primaryCta: "Explore Android",
    secondaryCta: "Monica User Wiki",
    metrics: [
      { value: "6", label: "Ecosystem tracks" },
      { value: "Local", label: "First by design" },
      { value: "MDBX", label: "Data encryption" },
    ],
    cards: {
      android: {
        title: "Monica for Android",
        kicker: "Android",
        description: "Combines Bitwarden-style sync with KeePass data compatibility for everyday password workflows.",
      },
      ios: {
        title: "Monica for iOS",
        kicker: "iOS",
        description: "An iPhone client focused on local vaults and native behavior, currently in development and device testing.",
      },
      windows: {
        title: "Monica by Avalonia",
        kicker: "Cross-desktop platform",
        description: "Windows x64 · Linux x64 · macOS arm64 / x64",
      },
      cloud: {
        title: "Monica Cloud",
        kicker: "Cloud",
        description: "Zero-knowledge sync server and web vault: self-hosted v0.1.0 released; managed hosting and client integrations in progress.",
      },
      browser: {
        title: "Monica for Extension",
        kicker: "Browser",
        description: "A browser extension for smart autofill and quick access to your credentials across the web.",
      },
      wear: {
        title: "Monica for Wear",
        kicker: "Wear OS",
        description: "A standalone Wear OS authenticator and Steam Guard client with local encryption and Android LAN sync.",
      },
    },
    principlesTitle: "Design Principles",
    readMore: "Read more",
    principles: [
      { title: "Local control", description: "Core vault data stays primarily under the user's control on their own devices." },
      { title: "Open migration", description: "Compatibility with mature vault ecosystems keeps importing and leaving humane." },
      { title: "Cross-platform consistency", description: "Each client follows a local-first direction while respecting its platform." },
    ],
  },
  ja: {
    eyebrow: "Monica Ecosystem",
    title: "ローカルファーストのパスワード管理エコシステム",
    lead: "Android、iOS、Wear、Windows をつなぎ、安全性、移行性、クロスデバイス運用を一枚の地図にまとめます。ここが各クライアントと技術文書への入口です。",
    primaryCta: "Android を見る",
    secondaryCta: "Monica ユーザー Wiki",
    metrics: [
      { value: "6", label: "エコシステム" },
      { value: "Local", label: "ローカル優先" },
      { value: "MDBX", label: "データ暗号化" },
    ],
    cards: {
      android: {
        title: "Monica for Android",
        kicker: "Android",
        description: "Bitwarden 風の同期と KeePass データ互換性を組み合わせ、日常的なパスワード管理を支えます。",
      },
      ios: {
        title: "Monica for iOS",
        kicker: "iOS",
        description: "ローカル保管庫とネイティブ体験を重視した iPhone クライアント。開発と実機検証が進行中です。",
      },
      windows: {
        title: "Monica by Avalonia",
        kicker: "クロスデスクトッププラットフォーム",
        description: "Windows x64 · Linux x64 · macOS arm64 / x64",
      },
      cloud: {
        title: "Monica Cloud",
        kicker: "Cloud",
        description: "ゼロ知識同期サーバー & Web 保管庫：セルフホスト版 v0.1.0 公開済み、公式マネージドと各端末連携を推進中。",
      },
      browser: {
        title: "Monica for Extension",
        kicker: "Browser",
        description: "ウェブページでパスワードのスマート自動入力とクイックアクセスを実現するブラウザ拡張機能。",
      },
      wear: {
        title: "Monica for Wear",
        kicker: "Wear OS",
        description: "Wear OS 向けの独立した認証アプリと Steam Guard クライアント。ローカル暗号化と Android との LAN 同期に対応。",
      },
    },
    principlesTitle: "設計原則",
    readMore: "詳しく見る",
    principles: [
      { title: "ローカル制御", description: "中核データはユーザー自身の端末で管理できることを優先します。" },
      { title: "開かれた移行", description: "成熟したパスワード管理エコシステムとの互換性を重視します。" },
      { title: "クロス端末の一貫性", description: "各端末の自然な体験と共通の安全モデルを両立します。" },
    ],
  },
  ru: {
    eyebrow: "Monica Ecosystem",
    title: "Локальная экосистема управления паролями",
    lead: "Android, iOS, Wear и Windows объединяются вокруг безопасности, переносимости данных и понятных рабочих процессов. Здесь собраны входы во все клиенты и технические направления.",
    primaryCta: "Открыть Android",
    secondaryCta: "Вики Monica",
    metrics: [
      { value: "6", label: "Экосистема" },
      { value: "Local", label: "Локальный подход" },
      { value: "MDBX", label: "Шифрование данных" },
    ],
    cards: {
      android: {
        title: "Monica for Android",
        kicker: "Android",
        description: "Сочетает синхронизацию в стиле Bitwarden и совместимость с данными KeePass для ежедневной работы.",
      },
      ios: {
        title: "Monica for iOS",
        kicker: "iOS",
        description: "Клиент для iPhone с локальным хранилищем находится в разработке и проходит проверку на устройствах.",
      },
      windows: {
        title: "Monica by Avalonia",
        kicker: "Кроссплатформенная настольная платформа",
        description: "Windows x64 · Linux x64 · macOS arm64 / x64",
      },
      cloud: {
        title: "Monica Cloud",
        kicker: "Cloud",
        description: "Сервер синхронизации с нулевым разглашением и веб-хранилище: self-hosted v0.1.0 выпущен, готовятся хостинг и клиенты.",
      },
      browser: {
        title: "Monica for Extension",
        kicker: "Browser",
        description: "Браузерное расширение для умного автозаполнения и быстрого доступа к учётным данным в вебе.",
      },
      wear: {
        title: "Monica for Wear",
        kicker: "Wear OS",
        description: "Автономный клиент аутентификатора и Steam Guard для Wear OS с локальным шифрованием и синхронизацией по LAN с Android.",
      },
    },
    principlesTitle: "Принципы",
    readMore: "Подробнее",
    principles: [
      { title: "Локальный контроль", description: "Основные данные остаются под контролем пользователя на его устройствах." },
      { title: "Открытая миграция", description: "Совместимость с зрелыми экосистемами делает перенос данных спокойнее." },
      { title: "Единая модель", description: "Каждый клиент развивается с учётом своей платформы и локального подхода." },
    ],
  },
  vi: {
    eyebrow: "Monica Ecosystem",
    title: "Hệ sinh thái mật khẩu ưu tiên cục bộ",
    lead: "Từ Android, iOS, Wear đến Windows, Monica kết nối bảo mật, khả năng di chuyển dữ liệu và quy trình đa thiết bị trong cùng một bản đồ.",
    primaryCta: "Xem Android",
    secondaryCta: "Wiki người dùng Monica",
    metrics: [
      { value: "6", label: "Hệ sinh thái" },
      { value: "Local", label: "Ưu tiên cục bộ" },
      { value: "MDBX", label: "Mã hóa dữ liệu" },
    ],
    cards: {
      android: {
        title: "Monica for Android",
        kicker: "Android",
        description: "Kết hợp đồng bộ kiểu Bitwarden với khả năng tương thích dữ liệu KeePass cho nhu cầu hằng ngày.",
      },
      ios: {
        title: "Monica for iOS",
        kicker: "iOS",
        description: "Ứng dụng iPhone ưu tiên kho cục bộ, đang phát triển và kiểm thử trên thiết bị.",
      },
      windows: {
        title: "Monica by Avalonia",
        kicker: "Nền tảng đa desktop",
        description: "Windows x64 · Linux x64 · macOS arm64 / x64",
      },
      cloud: {
        title: "Monica Cloud",
        kicker: "Cloud",
        description: "Máy chủ đồng bộ zero-knowledge & web vault: bản tự lưu trữ v0.1.0 đã phát hành, bản chính thức và client đang triển khai.",
      },
      browser: {
        title: "Monica for Extension",
        kicker: "Browser",
        description: "Tiện ích mở rộng trình duyệt giúp tự động điền và truy cập nhanh mật khẩu trên web.",
      },
      wear: {
        title: "Monica for Wear",
        kicker: "Wear OS",
        description: "Ứng dụng xác thực và Steam Guard độc lập cho Wear OS, hỗ trợ mã hóa cục bộ và đồng bộ qua LAN từ Android.",
      },
    },
    principlesTitle: "Nguyên tắc thiết kế",
    readMore: "Xem thêm",
    principles: [
      { title: "Kiểm soát cục bộ", description: "Dữ liệu lõi ưu tiên nằm dưới quyền kiểm soát của người dùng trên thiết bị riêng." },
      { title: "Di chuyển mở", description: "Tương thích với các hệ sinh thái trưởng thành để việc nhập và rời đi nhẹ nhàng hơn." },
      { title: "Nhất quán đa nền tảng", description: "Mỗi ứng dụng theo hướng ưu tiên cục bộ và phù hợp với nền tảng của mình." },
    ],
  },
};

const currentCopy = computed(() => copy[localeKey.value]);
const cards = computed(() =>
  cardOrder.map((key) => ({
    ...cardConfigs[key],
    ...currentCopy.value.cards[key],
  })),
);

const labels = {
  zh: { collection: "探索 Monica", products: "为不同场景而生", productIntro: "选择适合你的平台，了解每个项目的功能与进展。", principles: "共同的方向", note: "各项目的功能与进度可能不同，请以详情页为准。", status: ["1.0.335", "开发中", "v0.5.2", "自托管版已发布", "v1.0.108", "预览版"] },
  en: { collection: "Explore Monica", products: "Made for different moments", productIntro: "Find your platform and explore each project's capabilities and progress.", principles: "A shared direction", note: "Features and progress vary by project. See each page for details.", status: ["1.0.335", "In development", "v0.5.2", "Self-hosted release", "v1.0.108", "Preview"] },
  ja: { collection: "Monica を探す", products: "さまざまな場面に", productIntro: "プラットフォームを選び、各プロジェクトの機能と進捗をご覧ください。", principles: "共通の方向性", note: "機能と進捗はプロジェクトによって異なります。詳細ページをご確認ください。", status: ["1.0.335", "開発中", "v0.5.2", "セルフホスト版公開済み", "v1.0.108", "プレビュー版"] },
  ru: { collection: "Откройте Monica", products: "Для разных задач", productIntro: "Выберите платформу и узнайте о возможностях и состоянии каждого проекта.", principles: "Общее направление", note: "Возможности и этапы разработки различаются. Подробности — на страницах проектов.", status: ["1.0.335", "В разработке", "v0.5.2", "Выпущена серверная версия", "v1.0.108", "Предварительная версия"] },
  vi: { collection: "Khám phá Monica", products: "Cho từng nhu cầu", productIntro: "Chọn nền tảng và tìm hiểu tính năng cũng như tiến độ của từng dự án.", principles: "Định hướng chung", note: "Tính năng và tiến độ khác nhau giữa các dự án. Xem trang chi tiết để biết thêm.", status: ["1.0.335", "Đang phát triển", "v0.5.2", "Đã phát hành bản tự lưu trữ", "v1.0.108", "Bản xem trước"] },
} satisfies Record<LocaleKey, { collection: string; products: string; productIntro: string; principles: string; note: string; status: string[] }>;
const organizationTitle: Record<LocaleKey, string> = {
  zh: "关于 Monica Pass 组织",
  en: "About Monica Pass",
  ja: "Monica Pass について",
  ru: "Об организации Monica Pass",
  vi: "Giới thiệu tổ chức Monica Pass",
};
const iconToolName: Record<LocaleKey, string> = {
  zh: "Monica 图标配色",
  en: "Monica icon colors",
  ja: "Monica アイコンの配色",
  ru: "Цвета значка Monica",
  vi: "Màu biểu tượng Monica",
};
const relatedProjects = computed(() => [
  { name: "Monica KMP", url: "https://github.com/Monica-Pass/Monica-KMP" },
  { name: "MDBX", url: "https://github.com/Monica-Pass/Mdbx" },
  { name: "Monica CLI", url: "https://github.com/Monica-Pass/Monica-cli" },
  { name: "Monica F-Droid", url: "https://github.com/Monica-Pass/Monica-Fdroid" },
  { name: "Monica Docs", url: "https://github.com/Monica-Pass/MonicaDocs" },
  { name: iconToolName[localeKey.value], url: "https://joyinjoester.github.io/monica-ico/" },
  { name: "Monica CE (fork)", url: "https://github.com/Monica-Pass/Monica-CE" },
]);
const relatedHeading: Record<LocaleKey, string> = {
  zh: "相关开源项目", en: "Related open-source projects", ja: "関連オープンソースプロジェクト",
  ru: "Связанные проекты с открытым кодом", vi: "Các dự án mã nguồn mở liên quan",
};
const currentLabels = computed(() => labels[localeKey.value]);
const icons: Record<CardKey, string> = { android: "ri-android-line", ios: "ri-apple-line", windows: "ri-computer-line", cloud: "ri-cloud-line", browser: "ri-window-line", wear: "ri-device-line" };
</script>

<template>
  <section class="eco" aria-labelledby="ecosystem-title">
    <header class="eco-hero">
      <div class="eco-hero__main">
        <p class="eco-eyebrow"><span class="eco-eyebrow__line" />{{ currentCopy.eyebrow }}</p>
        <h1 id="ecosystem-title">{{ currentCopy.title }}</h1>
        <p class="eco-hero__lead">{{ currentCopy.lead }}</p>
        <div class="eco-actions">
          <a class="eco-button eco-button--primary" :href="pageLink('/ecosystem/AndroidReadme')">{{ currentCopy.primaryCta }} <i class="ri-arrow-right-up-line" aria-hidden="true" /></a>
          <a class="eco-button eco-button--secondary" :href="pageLink('/reference/catalogue')">{{ currentCopy.secondaryCta }} <i class="ri-arrow-right-line" aria-hidden="true" /></a>
          <a class="eco-button eco-button--secondary" :href="pageLink('/ecosystem/organization')">{{ organizationTitle[localeKey] }} <i class="ri-group-line" aria-hidden="true" /></a>
        </div>
      </div>
      <div class="eco-mosaic">
        <a v-for="card in cards" :key="card.key" class="m-interactive"
          :href="card.external ? card.href : pageLink(card.href)"
          :target="card.external ? '_blank' : undefined" :rel="card.external ? 'noopener noreferrer' : undefined" :aria-label="card.title" :title="card.title"
          :class="['eco-' + card.key, 'tone-' + card.tone]">
          <span class="m-shape" :style="{ '--shape': 'var(--shape-' + card.shape + ')' }">
            <i :class="icons[card.key]" aria-hidden="true" />
          </span>
        </a>
      </div>
    </header>

    <section class="eco-products" aria-labelledby="eco-products-title">
      <div class="eco-section-heading">
        <div><p class="eco-section-index">{{ currentLabels.collection }}</p><h2 id="eco-products-title">{{ currentLabels.products }}</h2><p>{{ currentLabels.productIntro }}</p></div>
      </div>
      <div class="eco-grid">
        <a v-for="(card, index) in cards" :key="card.key" class="eco-card m-interactive"
          :class="'tone-' + card.tone" :href="card.external ? card.href : pageLink(card.href)"
          :target="card.external ? '_blank' : undefined" :rel="card.external ? 'noopener noreferrer' : undefined"
          :style="{ '--shape': 'var(--shape-' + card.shape + ')' }">
          <div class="eco-card__top">
            <span class="m-shape"><i :class="icons[card.key]" aria-hidden="true" /></span>
            <span class="eco-status">{{ currentLabels.status[index] }}</span>
          </div>
          <h3>{{ card.title }}</h3>
          <p>{{ card.description }}</p>
          <div class="eco-card__footer">
            <span>{{ currentCopy.readMore }}</span><i class="ri-arrow-right-up-line" aria-hidden="true" />
          </div>
        </a>
      </div>
      <p class="eco-note"><i class="ri-information-line" aria-hidden="true" /> {{ currentLabels.note }}</p>
    </section>

    <section class="eco-related" aria-labelledby="eco-related-title">
      <div class="eco-section-heading"><h2 id="eco-related-title">{{ relatedHeading[localeKey] }}</h2></div>
      <div class="eco-related__links"><a v-for="project in relatedProjects" :key="project.url" :href="project.url" target="_blank" rel="noopener noreferrer">{{ project.name }} <i class="ri-arrow-right-up-line" aria-hidden="true" /></a></div>
    </section>
    <section class="eco-principles" aria-labelledby="eco-principles-title">
      <div class="eco-section-heading"><div><h2 id="eco-principles-title">{{ currentLabels.principles }}</h2></div></div>
      <div class="eco-principles__grid"><article v-for="(principle, index) in currentCopy.principles" :key="principle.title"><i :class="['ri-lock-2-line', 'ri-swap-line', 'ri-device-line'][index]" aria-hidden="true" /><h3>{{ principle.title }}</h3><p>{{ principle.description }}</p></article></div>
    </section>
  </section>
</template>

<style scoped>
.eco {
  width: min(1180px, 94%);
  margin: 24px auto 96px;
  overflow-wrap: anywhere;
}
.eco :is(h1, h2, h3, p) { margin: 0; padding: 0; border: 0; }
.eco a { text-decoration: none; }
.eco-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
  align-items: center;
  padding: var(--m-inset);
  gap: 24px;
  border-radius: var(--m-radius);
  background: var(--m-surface);
}
.eco-eyebrow, .eco-section-index {
  font-weight: 700;
  color: var(--vp-c-brand-1);
  font-size: 14px;
}
.eco h1 {
  font-size: clamp(36px, 4.2vw, 62px);
  line-height: 1.14;
  margin-block: 16px;
  letter-spacing: -.02em;
  font-weight: var(--m-weight-display);
  text-wrap: balance;
  color: var(--m-on-primary-container);
}
.eco-hero__lead, .eco-card p, .eco-principles p, .eco-section-heading h2 + p {
  line-height: 1.75;
  color: var(--vp-c-text-2);
}
.eco-hero__lead { max-width: 55ch; }
.eco-actions, .eco-related__links { display: flex; flex-wrap: wrap; gap: 10px; }
.eco-actions { margin-top: 28px; }
.eco-button, .eco-related__links a {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  padding: 13px 22px;
  background: var(--m-primary-container);
  color: var(--m-on-primary-container);
  font-size: 15px;
  font-weight: 650;
  border-radius: var(--monica-cta-radius);
  transition: border-radius var(--m-spring), scale var(--m-spring);
}
.eco-button--primary { color: var(--m-on-action); background: var(--m-action); }
.eco-button:is(:hover,:focus-visible), .eco-related__links a:is(:hover,:focus-visible) { border-radius: 14px; }
.eco-button:active, .eco-related__links a:active { scale: .96; }
.eco-mosaic {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  align-items: center;
  justify-items: center;
  rotate: -9deg;
  padding: 4%;
}
.eco-mosaic a { width: 100%; grid-column: span 2; border-radius: 50%; }
.eco-mosaic .m-shape { width: 100%; font-size: clamp(26px, 4vw, 58px); vertical-align: middle; }
.eco-mosaic .eco-windows, .eco-card:nth-child(3) { --shape-hover: var(--shape-sunny); }
.eco-mosaic a:is(:hover, :focus-visible) .m-shape { rotate: 14deg; }
.eco-mosaic .eco-windows .m-shape { background: var(--m-action); color: var(--m-on-action); }
.eco-products, .eco-related, .eco-principles { margin-top: clamp(44px, 6vw, 84px); }
.eco-section-heading { margin: 0 8px 22px; }
.eco-section-heading h2 { margin-block: 8px; font-size: clamp(26px, 3vw, 38px); font-weight: var(--m-weight-display); line-height: 1.24; letter-spacing: -.02em; }
.eco-grid, .eco-principles__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.eco-card, .eco-principles article {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: clamp(22px, 2.4vw, 34px);
  border-radius: 32px;
  background: var(--m-surface);
  transition: border-radius var(--m-spring), background-color var(--m-motion);
}
.eco-card { background: color-mix(in srgb, var(--shape-fill, var(--m-primary-container)) 35%, var(--vp-c-bg)); }
.eco-card:is(:hover,:focus-visible) { border-radius: 16px; background: color-mix(in srgb, var(--shape-fill, var(--m-primary-container)) 68%, var(--vp-c-bg)); }
.eco-card__top, .eco-card__footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.eco-card__top .m-shape { width: 64px; font-size: 28px; }
.eco-status { padding: 4px 12px; border-radius: 20px; background: var(--m-panel); font-size: 13px; }
.eco h3 { margin-top: 12px; font-size: 22px; font-weight: var(--m-weight-heading); line-height: 1.3; }
.eco-card p { flex: 1; font-size: 15px; }
.eco-card__footer { margin-top: 14px; font-size: 14px; color: var(--m-link); font-weight: var(--m-weight-label); }
.eco-card__footer i { font-size: 22px; transition: rotate var(--m-spring); }
.eco-card:hover .eco-card__footer i { rotate: 45deg; }
.eco .eco-note { margin: 14px 8px; font-size: 13px; color: var(--vp-c-text-2); }
.eco-principles__grid { gap: 4px; }
.eco-principles article { border-radius: 8px; }
.eco-principles article:first-child { border-radius: 32px 8px 8px 32px; }
.eco-principles article:last-child { border-radius: 8px 32px 32px 8px; }
.eco-principles article i { font-size: 32px; color: var(--vp-c-brand-1); }
@media (max-width: 840px) {
  .eco-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .eco-principles__grid { grid-template-columns: 1fr; }
  .eco-principles article:first-child { border-radius: 32px 32px 8px 8px; }
  .eco-principles article:last-child { border-radius: 8px 8px 32px 32px; }
}
@media (max-width: 640px) {
  .eco-hero, .eco-grid { grid-template-columns: 1fr; }
  .eco-mosaic { grid-template-columns: repeat(3, 1fr); width: min(90%, 280px); margin: auto; padding: 0; rotate: none; }
  .eco-mosaic a { grid-column: auto; }
  .eco-mosaic .m-shape { font-size: clamp(24px, 7vw, 36px); }
  .eco-button { justify-content: center; flex: 1 1 auto; }
  .eco-card__top .m-shape { width: 54px; }
}
</style>
