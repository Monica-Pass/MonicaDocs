<script setup lang="ts">
import { computed, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import { getScreenGallery } from '../screenGallery.mjs';

type TrustItem = { title: string; text: string };
type FeatureTab = { title: string; text: string };
type HomeCopy = {
  eyebrow: string;
  primary: string;
  secondary: string;
  note: string;
  heroTitle: string;
  heroText: string;
  trust: TrustItem[];
  featureKicker: string;
  featureTitle: string;
  featureText: string;
  features: FeatureTab[];
  detailKicker: string;
  detailTitle: string;
  detailText: string;
  security: string;
  securityTitle: string;
  securityText: string;
  explore: string;
  galleryKicker: string;
  galleryTitle: string;
  galleryText: string;
  galleryLabel: string;
  previous: string;
  next: string;
  ctaKicker: string;
  ctaTitle: string;
  ctaText: string;
  ctaSecondary: string;
  cloud: string;
  screen: string;
};

const { lang, frontmatter } = useData();

const copy: Record<string, HomeCopy> = {
  'zh-CN': {
    eyebrow: '本地优先的密码管理器',
    primary: '下载 Monica',
    secondary: '探索 Monica 生态',
    note: '开源 · 本地优先 · 为 Android 而设计',
    heroTitle: '每个重要秘密，\n都在你的掌控之中。',
    heroText: 'Monica 是一款开源的 Android 密码管理器。把密码、双重验证码、卡片与私密笔记，安心收在一个地方。',
    trust: [
      { title: 'AES-256-GCM', text: '敏感字段加密保护' },
      { title: 'Android Keystore', text: '保护本地密钥材料' },
      { title: '开源', text: '代码公开，社区可参与改进' },
      { title: '本地优先', text: '无需账号，数据在设备上' },
    ],
    featureKicker: 'INSIDE THE VAULT',
    featureTitle: '所需的一切，\n都已妥帖安放。',
    featureText: '密码、验证码、卡片和笔记，各有归处。每一项功能，都为少一点麻烦、多一分安心而设计。',
    features: [
      { title: '密码与自动填充', text: '在一个地方管理密码、账户与登录信息，常用内容触手可及。' },
      { title: '2FA 验证器', text: '内置 TOTP，扫码即可添加；倒计时、复制验证码，一步完成。' },
      { title: '卡片与私密笔记', text: '银行卡、证件与笔记，各有归处。好好保管，也方便随时找到。' },
      { title: '按你的方式同步', text: '可用 Bitwarden 或 WebDAV 同步；Android 普通版还能按需连接 Google Drive。' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: '重要的，都放在一起。',
    detailText: '从日常登录到私密资料，让安全管理自然融入每一天。',
    security: 'BUILT FOR PRIVACY',
    securityTitle: '你的数据，\n由你做主。',
    securityText: '本地加密保护你的保险箱。需要时，你也可以自主选择使用 Bitwarden 或 WebDAV 进行同步与备份。',
    explore: '了解安全与使用指南',
    galleryKicker: 'A CLOSER LOOK',
    galleryTitle: '每一屏，\n都为你而设计。',
    galleryText: '从密码库到密码生成器，以你的语言看看 Monica 的每个细节。',
    galleryLabel: 'Monica 应用界面截图',
    previous: '上一张界面截图',
    next: '下一张界面截图',
    ctaKicker: 'GET MONICA',
    ctaTitle: '把安全感，\n带回你的口袋。',
    ctaText: '下载 Monica，把重要的秘密安心收在一个地方。',
    ctaSecondary: '阅读使用指南',
    cloud: 'Monica Cloud · 自托管 v0.1.0',
    screen: 'Monica 应用界面',
  },
  'en-US': {
    eyebrow: 'A local-first password manager',
    primary: 'Download Monica',
    secondary: 'Explore the ecosystem',
    note: 'Open source · Local-first · Made for Android',
    heroTitle: 'Every secret,\nright under your control.',
    heroText: 'Monica is an open-source Android password manager. Keep passwords, authenticator codes, cards and private notes safely in one place.',
    trust: [
      { title: 'AES-256-GCM', text: 'Encrypts sensitive fields' },
      { title: 'Android Keystore', text: 'Protects local key material' },
      { title: 'Open source', text: 'Public code, open to community review' },
      { title: 'Local-first', text: 'No account needed; data stays on your device' },
    ],
    featureKicker: 'INSIDE THE VAULT',
    featureTitle: 'Everything you need,\nbeautifully in place.',
    featureText: 'Passwords, codes, cards and notes — each in its own place. Every feature is designed to mean less friction and more peace of mind.',
    features: [
      { title: 'Passwords & autofill', text: 'Keep passwords, accounts and login details organized in one calm, secure place.' },
      { title: '2FA authenticator', text: 'Built-in TOTP with QR import, a countdown, and one-tap code copying.' },
      { title: 'Cards & private notes', text: 'Bank cards, documents and personal notes — each in its own place, easy to find.' },
      { title: 'Sync your way', text: 'Use Bitwarden or WebDAV, or connect Google Drive in the standard Android edition.' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: 'Everything important, together.',
    detailText: 'From everyday sign-ins to private information, make security part of your routine.',
    security: 'BUILT FOR PRIVACY',
    securityTitle: 'Your data.\nYour choice.',
    securityText: 'Local encryption protects your vault. When you need it, choose Bitwarden or WebDAV for synchronization and backup.',
    explore: 'Explore the guide',
    galleryKicker: 'A CLOSER LOOK',
    galleryTitle: 'Every screen,\ndesigned for you.',
    galleryText: 'From your vault to the password generator, take a closer look at Monica in your language.',
    galleryLabel: 'Monica app interface screenshots',
    previous: 'Previous screenshot',
    next: 'Next screenshot',
    ctaKicker: 'GET MONICA',
    ctaTitle: 'Your peace of mind,\nback in your pocket.',
    ctaText: 'Download Monica and keep the things that matter safely in one place.',
    ctaSecondary: 'Read the guide',
    cloud: 'Monica Cloud · v0.1.0 self-hosted',
    screen: 'Monica app interface',
  },
  'ja-JP': {
    eyebrow: 'ローカルファーストのパスワード管理',
    primary: 'Monica をダウンロード',
    secondary: 'エコシステムを見る',
    note: 'オープンソース · ローカル優先 · Android 向け',
    heroTitle: '大切な秘密を、\nあなたの手の中に。',
    heroText: 'Monica は Android 向けのオープンソース製パスワード管理アプリです。パスワード、認証コード、カード、プライベートメモを、ひとつの場所に安心してまとめられます。',
    trust: [
      { title: 'AES-256-GCM', text: '機密フィールドを暗号化' },
      { title: 'Android Keystore', text: 'ローカルの鍵素材を保護' },
      { title: 'オープンソース', text: 'コードを公開、コミュニティと改善' },
      { title: 'ローカル優先', text: 'アカウント不要、データは端末に' },
    ],
    featureKicker: 'INSIDE THE VAULT',
    featureTitle: '必要なすべてを、\n美しくひとつの場所に。',
    featureText: 'パスワードも認証コードもカードもメモも、それぞれの定位置へ。毎日の小さな手間を減らし、安心を増やすための機能です。',
    features: [
      { title: 'パスワードと自動入力', text: 'パスワードもアカウントもログイン情報も、ひとつの安全な場所にすっきりと。' },
      { title: '2FA 認証器', text: 'QR コードで追加できる TOTP を内蔵。カウントダウンとワンタップのコピーに対応。' },
      { title: 'カードとプライベートメモ', text: '銀行カードも書類もメモも。それぞれに整理して、いつでもすぐ見つけられます。' },
      { title: '自分に合う同期方法で', text: 'Bitwarden や WebDAV に対応。Android 通常版では Google Drive も利用できます。' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: '大切なものを、ひとつに。',
    detailText: '毎日のログインからプライベートな情報まで、安全な管理をもっと身近に。',
    security: 'BUILT FOR PRIVACY',
    securityTitle: 'あなたのデータは、\nあなたのもの。',
    securityText: 'ローカル暗号化で保管庫を保護。必要に応じて Bitwarden や WebDAV による同期・バックアップを選べます。',
    explore: 'ガイドを見る',
    galleryKicker: 'A CLOSER LOOK',
    galleryTitle: 'すべての画面が、\nあなたのために。',
    galleryText: '保管庫からパスワード生成器まで、あなたの言語で Monica の細部をご覧ください。',
    galleryLabel: 'Monica アプリのスクリーンショット',
    previous: '前のスクリーンショット',
    next: '次のスクリーンショット',
    ctaKicker: 'GET MONICA',
    ctaTitle: '安心を、\nポケットにもう一度。',
    ctaText: 'Monica をダウンロードして、大切な秘密をひとつの場所に安心して。',
    ctaSecondary: 'ガイドを読む',
    cloud: 'Monica Cloud · セルフホスト v0.1.0',
    screen: 'Monica のアプリ画面',
  },
  'ru-RU': {
    eyebrow: 'Локальный менеджер паролей',
    primary: 'Скачать Monica',
    secondary: 'Экосистема Monica',
    note: 'Открытый код · Локально · Для Android',
    heroTitle: 'Каждый секрет —\nпод вашим контролем.',
    heroText: 'Monica — открытый менеджер паролей для Android. Пароли, коды аутентификации, карты и личные заметки безопасно хранятся в одном месте.',
    trust: [
      { title: 'AES-256-GCM', text: 'Шифрование конфиденциальных полей' },
      { title: 'Android Keystore', text: 'Защита локального ключевого материала' },
      { title: 'Открытый код', text: 'Открытый код и развитие сообществом' },
      { title: 'Локальность', text: 'Без аккаунта, данные на устройстве' },
    ],
    featureKicker: 'INSIDE THE VAULT',
    featureTitle: 'Всё необходимое —\nна своём месте.',
    featureText: 'Пароли, коды, карты и заметки — всему своё место. Каждая функция создана, чтобы было меньше хлопот и больше спокойствия.',
    features: [
      { title: 'Пароли и автозаполнение', text: 'Пароли, аккаунты и данные для входа — аккуратно в одном безопасном месте.' },
      { title: 'Аутентификатор 2FA', text: 'Встроенный TOTP с импортом по QR, таймером и копированием кода в один клик.' },
      { title: 'Карты и личные заметки', text: 'Банковские карты, документы и личные заметки — у каждой вещи своё место.' },
      { title: 'Синхронизация на ваш выбор', text: 'Bitwarden или WebDAV, а в обычной версии для Android — также Google Drive.' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: 'Всё важное — вместе.',
    detailText: 'От ежедневного входа в аккаунты до личных заметок: безопасность становится привычной.',
    security: 'BUILT FOR PRIVACY',
    securityTitle: 'Ваши данные.\nВаш выбор.',
    securityText: 'Локальное шифрование защищает хранилище. При необходимости вы можете выбрать Bitwarden или WebDAV для синхронизации и резервного копирования.',
    explore: 'Открыть руководство',
    galleryKicker: 'A CLOSER LOOK',
    galleryTitle: 'Каждый экран —\nдля вас.',
    galleryText: 'От хранилища до генератора паролей: познакомьтесь с Monica на своём языке.',
    galleryLabel: 'Скриншоты приложения Monica',
    previous: 'Предыдущий скриншот',
    next: 'Следующий скриншот',
    ctaKicker: 'GET MONICA',
    ctaTitle: 'Секреты снова\nв вашем кармане.',
    ctaText: 'Скачайте Monica и храните важное в одном безопасном месте.',
    ctaSecondary: 'Открыть руководство',
    cloud: 'Monica Cloud · self-hosted v0.1.0',
    screen: 'Интерфейс приложения Monica',
  },
  'vi-VN': {
    eyebrow: 'Trình quản lý mật khẩu ưu tiên cục bộ',
    primary: 'Tải Monica',
    secondary: 'Khám phá hệ sinh thái',
    note: 'Mã nguồn mở · Ưu tiên cục bộ · Dành cho Android',
    heroTitle: 'Mọi bí mật quan trọng,\nđều trong tầm kiểm soát của bạn.',
    heroText: 'Monica là trình quản lý mật khẩu mã nguồn mở cho Android. Mật khẩu, mã xác thực, thẻ và ghi chú riêng tư được lưu an toàn trong một nơi.',
    trust: [
      { title: 'AES-256-GCM', text: 'Mã hóa các trường nhạy cảm' },
      { title: 'Android Keystore', text: 'Bảo vệ vật liệu khóa cục bộ' },
      { title: 'Mã nguồn mở', text: 'Mã công khai để cộng đồng cùng kiểm chứng' },
      { title: 'Ưu tiên cục bộ', text: 'Không cần tài khoản, dữ liệu ở trên thiết bị' },
    ],
    featureKicker: 'INSIDE THE VAULT',
    featureTitle: 'Mọi thứ bạn cần,\ngọn gàng trong một nơi.',
    featureText: 'Mật khẩu, mã xác thực, thẻ và ghi chú — mỗi thứ đều có chỗ riêng. Mọi tính năng đều hướng tới ít rắc rối hơn và an tâm hơn.',
    features: [
      { title: 'Mật khẩu và tự động điền', text: 'Mật khẩu, tài khoản và thông tin đăng nhập được sắp xếp gọn gàng trong một nơi an toàn.' },
      { title: 'Trình xác thực 2FA', text: 'Tích hợp TOTP, quét QR để thêm, tự động đếm ngược và sao chép mã chỉ với một chạm.' },
      { title: 'Thẻ và ghi chú riêng tư', text: 'Thẻ ngân hàng, giấy tờ và ghi chú cá nhân — mỗi thứ một nơi, luôn dễ tìm.' },
      { title: 'Đồng bộ theo cách của bạn', text: 'Dùng Bitwarden hoặc WebDAV; bản Android tiêu chuẩn còn có thể kết nối Google Drive.' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: 'Mọi điều quan trọng, cùng một nơi.',
    detailText: 'Từ đăng nhập hàng ngày đến thông tin riêng tư, bảo mật trở nên thật tự nhiên.',
    security: 'BUILT FOR PRIVACY',
    securityTitle: 'Dữ liệu của bạn.\nLựa chọn của bạn.',
    securityText: 'Mã hóa cục bộ bảo vệ kho dữ liệu. Khi cần, bạn có thể chọn Bitwarden hoặc WebDAV để đồng bộ và sao lưu.',
    explore: 'Xem hướng dẫn',
    galleryKicker: 'A CLOSER LOOK',
    galleryTitle: 'Mọi màn hình,\nđều dành cho bạn.',
    galleryText: 'Từ kho lưu trữ đến trình tạo mật khẩu, hãy xem Monica bằng chính ngôn ngữ của bạn.',
    galleryLabel: 'Ảnh chụp giao diện ứng dụng Monica',
    previous: 'Ảnh chụp trước',
    next: 'Ảnh chụp tiếp theo',
    ctaKicker: 'GET MONICA',
    ctaTitle: 'Mang sự an tâm\ntrở lại trong túi bạn.',
    ctaText: 'Tải Monica và giữ những điều quan trọng an toàn trong một nơi.',
    ctaSecondary: 'Xem hướng dẫn',
    cloud: 'Monica Cloud · tự lưu trữ v0.1.0',
    screen: 'Giao diện ứng dụng Monica',
  },
};

const t = computed(() => copy[lang.value] ?? copy['en-US']);
const prefix = computed(() => ({ 'zh-CN': '', 'en-US': '/en', 'ja-JP': '/ja', 'ru-RU': '/ru', 'vi-VN': '/vi' }[lang.value] ?? '/en'));
const gallery = computed(() => getScreenGallery(lang.value));
const gallerySlides = computed(() => gallery.value.screens.map((shot, index) => ({ ...shot, number: String(index + 1).padStart(2, '0') })));
const featureFiles = ['PasswordView.webp', 'AuthenticatorPage.webp', 'NotePage.webp', 'DataPage.webp'];
const featureSlides = computed(() => t.value.features.map((feature, index) => ({
  ...feature,
  shot: gallery.value.screens.find((shot) => shot.file === featureFiles[index]) ?? gallery.value.screens[0],
})));
const activeFeature = ref(0);
const activeSlide = computed(() => featureSlides.value[activeFeature.value] ?? featureSlides.value[0]);
const heroShots = computed(() => [gallery.value.screens[0], gallery.value.screens[1], gallery.value.screens[7]]);
const galleryTrack = ref<HTMLElement | null>(null);
const trustIcons = ['ri-lock-password-line', 'ri-smartphone-line', 'ri-code-s-slash-line', 'ri-fingerprint-line'];
const detailIcons = ['ri-key-2-line', 'ri-timer-line', 'ri-bank-card-line', 'ri-palette-line', 'ri-shield-keyhole-line', 'ri-cloud-off-line'];

function onTabKeydown(event: KeyboardEvent, index: number) {
  let nextIndex = index;
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % featureSlides.value.length;
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + featureSlides.value.length) % featureSlides.value.length;
  else if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = featureSlides.value.length - 1;
  else return;
  event.preventDefault();
  activeFeature.value = nextIndex;
  document.getElementById('mh-feature-tab-' + nextIndex)?.focus();
}

function scrollGallery(direction: number) {
  const element = galleryTrack.value;
  if (!element) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.scrollBy({
    left: direction * Math.max(300, element.clientWidth * 0.74),
    behavior: reduceMotion ? 'auto' : 'smooth',
  });
}

function imageUrl(folder: string, file: string) {
  return withBase('/Overview/' + folder + '/' + file);
}
</script>

<template>
  <div class="monica-home">
    <section class="mh-hero">
      <div class="mh-wrap mh-hero__copy">
        <p class="mh-eyebrow" aria-hidden="true"><span class="mh-eyebrow__dot" aria-hidden="true"></span>{{ t.eyebrow }}</p>
        <h1>{{ t.heroTitle }}</h1>
        <p class="mh-hero__text">{{ t.heroText }}</p>
        <div class="mh-actions">
          <a class="mh-button mh-button--primary" :href="withBase(prefix + '/download.html')">
            {{ t.primary }} <i class="ri-arrow-right-line" aria-hidden="true"></i>
          </a>
          <a class="mh-button mh-button--secondary" :href="withBase(prefix + '/ecosystem.html')">
            {{ t.secondary }} <i class="ri-arrow-right-up-line" aria-hidden="true"></i>
          </a>
        </div>
        <p class="mh-note"><i class="ri-shield-check-line" aria-hidden="true"></i>{{ t.note }}</p>
      </div>

      <div class="mh-wrap mh-stage-wrap">
        <div class="mh-stage">
          <span class="mh-stage__grid" aria-hidden="true"></span>
          <figure class="mh-float mh-float--left" aria-hidden="true">
            <img
              :src="imageUrl(gallery.folder, heroShots[0].file)"
              :width="heroShots[0].width"
              :height="heroShots[0].height"
              alt=""
              decoding="async"
              fetchpriority="high"
            />
          </figure>
          <div class="mh-phone" aria-hidden="true">
            <span class="mh-phone__island"></span>
            <img
              :src="imageUrl(gallery.folder, heroShots[1].file)"
              :width="heroShots[1].width"
              :height="heroShots[1].height"
              alt=""
              decoding="async"
              fetchpriority="high"
            />
          </div>
          <figure class="mh-float mh-float--right" aria-hidden="true">
            <img
              :src="imageUrl(gallery.folder, heroShots[2].file)"
              :width="heroShots[2].width"
              :height="heroShots[2].height"
              alt=""
              decoding="async"
              fetchpriority="high"
            />
          </figure>
          <span class="mh-stage-chip mh-stage-chip--top"><i class="ri-lock-2-fill" aria-hidden="true"></i>AES-256-GCM</span>
          <span class="mh-stage-chip mh-stage-chip--bottom"><i class="ri-fingerprint-line" aria-hidden="true"></i>{{ t.trust[3].title }}</span>
        </div>
      </div>
    </section>

    <section class="mh-trust">
      <div class="mh-wrap mh-trust__grid">
        <div v-for="(item, index) in t.trust" :key="item.title" class="mh-trust__item">
          <span class="mh-trust__icon" aria-hidden="true"><i :class="trustIcons[index]"></i></span>
          <span class="mh-trust__copy">
            <span class="mh-trust__title">{{ item.title }}</span>
            <span class="mh-trust__text">{{ item.text }}</span>
          </span>
        </div>
      </div>
    </section>

    <section id="features" class="mh-showcase">
      <div class="mh-wrap">
        <header class="mh-heading">
          <div>
            <p class="mh-kicker">{{ t.featureKicker }}</p>
            <h2 id="mh-feature-title">{{ t.featureTitle }}</h2>
          </div>
          <p class="mh-heading__text">{{ t.featureText }}</p>
        </header>

        <div class="mh-showcase__grid">
          <div class="mh-tabs" role="tablist" aria-orientation="vertical" aria-labelledby="mh-feature-title">
            <button
              v-for="(slide, index) in featureSlides"
              :id="'mh-feature-tab-' + index"
              :key="slide.title"
              class="mh-tab"
              :class="{ 'is-active': activeFeature === index }"
              type="button"
              role="tab"
              :aria-selected="activeFeature === index"
              aria-controls="mh-feature-panel"
              :tabindex="activeFeature === index ? 0 : -1"
              @click="activeFeature = index"
              @keydown="onTabKeydown($event, index)"
            >
              <span class="mh-tab__index" aria-hidden="true">0{{ index + 1 }}</span>
              <span class="mh-tab__body">
                <span class="mh-tab__title">{{ slide.title }}</span>
                <span v-show="activeFeature === index" class="mh-tab__text">{{ slide.text }}</span>
              </span>
              <i class="ri-arrow-right-line mh-tab__arrow" aria-hidden="true"></i>
            </button>
          </div>

          <div id="mh-feature-panel" class="mh-shot" role="tabpanel" :aria-labelledby="'mh-feature-tab-' + activeFeature">
            <div class="mh-shot__bar">
              <span class="mh-shot__dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="mh-shot__label">Monica · {{ activeSlide.title }}</span>
            </div>
            <div class="mh-shot__screen">
              <Transition name="mh-swap" mode="out-in">
                <img
                  :key="activeSlide.shot.file"
                  :src="imageUrl(gallery.folder, activeSlide.shot.file)"
                  :width="activeSlide.shot.width"
                  :height="activeSlide.shot.height"
                  :alt="activeSlide.shot.title + ' — Monica'"
                  loading="lazy"
                  decoding="async"
                />
              </Transition>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="details" class="mh-details">
      <div class="mh-wrap">
        <header class="mh-heading mh-heading--center">
          <p class="mh-kicker">{{ t.detailKicker }}</p>
          <h2>{{ t.detailTitle }}</h2>
          <p class="mh-heading__text">{{ t.detailText }}</p>
        </header>
        <div class="mh-detail-grid">
          <article v-for="(feature, index) in frontmatter.landingFeatures" :key="feature.title" class="mh-detail">
            <div class="mh-detail__top">
              <span class="mh-detail__icon" aria-hidden="true"><i :class="detailIcons[index]"></i></span>
              <span class="mh-detail__num" aria-hidden="true">0{{ index + 1 }}</span>
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.details }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="mh-security">
      <div class="mh-wrap">
        <div class="mh-security__panel">
          <div class="mh-security__copy">
            <p class="mh-kicker mh-kicker--light">{{ t.security }}</p>
            <h2>{{ t.securityTitle }}</h2>
            <p class="mh-body-copy">{{ t.securityText }}</p>
            <a :href="withBase(prefix + '/guide/intro.html')">
              {{ t.explore }} <i class="ri-arrow-right-line" aria-hidden="true"></i>
            </a>
          </div>
          <div class="mh-security__art" aria-hidden="true">
            <span class="mh-ring mh-ring--one"></span>
            <span class="mh-ring mh-ring--two"></span>
            <span class="mh-ring mh-ring--three"></span>
            <span class="mh-security__stamp">PRIVATE BY DESIGN</span>
            <span class="mh-shield"><i class="ri-shield-keyhole-line"></i></span>
            <span class="mh-security__pill mh-security__pill--a"><i class="ri-lock-2-line"></i>AES-256-GCM</span>
            <span class="mh-security__pill mh-security__pill--b"><i class="ri-smartphone-line"></i>Android Keystore</span>
          </div>
        </div>
      </div>
    </section>

    <section id="screens" class="mh-gallery">
      <div class="mh-wrap">
        <div class="mh-gallery__head">
          <div class="mh-gallery__intro">
            <p class="mh-kicker">{{ t.galleryKicker }}</p>
            <h2>{{ t.galleryTitle }}</h2>
            <p>{{ t.galleryText }}</p>
          </div>
          <div class="mh-gallery__controls">
            <button type="button" :aria-label="t.previous" :title="t.previous" @click="scrollGallery(-1)">
              <i class="ri-arrow-left-line" aria-hidden="true"></i>
            </button>
            <button type="button" :aria-label="t.next" :title="t.next" @click="scrollGallery(1)">
              <i class="ri-arrow-right-line" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <div ref="galleryTrack" class="mh-gallery__track" role="region" tabindex="0" :aria-label="t.galleryLabel">
          <figure v-for="shot in gallerySlides" :key="shot.file" class="mh-gallery__item">
            <div class="mh-gallery__frame">
              <img
                :src="imageUrl(gallery.folder, shot.file)"
                :width="shot.width"
                :height="shot.height"
                :alt="shot.title + ' — Monica'"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption class="mh-gallery__caption">
              <span class="mh-gallery__num" aria-hidden="true">{{ shot.number }}</span>
              <span>{{ shot.title }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section id="download" class="mh-cta">
      <div class="mh-wrap">
        <div class="mh-cta__panel">
          <p class="mh-kicker mh-kicker--light">{{ t.ctaKicker }}</p>
          <h2>{{ t.ctaTitle }}</h2>
          <p class="mh-cta__text">{{ t.ctaText }}</p>
          <div class="mh-actions">
            <a class="mh-button mh-button--white" :href="withBase(prefix + '/download.html')">
              {{ t.primary }} <i class="ri-arrow-right-line" aria-hidden="true"></i>
            </a>
            <a class="mh-button mh-button--ghost" :href="withBase(prefix + '/guide/intro.html')">
              {{ t.ctaSecondary }} <i class="ri-arrow-right-line" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </section>

    <footer class="mh-foot">
      <div class="mh-wrap mh-foot__inner">
        <a class="mh-foot__brand" :href="withBase(prefix + '/')">Monica</a>
        <nav class="mh-foot__links">
          <a :href="withBase(prefix + '/guide/privacy.html')">{{ frontmatter.privacyLabel }}</a>
          <a :href="withBase(prefix + '/guide/terms.html')">{{ frontmatter.termsLabel }}</a>
          <a href="mailto:lichaoran8@gmail.com">{{ frontmatter.contactLabel }}</a>
          <a :href="withBase(prefix + '/ecosystem/MonicaCloudReadme.html')">{{ t.cloud }}</a>
        </nav>
      </div>
    </footer>
  </div>
</template>


<style scoped>
.monica-home {
  --mh-wrap-size: 1180px;
  --mh-line: color-mix(in srgb, var(--vp-c-text-1) 12%, transparent);
  --mh-line-strong: color-mix(in srgb, var(--vp-c-text-1) 22%, transparent);
  --mh-brand-soft: color-mix(in srgb, var(--vp-c-brand-1) 8%, transparent);
  position: relative;
  overflow: hidden;
  color: var(--vp-c-text-1);
}

.monica-home *,
.monica-home *::before,
.monica-home *::after {
  box-sizing: border-box;
}

.mh-wrap {
  width: min(var(--mh-wrap-size), calc(100% - 56px));
  margin-inline: auto;
}

.mh-kicker {
  margin: 0;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 760;
  letter-spacing: 0.15em;
  line-height: 1.6;
  text-transform: uppercase;
}

.mh-kicker--light {
  color: rgba(219, 231, 255, 0.72);
}

.mh-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
}

.mh-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 25px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.3;
  text-decoration: none;
  transition: transform 180ms ease, background-color 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
}

.mh-button:hover {
  text-decoration: none;
  transform: translateY(-1px);
}

.mh-button i {
  font-size: 18px;
  line-height: 1;
}

.mh-button--primary {
  color: #fff;
  background: var(--vp-c-brand-3);
  box-shadow: 0 16px 34px -18px color-mix(in srgb, var(--vp-c-brand-2) 80%, transparent);
}

.mh-button--primary:hover {
  color: #fff;
  background: var(--vp-c-brand-2);
}

.mh-button--secondary {
  color: var(--vp-c-text-1);
  background: color-mix(in srgb, var(--vp-c-bg) 82%, transparent);
  border-color: var(--mh-line-strong);
}

.mh-button--secondary:hover {
  color: var(--vp-c-brand-1);
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent);
}

.mh-button--white {
  color: var(--vp-c-brand-1);
  background: #fff;
  box-shadow: 0 18px 32px -20px rgba(3, 14, 44, 0.7);
}

.mh-button--white:hover {
  color: var(--vp-c-brand-2);
  background: #f5f8ff;
}

.mh-button--ghost {
  color: #fff;
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.42);
}

.mh-button--ghost:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.75);
}

/* Hero */
.mh-hero {
  position: relative;
  isolation: isolate;
  padding: clamp(42px, 6vw, 70px) 0 16px;
}

.mh-hero::before {
  position: absolute;
  z-index: -1;
  top: 0;
  left: 50%;
  width: 1400px;
  height: 900px;
  transform: translateX(-50%);
  background:
    radial-gradient(ellipse 56% 37% at 50% 12%, color-mix(in srgb, var(--vp-c-brand-1) 17%, transparent), transparent 72%),
    radial-gradient(ellipse 28% 28% at 12% 35%, color-mix(in srgb, var(--vp-c-brand-2) 8%, transparent), transparent 72%),
    radial-gradient(ellipse 25% 26% at 88% 40%, color-mix(in srgb, var(--vp-c-brand-3) 10%, transparent), transparent 72%);
  content: "";
  pointer-events: none;
}

.mh-hero__copy {
  text-align: center;
}

.mh-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin: 0;
  padding: 8px 15px;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 22%, transparent);
  border-radius: 999px;
  color: var(--vp-c-text-1);
  background: color-mix(in srgb, var(--vp-c-brand-1) 6%, var(--vp-c-bg));
  font-size: 13px;
  font-weight: 650;
  line-height: 1.45;
  /* Keep the badge in flow so skipping it does not move the hero. */
  visibility: hidden;
  pointer-events: none;
}

.mh-eyebrow__dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--vp-c-brand-1) 14%, transparent);
}

