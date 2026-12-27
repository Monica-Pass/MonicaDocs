<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
import StatusHero from "./StatusHero.vue";

const { lang } = useData();

const copy = {
  zh: {
    title: "自托管 v0.1.0 已发布，官方托管筹备中",
    description: "零知识同步服务核心已开源发布（AGPL-3.0-only），官方托管服务与多端接入正在推进。",
    home: "返回首页",
    homePath: "/",
  },
  en: {
    title: "Self-hosted v0.1.0 released; managed hosting coming",
    description: "The zero-knowledge sync core is open source (AGPL-3.0-only). Managed hosting and multi-client integrations are underway.",
    home: "Back to home",
    homePath: "/en/",
  },
  ja: {
    title: "セルフホスト v0.1.0 公開済み、公式マネージド準備中",
    description: "ゼロ知識同期コアをオープンソース（AGPL-3.0-only）で公開済み。公式マネージドと各端末連携を進めています。",
    home: "ホームへ戻る",
    homePath: "/ja/",
  },
  vi: {
    title: "Bản tự lưu trữ v0.1.0 đã phát hành; bản chính thức đang chuẩn bị",
    description: "Nhân đồng bộ zero-knowledge đã mã nguồn mở (AGPL-3.0-only). Dịch vụ chính thức và tích hợp đa thiết bị đang tiến hành.",
    home: "Về trang chủ",
    homePath: "/vi/",
  },
  ru: {
    title: "Self-hosted v0.1.0 выпущен, официальный хостинг готовится",
    description: "Ядро синхронизации с нулевым разглашением открыто (AGPL-3.0-only). Хостинг и интеграция клиентов в работе.",
    home: "На главную",
    homePath: "/ru/",
  },
};

const currentCopy = computed(() => copy[lang.value.split("-")[0] as keyof typeof copy] ?? copy.zh);
</script>

<template>
  <StatusHero
    image-src="/themepng.png"
    image-alt="Monica-Cloud"
    heading="Monica-Cloud"
    :title="currentCopy.title"
    :description="currentCopy.description"
    :home-label="currentCopy.home"
    :home-path="currentCopy.homePath"
  />
</template>
