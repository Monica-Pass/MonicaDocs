<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useData, withBase } from "vitepress";
import { buildCalendarMonthLabels } from "../githubCalendar.mjs";

defineOptions({ name: "GitHubCommitsPanel" });

type ActivityDay = {
  date: string;
  count: number;
};

type LatestCommit = {
  sha: string;
  shortSha: string;
  repo?: string;
  message: string;
  authorName: string;
  authorAvatar: string;
  date: string;
  url: string;
};

type CalendarYear = {
  year: number;
  total: number;
  activity: ActivityDay[];
};

type OrganizationProfile = {
  login?: string;
  name?: string;
  avatarUrl?: string;
  description?: string;
  url?: string;
  followers?: number | null;
  publicRepos?: number | null;
};

type GitHubCommitsData = {
  repo: string;
  repoUrl: string;
  repos?: string[];
  generatedAt: string;
  range: {
    from: string;
    to: string;
  };
  activity: ActivityDay[];
  years?: CalendarYear[];
  latest?: LatestCommit[];
  organization?: OrganizationProfile;
};

type CalendarCell = ActivityDay & {
  isPadding?: boolean;
  isFuture?: boolean;
  level: number;
};

type CalendarYearView = CalendarYear & {
  cells: CalendarCell[];
  monthLabels: { index: number; label: string }[];
  weekCount: number;
};

const data = ref<GitHubCommitsData | null>(null);
const loading = ref(true);
const failed = ref(false);
const avatarFailed = ref(false);
const selectedYear = ref<number | "all">("all");
const { lang } = useData();

const localeText = {
  zh: {
    eyebrow: "Green Wall",
    title: "组织贡献墙",
    updated: "数据更新于",
    loading: "正在加载 GitHub 提交...",
    unavailable: "GitHub 提交数据暂不可用。",
    noData: "暂无提交活跃数据。",
    calendarLabel: "GitHub 组织贡献活动日历",
    weekdays: ["一", "三", "五"],
    less: "少",
    more: "多",
    commits: "次提交",
    yearUnit: "年",
    followers: "关注者",
    repositories: "个公开仓库",
    viewOnGithub: "在 GitHub 查看组织",
    footnote: "数据来自 GitHub API",
    recentCommits: "最近提交",
    recentCommitsScope: "点击任意一项查看完整改动内容。",
    yearLabel: "年份",
    allYears: "全部年份",
  },
  en: {
    eyebrow: "Green Wall",
    title: "Organization contribution wall",
    updated: "Data updated",
    loading: "Loading GitHub contributions...",
    unavailable: "GitHub contribution data is unavailable.",
    noData: "No contribution activity yet.",
    calendarLabel: "GitHub organization contribution calendar",
    weekdays: ["Mon", "Wed", "Fri"],
    less: "Less",
    more: "More",
    commits: "commits",
    yearUnit: "years",
    followers: "followers",
    repositories: "public repositories",
    viewOnGithub: "View the organization on GitHub",
    footnote: "Data from the GitHub API",
    recentCommits: "Recent commits",
    recentCommitsScope: "Open any item to view its full changes.",
    yearLabel: "Year",
    allYears: "All years",
  },
  ja: {
    eyebrow: "Green Wall",
    title: "組織コントリビューションウォール",
    updated: "データ更新",
    loading: "GitHub コントリビューションを読み込み中...",
    unavailable: "GitHub コントリビューションデータを利用できません。",
    noData: "まだコントリビューション履歴はありません。",
    calendarLabel: "GitHub 組織コントリビューションカレンダー",
    weekdays: ["月", "水", "金"],
    less: "少",
    more: "多",
    commits: "コミット",
    yearUnit: "年",
    followers: "フォロワー",
    repositories: "公開リポジトリ",
    viewOnGithub: "GitHub で組織を表示",
    footnote: "GitHub API のデータ",
    recentCommits: "最近のコミット",
    recentCommitsScope: "項目をクリックすると、変更内容の全体を確認できます。",
    yearLabel: "年",
    allYears: "すべての年",
  },
  vi: {
    eyebrow: "Green Wall",
    title: "Tường đóng góp của tổ chức",
    updated: "Dữ liệu cập nhật",
    loading: "Đang tải đóng góp GitHub...",
    unavailable: "Dữ liệu đóng góp GitHub hiện không khả dụng.",
    noData: "Chưa có dữ liệu đóng góp.",
    calendarLabel: "Lịch đóng góp của tổ chức trên GitHub",
    weekdays: ["T2", "T4", "T6"],
    less: "Ít",
    more: "Nhiều",
    commits: "commit",
    yearUnit: "năm",
    followers: "người theo dõi",
    repositories: "kho công khai",
    viewOnGithub: "Xem tổ chức trên GitHub",
    footnote: "Dữ liệu từ GitHub API",
    recentCommits: "Commit gần đây",
    recentCommitsScope: "Nhấp vào bất kỳ mục nào để xem toàn bộ thay đổi.",
    yearLabel: "Năm",
    allYears: "Tất cả các năm",
  },
  ru: {
    eyebrow: "Green Wall",
    title: "Стена вклада организации",
    updated: "Данные обновлены",
    loading: "Загрузка вклада GitHub...",
    unavailable: "Данные о вкладе GitHub недоступны.",
    noData: "Пока нет данных о коммитах.",
    calendarLabel: "Календарь вклада организации GitHub",
    weekdays: ["Пн", "Ср", "Пт"],
    less: "Меньше",
    more: "Больше",
    commits: "коммитов",
    yearUnit: "года",
    followers: "подписчиков",
    repositories: "публичных репозиториев",
    viewOnGithub: "Открыть организацию на GitHub",
    footnote: "Данные GitHub API",
    recentCommits: "Недавние коммиты",
    recentCommitsScope: "Нажмите на любую запись, чтобы увидеть все изменения.",
    yearLabel: "Год",
    allYears: "Все годы",
  },
};

