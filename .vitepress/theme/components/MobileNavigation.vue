<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref } from "vue";
import { useData } from "vitepress";
import type { DefaultTheme } from "vitepress/theme";
import { isActive } from "vitepress/dist/client/shared.js";
import VPLink from "vitepress/dist/client/theme-default/components/VPLink.vue";
import { useLangs } from "vitepress/dist/client/theme-default/composables/langs.js";

const { page, theme, localeIndex } = useData<DefaultTheme.Config>();
const { currentLang, localeLinks } = useLangs({ correspondingLink: true });
const closeScreen = inject<() => void>("close-screen")!;
const expanded = ref("");
const github = computed(() => theme.value.socialLinks?.find(item => item.icon === "github"));
const tiles: Record<string, { icon: string; shape: string; tone: string }> = {
  ecosystem: { icon: "planet-line", shape: "clover", tone: "mint" },
  download: { icon: "download-2-line", shape: "cookie", tone: "yellow" },
  guide: { icon: "compass-3-line", shape: "flower", tone: "peach" },
  catalogue: { icon: "book-open-line", shape: "pillow", tone: "primary" },
  developer: { icon: "code-s-slash-line", shape: "gem", tone: "mint" },
};
const featureIcons: Record<string, string> = {
  archives: "archive-line", commits: "git-commit-line", articleOverview: "list-check-2", friends: "links-line",
};

function section(link: string) {
  const prefix = localeIndex.value === "root" ? "/" : "/" + localeIndex.value + "/";
  const [area, pageName] = link.slice(prefix.length).split("/");
  return area === "reference" ? pageName : area;
}

const entries = computed(() => {
  const nav = theme.value.nav ?? [];
  const links = nav.filter((item): item is DefaultTheme.NavItemWithLink => "link" in item);
  const groups = nav.filter((item): item is DefaultTheme.NavItemWithChildren => "items" in item);
  const group = groups.find(item => item.items.some(child => "link" in child && featureIcons[section(child.link)]));
  const children = groups.flatMap(item => item.items).filter((item): item is DefaultTheme.NavItemWithLink => "link" in item);
  const features = children.filter(item => featureIcons[section(item.link)]);
  return {
    home: links.find(item => !section(item.link)),
    tiles: [...links, ...children].filter(item => tiles[section(item.link)]).map(item => ({ ...item, ...tiles[section(item.link)] })),
    sponsor: links.find(item => section(item.link) === "personal"),
    group, features,
  };
});

const current = (link: string) => isActive(page.value.relativePath, link);
const inFeatures = computed(() => entries.value.features.some(item => current(item.link)));
if (inFeatures.value) expanded.value = "features";

function toggle(name: string) {
  expanded.value = expanded.value === name ? "" : name;
}

function onEscape(event: KeyboardEvent) {
  if (event.key !== "Escape") return;
  if (expanded.value) {
    document.getElementById("mobile-" + expanded.value)?.focus();
    expanded.value = "";
  } else {
    closeScreen();
    document.querySelector<HTMLButtonElement>(".VPNavBarHamburger")?.focus();
  }
}

onMounted(() => document.addEventListener("keydown", onEscape));
onUnmounted(() => document.removeEventListener("keydown", onEscape));
</script>

