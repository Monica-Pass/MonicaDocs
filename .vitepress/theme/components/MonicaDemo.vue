<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useData, withBase } from "vitepress";

const props = defineProps({
  page: { type: String, required: true },
  lang: { type: String, default: "" },
  height: { type: Number, default: 620 },
  theme: { type: String, default: "" },
  seed: { type: String, default: "" },
});

const { lang: docLang } = useData();
const visible = ref(false);
const loaded = ref(false);
const wrap = ref(null);
const frameEl = ref(null);
const scale = ref(0.6);
const src = ref("");
const seed = ref("");
let io = null;
let ro = null;
let mo = null;

const BRAND_VARS = ["--vp-c-brand-1", "--vp-c-brand"];
const LANG_MAP = { zh: "zh", en: "en", ja: "ja" };
const effLang = computed(() => {
  if (props.lang) return props.lang;
  const primary = String(docLang.value || "").toLowerCase().split("-")[0];
  return LANG_MAP[primary] || "en";
});
const effTheme = computed(() => props.theme || "system");

function toHex(color) {
  const legacy = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(color);
  const modern = /color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i.exec(color);
  const m = legacy || modern;
  if (!m) return "";
  const k = legacy ? 1 : 255;
  const hex = [1, 2, 3]
    .map((i) => Math.round(Number(m[i]) * k).toString(16).padStart(2, "0"))
    .join("");
  return /^[0-9a-f]{6}$/.test(hex) ? hex : "";
}

function readBrandSeed() {
  if (typeof window === "undefined") return "";
  if (props.seed) return props.seed.replace(/[^0-9a-f]/gi, "").slice(0, 6).toLowerCase();
  const root = getComputedStyle(document.documentElement);
  const name = BRAND_VARS.find((v) => root.getPropertyValue(v).trim());
  if (!name) return "";
  const probe = document.createElement("span");
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none";
  probe.style.color = `var(${name})`;
  document.body.appendChild(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return toHex(color);
}

function syncSeed() {
  const next = readBrandSeed();
  if (next && next !== seed.value) seed.value = next;
}

watch(visible, (v) => {
  if (!v || src.value) return;
  syncSeed();
  src.value = withBase(
    `/monica-ui/index.html?page=${props.page}&bare=1&lang=${effLang.value}&theme=${effTheme.value}&seed=${seed.value}&v=3`
  );
});
watch(seed, (s) => {
  const win = frameEl.value?.querySelector("iframe")?.contentWindow;
  if (win) win.postMessage({ type: "monica:seed", seed: s }, location.origin);
});

function measure() {
  const el = frameEl.value;
  if (!el) return;
    scale.value = Math.max(0.2, el.clientWidth / 412);
}

onMounted(() => {
  io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        visible.value = true;
        io.disconnect();
      }
    },
    { rootMargin: "200px" }
  );
  io.observe(wrap.value);
  syncSeed();
  mo = new MutationObserver(syncSeed);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["theme-color", "class", "style"],
  });
  measure();
  ro = new ResizeObserver(measure);
  ro.observe(frameEl.value);
});
onBeforeUnmount(() => {
  io?.disconnect();
  ro?.disconnect();
  mo?.disconnect();
});

function onLoad() {
  loaded.value = true;
}
</script>

<template>
  <div ref="wrap" class="monica-demo">
    <div
      ref="frameEl"
      class="monica-demo-frame"
      :style="{ height: 892 * scale + 2 + 'px' }"
    >
      <div
        class="monica-demo-viewport"
        :style="{ width: 412 * scale + 'px', height: 892 * scale + 'px' }"
      >
        <iframe
          v-if="visible"
          :src="src"
          title="Monica 界面演示"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          :style="{
            width: '412px',
            height: '892px',
            transform: 'scale(' + scale + ')',
            transformOrigin: 'top left',
          }"
          @load="onLoad"
        ></iframe>
      </div>
      <div v-if="!loaded" class="monica-demo-loading">
        <span class="monica-demo-spinner"></span>
        <span>正在加载互动演示…</span>
      </div>
    </div>
    <p class="monica-demo-tip">真实交互:可点击、切换、输入;数据为演示值</p>
  </div>
</template>

<style scoped>
.monica-demo {
  margin: 16px auto;
  max-width: 432px;
}
.monica-demo-frame {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
}
.monica-demo-viewport {
  overflow: hidden;
  border-radius: 20px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
}
.monica-demo-viewport iframe {
  border: 0;
  display: block;
}
.monica-demo-loading {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.monica-demo-spinner {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 3px solid var(--vp-c-divider);
  border-top-color: var(--vp-c-brand);
  animation: monica-demo-spin 0.9s linear infinite;
}
@keyframes monica-demo-spin {
  to {
    transform: rotate(360deg);
  }
}
.monica-demo-tip {
  text-align: center;
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin-top: 6px;
}
</style>