.mh-hero h1 {
  max-width: 1080px;
  margin: 28px auto 0;
  color: transparent;
  background: linear-gradient(110deg, var(--vp-c-text-1) 28%, var(--vp-c-brand-1) 95%);
  background-clip: text;
  -webkit-background-clip: text;
  font-size: clamp(42px, 5.9vw, 78px);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 1.12;
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.mh-hero__text {
  max-width: 750px;
  margin: 24px auto 0;
  color: var(--vp-c-text-2);
  font-size: clamp(16px, 1.45vw, 18px);
  line-height: 1.85;
  text-wrap: balance;
}

.mh-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 22px 0 0;
  color: var(--vp-c-text-3);
  font-size: 13px;
  line-height: 1.5;
}

.mh-note i {
  color: var(--vp-c-brand-1);
  font-size: 16px;
}

.mh-stage-wrap {
  margin-top: clamp(38px, 4.5vw, 52px);
}

.mh-stage {
  position: relative;
  height: clamp(440px, 48vw, 590px);
  overflow: hidden;
  isolation: isolate;
  border-radius: clamp(24px, 3vw, 38px);
  background:
    radial-gradient(60% 90% at 12% 0%, rgba(255, 255, 255, 0.23), transparent 58%),
    linear-gradient(135deg, color-mix(in srgb, var(--vp-c-brand-1) 68%, #06133a), var(--vp-c-brand-2) 56%, color-mix(in srgb, var(--vp-c-brand-3) 78%, #77a6ff));
  box-shadow: 0 36px 80px -42px color-mix(in srgb, var(--vp-c-brand-2) 60%, transparent);
}

.mh-stage__grid {
  position: absolute;
  z-index: 0;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.075) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.075) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.8), transparent 92%);
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.8), transparent 92%);
  pointer-events: none;
}

