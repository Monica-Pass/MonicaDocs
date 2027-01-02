<script lang="ts">
import MarkdownIt from "markdown-it";
import {
  detectDeviceArch,
  describeDownload,
  listDownloadAssets,
  mapUaDataToArch,
} from "../releaseAssets.mjs";

type LocaleKey = "zh" | "en" | "ja" | "ru" | "vi";

type ReleaseAsset = {
  name: string;
  size: number;
  downloadCount: number;
  url: string;
  contentType: string;
};

type Release = {
  tag: string;
  prerelease: boolean;
  name: string;
  publishedAt: string;
  htmlUrl: string;
  assets: ReleaseAsset[];
  body: string;
};

type RepoEntry = {
  id: string;
  owner: string;
  repo: string;
  url: string;
  platform: string;
  releases: Release[];
};

type ReleasesData = {
  updatedAt: string;
  repos: RepoEntry[];
};

type LocaleText = {
  title: string;
  kicker: string;
  description: string;
  updated: string;
  loading: string;
  unavailable: string;
  noData: string;
  noRelease: string;
  retry: string;
  latest: string;
  prerelease: string;
  download: string;
  universal: string;
  unsignedFirefox: string;
  optionalHelper: string;
  viewOnGitHub: string;
  published: string;
  changelog: string;
  noAssets: string;
  assets: string;
  downloads: string;
  statRepos: string;
};
const PLATFORMS: Record<string, { label: string; short: string; icon: string }> = {
  android: { label: "Monica for Android", short: "Android", icon: "ri-android-fill" },
  ios: { label: "Monica for iOS", short: "iOS", icon: "ri-apple-fill" },
  wear: { label: "Monica for Wear OS", short: "Wear OS", icon: "rd-watch" },
  windows: { label: "Monica by Avalonia", short: "Avalonia", icon: "ri-computer-line" },
  browser: { label: "Monica for Browser", short: "Browser", icon: "ri-global-line" },
  kmp: { label: "Monica KMP", short: "KMP", icon: "ri-stack-fill" },
  cli: { label: "Monica CLI", short: "CLI", icon: "ri-terminal-box-line" },
};
const SUPPORTED_LOCALES = new Set<LocaleKey>(["zh", "en", "ja", "vi", "ru"]);
type DeviceArch = "arm64" | "arm" | "x64" | "x86";

const md = new MarkdownIt({ html: false, linkify: true });
const SAFE_HREF_PATTERN = /^(https?:)?\/\/|^#|^\//i;

function isSafeHref(href: string): boolean {
  return SAFE_HREF_PATTERN.test(href.trim());
}

const defaultLinkOpen = md.renderer.rules.link_open;
md.renderer.rules.link_open = (tokens, idx, options, _env, self) => {
  const href = tokens[idx].attrGet("href") ?? "";
  if (isSafeHref(href)) {
    tokens[idx].attrSet("rel", "noopener noreferrer nofollow");
  } else {
    tokens[idx].attrSet("href", "#");
    tokens[idx].attrSet("aria-disabled", "true");
  }
  return defaultLinkOpen ? defaultLinkOpen(tokens, idx, options, _env, self) : self.renderToken(tokens, idx, options);
};

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** index;
  const digits = index === 0 ? 0 : value >= 100 ? 0 : value >= 10 ? 1 : 2;
  return `${value.toFixed(digits)} ${units[index]}`;
}

function formatCount(count: number, locale: string): string {
  try {
    return new Intl.NumberFormat(locale).format(count || 0);
  } catch {
    return String(count || 0);
  }
}
function formatDate(value: string, locale: string, withTime = false): string {
  if (!value) return "";
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "2-digit",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  };
  return new Intl.DateTimeFormat(locale, options).format(new Date(value));
}