const localeKey = computed(() => {
  const value = lang.value.toLowerCase();
  if (value.startsWith("zh")) return "zh";
  if (value.startsWith("ja")) return "ja";
  if (value.startsWith("vi")) return "vi";
  if (value.startsWith("ru")) return "ru";
  return "en";
});

const text = computed(() => localeText[localeKey.value]);
const dateLocales = {
  zh: "zh-CN",
  en: "en-US",
  ja: "ja-JP",
  vi: "vi-VN",
  ru: "ru-RU",
};
const dateLocale = computed(() => dateLocales[localeKey.value]);

const organization = computed(() => data.value?.organization ?? null);
const orgLogin = computed(() => organization.value?.login || data.value?.repos?.[0]?.split("/")[0] || data.value?.repo || "Monica-Pass");
const orgName = computed(() => organization.value?.name || orgLogin.value);
const orgUrl = computed(() => organization.value?.url || data.value?.repoUrl || "https://github.com/" + orgLogin.value);
const orgAvatar = computed(() => organization.value?.avatarUrl || "");
const orgBio = computed(() => organization.value?.description || "");
const orgFollowers = computed(() => organization.value?.followers ?? null);
const orgPublicRepos = computed(() => organization.value?.publicRepos ?? null);

const calendarYears = computed<CalendarYearView[]>(() => {
  const source = data.value?.years ?? [];
  if (!source.length) return [];

  const maxCount = Math.max(1, ...source.flatMap(year => year.activity.map(day => day.count)));
  const latestDate = data.value?.range?.to ?? "";

  return source.map(year => {
    const first = new Date(year.activity[0]?.date + "T00:00:00Z");
    const leadingDays = Number.isNaN(first.getTime()) ? 0 : first.getUTCDay();
    const padding: CalendarCell[] = Array.from({ length: leadingDays }, (_, index) => ({
      date: "padding-" + year.year + "-" + index,
      count: 0,
      isPadding: true,
      isFuture: false,
      level: 0,
    }));
    const cells: CalendarCell[] = padding.concat(year.activity.map(day => ({
      ...day,
      isFuture: Boolean(latestDate && day.date > latestDate),
      level: getLevel(day.count, maxCount),
    })));

    return {
      ...year,
      cells,
      monthLabels: buildCalendarMonthLabels(cells, dateLocale.value),
      weekCount: Math.ceil(cells.length / 7),
    };
  }).sort((a, b) => b.year - a.year);
});

const visibleCalendarYears = computed(() => {
  if (selectedYear.value === "all") return calendarYears.value;
  const selected = calendarYears.value.find(year => year.year === selectedYear.value);
  return selected ? [selected] : calendarYears.value;
});