.mh-stage::before,
.mh-stage::after {
  position: absolute;
  z-index: 0;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 50%;
  content: "";
  pointer-events: none;
}

.mh-stage::before {
  top: -45%;
  right: -8%;
  width: min(72vw, 780px);
  aspect-ratio: 1;
}

.mh-stage::after {
  bottom: -62%;
  left: -6%;
  width: min(58vw, 620px);
  aspect-ratio: 1;
  border-color: rgba(255, 255, 255, 0.1);
}

.mh-float {
  position: absolute;
  z-index: 1;
  margin: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 28px 55px -18px rgba(2, 12, 46, 0.62);
}

.mh-float img {
  display: block;
  width: 100%;
  height: auto;
}

.mh-float--left {
  top: 14%;
  left: 4.3%;
  width: 37%;
  transform: rotate(-2.6deg);
}

.mh-float--right {
  top: 17%;
  right: 4.3%;
  width: 34%;
  transform: rotate(2.6deg);
}

.mh-phone {
  position: absolute;
  z-index: 3;
  top: 5.5%;
  left: 50%;
  width: clamp(170px, 20.5vw, 242px);
  padding: 7px;
  border-radius: 35px;
  background: #090f20;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.18), 0 35px 70px -20px rgba(3, 10, 40, 0.68);
  transform: translateX(-50%);
}