function renderMarkdown(source: string): string {
  return md.render(source || "");
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseReleasesData(input: unknown): ReleasesData | null {
  if (!isRecord(input) || !Array.isArray(input.repos)) return null;

  const repos: RepoEntry[] = [];
  for (const entry of input.repos) {
    if (!isRecord(entry)) continue;

    const releases: Release[] = [];
    if (Array.isArray(entry.releases)) {
      for (const item of entry.releases) {
        if (!isRecord(item) || typeof item.tag !== "string") continue;

        const assets: ReleaseAsset[] = [];
        if (Array.isArray(item.assets)) {
          for (const asset of item.assets) {
            if (!isRecord(asset) || typeof asset.name !== "string" || typeof asset.url !== "string") continue;
            assets.push({
              name: asset.name,
              size: typeof asset.size === "number" ? asset.size : 0,
              downloadCount: typeof asset.downloadCount === "number" ? asset.downloadCount : 0,
              url: asset.url,
              contentType: typeof asset.contentType === "string" ? asset.contentType : "",
            });
          }
        }

        releases.push({
          tag: item.tag,
          prerelease: item.prerelease === true,
          name: typeof item.name === "string" ? item.name : item.tag,
          body: typeof item.body === "string" ? item.body : "",
          publishedAt: typeof item.publishedAt === "string" ? item.publishedAt : "",
          htmlUrl: typeof item.htmlUrl === "string" ? item.htmlUrl : "",
          assets,
        });
      }
    }

    if (typeof entry.id !== "string" || !entry.id) continue;
    repos.push({
      id: entry.id,
      owner: typeof entry.owner === "string" ? entry.owner : "",
      repo: typeof entry.repo === "string" ? entry.repo : "",
      url: typeof entry.url === "string" ? entry.url : "",
      platform: typeof entry.platform === "string" ? entry.platform : "",
      releases,
    });
  }

  return { updatedAt: typeof input.updatedAt === "string" ? input.updatedAt : "", repos };
}

const releaseUtils = {
  formatBytes,
  formatCount,
  formatDate,
  renderMarkdown,
};
</script>

<script setup lang="ts" name="ReleaseDownload">
import { computed, onMounted, ref, shallowRef } from "vue";
import { useData, withBase } from "vitepress";
const { formatBytes, formatCount, formatDate, renderMarkdown } = releaseUtils;
const data = shallowRef<ReleasesData | null>(null);
const loading = ref(true);
const failed = ref(false);
const activeRepoId = ref<string | null>(null);
const { lang } = useData();

const localeText: Record<LocaleKey, LocaleText> = {
  zh: {
    title: "下载",
    kicker: "Release",
    description: "从 GitHub Releases 获取最新版本与安装包，自动同步各平台更新日志。",
    updated: "更新于",
    loading: "正在加载发布信息...",
    unavailable: "发布数据暂不可用。",
    noData: "暂无发布数据。",
    noRelease: "该平台暂未发布版本。",
    retry: "重试",
    latest: "最新版本",
    prerelease: "预发布",
    download: "下载",
    unsignedFirefox: "未签名，仅临时加载",
    optionalHelper: "可选辅助程序",
    viewOnGitHub: "在 GitHub 上查看",
    published: "发布于",
    changelog: "更新日志",
    noAssets: "该版本无可用安装包",
    assets: "安装包",
    downloads: "次下载",
    statRepos: "平台",
    universal: "通用版",
  },
  en: {
    title: "Download",
    kicker: "Release",
    description: "Get the latest builds from GitHub Releases, with changelogs synced for every platform.",
    updated: "Updated",
    loading: "Loading releases...",
    unavailable: "Release data is unavailable.",
    noData: "No release data yet.",
    noRelease: "No releases have been published for this platform yet.",
    retry: "Retry",
    latest: "Latest",
    prerelease: "Pre-release",
    download: "Download",
    unsignedFirefox: "Unsigned, temporary use only",
    optionalHelper: "Optional helper",
    viewOnGitHub: "View on GitHub",
    published: "Published",
    changelog: "Changelog",
    noAssets: "No assets for this release",
    assets: "Assets",
    downloads: "downloads",
    statRepos: "Platforms",
    universal: "Universal",
  },
  ja: {
    title: "ダウンロード",
    kicker: "リリース",
    description: "GitHub Releases から最新版と各プラットフォームの更新履歴を自動取得できます。",
    updated: "更新",
    loading: "リリース情報を読み込み中...",
    unavailable: "リリースデータを利用できません。",
    noData: "リリースデータはまだありません。",
    noRelease: "このプラットフォーム向けのバージョンはまだ公開されていません。",
    retry: "再試行",
    latest: "最新バージョン",
    prerelease: "プレリリース",
    download: "ダウンロード",
    unsignedFirefox: "未署名・一時読み込み専用",
    optionalHelper: "任意の補助ツール",
    viewOnGitHub: "GitHub で見る",
    published: "公開日",
    changelog: "更新履歴",
    noAssets: "このリリースにアセットはありません",
    assets: "アセット",
    downloads: "ダウンロード",
    statRepos: "プラットフォーム",
    universal: "ユニバーサル版",
  },
  ru: {
    title: "Скачать",
    kicker: "Релиз",
    description: "Получайте последние сборки из GitHub Releases с журналами изменений для всех платформ.",
    updated: "Обновлено",
    loading: "Загрузка релизов...",
    unavailable: "Данные релизов недоступны.",
    noData: "Данных о релизах пока нет.",
    noRelease: "Для этой платформы пока нет выпусков.",
    retry: "Повторить",
    latest: "Последняя версия",
    prerelease: "Предварительный выпуск",
    download: "Скачать",
    unsignedFirefox: "Без подписи, временная загрузка",
    optionalHelper: "Дополнительная утилита",
    viewOnGitHub: "Смотреть на GitHub",
    published: "Опубликовано",
    changelog: "Журнал изменений",
    noAssets: "В этом релизе нет файлов",
    assets: "Файлы",
    downloads: "загрузок",
    statRepos: "Платформ",
    universal: "Универсальная версия",
  },
  vi: {
    title: "Tải xuống",
    kicker: "Phát hành",
    description: "Tải các bản phát hành mới nhất từ GitHub Releases kèm nhật ký thay đổi của từng nền tảng.",
    updated: "Cập nhật",
    loading: "Đang tải bản phát hành...",
    unavailable: "Dữ liệu bản phát hành không khả dụng.",
    noData: "Chưa có dữ liệu bản phát hành.",
    noRelease: "Chưa có bản phát hành nào cho nền tảng này.",
    retry: "Thử lại",
    latest: "Phiên bản mới nhất",
    prerelease: "Bản phát hành thử nghiệm",
    download: "Tải xuống",
    unsignedFirefox: "Chưa ký, chỉ tải tạm thời",
    optionalHelper: "Công cụ hỗ trợ tùy chọn",
    viewOnGitHub: "Xem trên GitHub",
    published: "Đăng lúc",
    changelog: "Nhật ký thay đổi",
    noAssets: "Không có tệp cho bản phát hành này",
    assets: "Tệp",
    downloads: "lượt tải",
    statRepos: "Nền tảng",
    universal: "Bản phổ dụng",
  },
};

const localeKey = computed<LocaleKey>(() => {
  const primary = lang.value.split("-")[0].toLowerCase();
  return SUPPORTED_LOCALES.has(primary as LocaleKey) ? (primary as LocaleKey) : "en";
});

const text = computed(() => localeText[localeKey.value]);
const sectionText: Record<LocaleKey, { platforms: string; platformsHint: string; history: string; historyHint: string }> = {
  zh: { platforms: "选择你的平台", platformsHint: "选择平台，查看对应的最新版本与安装包。", history: "历史版本", historyHint: "查看之前的发布记录和文件。" },
  en: { platforms: "Choose your platform", platformsHint: "Choose a platform to see its latest release and downloads.", history: "Previous releases", historyHint: "Explore earlier releases and their files." },
  ja: { platforms: "プラットフォームを選択", platformsHint: "プラットフォームを選び、最新バージョンとファイルを確認できます。", history: "過去のリリース", historyHint: "以前のリリースとファイルを確認できます。" },
  ru: { platforms: "Выберите платформу", platformsHint: "Выберите платформу, чтобы увидеть последнюю версию и файлы.", history: "Предыдущие версии", historyHint: "Посмотрите предыдущие релизы и файлы." },
  vi: { platforms: "Chọn nền tảng", platformsHint: "Chọn nền tảng để xem phiên bản và tệp tải mới nhất.", history: "Các phiên bản trước", historyHint: "Xem những bản phát hành và tệp trước đây." },
};
const section = computed(() => sectionText[localeKey.value]);
const dateLocale = computed(() => lang.value || "en-US");

const repos = computed(() => (data.value?.repos ?? []).map(repo => {
  const platform = PLATFORMS[repo.id] ?? PLATFORMS[repo.platform];
  return {
    ...repo,
    label: platform?.label ?? repo.repo,
    short: platform?.short ?? repo.repo,
    icon: platform?.icon ?? "ri-key-2-fill",
  };
}));
const activeRepo = computed(
  () => repos.value.find((repo) => repo.id === activeRepoId.value) ?? repos.value[0] ?? null
);
const latestRelease = computed(() => activeRepo.value?.releases?.[0] ?? null);
const deviceArch = ref<DeviceArch | null>(detectDeviceArch() as DeviceArch | null);
if (typeof navigator !== "undefined") {
  const navWithHints = navigator as Navigator & {
    userAgentData?: {
      getHighEntropyValues(hints: string[]): Promise<{ architecture?: string; bitness?: string }>;
    };
  };
  navWithHints.userAgentData
    ?.getHighEntropyValues(["architecture", "bitness"])
    .then(({ architecture, bitness }) => {
      const refined = mapUaDataToArch(architecture, bitness) as DeviceArch | null;
      if (refined) deviceArch.value = refined;
    })
    .catch(() => {
    });
}
const downloadAssets = computed(() => releaseDownloads(latestRelease.value));
const olderReleases = computed(() => (activeRepo.value?.releases.slice(1) ?? []).map(release => ({
  ...release,
  downloads: releaseDownloads(release),
})));
const latestDownloadCount = computed(() =>
  downloadAssets.value.reduce((total, asset) => total + asset.downloadCount, 0),
);
const latestTag = computed(() => {
  const latest = repos.value.flatMap((repo) => repo.releases).reduce<Release | null>(
    (max, release) => (!max || release.publishedAt > max.publishedAt ? release : max),
    null
  );
  return latest?.tag ?? "--";
});

function releaseDownloads(release: Release | null) {
  const assets = listDownloadAssets(release, deviceArch.value) as ReleaseAsset[];
  return assets.map(asset => {
    const target = describeDownload(asset.name);
    const note = target.unsigned ? text.value.unsignedFirefox : target.helper ? text.value.optionalHelper : "";
    const detail = [target.format, formatBytes(asset.size), note].filter(Boolean).join(" · ");
    const label = target.universal ? [target.label, text.value.universal].join(" · ") : target.label;
    return { ...asset, ...target, label, detail };
  });
}

async function load() {
  loading.value = true;
  failed.value = false;
  try {
    const response = await fetch(withBase("/github-releases.json"));
    if (!response.ok) throw new Error(`Failed to load GitHub releases: ${response.status}`);
    const parsed = parseReleasesData(await response.json());
    if (!parsed) {
      failed.value = true;
      console.error("GitHub releases data has an unexpected shape");
    }
    data.value = parsed;
    const repos = data.value?.repos ?? [];
    if (repos.length) {
      const isValid = repos.some((repo) => repo.id === activeRepoId.value);
      if (!isValid) activeRepoId.value = repos[0].id;
    }
  } catch (error) {
    failed.value = true;
    console.error(error);
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>

<template>
  <section class="release-download" aria-labelledby="release-download-title">
    <header class="rd-header">
      <div class="rd-header__main">
        <span class="rd-kicker">{{ text.kicker }}</span>
        <h1 id="release-download-title">{{ text.title }}</h1>
        <p class="rd-desc">{{ text.description }}</p>
        <p v-if="data?.updatedAt" class="rd-updated">{{ text.updated }} {{ formatDate(data.updatedAt, dateLocale, true) }}</p>
      </div>

      <dl class="rd-stats" :aria-label="text.title">
        <div>
          <i class="rd-stat__icon ri-stack-line" aria-hidden="true"></i>
          <dt>{{ text.statRepos }}</dt>
          <dd>{{ repos.length }}</dd>
        </div>
        <div>
          <i class="rd-stat__icon ri-fire-line" aria-hidden="true"></i>
          <dt>{{ text.latest }}</dt>
          <dd>{{ latestTag }}</dd>
        </div>
      </dl>
    </header>

    <div class="rd-content">
      <div v-if="loading" class="rd-state">{{ text.loading }}</div>

      <div v-else-if="failed || !data" class="rd-state">
        <p>{{ text.unavailable }}</p>
        <button type="button" class="rd-retry" @click="load">{{ text.retry }}</button>
      </div>

      <template v-else>
        <div v-if="!repos.length" class="rd-state">{{ text.noData }}</div>

        <template v-else>
          <div class="rd-section-heading">
            <div><h2>{{ section.platforms }}</h2><p>{{ section.platformsHint }}</p></div>
          </div>
          <div class="rd-tabs" role="group" :aria-label="section.platforms">
            <button
              v-for="repo in repos"
              :key="repo.id"
              type="button"
              class="rd-tab m-interactive"
              :data-platform="repo.platform"
              :aria-label="repo.label"
              :class="{ 'is-active': activeRepo?.id === repo.id }"
              :aria-pressed="activeRepo?.id === repo.id"
              @click="activeRepoId = repo.id"
            >
              <span class="m-shape"><i :class="repo.icon" aria-hidden="true" /></span>
              <span class="rd-tab__label">{{ repo.label }}</span>
              <span class="rd-tab__short">{{ repo.short }}</span>
              <i :class="activeRepo?.id === repo.id ? 'ri-check-line' : 'ri-arrow-down-line'" class="rd-tab__arrow" aria-hidden="true" />
            </button>
          </div>

          <div>
            <div v-if="activeRepo && !activeRepo.releases.length" class="rd-hero rd-empty" :data-platform="activeRepo.platform">
              <div class="rd-hero-platform m-shape" aria-hidden="true"><i :class="activeRepo.icon" /></div>
              <div class="rd-hero-tag">{{ activeRepo.label }}</div>
              <p>{{ text.noRelease }}</p>
              <a class="rd-gh" :href="activeRepo.url" target="_blank" rel="noreferrer noopener">{{ text.viewOnGitHub }}</a>
            </div>

            <template v-else>
              <div v-if="activeRepo && latestRelease" :key="activeRepo.id" class="rd-hero" :data-platform="activeRepo.platform">
                <div class="rd-hero-platform m-shape" aria-hidden="true"><i :class="activeRepo.icon" /></div>
                <span class="rd-badge"><span class="rd-status-dot" />{{ text.latest }}<template v-if="latestRelease.prerelease"> · {{ text.prerelease }}</template></span>
                <div class="rd-platform-name">{{ activeRepo.label }}</div>
                <div class="rd-hero-tag">{{ latestRelease.tag }}</div>
                <div v-if="latestRelease.name !== latestRelease.tag" class="rd-hero-name">{{ latestRelease.name }}</div>
                <div class="rd-hero-meta">
                  <span>{{ text.published }} {{ formatDate(latestRelease.publishedAt, dateLocale) }}</span>
                  <span v-if="latestDownloadCount">· {{ formatCount(latestDownloadCount, dateLocale) }} {{ text.downloads }}</span>
                </div>
                <div v-if="downloadAssets.length" class="rd-hero-actions" :class="{ 'rd-many': downloadAssets.length > 5, 'rd-five': downloadAssets.length === 5 }">
                  <a
                    v-for="asset in downloadAssets"
                    :key="asset.name"
                    class="rd-cta"
                    :class="{ 'rd-helper': asset.helper }"
                    :href="asset.url"
                    :title="asset.name"
                    :aria-label="`${text.download} ${asset.label} — ${asset.detail} — ${asset.name}`"
                  >
                    <i :class="asset.icon" aria-hidden="true" />
                    <span class="rd-cta-text">
                      <span>{{ asset.label }}</span>
                      <small>{{ asset.detail }}</small>
                    </span>
                    <i class="ri-download-2-line" aria-hidden="true" />
                  </a>
                </div>
                <a :class="downloadAssets.length ? 'rd-gh' : 'rd-cta'" :href="latestRelease.htmlUrl" target="_blank" rel="noreferrer noopener">
                  <i class="ri-external-link-line" aria-hidden="true" />
                  {{ text.viewOnGitHub }}
                </a>

                <details v-if="latestRelease.body" class="rd-hero-body">
                  <summary class="rd-assets-label">{{ text.changelog }} <i class="ri-arrow-down-s-line" aria-hidden="true" /></summary>
                  <div class="rd-markdown" v-html="renderMarkdown(latestRelease.body)" />
                </details>
              </div>

              <div v-if="olderReleases.length" class="rd-list">
                <div class="rd-section-heading rd-history-heading"><div><h2>{{ section.history }}</h2><p>{{ section.historyHint }}</p></div></div>
                <details v-for="release in olderReleases" :key="release.tag" class="rd-release">
                  <summary>
                    <span class="rd-release-tag">{{ release.tag }}</span>
                    <span v-if="release.prerelease" class="rd-badge">{{ text.prerelease }}</span>
                    <span class="rd-release-name">{{ release.name }}</span>
                    <span class="rd-release-date">{{ formatDate(release.publishedAt, dateLocale) }}</span>
                    <i class="ri-arrow-right-s-line rd-caret" aria-hidden="true"></i>
                  </summary>
                  <div class="rd-release-body">
                    <div class="rd-markdown" v-html="renderMarkdown(release.body)" />
                    <div v-if="release.downloads.length" class="rd-assets">
                      <div class="rd-assets-label">{{ text.assets }}</div>
                      <a v-for="asset in release.downloads" :key="asset.name" class="rd-asset" :href="asset.url" :title="asset.name">
                        <i class="rd-asset__icon" :class="asset.icon" aria-hidden="true"></i>
                        <span class="rd-asset__meta">
                          <strong>{{ asset.label }}</strong>
                          <span class="rd-asset__name">{{ asset.name }}</span>
                          <span class="rd-asset__desc">
                            {{ asset.detail }}
                            <template v-if="asset.downloadCount">· {{ formatCount(asset.downloadCount, dateLocale) }} {{ text.downloads }}</template>
                          </span>
                        </span>
                        <i class="ri-download-2-line rd-asset__go" aria-hidden="true"></i>
                      </a>
                    </div>
                    <div v-else class="rd-no-assets">{{ text.noAssets }}</div>
                  </div>
                </details>
              </div>
            </template>
          </div>
        </template>
      </template>
    </div>
  </section>
</template>

<style scoped>
.release-download {
  margin: 24px auto 28px;
  width: min(100%, 1120px);
  animation: rd-fade-in 0.4s ease-out both;
}



@keyframes rd-fade-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.rd-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 22px;
  align-items: end;
  margin-bottom: 18px;
  padding: 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: linear-gradient(135deg, var(--vp-c-bg-soft), var(--vp-c-bg));
}

.rd-kicker {
  display: block;
  margin-bottom: 8px;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
}

.rd-header h1 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 30px;
  line-height: 1.2;
}

.rd-desc {
  margin: 10px 0 0;
  max-width: 620px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}

.rd-updated {
  margin: 8px 0 0;
  color: var(--vp-c-text-3);
  font-size: 12.5px;
  line-height: 1.5;
}
.rd-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(92px, 1fr));
  gap: 10px;
  margin: 0;
}