<template>
  <nav class="mobile-nav" :aria-label="theme.sidebarMenuLabel">
    <VPLink v-if="entries.home" class="mn-row mn-home m-interactive" :href="entries.home.link"
      :aria-current="current(entries.home.link) ? 'page' : undefined" @click="closeScreen">
      <span class="m-shape"><i class="ri-home-5-fill" aria-hidden="true" /></span>
      {{ entries.home.text }}
      <i :class="current(entries.home.link) ? 'ri-check-line' : 'ri-arrow-right-line'" aria-hidden="true" />
    </VPLink>

    <div class="mn-tiles">
      <VPLink v-for="item in entries.tiles" :key="item.link" :href="item.link"
        class="mn-tile m-interactive" :class="['tone-' + item.tone, 'mn-' + section(item.link)]" :style="{ '--shape': 'var(--shape-' + item.shape + ')' }"
        :aria-current="current(item.link) ? 'page' : undefined" @click="closeScreen">
        <span class="m-shape"><i :class="'ri-' + item.icon" aria-hidden="true" /></span>
        <span>{{ item.text }}</span>
        <i v-if="current(item.link)" class="ri-check-line" aria-hidden="true" />
      </VPLink>
    </div>

    <div v-if="entries.group" class="mn-section mn-features" :class="{ expanded: expanded === 'features' }">
      <button id="mobile-features" type="button" class="mn-row m-interactive" :class="{ selected: inFeatures }"
        :aria-expanded="expanded === 'features'" aria-controls="mobile-feature-list" @click="toggle('features')">
        <span class="m-shape"><i class="ri-shapes-fill" aria-hidden="true" /></span>
        {{ entries.group.text }}
        <i class="ri-add-line" aria-hidden="true" />
      </button>
      <div id="mobile-feature-list" class="mn-fold" :inert="expanded !== 'features'">
        <div class="mn-list">
          <VPLink v-for="item in entries.features" :key="item.link" :href="item.link"
            :aria-current="current(item.link) ? 'page' : undefined" @click="closeScreen">
            <i :class="'ri-' + featureIcons[section(item.link)]" aria-hidden="true" />{{ item.text }}
          </VPLink>
        </div>
      </div>
    </div>
    <VPLink v-if="entries.sponsor" class="mn-row mn-sponsor m-interactive" :href="entries.sponsor.link"
      :aria-current="current(entries.sponsor.link) ? 'page' : undefined" @click="closeScreen">
      <span class="m-shape tone-peach"><i class="ri-heart-3-fill" aria-hidden="true" /></span>
      {{ entries.sponsor.text }}
      <i :class="current(entries.sponsor.link) ? 'ri-check-line' : 'ri-arrow-right-line'" aria-hidden="true" />
    </VPLink>
    <div v-if="localeLinks.length" class="mn-section mn-languages" :class="{ expanded: expanded === 'languages' }">
      <button id="mobile-languages" type="button" class="mn-row m-interactive" :aria-expanded="expanded === 'languages'"
        aria-controls="mobile-language-list" @click="toggle('languages')">
        <span class="m-shape tone-mint"><i class="ri-translate-2" aria-hidden="true" /></span>
        {{ currentLang.label }}
        <i class="ri-arrow-down-s-line" aria-hidden="true" />
      </button>
      <div id="mobile-language-list" class="mn-fold" :inert="expanded !== 'languages'">
        <div class="mn-list">
          <VPLink v-for="locale in localeLinks" :key="locale.link" :href="locale.link" @click="closeScreen">{{ locale.text }}</VPLink>
        </div>
      </div>
    </div>
  </nav>
  <a v-if="github" class="mn-github" :href="github.link" :aria-label="github.ariaLabel || 'GitHub'"
    target="_blank" rel="noopener noreferrer"><i class="ri-github-fill" aria-hidden="true" /></a>
</template>

<style lang="scss">
// Keep VitePress in charge of the screen, scroll lock, appearance and social links.
#VPNavScreen {
  padding-inline: clamp(12px, 4vw, 24px);
  background: var(--vp-c-bg);
  overscroll-behavior: contain;

  > .container {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px;
    max-width: 476px;
    padding: 12px 0 max(32px, env(safe-area-inset-bottom));
  }

  .mobile-nav ~ :is(.VPNavScreenMenu, .VPNavScreenTranslations),
  .mn-github ~ .social-links:has(.VPSocialLink:only-child) { display: none; }
  .appearance, .social-links { margin: 0; }
  .appearance {
    grid-column: 1;
    grid-row: 2;
    min-height: 60px;
    padding-inline: 22px 14px;
    background: var(--m-surface);
    border-radius: 12px 12px 12px 32px;
  }
  .appearance .text { font-size: 16px; font-weight: 600; color: var(--vp-c-text-1); }
  .VPSwitchAppearance {
    width: 56px;
    height: 34px;
    border: 2px solid var(--vp-c-text-3);
    border-radius: 20px;
    background: var(--vp-c-bg);
    &::before { content: ""; position: absolute; inset: -7px -3px; }
    .check {
      top: 2px;
      left: 2px;
      width: 26px;
      height: 26px;
      background: var(--vp-c-text-2);
      box-shadow: none;
      transition: transform var(--m-spring), border-radius var(--m-morph) !important;
    }
    .icon { width: 100%; height: 100%; }
    .icon > span { inset: 5px; width: 16px; height: 16px; color: var(--vp-c-bg); }
    &[aria-checked="true"] {
      background: var(--m-action);
      border-color: transparent;
      .check { transform: translateX(22px); background: var(--m-on-action); }
      .icon > span { color: var(--m-action); }
    }
    &:active .check { border-radius: 8px; }
  }
  .mn-github {
    grid-column: 2;
    grid-row: 2;
    display: grid;
    place-items: center;
    font-size: 27px;
    width: 66px;
    height: 100%;
    color: var(--m-on-primary-container);
    background: var(--m-primary-container);
    border-radius: 12px 12px 32px 12px;
    transition: border-radius var(--m-spring), background-color var(--m-motion);
    &:is(:hover, :focus-visible, :active) { border-radius: 50%; }
  }
}

// Long translated labels need the compact navigation at tablet widths too.
@mixin compact-navigation {
  .VPNavBar .content-body {
    > :is(.menu, .translations, .appearance, .social-links, .extra) { display: none; }
    > .hamburger { display: flex; }
  }
  #VPNavScreen { display: block; }
}
@media (min-width: 768px) and (max-width: 1199px) {
  html:not(:lang(zh)) { @include compact-navigation; }
}
@media (min-width: 1200px) and (max-width: 1439px) {
  html:is(:lang(ru), :lang(vi), :lang(ja)) .VPNav:has(.has-sidebar) { @include compact-navigation; }
  html:lang(ru) .VPNavBar:not(.has-sidebar) {
    .VPNavBarMenuLink, .VPNavBarMenuGroup > .button { padding-inline: 9px; }
  }
}