.mh-phone img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 28px;
}

.mh-phone__island {
  position: absolute;
  z-index: 2;
  top: 16px;
  left: 50%;
  width: 31%;
  height: 15px;
  border-radius: 999px;
  background: #090f20;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07);
  transform: translateX(-50%);
}

.mh-stage-chip {
  position: absolute;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 999px;
  color: #152650;
  background: #fff;
  box-shadow: 0 14px 28px -10px rgba(4, 15, 43, 0.42);
  font-size: 12px;
  font-weight: 740;
  line-height: 1.2;
  white-space: nowrap;
}

.mh-stage-chip i {
  color: var(--vp-c-brand-1);
  font-size: 15px;
}

.mh-stage-chip--top {
  top: 26px;
  left: 4.7%;
}

.mh-stage-chip--bottom {
  right: 4.8%;
  bottom: 26px;
}

/* Trust strip */
.mh-trust {
  padding: clamp(38px, 5vw, 60px) 0 0;
}

.mh-trust__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--mh-line);
  border-bottom: 1px solid var(--mh-line);
}

.mh-trust__item {
  display: flex;
  gap: 13px;
  align-items: center;
  padding: 25px 24px;
  border-left: 1px solid var(--mh-line);
}

.mh-trust__item:first-child {
  padding-left: 0;
  border-left: 0;
}