.rd-stats div {
  display: flex;
  flex-direction: column;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}

.rd-stats dd,
.rd-stats dt {
  margin: 0;
}

.rd-stat__icon {
  order: -2;
  align-self: flex-start;
  margin-bottom: 6px;
  color: var(--vp-c-brand-1);
  font-size: 17px;
  line-height: 1;
}

.rd-stats dd {
  order: -1;
  color: var(--vp-c-text-1);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}

.rd-stats dt {
  margin-top: 2px;
  color: var(--vp-c-text-3);
  font-size: 12px;
  font-weight: 400;
}
.rd-content {
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.rd-state {
  padding: 26px 0;
  color: var(--vp-c-text-2);
  text-align: center;
}

.rd-state p {
  margin: 0 0 12px;
}

.rd-retry {
  padding: 6px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--monica-cta-radius, 25px);
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.rd-retry:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-alt);
}

.rd-hero {
  display: grid;
  gap: 10px;
  margin-bottom: 16px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}

.rd-badge {
  width: max-content;
  padding: 3px 12px;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  animation: rd-pulse 2.4s ease-out infinite;
}

@keyframes rd-pulse {
  0% {
    box-shadow: 0 0 0 0 var(--vp-c-brand-soft);
  }
  70% {
    box-shadow: 0 0 0 7px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}

.rd-hero-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
}

