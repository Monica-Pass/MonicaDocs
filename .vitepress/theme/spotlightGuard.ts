import { nextTick, onBeforeUnmount, onMounted, watch } from "vue";
import { useData } from "vitepress";

const STORAGE_KEY = "tk:spotlight";

let backup: string | null | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

const readChoice = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const writeChoice = (value: string | null) => {
  try {
    if (value === null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, value);
  } catch {
    return;
  }
};

export const backupSpotlightChoice = () => {
  if (backup === undefined) backup = readChoice();
};

export const useSpotlightGuard = () => {
  const { frontmatter } = useData();
  const isPinned = () => frontmatter.value.spotlight !== undefined;

  const restore = () => {
    if (backup === undefined) return;
    clearTimeout(timer);
    timer = setTimeout(() => writeChoice(backup), 0);
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    if (event.isTrusted || !isPinned()) {
      backup = event.newValue;
      return;
    }
    restore();
  };

  watch(
    () => frontmatter.value.spotlight,
    async (value) => {
      if (value === undefined) return;
      await nextTick();
      restore();
    },
    { immediate: true, flush: "post" }
  );

  onMounted(() => window.addEventListener("storage", onStorage));
  onBeforeUnmount(() => {
    window.removeEventListener("storage", onStorage);
    clearTimeout(timer);
  });
};