.mh-trust__item:last-child {
  padding-right: 0;
}

.mh-trust__icon {
  display: grid;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 12px;
  color: var(--vp-c-brand-1);
  background: var(--mh-brand-soft);
  font-size: 20px;
}

.mh-trust__copy {
  display: block;
  min-width: 0;
}

.mh-trust__title {
  display: block;
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 750;
  line-height: 1.4;
}

.mh-trust__text {
  display: block;
  margin-top: 3px;
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  line-height: 1.55;
}

/* Shared section heading */
.mh-heading {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.72fr);
  gap: 32px 60px;
  align-items: end;
  margin-bottom: clamp(34px, 4vw, 48px);
}

.mh-heading h2,
.mh-gallery__intro h2,
.mh-cta h2,
.mh-security h2 {
  margin: 14px 0 0;
  color: var(--vp-c-text-1);
  font-weight: 760;
  letter-spacing: -0.045em;
  line-height: 1.15;
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.mh-heading h2 {
  font-size: clamp(34px, 4.3vw, 54px);
}

.mh-heading__text {
  max-width: 470px;
  margin: 0 0 6px;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.8;
}

.mh-heading--center {
  display: block;
  max-width: 760px;
  margin: 0 auto clamp(34px, 4vw, 48px);
  text-align: center;
}

.mh-heading--center .mh-heading__text {
  max-width: 620px;
  margin: 18px auto 0;
}

/* Feature tabs */
.mh-showcase {
  margin-top: clamp(50px, 6vw, 72px);
  padding: clamp(62px, 8vw, 100px) 0;
  background: var(--vp-c-bg-soft);
}

.mh-showcase__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(30px, 5vw, 62px);
  align-items: start;
}