const totalCommits = computed(() => calendarYears.value.reduce((total, year) => total + year.total, 0));
const latest = computed(() => data.value?.latest ?? []);

const yearCountLabel = computed(() => {
  const count = calendarYears.value.length;
  if (localeKey.value === "en") return count === 1 ? "1 year" : count + " years";
  if (localeKey.value === "ru") {
    const mod10 = count % 10;
    const mod100 = count % 100;
    const word = mod10 === 1 && mod100 !== 11 ? "год" : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? "года" : "лет";
    return count + " " + word;
  }
  return count + " " + text.value.yearUnit;
});

onMounted(async () => {
  try {
    const response = await fetch(withBase("/github-commits.json"));
    if (!response.ok) throw new Error("Failed to load GitHub commits: " + response.status);

    data.value = await response.json();
    // Start on the latest year (2026 today); the selector still offers all years.
    if (calendarYears.value.length) selectedYear.value = calendarYears.value[0].year;
  } catch (error) {
    failed.value = true;
    console.error(error);
  } finally {
    loading.value = false;
  }
});

function getLevel(count: number, max: number) {
  if (count <= 0 || max <= 0) return 0;
  if (count >= Math.ceil(max * 0.75)) return 4;
  if (count >= Math.ceil(max * 0.5)) return 3;
  if (count >= Math.ceil(max * 0.25)) return 2;
  return 1;
}

function formatNumber(value: number) {
  return new Intl.NumberFormat(dateLocale.value).format(value);
}

