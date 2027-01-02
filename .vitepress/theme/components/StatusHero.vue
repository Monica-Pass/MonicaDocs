<script setup lang="ts">
import { ref } from "vue";
import { useRouter, withBase } from "vitepress";

const props = withDefaults(
  defineProps<{
    imageSrc: string;
    imageAlt: string;
    heading: string;
    title: string;
    description: string;
    homeLabel: string;
    homePath?: string;
    headingSize?: "lg" | "md";
  }>(),
  {
    homePath: "/",
    headingSize: "md",
  }
);

const router = useRouter();
const ns = "status-hero";
const imageFailed = ref(false);

const handleGoHome = () => {
  router.go(withBase(props.homePath));
};
</script>

<template>
  <main :class="[ns, 'flx-center']" :aria-labelledby="`${ns}-title`">
    <div :class="`${ns}__avatar-wrapper`">
      <img
        v-if="!imageFailed"
        :src="withBase(imageSrc)"
        :class="`${ns}__img`"
        :alt="imageAlt"
        @error="imageFailed = true"
      />
      <span v-else :class="`${ns}__img-fallback`" role="img" :aria-label="imageAlt">
        {{ imageAlt.charAt(0) }}
      </span>
    </div>

    <div :class="[`${ns}__detail`, 'flx-column']">
      <h1
        :id="`${ns}-title`"
        :class="[`${ns}__heading`, `${ns}__heading--${headingSize}`, 'glitch-text']"
      >
        {{ heading }}
      </h1>
      <h4>{{ title }}</h4>
      <p :class="`${ns}__tip`">{{ description }}</p>

      <button class="acgn-btn" type="button" @click="handleGoHome">
        <span>{{ homeLabel }}</span>
      </button>
    </div>
  </main>
</template>

<style scoped lang="scss">
$namespace: status-hero;

.#{$namespace} {
  display: flex;
  width: 100%;
  min-height: calc(100vh - var(--vp-nav-height));
  padding: 48px 24px;
  align-items: center;
  justify-content: center;
  gap: 80px;
  animation: statusHeroFadeIn 0.6s cubic-bezier(0.25, 1, 0.5, 1) both;

  &__avatar-wrapper {
    position: relative;
    isolation: isolate;
    &::before {
      position: absolute;
      inset: 0;
      z-index: -1;
      background: var(--m-primary-container);
      content: "";
      clip-path: var(--shape-cookie);
      transition: clip-path var(--m-morph), rotate var(--m-spring);
    }
    &:hover::before {
      clip-path: var(--shape-clover);
      rotate: 12deg;
    }
  }

  &__img,
  &__img-fallback {
    width: min(380px, 34vw);
  }

  &__img {
    height: auto;
    object-fit: contain;
    filter: drop-shadow(0 8px 24px rgba(84, 211, 194, 0.15));
  }

  &__img-fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    border-radius: 8px;
    background: linear-gradient(135deg, rgba(84, 211, 194, 0.16), rgba(161, 196, 253, 0.16));
    color: var(--vp-c-text-3);
    font-size: 64px;
    font-weight: 700;
  }

  &__detail {
    display: flex;
    flex-direction: column;
    justify-content: center;

    h4 {
      margin: 16px 0 6px;
      color: var(--vp-c-text-1);
      font-size: 20px;
      font-weight: 600;
    }
  }

  &__heading {
    margin: 0;
    color: var(--m-on-primary-container);
    letter-spacing: -.05em;
    overflow-wrap: anywhere;
    line-height: 1.1;
  }

  &__heading--lg {
    font-family: "Arial Black", Gadget, sans-serif;
    font-size: 88px;
    font-weight: 900;
    line-height: 1;
  }

  &__heading--md {
    font-size: 58px;
    font-weight: 700;
  }

  &__tip {
    margin: 0 0 28px;
    color: var(--vp-c-text-2);
    font-size: 14px;
    font-style: italic;
  }

  .acgn-btn {
    align-self: flex-start;
    min-height: 48px;
    padding: 12px 24px;
    border-radius: var(--monica-cta-radius);
    background: var(--m-action);
    color: var(--m-on-action);
    font-size: 15px;
    font-weight: 650;
    transition: border-radius var(--m-spring);

    &:is(:hover, :focus-visible) { border-radius: 14px; }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    .acgn-btn { align-self: center; }
    gap: 40px;
    padding: 40px 24px;
    text-align: center;

    &__img,
    &__img-fallback {
      width: min(260px, 70vw);
    }

    &__detail {
      align-items: center;

      h4 {
        font-size: 18px;
      }
    }

    &__heading--lg {
      font-size: 72px;
    }

    &__heading--md {
      font-size: 42px;
    }
  }
}

@keyframes statusHeroFadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