.mh-tabs {
  padding-left: 19px;
  border-bottom: 1px solid var(--mh-line);
}

.mh-tab {
  position: relative;
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 24px;
  gap: 7px;
  align-items: start;
  width: 100%;
  padding: 20px 0;
  border: 0;
  border-top: 1px solid var(--mh-line);
  color: var(--vp-c-text-2);
  background: transparent;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: color 180ms ease;
}

.mh-tab:first-child {
  border-top: 0;
}

.mh-tab::before {
  position: absolute;
  top: 21px;
  bottom: 21px;
  left: -19px;
  width: 3px;
  border-radius: 999px;
  background: transparent;
  content: "";
  transition: background-color 180ms ease;
}

.mh-tab:hover {
  color: var(--vp-c-text-1);
}

.mh-tab:focus-visible {
  border-radius: 8px;
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}

.mh-tab.is-active {
  color: var(--vp-c-text-1);
}

.mh-tab.is-active::before {
  background: var(--vp-c-brand-1);
}

.mh-tab__index {
  padding-top: 3px;
  color: var(--vp-c-text-3);
  font-size: 12px;
  font-weight: 760;
  letter-spacing: 0.08em;
  line-height: 1.7;
  font-variant-numeric: tabular-nums;
}

.mh-tab.is-active .mh-tab__index,
.mh-tab.is-active .mh-tab__title,
.mh-tab.is-active .mh-tab__arrow {
  color: var(--vp-c-brand-1);
}

.mh-tab__title {
  display: block;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.012em;
  line-height: 1.45;
}

.mh-tab__text {
  display: block;
  max-width: 450px;
  margin-top: 8px;
  color: var(--vp-c-text-2);
  font-size: 14.5px;
  line-height: 1.8;
}

.mh-tab__arrow {
  justify-self: end;
  margin-top: 3px;
  color: var(--vp-c-text-2);
  font-size: 20px;
  opacity: 0.42;
  transition: transform 180ms ease, color 180ms ease, opacity 180ms ease;
}

.mh-tab:hover .mh-tab__arrow,
.mh-tab.is-active .mh-tab__arrow {
  transform: translateX(3px);
  opacity: 1;
}

.mh-shot {
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 16%, transparent);
  border-radius: 25px;
  background: #fff;
  box-shadow: 0 30px 68px -34px color-mix(in srgb, var(--vp-c-brand-1) 42%, transparent);
}

.mh-shot__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 10px 17px;
  border-bottom: 1px solid rgba(22, 42, 91, 0.09);
  color: #425172;
  background: #f3f7ff;
  font-size: 12px;
  font-weight: 670;
  line-height: 1.4;
}

.mh-shot__dots {
  display: flex;
  gap: 5px;
}

.mh-shot__dots i {
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #aebbd6;
}

.mh-shot__dots i:first-child {
  background: var(--vp-c-brand-2);
}