.rd-hero-name {
  color: var(--vp-c-text-2);
  font-size: 18px;
}

.rd-hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  color: var(--vp-c-text-3);
  font-size: 14px;
}

.rd-hero-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 8px;
  margin: 28px 0 12px;
}

.rd-hero-actions.rd-many { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (min-width: 901px) {
  .rd-five { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .rd-five .rd-cta { grid-column: span 2; }
  .rd-five .rd-cta:nth-last-child(-n+2) { grid-column: span 3; }
}
@media (min-width: 641px) and (max-width: 900px) {
  .rd-five { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rd-five .rd-cta:first-child { grid-column: 1 / -1; }
}
@media (max-width: 1100px) {
  .rd-hero-actions.rd-many { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .rd-hero-actions, .rd-hero-actions.rd-many { grid-template-columns: minmax(0, 1fr); }
}

.rd-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: var(--monica-cta-radius, 25px);
  color: var(--vp-c-white);
  background: var(--vp-c-brand-3);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.rd-cta:hover {
  color: var(--vp-c-white);
  background: var(--vp-c-brand-2);
  text-decoration: none;
}

.rd-cta i {
  font-size: 16px;
  line-height: 1;
}

.rd-cta small {
  font-weight: 400;
  opacity: 0.85;
}

.rd-gh {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 11px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--monica-cta-radius, 25px);
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  font-size: 15px;
  text-decoration: none;
}

.rd-gh:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.rd-gh:hover i {
  color: var(--vp-c-brand-1);
}

.rd-hero-body {
  margin-top: 6px;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
}

.rd-list {
  display: grid;
  gap: 10px;
}

.rd-release {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}

.rd-release > summary {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  list-style: none;
  cursor: pointer;
}

.rd-release > summary::-webkit-details-marker {
  display: none;
}

.rd-release > summary:hover {
  background: var(--vp-c-bg-alt);
}

.rd-release-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 14.5px;
  font-weight: 600;
}

.rd-release-name {
  overflow: hidden;
  color: var(--vp-c-text-2);
  font-size: 14.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rd-release-date {
  margin-left: auto;
  color: var(--vp-c-text-3);
  font-size: 13px;
  white-space: nowrap;
}

.rd-caret {
  margin-left: 2px;
  color: var(--vp-c-text-3);
  font-size: 16px;
  line-height: 1;
}

.rd-release[open] > summary .rd-caret {
  transform: rotate(90deg);
}

.rd-release-body {
  padding: 4px 18px 16px;
  border-top: 1px solid var(--vp-c-divider);
}

.rd-release[open] .rd-release-body {
  animation: rd-slide-in 0.25s ease both;
}

@keyframes rd-slide-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.rd-markdown :deep(h3) {
  margin: 14px 0 6px;
  border: 0;
  font-size: 14px;
  font-weight: 600;
}

.rd-markdown :deep(h3:first-child) {
  margin-top: 14px;
}

.rd-markdown :deep(ul),
.rd-markdown :deep(ol) {
  margin: 0;
  padding-left: 20px;
}

.rd-markdown :deep(li) {
  margin: 3px 0;
  color: var(--vp-c-text-2);
  font-size: 14.5px;
}

.rd-markdown :deep(p) {
  margin: 8px 0;
  color: var(--vp-c-text-2);
  font-size: 14.5px;
}

.rd-markdown :deep(a) {
  color: var(--m-link);
  text-decoration: underline;
  text-underline-offset: .18em;
}
.rd-markdown :deep(a:is(:hover, :focus-visible)) { color: var(--m-link-hover); }

.rd-markdown :deep(code) {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
}

.rd-markdown :deep(pre) {
  margin: 10px 0 0;
  padding: 12px;
  overflow-x: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
}

.rd-markdown :deep(pre code) {
  padding: 0;
  background: transparent;
  font-size: 12.5px;
}

.rd-markdown :deep(blockquote) {
  margin: 10px 0;
  padding-left: 14px;
  border-left: 3px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.rd-assets {
  margin-top: 16px;
}

.rd-assets-label {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.03em;
}

.rd-asset {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
  padding: 11px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.rd-asset:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-alt);
  text-decoration: none;
}

.rd-asset__icon {
  flex: 0 0 auto;
  color: var(--vp-c-brand-1);
  font-size: 18px;
  line-height: 1;
}

.rd-asset__meta {
  min-width: 0;
  flex: 1 1 auto;
}

.rd-asset__name {
  display: block;
  overflow: hidden;
  font-family: var(--vp-font-family-mono);
  font-size: 13.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rd-asset__desc {
  display: block;
  margin-top: 2px;
  color: var(--vp-c-text-3);
  font-size: 13px;
}

.rd-asset__go {
  flex: 0 0 auto;
  color: var(--vp-c-text-3);
  font-size: 14px;
  line-height: 1;
}

.rd-no-assets {
  margin-top: 6px;
  padding: 12px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-text-3);
  font-size: 13px;
  text-align: center;
}

@media (max-width: 900px) {
  .rd-header {
    grid-template-columns: 1fr;
    align-items: start;
  }
}

@media (max-width: 640px) {
  .release-download {
    width: auto;
    margin: 12px 16px 28px;
  }

  .rd-header {
    padding: 18px;
  }

  .rd-header h1 {
    font-size: 24px;
  }
  .rd-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .rd-stats div {
    padding: 10px;
  }

  .rd-stat__icon {
    margin-bottom: 4px;
    font-size: 15px;
  }

  .rd-stats dd {
    font-size: 16px;
  }

  .rd-content {
    padding: 12px;
  }

  .rd-hero {
    padding: 14px;
  }

  .rd-hero-tag {
    font-size: 24px;
  }

  .rd-hero-name {
    font-size: 15px;
  }

  .rd-hero-meta {
    font-size: 13px;
  }

  .rd-cta,
  .rd-gh {
    justify-content: center;
    padding: 10px 20px;
  }

  .rd-release > summary {
    flex-wrap: wrap;
    padding: 10px 12px;
  }

  .rd-release-date {
    width: 100%;
    margin-left: 0;
  }

  .rd-asset {
    padding: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .release-download,
  .rd-badge,
  .rd-release[open] .rd-release-body {
    animation: none !important;
  }
}

/* Download page */
.release-download { width: min(94%, 1180px); margin: 24px auto 80px; overflow-wrap: anywhere; }
.rd-header {
  align-items: center;
  gap: 24px;
  margin-bottom: 36px;
  padding: var(--m-inset);
  border: 0;
  border-radius: var(--m-radius);
  background: var(--m-surface);
}
.rd-header h1 { margin: 12px 0; font-size: clamp(40px, 5vw, 64px); font-weight: var(--m-weight-display); letter-spacing: -.02em; color: var(--m-on-primary-container); }
.rd-desc { font-size: 16px; }
.rd-updated { margin-top: 16px; }
.rd-stats { gap: 6px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.rd-stats div {
  padding: 22px;
  background: var(--m-mint);
  color: var(--m-mint-ink);
  border: 0;
  border-radius: 36px 12px 12px 36px;
  transition: border-radius var(--m-spring);
}
.rd-stats div + div { background: var(--m-yellow); color: var(--m-yellow-ink); border-radius: 12px 36px 36px 12px; }
.rd-stats div:hover { border-radius: 28px; }
.rd-stat__icon { font-size: 26px; margin-bottom: 12px; color: inherit; }
.rd-stats dt { color: inherit; font-size: 14px; }
.rd-stats dd { font-size: clamp(19px, 2vw, 28px); color: inherit; }
.rd-content { padding: 0; border: 0; background: transparent; }
.rd-section-heading { display: flex; align-items: end; justify-content: space-between; gap: 20px; margin: 0 0 20px; }
.rd-section-heading h2 { margin: 10px 0 0; padding: 0; border: 0; font-size: clamp(23px, 3vw, 30px); letter-spacing: -.03em; }
.rd-section-heading p { margin: 8px 0 0; color: var(--vp-c-text-2); font-size: 14px; line-height: 1.6; }
.rd-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 16px;
}
.rd-tab {
  display: flex;
  align-items: center;
  gap: 16px;
  text-align: left;
  min-width: 0;
  padding: 18px;
  border-radius: 14px;
  font-weight: var(--m-weight-heading);
  font-size: 15px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  background: var(--m-surface);
  transition: background-color var(--m-motion), color var(--m-motion), border-radius var(--m-spring);
}
.rd-tab__short { display: none; }
.rd-tab:first-child { border-top-left-radius: 36px; }
.rd-tab:last-child { border-bottom-right-radius: 36px; }
@media (min-width: 741px) {
  .rd-tab:nth-child(3) { border-top-right-radius: 36px; }
  .rd-tab:nth-last-child(3) { border-bottom-left-radius: 36px; }
}
[data-platform="ios"] { --shape: var(--shape-clover); }
[data-platform="wear"] { --shape: var(--shape-pillow); --shape-hover: var(--shape-sunny); }
[data-platform="windows"] { --shape: var(--shape-sunny); }
[data-platform="browser"] { --shape: var(--shape-flower); }
[data-platform="kmp"] { --shape: var(--shape-gem); }
.rd-watch {
  display: inline-block;
  width: 1em;
  height: 1em;
  background: currentColor;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='7.5'/%3E%3Cpath d='M7 6.4 8 2h8l1 4.4M7 17.6 8 22h8l1-4.4M12 8v4l2.5 1.5'/%3E%3C/svg%3E") center / contain no-repeat;
}
.rd-tab:hover { background: var(--m-primary-container); border-radius: 26px; }
.rd-tab.is-active { background: var(--m-action); color: var(--m-on-action); border-radius: 36px; }
.rd-tab:active { border-radius: 12px; }
.rd-tab .m-shape { width: 52px; font-size: 24px; }
.rd-tab.is-active .m-shape { background: var(--m-on-action); color: var(--m-action); clip-path: var(--shape-flower); }
.rd-tab.is-active:hover .m-shape { clip-path: var(--shape-cookie); }
.rd-tab__arrow { margin-inline-start: auto; font-size: 19px; }
.rd-hero {
  position: relative;
  display: block;
  overflow: hidden;
  margin: 0;
  padding: 36px;
  border: 0;
  border-radius: 36px;
  background: var(--m-surface);
}
.rd-hero-platform { position: absolute; right: 5%; top: 32px; width: 138px; font-size: 62px; rotate: 8deg; }
.rd-empty p { margin: 10px 0 14px; padding-right: 180px; color: var(--vp-c-text-2); }
.rd-badge { display: inline-flex; align-items: center; gap: 7px; padding: 6px 11px; font-size: 12px; animation: none; }
.rd-status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--vp-c-brand-1); }
.rd-platform-name { margin-top: 26px; color: var(--vp-c-text-2); font-size: 14px; font-weight: 650; }
.rd-hero-tag { margin-top: 8px; padding-right: 160px; font-family: var(--vp-font-family-base); font-size: clamp(30px, 4vw, 46px); letter-spacing: -.04em; overflow-wrap: anywhere; }
.rd-hero-name { margin-top: 5px; padding-right: 160px; font-size: 16px; overflow-wrap: anywhere; }
.rd-hero-meta { margin-top: 10px; font-size: 13px; }
.rd-cta, .rd-gh { min-height: 52px; text-decoration: none !important; }
.rd-cta { max-width: 100%; min-width: 0; padding: 14px 18px; gap: 12px; overflow-wrap: anywhere; }
.rd-cta > i:first-child { font-size: 23px; }
.rd-cta > i.ri-download-2-line { margin-inline-start: auto; font-size: 19px; }
.rd-hero > a { margin-top: 8px; }
.rd-cta-text { display: grid; min-width: 0; gap: 2px; line-height: 1.3; }
.rd-cta-text small { font-size: 12px; line-height: 1.45; }
@media (min-width: 1101px) and (max-width: 1230px) {
  .rd-many .rd-cta { gap: 8px; padding-inline: 12px; font-size: 14px; }
}
.rd-hero-body { margin-top: 30px; padding: 24px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg); }
.rd-markdown { min-width: 0; overflow-wrap: anywhere; }
.rd-markdown :deep(table) { display: block; max-width: 100%; overflow-x: auto; }
.rd-markdown :deep(img) { max-width: 100%; height: auto; }
.rd-markdown :deep(pre) { max-width: 100%; }
.rd-hero-body .rd-assets-label { justify-content: space-between; margin: 0; color: var(--vp-c-text-1); font-size: 16px; list-style: none; cursor: pointer; }
.rd-hero-body .rd-assets-label::-webkit-details-marker { display: none; }
.rd-hero-body[open] .rd-assets-label { margin-bottom: 16px; }
.rd-hero-body[open] .rd-assets-label i { transform: rotate(180deg); }
.rd-hero-body summary:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 4px; }
.rd-list { gap: 4px; margin-top: 48px; grid-template-columns: minmax(0, 1fr); }
.rd-history-heading { margin-bottom: 10px; }
.rd-release { border-radius: 10px; }
.rd-release > summary { min-height: 64px; padding: 16px 20px; }
.rd-release-body { padding: 10px 20px 20px; }
.rd-state { padding: 40px 20px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg-soft); }
.rd-tab:focus-visible, .rd-cta:focus-visible, .rd-gh:focus-visible, .rd-retry:focus-visible, .rd-release summary:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.rd-cta, .rd-gh { transition: border-radius var(--m-spring), scale var(--m-spring); }
.rd-cta { background: var(--m-action); color: var(--m-on-action); }
.rd-cta.rd-helper, .rd-gh { background: var(--m-primary-container); color: var(--m-on-primary-container); border: none; }
:is(.rd-cta, .rd-gh):hover { border-radius: 14px; }
:is(.rd-cta, .rd-gh):active { scale: .96; }
.rd-caret, .rd-hero-body summary i { transition: transform var(--m-spring); }
.rd-section-heading h2 { font-weight: var(--m-weight-heading); line-height: 1.3; }
.rd-release { border: 0; border-radius: 8px; background: var(--m-surface); transition: border-radius var(--m-spring); }
.rd-release:first-of-type { border-top-left-radius: 28px; border-top-right-radius: 28px; }
.rd-release:last-child { border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; }
.rd-release[open], .rd-hero-body { border-radius: 24px; }
.rd-release > summary:focus-visible { outline-offset: -4px; }
@media (prefers-reduced-motion: no-preference) {
  .rd-hero-platform { animation: platform-in 560ms cubic-bezier(.2,.85,.25,1); }
}
@keyframes platform-in { from { clip-path: var(--shape-pillow); scale: .7; rotate: -32deg; } }
@media (max-width: 1040px) {
  .rd-tab__label { display: none; }
  .rd-tab__short { display: inline; }
  .rd-tab { padding: 14px; gap: 12px; }
  .rd-tab .m-shape { width: 44px; font-size: 21px; }
}
@media (max-width: 900px) {
  .rd-header { grid-template-columns: 1fr; gap: 26px; }
  .rd-stats { max-width: 320px; }
}
@media (max-width: 740px) {
  .rd-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rd-tab:nth-child(2) { border-top-right-radius: 32px; }
  .rd-tab:nth-last-child(2) { border-bottom-left-radius: 32px; }
  .rd-tab.is-active { border-radius: 32px; }
}
@media (max-width: 460px) {
  .rd-tab { padding: 12px 10px; gap: 8px; font-size: 14px; }
  .rd-tab .m-shape { width: 38px; font-size: 19px; }
  .rd-tab__arrow { display: none; }
}
@media (max-width: 640px) {
  .release-download { width: auto; margin: 12px 16px 56px; }
  .rd-header { padding: 26px 22px; margin-bottom: 36px; }
  .rd-header h1 { font-size: 38px; }
  .rd-desc { font-size: 14px; }
  .rd-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: none; }
  .rd-stats div { min-height: 90px; padding: 12px; }
  .rd-hero { padding: 24px 18px; }
  .rd-hero-platform { top: 25px; right: 22px; width: 64px; height: 64px; font-size: 29px; }
  .rd-hero > .rd-badge { max-width: calc(100% - 80px); }
  .rd-hero-tag, .rd-hero-name { padding-right: 0; }
  .rd-empty .rd-hero-tag, .rd-empty p { padding-right: 72px; }
  .rd-platform-name { margin-top: 32px; padding-right: 65px; }
  .rd-cta, .rd-gh { box-sizing: border-box; min-width: 0; justify-content: flex-start; }
  .rd-hero-body { padding: 18px; }
  .rd-list { margin-top: 48px; }
  .rd-release-tag, .rd-release > summary .rd-badge { max-width: 100%; overflow-wrap: anywhere; }
  .rd-release-name { min-width: 0; }
  .rd-release-date { order: 1; }
  .rd-caret { margin-left: auto; }
}
</style>