function formatGeneratedAt(value: string) {
  if (!value || isNaN(new Date(value).getTime())) return "";

  return new Intl.DateTimeFormat(dateLocale.value, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatDate(value: string) {
  if (!value || isNaN(new Date(value).getTime())) return "";

  return new Intl.DateTimeFormat(dateLocale.value, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(new Date(value));
}

function commitTitle(day: CalendarCell) {
  if (day.isPadding || day.isFuture) return "";

  return day.date + ": " + day.count + " " + text.value.commits;
}
</script>

<template>
  <section class="github-commits-panel" :class="{ 'github-commits-panel--vi': localeKey === 'vi' }" aria-labelledby="github-commits-title">
    <div class="github-commits-panel__header">
      <div>
        <p class="github-commits-panel__eyebrow">{{ text.eyebrow }}</p>
        <h2 id="github-commits-title">{{ text.title }}</h2>
      </div>
      <span v-if="data?.generatedAt" class="github-commits-panel__updated">
        {{ text.updated }} {{ formatGeneratedAt(data.generatedAt) }}
      </span>
    </div>

    <div v-if="loading" class="github-commits-panel__state">{{ text.loading }}</div>
    <div v-else-if="failed || !data" class="github-commits-panel__state">{{ text.unavailable }}</div>

    <div v-else class="org-wall">
      <div class="org-wall__chrome">
        <span class="org-wall__traffic" aria-hidden="true"><i /><i /><i /></span>
        <span class="org-wall__address">
          <svg class="org-wall__lock" viewBox="0 0 16 16" aria-hidden="true">
            <rect x="3" y="7" width="10" height="8" rx="2" fill="currentColor" />
            <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.5" />
          </svg>
          <span>github.com/{{ orgLogin }}</span>
        </span>
        <a
          class="org-wall__chrome-link"
          :href="orgUrl"
          target="_blank"
          rel="noreferrer"
          :aria-label="text.viewOnGithub"
          :title="text.viewOnGithub"
        >
          <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.64 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
        </a>
      </div>

      <div class="org-wall__body">
        <header class="org-wall__profile">
          <a class="org-wall__avatar" :href="orgUrl" target="_blank" rel="noreferrer" :aria-label="orgName">
            <span class="org-wall__avatar-fallback" aria-hidden="true">{{ orgName.slice(0, 1) }}</span>
            <img v-if="orgAvatar && !avatarFailed" :src="orgAvatar" alt="" @error="avatarFailed = true" />
          </a>

          <div class="org-wall__identity">
            <div class="org-wall__name-row">
              <h3><a :href="orgUrl" target="_blank" rel="noreferrer">{{ orgName }}</a></h3>
              <span class="org-wall__handle">@{{ orgLogin }}</span>
            </div>
            <div v-if="orgFollowers !== null || orgPublicRepos !== null" class="org-wall__meta">
              <span v-if="orgFollowers !== null">{{ formatNumber(orgFollowers) }} {{ text.followers }}</span>
              <span v-if="orgPublicRepos !== null">{{ formatNumber(orgPublicRepos) }} {{ text.repositories }}</span>
            </div>
            <p v-if="orgBio" class="org-wall__bio">{{ orgBio }}</p>
          </div>

          <div class="org-wall__totals">
            <a class="org-wall__github" :href="orgUrl" target="_blank" rel="noreferrer" :aria-label="text.viewOnGithub" :title="text.viewOnGithub">
              <svg viewBox="0 0 16 16" width="22" height="22" aria-hidden="true">
                <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.64 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
              </svg>
            </a>
            <p><strong>{{ formatNumber(totalCommits) }}</strong> {{ text.commits }}</p>
            <p>{{ yearCountLabel }}</p>
          </div>
        </header>

        <div v-if="calendarYears.length" class="org-wall__graphs">
          <label v-if="calendarYears.length > 1" class="org-wall__year-picker">
            <span>{{ text.yearLabel }}</span>
            <span class="org-wall__year-select">
              <select v-model="selectedYear">
                <option value="all">{{ text.allYears }}</option>
                <option v-for="year in calendarYears" :key="year.year" :value="year.year">{{ year.year }}</option>
              </select>
              <i class="ri-arrow-down-s-line" aria-hidden="true" />
            </span>
          </label>
          <article v-for="year in visibleCalendarYears" :key="year.year" class="org-wall__year">
            <h3 class="org-wall__year-title">
              <strong>{{ year.year }}</strong>: {{ formatNumber(year.total) }} {{ text.commits }}
            </h3>
            <div
              class="github-activity"
              role="group"
              :aria-label="year.year + ' ' + text.calendarLabel"
              :style="{ '--github-weeks': year.weekCount }"
            >
              <div class="github-activity__months" aria-hidden="true">
                <span
                  v-for="month in year.monthLabels"
                  :key="month.label + '-' + month.index"
                  :style="{ gridColumnStart: month.index + 1 }"
                >
                  {{ month.label }}
                </span>
              </div>

              <div class="github-activity__body">
                <div class="github-activity__weekdays" aria-hidden="true">
                  <span>{{ text.weekdays[0] }}</span>
                  <span>{{ text.weekdays[1] }}</span>
                  <span>{{ text.weekdays[2] }}</span>
                </div>

                <div class="github-activity__grid">
                  <span
                    v-for="day in year.cells"
                    :key="day.date"
                    class="github-activity__cell"
                    :class="[
                      'github-activity__cell--level-' + day.level,
                      { 'github-activity__cell--padding': day.isPadding, 'github-activity__cell--future': day.isFuture },
                    ]"
                    :title="commitTitle(day) || undefined"
                    :aria-label="commitTitle(day) || undefined"
                    :aria-hidden="day.isPadding || day.isFuture ? 'true' : undefined"
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
        <div v-else class="github-commits-panel__state">{{ text.noData }}</div>

        <div v-if="calendarYears.length" class="org-wall__legend" aria-hidden="true">
          <span>{{ text.less }}</span>
          <i class="github-activity__cell github-activity__cell--level-0" />
          <i class="github-activity__cell github-activity__cell--level-1" />
          <i class="github-activity__cell github-activity__cell--level-2" />
          <i class="github-activity__cell github-activity__cell--level-3" />
          <i class="github-activity__cell github-activity__cell--level-4" />
          <span>{{ text.more }}</span>
        </div>
      </div>

      <footer v-if="calendarYears.length" class="org-wall__footer">
        <span>{{ text.footnote }}</span>
        <a :href="orgUrl" target="_blank" rel="noreferrer">github.com/{{ orgLogin }}</a>
      </footer>
    </div>

    <section v-if="latest.length" class="github-latest" aria-labelledby="github-latest-title">
      <div class="github-latest__header">
        <div>
          <h3 id="github-latest-title">{{ text.recentCommits }}</h3>
          <p>{{ text.recentCommitsScope }}</p>
        </div>
        <span class="github-latest__count" aria-hidden="true">{{ latest.length }}</span>
      </div>

      <div class="github-commits-list">
        <a
          v-for="commit in latest"
          :key="`${commit.repo || data.repo}:${commit.sha}`"
          class="github-commit"
          :href="commit.url"
          target="_blank"
          rel="noreferrer"
        >
          <img
            v-if="commit.authorAvatar"
            class="github-commit__avatar"
            :src="commit.authorAvatar"
            :alt="commit.authorName"
            loading="lazy"
          />
          <span v-else class="github-commit__avatar github-commit__avatar--fallback" aria-hidden="true">
            {{ commit.authorName.slice(0, 1).toUpperCase() }}
          </span>

          <span class="github-commit__content">
            <strong>{{ commit.message }}</strong>
            <span>{{ commit.repo || data.repo }} · {{ commit.authorName }} · {{ formatDate(commit.date) }}</span>
          </span>

          <code class="github-commit__sha">{{ commit.shortSha }}</code>
        </a>
      </div>
    </section>
  </section>
</template>

<style scoped>
.github-commits-panel {
  margin: 0 auto 28px;
  padding: clamp(14px, 2.2vw, 26px);
  width: min(100%, 1120px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 24px;
  background: var(--vp-c-bg-alt);
}

.github-commits-panel__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding: 2px 4px 16px;
}

.github-commits-panel__eyebrow {
  margin: 0 0 3px;
  color: var(--vp-c-brand-1);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1.4;
  text-transform: uppercase;
}

.github-commits-panel__header h2 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: clamp(21px, 2.4vw, 28px);
  letter-spacing: -0.02em;
  line-height: 1.2;
}


.github-commits-panel__updated {
  flex: 0 0 auto;
  color: var(--vp-c-text-3);
  font-size: 12px;
  line-height: 1.5;
  white-space: nowrap;
}

.github-commits-panel__state {
  padding: 48px 0;
  color: var(--vp-c-text-2);
  text-align: center;
}

.org-wall {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  background: var(--vp-c-bg);
  box-shadow: 0 26px 64px -44px rgba(15, 23, 42, 0.5);
}

.org-wall__chrome {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: color-mix(in srgb, var(--vp-c-bg-soft) 68%, var(--vp-c-bg));
  color: var(--vp-c-text-3);
}

.org-wall__traffic {
  display: flex;
  justify-self: start;
  gap: 6px;
}

.org-wall__traffic i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #ff5f57;
}