.mh-shot__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mh-shot__screen {
  display: grid;
  aspect-ratio: 4 / 3;
  place-items: center;
  overflow: hidden;
  padding: 14px;
  background: #fff;
}

.mh-shot__screen img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.mh-swap-enter-active,
.mh-swap-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}

.mh-swap-enter-from {
  opacity: 0;
  transform: translateY(8px) scale(0.99);
}

.mh-swap-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.99);
}

/* Feature details */
.mh-details {
  padding: clamp(72px, 9vw, 112px) 0 0;
}

.mh-detail-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.mh-detail {
  padding: 25px 24px 26px;
  border: 1px solid var(--mh-line);
  border-radius: 22px;
  background: var(--vp-c-bg);
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.mh-detail:hover {
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 28%, transparent);
  box-shadow: 0 22px 44px -30px color-mix(in srgb, var(--vp-c-brand-1) 40%, transparent);
  transform: translateY(-2px);
}

.mh-detail__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 17px;
}

.mh-detail__icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 13px;
  color: var(--vp-c-brand-1);
  background: var(--mh-brand-soft);
  font-size: 20px;
}

.mh-detail__num {
  color: var(--vp-c-text-3);
  font-size: 12px;
  font-weight: 720;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
}

.mh-detail h3 {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 20px;
  font-weight: 720;
  letter-spacing: -0.015em;
  line-height: 1.45;
}

.mh-detail > p {
  margin: 10px 0 0;
  color: var(--vp-c-text-2);
  font-size: 14.2px;
  line-height: 1.8;
}

/* Privacy section */
.mh-security {
  padding: clamp(72px, 9vw, 110px) 0 0;
}

.mh-security__panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.24fr) minmax(280px, 0.76fr);
  gap: 30px;
  align-items: center;
  min-height: 430px;
  overflow: hidden;
  padding: clamp(32px, 5vw, 64px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: clamp(26px, 3vw, 36px);
  color: #fff;
  background:
    radial-gradient(78% 130% at 88% 45%, color-mix(in srgb, var(--vp-c-brand-2) 62%, transparent), transparent 65%),
    linear-gradient(135deg, #081430, #111e44 58%, #172b5c);
  box-shadow: 0 34px 80px -38px rgba(7, 15, 44, 0.72);
}

.mh-security__copy {
  position: relative;
  z-index: 2;
}

.mh-security h2 {
  color: #fff;
  font-size: clamp(36px, 4.2vw, 54px);
  line-height: 1.13;
}

.mh-body-copy {
  max-width: 590px;
  margin: 20px 0 0;
  color: rgba(236, 243, 255, 0.78);
  font-size: 16px;
  line-height: 1.8;
}

.mh-security__copy a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 26px;
  padding-bottom: 4px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.38);
  color: #fff;
  font-size: 14px;
  font-weight: 680;
  text-decoration: none;
}

.mh-security__copy a:hover {
  border-color: #fff;
}

.mh-security__copy a i {
  font-size: 17px;
  transition: transform 180ms ease;
}

.mh-security__copy a:hover i {
  transform: translateX(3px);
}

.mh-security__art {
  position: relative;
  z-index: 1;
  height: 320px;
  min-width: 0;
}

.mh-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  display: block;
  border: 1px solid rgba(166, 194, 255, 0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.mh-ring--one {
  width: 165px;
  height: 165px;
}

.mh-ring--two {
  width: 255px;
  height: 255px;
  border-color: rgba(166, 194, 255, 0.14);
}

.mh-ring--three {
  width: 350px;
  height: 350px;
  border-color: rgba(166, 194, 255, 0.09);
}

.mh-shield {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  width: 118px;
  height: 118px;
  place-items: center;
  border-radius: 34px;
  color: #fff;
  background: linear-gradient(145deg, color-mix(in srgb, var(--vp-c-brand-2) 75%, #d1e0ff), var(--vp-c-brand-1));
  box-shadow: 0 28px 55px -18px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  font-size: 52px;
  transform: translate(-50%, -50%) rotate(-6deg);
}

.mh-shield i {
  transform: rotate(6deg);
}

.mh-security__stamp {
  position: absolute;
  top: 1%;
  left: 50%;
  color: rgba(190, 211, 255, 0.68);
  font-size: 10px;
  font-weight: 720;
  letter-spacing: 0.17em;
  white-space: nowrap;
  transform: translateX(-50%);
}

.mh-security__pill {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  color: #eef4ff;
  background: rgba(12, 27, 62, 0.65);
  box-shadow: 0 14px 26px -16px rgba(0, 0, 0, 0.55);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.2;
  white-space: nowrap;
}

.mh-security__pill i {
  color: #a9c7ff;
  font-size: 15px;
}

.mh-security__pill--a {
  top: 23%;
  left: -2%;
  transform: rotate(-3deg);
}

.mh-security__pill--b {
  right: -3%;
  bottom: 15%;
  transform: rotate(3deg);
}

/* Screenshot gallery */
.mh-gallery {
  padding: clamp(75px, 9vw, 118px) 0 clamp(12px, 2vw, 24px);
}

.mh-gallery__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 24px;
  align-items: end;
  margin-bottom: clamp(28px, 4vw, 42px);
}

.mh-gallery__intro h2 {
  font-size: clamp(34px, 4.3vw, 54px);
}

.mh-gallery__intro > p:last-child {
  max-width: 640px;
  margin: 17px 0 0;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.8;
}

.mh-gallery__controls {
  display: flex;
  gap: 10px;
  padding-bottom: 4px;
}

.mh-gallery__controls button {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  padding: 0;
  border: 1px solid var(--mh-line-strong);
  border-radius: 50%;
  color: var(--vp-c-text-1);
  background: transparent;
  font-size: 20px;
  cursor: pointer;
  transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease;
}

.mh-gallery__controls button:hover {
  border-color: var(--vp-c-brand-1);
  color: #fff;
  background: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.mh-gallery__controls button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.mh-gallery__track {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  overflow-x: auto;
  margin-inline: -4px;
  padding: 4px 4px 26px;
  scroll-behavior: smooth;
  scroll-padding-inline: 4px;
  scroll-snap-type: x proximity;
  scrollbar-color: color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent) transparent;
  scrollbar-width: thin;
}

.mh-gallery__track::-webkit-scrollbar {
  height: 6px;
}

.mh-gallery__track::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent);
}

.mh-gallery__track:focus-visible {
  border-radius: 20px;
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 5px;
}

.mh-gallery__item {
  flex: 0 0 auto;
  margin: 0;
  scroll-snap-align: start;
}

.mh-gallery__frame {
  height: clamp(216px, 27vw, 332px);
  overflow: hidden;
  border: 1px solid var(--mh-line);
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 22px 42px -28px color-mix(in srgb, var(--vp-c-brand-1) 36%, transparent);
}