html:has(#VPNavScreen) .tk-right-bottom-button { visibility: hidden; }

.VPNavBar .VPNavBarHamburger {
  position: relative;
  &::before {
    content: "";
    position: absolute;
    width: 42px;
    height: 42px;
    clip-path: var(--shape-pillow);
    background: var(--m-surface);
    transition: clip-path var(--m-morph), rotate var(--m-spring), background-color var(--m-motion);
  }
  &.active::before { background: var(--m-primary-container); clip-path: var(--shape-cookie); rotate: 32deg; }
}

.mobile-nav {
  grid-column: 1 / -1;
  display: grid;
  gap: 6px;
  font-size: 17px;
  font-weight: 650;
  line-height: 1.35;
  color: var(--vp-c-text-1);
  overflow-wrap: anywhere;

  .mn-row, .mn-tile {
    font: inherit;
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 60px;
    padding: 8px 18px 8px 12px;
    background: var(--m-surface);
    border-radius: 12px;
    color: inherit;
    transition: background-color var(--m-motion), border-radius var(--m-morph), scale var(--m-spring);
    > i { margin-left: auto; font-size: 22px; transition: rotate var(--m-spring); }
    &:is(:hover, :focus-visible) { background: var(--m-primary-container); border-radius: 28px; }
    &:active { scale: .965; border-radius: 16px; }
  }
  .m-shape { width: 42px; font-size: 21px; }
  .mn-home {
    --shape: var(--shape-cookie);
    padding: 10px 22px 10px 12px;
    border-radius: 38px;
    font-size: 20px;
    .m-shape { width: 48px; font-size: 23px; }
  }
  .mn-tiles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
    margin-block: 4px;
  }
  .mn-tile {
    position: relative;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 18px;
    font-size: clamp(17px, 4.8vw, 20px);
    background: color-mix(in srgb, var(--shape-fill) 26%, var(--m-surface));
    .m-shape { width: 46px; font-size: 24px; }
    > i { position: absolute; right: 18px; top: 16px; }
    &:nth-child(1) { border-top-left-radius: 34px; }
    &:nth-child(2) { border-top-right-radius: 34px; }
    &.mn-guide { grid-column: 1 / -1; flex-direction: row; align-items: center; justify-content: flex-start; padding-block: 8px; }
    &.mn-catalogue { border-bottom-left-radius: 34px; }
    &.mn-developer { border-bottom-right-radius: 34px; }
    &:is(:hover, :focus-visible) { background: var(--shape-fill); color: var(--shape-ink); }
  }
  .tone-primary { --shape-fill: var(--m-primary-container); --shape-ink: var(--m-on-primary-container); --shape-hover: var(--shape-flower); }
  .mn-sponsor { --shape: var(--shape-flower); border-radius: 12px 12px 30px 30px; }
  .mn-features.expanded .m-shape { background: var(--m-on-primary-container); color: var(--m-primary-container); }
  .mn-languages { --shape: var(--shape-pillow); --shape-hover: var(--shape-cookie); margin-top: 10px; }
  .mn-section {
    border-radius: 30px 30px 12px 12px;
    background: var(--m-surface);
    button { border-radius: inherit; }
    &.expanded {
      button { border-radius: 30px; background: var(--m-primary-container); color: var(--m-on-primary-container); }
      .m-shape { clip-path: var(--shape-clover); rotate: 12deg; }
      .ri-add-line { rotate: 135deg; }
      .ri-arrow-down-s-line { rotate: 180deg; }
      .mn-fold { grid-template-rows: 1fr; opacity: 1; }
    }
  }
  .mn-fold {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    transition: grid-template-rows 360ms cubic-bezier(.2, .85, .22, 1), opacity var(--m-motion);
  }
  .mn-list {
    min-height: 0;
    overflow: hidden;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
    margin-inline: 6px;
    a {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 48px;
      padding: 8px 12px;
      border-radius: 16px;
      font-size: 15px;
      outline-offset: -3px;
      i { font-size: 19px; }
      &:is(:hover, :focus-visible) { background: var(--m-primary-container); }
    }
  }
  :is(.mn-row, .mn-tile, .mn-list a)[aria-current], .mn-section button.selected {
    background: var(--m-action);
    color: var(--m-on-action);
    .m-shape { background: var(--m-on-action); color: var(--m-action); }
  }
}

@media (max-width: 410px) {
  .mobile-nav:lang(ru) .mn-tile {
    padding-inline: 10px;
    font-size: clamp(14px, 4.4vw, 17px);
  }
}

@media (prefers-reduced-motion: no-preference) {
  #VPNavScreen.fade-enter-active .mobile-nav > * {
    animation: mn-enter 380ms cubic-bezier(.2, .85, .22, 1) backwards;
    @for $i from 2 through 5 {
      &:nth-child(#{$i}) { animation-delay: ($i - 1) * 28ms; }
    }
  }
  @keyframes mn-enter {
    from { opacity: 0; transform: translateY(-12px) scale(.96); }
  }
}
</style>