.org-wall__traffic i:nth-child(2) { background: #febc2e; }
.org-wall__traffic i:nth-child(3) { background: #28c840; }

.org-wall__address {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 100%;
  font-size: 11.5px;
  line-height: 1;
}

.org-wall__address span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.org-wall__lock {
  flex: 0 0 auto;
  width: 12px;
  height: 12px;
}

.org-wall__chrome-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  justify-self: end;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  color: var(--vp-c-text-2);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.org-wall__chrome-link:hover {
  color: var(--vp-c-text-1);
  background: var(--vp-c-default-soft);
}

.org-wall__body {
  padding: 24px 28px 18px;
}

.org-wall__profile {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.org-wall__avatar {
  position: relative;
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  overflow: hidden;
  width: 68px;
  height: 68px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 50%;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 24px;
  font-weight: 600;
  text-decoration: none;
}

.org-wall__avatar img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: var(--vp-c-bg-soft);
  object-fit: cover;
}

.org-wall__avatar-fallback { line-height: 1; }

.org-wall__identity {
  flex: 1 1 auto;
  min-width: 0;
}

.org-wall__name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 10px;
}

.org-wall__name-row h3 {
  margin: 0;
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.org-wall__name-row h3 a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.org-wall__name-row h3 a:hover { color: var(--vp-c-brand-1); }

.org-wall__handle {
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.4;
}

.org-wall__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 0;
  margin-top: 3px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.5;
}

.org-wall__meta span + span::before {
  margin: 0 6px;
  color: var(--vp-c-text-3);
  content: "·";
}

.org-wall__bio {
  max-width: 680px;
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.55;
}

.org-wall__totals {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-end;
  gap: 1px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.5;
  text-align: right;
}

.org-wall__totals p { margin: 0; }

.org-wall__totals strong {
  color: var(--vp-c-text-1);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.org-wall__github {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-bottom: 2px;
  color: var(--vp-c-text-1);
  transition: color 0.2s ease;
}

.org-wall__github:hover { color: var(--vp-c-brand-1); }

.org-wall__graphs {
  display: grid;
  gap: 24px;
  margin-top: 24px;
}

.org-wall__year { margin: 0; }

.org-wall__year-title {
  margin: 0 0 8px;
  color: var(--vp-c-text-2);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
}

.org-wall__year-title strong {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.github-activity {
  overflow-x: auto;
  padding-bottom: 4px;
  --github-gap: 2px;
}

.github-activity__months {
  display: grid;
  grid-template-columns: repeat(var(--github-weeks), minmax(0, 1fr));
  column-gap: var(--github-gap);
  margin-left: 34px;
  min-width: 0;
  color: var(--vp-c-text-3);
  font-size: 11px;
  line-height: 18px;
}

.github-activity__months span {
  grid-row: 1;
  white-space: nowrap;
}

.github-activity__months span:last-child { justify-self: end; }

.github-activity__body {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
}

.github-activity__weekdays {
  display: grid;
  flex: 0 0 26px;
  align-self: stretch;
  grid-template-rows: repeat(7, 1fr);
  gap: var(--github-gap);
  color: var(--vp-c-text-3);
  font-size: 10px;
  line-height: 1;
}

.github-activity__weekdays span {
  display: flex;
  align-items: center;
}

.github-activity__weekdays span:nth-child(1) { grid-row: 2; }
.github-activity__weekdays span:nth-child(2) { grid-row: 4; }
.github-activity__weekdays span:nth-child(3) { grid-row: 6; }

.github-activity__grid {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: repeat(var(--github-weeks), minmax(0, 1fr));
  grid-auto-flow: column;
  grid-template-rows: repeat(7, auto);
  gap: var(--github-gap);
  min-width: 0;
}

.github-activity__cell {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 2px;
  outline: 1px solid rgba(27, 31, 35, 0.04);
}

.github-activity__grid .github-activity__cell {
  width: 100%;
  height: auto;
  aspect-ratio: 1;
}

.github-activity__cell--level-0 { background: var(--vp-c-github-0, #ebedf0); }
.github-activity__cell--level-1 { background: var(--vp-c-github-1, #9be9a8); }
.github-activity__cell--level-2 { background: var(--vp-c-github-2, #40c463); }
.github-activity__cell--level-3 { background: var(--vp-c-github-3, #30a14e); }
.github-activity__cell--level-4 { background: var(--vp-c-github-4, #216e39); }

.github-activity__cell--padding { visibility: hidden; }
.github-activity__cell--future { opacity: 0.34; }

.org-wall__legend {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  margin-top: 18px;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.org-wall__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 28px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-3);
  font-size: 11px;
  line-height: 1.5;
}

.org-wall__footer a {
  flex: 0 0 auto;
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.org-wall__footer a:hover { color: var(--vp-c-brand-1); }

@media (max-width: 900px) {
  .github-activity { --github-gap: 1px; }

  .github-activity__months {
    font-size: 10px;
    line-height: 16px;
  }

  .github-activity__months span:nth-child(even) { display: none; }
  .github-activity__months span:last-child { display: block; }
  .github-activity__weekdays { font-size: 9px; }
  .github-activity__grid .github-activity__cell { border-radius: 1px; }
}

@media (max-width: 720px) {
  .github-commits-panel {
    padding: 14px;
    border-radius: 18px;
  }

  .github-commits-panel__header {
    display: block;
    padding-bottom: 12px;
  }

  .github-commits-panel__updated {
    display: block;
    margin-top: 6px;
    white-space: normal;
  }

  .org-wall { border-radius: 14px; }

  .org-wall__chrome {
    gap: 8px;
    min-height: 40px;
    padding: 0 10px;
  }

  .org-wall__traffic { gap: 4px; }
  .org-wall__traffic i { width: 7px; height: 7px; }
  .org-wall__address { font-size: 10.5px; }
  .org-wall__body { padding: 18px 16px 14px; }
  .org-wall__profile { flex-wrap: wrap; gap: 12px; }
  .org-wall__avatar { width: 52px; height: 52px; font-size: 20px; }
  .org-wall__name-row h3 { font-size: 19px; }
  .org-wall__meta, .org-wall__bio { font-size: 12px; }
  .org-wall__bio { margin-top: 6px; }

  .org-wall__totals {
    flex: 1 0 100%;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    gap: 2px 10px;
    text-align: left;
  }

  .org-wall__github { width: 24px; height: 24px; margin: 0; }
  .org-wall__graphs { gap: 20px; margin-top: 18px; }
  .org-wall__year-title { font-size: 14px; }
  .org-wall__footer { display: block; padding: 10px 16px; }
  .org-wall__footer a { display: block; margin-top: 3px; }
}

@media (max-width: 600px) {
  .github-activity__months span:not(:nth-child(4n + 1)):not(:last-child) { display: none; }
  .github-activity__months span:first-child,
  .github-activity__months span:nth-child(4n + 1),
  .github-activity__months span:last-child { display: block; }
}

@media (max-width: 360px) {
  .github-activity__months span:not(:first-child):not(:last-child) { display: none; }
  .github-activity__months span:first-child,
  .github-activity__months span:last-child { display: block; }
}

/* Vietnamese month names are longer: thin out labels earlier to avoid collisions. */
@media (max-width: 1199px) {
  .github-commits-panel.github-commits-panel--vi .github-activity__months span { display: none; }
  .github-commits-panel.github-commits-panel--vi .github-activity__months span:nth-child(4n + 1),
  .github-commits-panel.github-commits-panel--vi .github-activity__months span:last-child { display: block; }
}

@media (max-width: 599px) {
  .github-commits-panel.github-commits-panel--vi .github-activity__months span:nth-child(n) { display: none; }
  .github-commits-panel.github-commits-panel--vi .github-activity__months span:first-child,
  .github-commits-panel.github-commits-panel--vi .github-activity__months span:nth-child(7),
  .github-commits-panel.github-commits-panel--vi .github-activity__months span:last-child { display: block; }
}

/* Year picker and restored detailed commit list. */
.org-wall__year-picker {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  color: var(--vp-c-text-3);
  font-size: 12px;
  line-height: 1.4;
}

.org-wall__year-select {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.org-wall__year-select select {
  appearance: none;
  min-width: 86px;
  padding: 6px 28px 6px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  font: inherit;
  font-weight: 600;
  line-height: 1.35;
  cursor: pointer;
}

.org-wall__year-select select:hover,
.org-wall__year-select select:focus-visible {
  border-color: var(--vp-c-brand-1);
  outline: none;
}

.org-wall__year-select i {
  position: absolute;
  right: 8px;
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1;
  pointer-events: none;
}

.github-latest { margin-top: 24px; }

.github-latest__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin: 0 4px 12px;
}

.github-latest__header h3 {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 18px;
  font-weight: 650;
  line-height: 1.3;
}

.github-latest__header p {
  margin: 4px 0 0;
  color: var(--vp-c-text-3);
  font-size: 12px;
  line-height: 1.5;
}

.github-latest__count {
  flex: 0 0 auto;
  min-width: 28px;
  padding: 2px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-3);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
  text-align: center;
}

.github-commits-list {
  display: grid;
  gap: 8px;
}

.github-commit {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.github-commit:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-alt);
}

.github-commit__avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.github-commit__avatar--fallback {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--vp-c-text-2);
  background: var(--vp-c-default-soft);
  font-size: 13px;
}

.github-commit__content { min-width: 0; }

.github-commit__content strong,
.github-commit__content span {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.github-commit__content strong {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
}

.github-commit__content span {
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.45;
}

.github-commit__sha {
  justify-self: end;
  padding: 3px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-2);
  background: color-mix(in srgb, var(--vp-c-bg) 78%, var(--vp-c-brand-soft));
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.4;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.github-commit:hover .github-commit__sha {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

@media (max-width: 640px) {
  .github-latest { margin-top: 20px; }
  .github-latest__header { align-items: flex-start; }

  .github-commit {
    grid-template-columns: 28px minmax(0, 1fr);
  }

  .github-commit__avatar {
    width: 28px;
    height: 28px;
  }

  .github-commit__sha {
    grid-column: 2;
    width: max-content;
  }
}

</style>