.mh-gallery__frame img {
  display: block;
  width: auto;
  max-width: none;
  height: 100%;
}

.mh-gallery__caption {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 40px;
  margin-top: 8px;
  padding: 0 3px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 620;
  line-height: 1.4;
}

.mh-gallery__num {
  color: var(--vp-c-text-3);
  font-size: 11px;
  font-weight: 730;
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
}

/* Closing CTA */
.mh-cta {
  padding: clamp(65px, 8vw, 100px) 0 22px;
}

.mh-cta__panel {
  position: relative;
  overflow: hidden;
  padding: clamp(44px, 6.5vw, 80px) clamp(24px, 5vw, 72px);
  border-radius: clamp(26px, 3vw, 36px);
  color: #fff;
  background:
    radial-gradient(70% 110% at 16% 10%, rgba(255, 255, 255, 0.17), transparent 55%),
    linear-gradient(135deg, color-mix(in srgb, var(--vp-c-brand-1) 68%, #07143c), var(--vp-c-brand-2) 56%, color-mix(in srgb, var(--vp-c-brand-3) 73%, #7ba8ff));
  box-shadow: 0 30px 70px -38px color-mix(in srgb, var(--vp-c-brand-2) 68%, transparent);
  text-align: center;
}

.mh-cta__panel::before,
.mh-cta__panel::after {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 50%;
  content: "";
  pointer-events: none;
}

.mh-cta__panel::before {
  bottom: -330px;
  left: -160px;
  width: 540px;
  height: 540px;
}

.mh-cta__panel::after {
  top: -310px;
  right: -130px;
  width: 470px;
  height: 470px;
  border-color: rgba(255, 255, 255, 0.1);
}

.mh-cta h2 {
  position: relative;
  z-index: 1;
  max-width: 850px;
  margin: 15px auto 0;
  color: #fff;
  font-size: clamp(35px, 4.8vw, 58px);
  line-height: 1.13;
}

.mh-cta__text {
  position: relative;
  z-index: 1;
  max-width: 560px;
  margin: 20px auto 0;
  color: rgba(241, 247, 255, 0.82);
  font-size: 16px;
  line-height: 1.8;
}

.mh-cta .mh-actions {
  position: relative;
  z-index: 1;
}

/* Footer links */
.mh-foot {
  padding: 24px 0 42px;
}

.mh-foot__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
}

.mh-foot__brand {
  color: var(--vp-c-text-1);
  font-size: 20px;
  font-weight: 790;
  letter-spacing: -0.04em;
  text-decoration: none;
}

.mh-foot__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 22px;
  font-size: 13px;
}

.mh-foot__links a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.mh-foot__links a:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 1024px) {
  .mh-detail-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .mh-security__panel {
    grid-template-columns: minmax(0, 1.15fr) minmax(240px, 0.85fr);
  }
}

@media (max-width: 900px) {
  .mh-heading {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .mh-heading__text {
    max-width: 660px;
    margin: 0;
  }

  .mh-showcase__grid {
    grid-template-columns: 1fr;
  }

  .mh-security__panel {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .mh-security__art {
    width: 100%;
    max-width: 430px;
    height: 300px;
    margin: 0 auto;
  }

  .mh-gallery__track {
    scroll-snap-type: x mandatory;
  }
}

@media (max-width: 820px) {
  .mh-trust__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .mh-trust__item {
    padding: 22px 22px;
  }

  .mh-trust__item:nth-child(odd) {
    padding-left: 0;
    border-left: 0;
  }

  .mh-trust__item:nth-child(even) {
    padding-right: 0;
  }

  .mh-trust__item:nth-child(n + 3) {
    border-top: 1px solid var(--mh-line);
  }

  .mh-gallery__track {
    scroll-snap-type: x mandatory;
  }
}

@media (max-width: 700px) {
  .mh-wrap {
    width: min(var(--mh-wrap-size), calc(100% - 36px));
  }

  .mh-hero {
    padding-top: 38px;
  }

  .mh-stage {
    height: 440px;
  }

  .mh-float--left {
    top: 18%;
    left: 4%;
    width: 38%;
  }

  .mh-float--right {
    top: 21%;
    right: 4%;
    width: 35%;
  }

  .mh-phone {
    width: clamp(168px, 29vw, 220px);
  }

  .mh-stage-chip--bottom {
    right: 4%;
    bottom: 22px;
  }

  .mh-gallery__head {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .mh-gallery__controls {
    padding-bottom: 0;
  }

  .mh-gallery__frame {
    height: clamp(205px, 32vw, 280px);
  }

  .mh-foot__inner {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 640px) {
  .mh-hero h1 {
    font-size: clamp(38px, 10vw, 56px);
    letter-spacing: -0.045em;
  }

  .mh-eyebrow {
    font-size: 12px;
    padding: 7px 12px;
  }

  .mh-button {
    min-height: 49px;
    padding: 0 21px;
    font-size: 14px;
  }

  .mh-detail-grid {
    grid-template-columns: 1fr;
  }

  .mh-detail {
    padding: 23px 21px 24px;
  }

  .mh-security__panel {
    padding: 31px 23px 26px;
  }

  .mh-body-copy {
    font-size: 15px;
  }

  .mh-note {
    font-size: 12px;
  }
}

@media (max-width: 620px) {
  .mh-trust__grid {
    grid-template-columns: 1fr;
  }

  .mh-trust__item {
    padding: 18px 0;
    border-top: 1px solid var(--mh-line);
    border-left: 0;
  }

  .mh-trust__item:first-child {
    padding-top: 0;
    border-top: 0;
  }

  .mh-trust__item:last-child {
    padding-bottom: 4px;
  }

  .mh-trust__item:nth-child(n + 3) {
    border-top: 1px solid var(--mh-line);
  }
}

@media (max-width: 520px) {
  .mh-stage {
    height: 412px;
  }

  .mh-float {
    display: none;
  }

  .mh-phone {
    top: 25px;
    width: clamp(176px, 46vw, 210px);
  }

  .mh-stage-chip--top {
    top: 20px;
    left: 13px;
  }

  .mh-stage-chip--bottom {
    right: 13px;
    bottom: 20px;
  }

  .mh-tabs {
    padding-left: 15px;
  }

  .mh-tab {
    grid-template-columns: 33px minmax(0, 1fr) 20px;
  }

  .mh-tab__title {
    font-size: 18px;
  }

  .mh-tab__text {
    font-size: 14px;
  }

  .mh-shot__screen {
    padding: 8px;
  }

  .mh-gallery__controls button {
    width: 40px;
    height: 40px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .monica-home *,
  .monica-home *::before,
  .monica-home *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
</style>
