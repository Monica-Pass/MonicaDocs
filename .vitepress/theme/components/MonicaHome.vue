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
      { title: '按你的方式同步', text: '用 Bitwarden 同步个人库，用 WebDAV 备份 ZIP。Android 普通版还支持 Google Drive 和 OneDrive。' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: '重要的，都放在一起。',
    detailText: '从日常登录到私密资料，让安全管理自然融入每一天。',
    security: 'BUILT FOR PRIVACY',
    securityTitle: '你的数据，\n由你做主。',
    securityText: '密码库在本地加密。换机前，先在另一台设备上验证加密备份能否恢复。',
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
      { title: 'Sync your way', text: 'Sync your personal vault with Bitwarden or back up ZIP files via WebDAV. Standard Android also supports Google Drive and OneDrive.' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: 'Everything important, together.',
    detailText: 'From everyday sign-ins to private information, make security part of your routine.',
    security: 'BUILT FOR PRIVACY',
    securityTitle: 'Your data.\nYour choice.',
    securityText: 'Your vault is encrypted locally. Try restoring an encrypted backup on another device before switching phones.',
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
      { title: '自分に合う同期方法で', text: 'Bitwarden で個人保管庫を同期し、WebDAV で ZIP をバックアップ。Android 通常版は Google Drive と OneDrive にも対応。' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: '大切なものを、ひとつに。',
    detailText: '毎日のログインからプライベートな情報まで、安全な管理をもっと身近に。',
    security: 'BUILT FOR PRIVACY',
    securityTitle: 'あなたのデータは、\nあなたのもの。',
    securityText: '保管庫は端末上で暗号化されます。機種変更の前に別端末で暗号化バックアップの復元を試しましょう。',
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
      { title: 'Синхронизация на ваш выбор', text: 'Синхронизируйте личное хранилище через Bitwarden и сохраняйте ZIP по WebDAV. В обычной версии Android есть Google Drive и OneDrive.' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: 'Всё важное — вместе.',
    detailText: 'От ежедневного входа в аккаунты до личных заметок: безопасность становится привычной.',
    security: 'BUILT FOR PRIVACY',
    securityTitle: 'Ваши данные.\nВаш выбор.',
    securityText: 'Хранилище шифруется локально. Перед сменой телефона проверьте восстановление зашифрованной копии на другом устройстве.',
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
      { title: 'Đồng bộ theo cách của bạn', text: 'Đồng bộ kho cá nhân qua Bitwarden và sao lưu ZIP qua WebDAV. Bản Android tiêu chuẩn còn hỗ trợ Google Drive và OneDrive.' },
    ],
    detailKicker: 'EVERYDAY ESSENTIALS',
    detailTitle: 'Mọi điều quan trọng, cùng một nơi.',
    detailText: 'Từ đăng nhập hàng ngày đến thông tin riêng tư, bảo mật trở nên thật tự nhiên.',
    security: 'BUILT FOR PRIVACY',
    securityTitle: 'Dữ liệu của bạn.\nLựa chọn của bạn.',
    securityText: 'Kho được mã hóa cục bộ. Trước khi đổi máy, hãy thử khôi phục bản sao mã hóa trên thiết bị khác.',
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
const featureFiles = ['PasswordView.webp', 'AuthenticatorPage.webp', 'NotePage.webp', 'DataPage.webp'];
const featureSlides = computed(() => t.value.features.map((feature, index) => ({
  ...feature,
  shot: gallery.value.screens.find((shot) => shot.file === featureFiles[index]) ?? gallery.value.screens[0],
})));
const activeFeature = ref(0);
const activeSlide = computed(() => featureSlides.value[activeFeature.value] ?? featureSlides.value[0]);
const heroShots = computed(() => [gallery.value.screens[0], gallery.value.screens[1], gallery.value.screens[7]]);
const galleryTrack = ref<HTMLElement | null>(null);
const featureIcons = ['ri-key-2-line', 'ri-timer-line', 'ri-bank-card-line', 'ri-cloud-line'];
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
        <h1><span v-for="line in t.heroTitle.split('\n')" :key="line">{{ line }}</span></h1>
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
          <span class="mh-stage__bloom" aria-hidden="true"></span>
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
        <div v-for="(item, index) in t.trust" :key="item.title" class="mh-trust__item m-interactive">
          <span class="mh-trust__icon m-shape" aria-hidden="true"><i :class="trustIcons[index]"></i></span>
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
              class="mh-tab m-interactive"
              :class="{ 'is-active': activeFeature === index }"
              type="button"
              role="tab"
              :aria-selected="activeFeature === index"
              aria-controls="mh-feature-panel"
              :tabindex="activeFeature === index ? 0 : -1"
              @click="activeFeature = index"
              @keydown="onTabKeydown($event, index)"
            >
              <span class="mh-tab__icon m-shape" aria-hidden="true"><i :class="featureIcons[index]" /></span>
              <span class="mh-tab__body">
                <span class="mh-tab__title">{{ slide.title }}</span>
                <span v-show="activeFeature === index" class="mh-tab__text">{{ slide.text }}</span>
              </span>
              <i class="ri-arrow-right-line mh-tab__arrow" aria-hidden="true"></i>
            </button>
          </div>

          <div id="mh-feature-panel" class="mh-shot" :data-feature="activeFeature" role="tabpanel" :aria-labelledby="'mh-feature-tab-' + activeFeature">
            <div class="mh-shot__bar">
              <span class="mh-shot__mark m-shape" aria-hidden="true"><i :class="featureIcons[activeFeature]" /></span>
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
          <article v-for="(feature, index) in frontmatter.landingFeatures" :key="feature.title" class="mh-detail m-interactive">
            <span class="mh-detail__icon m-shape" aria-hidden="true"><i :class="detailIcons[index]"></i></span>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.details }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="mh-security">
      <div class="mh-wrap">
        <div class="mh-security__panel m-interactive">
          <div class="mh-security__copy">
            <p class="mh-kicker mh-kicker--light">{{ t.security }}</p>
            <h2>{{ t.securityTitle }}</h2>
            <p class="mh-body-copy">{{ t.securityText }}</p>
            <a :href="withBase(prefix + '/guide/intro.html')">
              {{ t.explore }} <i class="ri-arrow-right-line" aria-hidden="true"></i>
            </a>
          </div>
          <div class="mh-security__art" aria-hidden="true">
            <span class="mh-shield m-shape"><i class="ri-shield-keyhole-line"></i></span>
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
          <figure v-for="shot in gallery.screens" :key="shot.file" class="mh-gallery__item">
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
  overflow-wrap: anywhere;
  --mh-line: color-mix(in srgb, var(--vp-c-text-1) 12%, transparent);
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
  font-weight: var(--m-weight-heading);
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
  gap: 12px;
  min-height: 56px;
  padding: 12px 26px;
  border-radius: var(--monica-cta-radius);
  font-size: 16px;
  font-weight: var(--m-weight-heading);
  line-height: 1.4;
  color: var(--m-on-primary-container);
  background: var(--m-primary-container);
  transition: border-radius var(--m-spring), scale var(--m-spring);
}
.mh-button--primary { background: var(--m-action); color: var(--m-on-action); }
.mh-button--white { background: #fff; color: #352276; }
.mh-button--ghost { background: #ffffff24; color: white; }
.mh-button:is(:hover, :focus-visible) { border-radius: 15px; }
.mh-button:active { scale: .96; border-radius: 10px; }
.mh-button i { font-size: 20px; transition: translate var(--m-spring); }
.mh-button:hover i { translate: 4px; }

.mh-hero { padding: clamp(42px, 5vw, 72px) 0 0; }
.mh-hero__copy { text-align: center; }
.mh-hero h1 {
  margin: 0 auto;
  font-size: clamp(42px, 5.6vw, 76px);
  font-weight: var(--m-weight-display);
  letter-spacing: -.025em;
  line-height: 1.13;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.mh-hero h1 span { display: block; }
.mh-hero h1 span:last-child { color: var(--vp-c-brand-1); }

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
  container-type: inline-size;
  aspect-ratio: 2;
  overflow: hidden;
  isolation: isolate;
  border-radius: var(--m-radius);
  background: color-mix(in srgb, var(--vp-c-brand-1) 26%, var(--vp-c-bg));
}
.mh-stage__bloom, .mh-stage::before, .mh-stage::after {
  position: absolute;
  content: '';
  aspect-ratio: 1;
  transition: clip-path 800ms cubic-bezier(.2,.85,.22,1), rotate var(--m-spring);
}
.mh-stage__bloom {
  width: 63%;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  background: color-mix(in srgb, var(--vp-c-brand-3) 86%, #301674);
  clip-path: var(--shape-cookie);
  rotate: -12deg;
}
.mh-stage::before {
  width: 42%;
  left: -10%;
  bottom: -35%;
  background: var(--m-mint);
  clip-path: var(--shape-clover);
}
.mh-stage::after {
  width: 32%;
  right: -8%;
  top: -27%;
  background: var(--m-yellow);
  clip-path: var(--shape-sunny);
}
.mh-stage:hover .mh-stage__bloom { clip-path: var(--shape-flower); rotate: 14deg; }
.mh-stage:hover::before { clip-path: var(--shape-gem); rotate: -20deg; }
.mh-stage:hover::after { clip-path: var(--shape-cookie); rotate: 22deg; }
.mh-stage:hover .mh-float { rotate: 0deg; translate: 0 5%; }
@media (prefers-reduced-motion: no-preference) {
  .mh-stage__bloom { animation: stage-open 900ms cubic-bezier(.2,.85,.22,1); }
}
@keyframes stage-open {
  from { clip-path: var(--shape-pillow); scale: .65; rotate: -52deg; }
}

.mh-float {
  position: absolute;
  z-index: 1;
  margin: 0;
  overflow: hidden;
  transition: rotate var(--m-spring), translate var(--m-spring);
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
  rotate: -3deg;
}

.mh-float--right {
  top: 17%;
  right: 4.3%;
  width: 34%;
  rotate: 3deg;
}

.mh-phone {
  position: absolute;
  z-index: 3;
  top: 5.5%;
  left: 50%;
  width: 20.5%;
  padding: .6cqw;
  border-radius: 3cqw;
  background: #090f20;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.18), 0 35px 70px -20px rgba(3, 10, 40, 0.68);
  transform: translateX(-50%);
}

.mh-phone img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 2.4cqw;
}

.mh-phone__island {
  position: absolute;
  z-index: 2;
  top: 1.4cqw;
  left: 50%;
  width: 31%;
  height: 1.25cqw;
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
  font-weight: var(--m-weight-heading);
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

.mh-trust__icon, .mh-tab__icon { width: 48px; font-size: 22px; }
:is(.mh-trust__item, .mh-tab, .mh-detail):nth-child(2), .mh-shot[data-feature="1"] {
  --shape: var(--shape-clover);
  --shape-fill: var(--m-mint);
  --shape-ink: var(--m-mint-ink);
}
:is(.mh-trust__item, .mh-tab, .mh-detail):nth-child(3), .mh-shot[data-feature="2"] {
  --shape: var(--shape-flower);
  --shape-fill: var(--m-peach);
  --shape-ink: var(--m-peach-ink);
}
:is(.mh-trust__item, .mh-tab, .mh-detail):nth-child(4), .mh-shot[data-feature="3"] {
  --shape: var(--shape-sunny);
  --shape-fill: var(--m-yellow);
  --shape-ink: var(--m-yellow-ink);
}

.mh-trust__copy {
  display: block;
  min-width: 0;
}

.mh-trust__title {
  display: block;
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: var(--m-weight-heading);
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
  font-weight: var(--m-weight-display);
  letter-spacing: -.02em;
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

.mh-tabs { display: grid; gap: 5px; }
.mh-tab {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 22px;
  gap: 14px;
  align-items: center;
  padding: 18px 20px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  text-align: left;
  transition: background-color var(--m-motion), border-radius var(--m-spring);
}
.mh-tab:first-child { border-radius: 30px 30px 10px 10px; }
.mh-tab:last-child { border-radius: 10px 10px 30px 30px; }
.mh-tab:is(:hover, :focus-visible) { border-radius: 24px; }
.mh-tab.is-active {
  border-radius: 34px;
  background: color-mix(in srgb, var(--shape-fill, var(--m-primary-container)) 63%, var(--vp-c-bg));
}
.mh-tab.is-active .mh-tab__icon {
  color: var(--shape-fill, var(--m-on-action));
  background: var(--shape-ink, var(--m-action));
}

.mh-tab__title {
  display: block;
  font-size: 19px;
  font-weight: var(--m-weight-heading);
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
  padding: 0 12px 12px;
  border-radius: 36px;
  background: var(--shape-fill, var(--m-primary-container));
  color: var(--shape-ink, var(--m-on-primary-container));
  transition: background-color var(--m-morph), color var(--m-motion);
}
.mh-shot__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 8px;
  font-size: 14px;
  font-weight: 680;
}
.mh-shot__mark {
  width: 40px;
  font-size: 20px;
  background: var(--shape-ink, var(--m-on-primary-container));
  color: var(--shape-fill, var(--m-primary-container));
}

.mh-shot__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mh-shot__screen {
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  aspect-ratio: 4 / 3;
  border-radius: 24px;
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
  padding: clamp(22px, 2.5vw, 36px);
  border-radius: 32px;
  background: color-mix(in srgb, var(--shape-fill, var(--m-primary-container)) 40%, var(--vp-c-bg));
  transition: border-radius var(--m-spring), background-color var(--m-motion);
}
.mh-detail:nth-child(5) { --shape: var(--shape-gem); }
.mh-detail:nth-child(6) { --shape: var(--shape-pillow); --shape-hover: var(--shape-cookie); }
.mh-detail:hover {
  border-radius: 16px;
  background: color-mix(in srgb, var(--shape-fill, var(--m-primary-container)) 72%, var(--vp-c-bg));
}
.mh-detail__icon { width: 66px; font-size: 30px; margin-bottom: 18px; }

.mh-detail h3 {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 20px;
  font-weight: var(--m-weight-heading);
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

.mh-shield {
  --shape: var(--shape-flower);
  --shape-hover: var(--shape-cookie);
  position: absolute;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
  width: min(86%, 310px);
  color: var(--m-mint-ink);
  background: var(--m-mint);
  font-size: clamp(70px, 8vw, 112px);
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
  width: 52px;
  height: 52px;
  border-radius: 50%;
  color: var(--m-on-primary-container);
  background: var(--m-primary-container);
  font-size: 22px;
  transition: border-radius var(--m-spring), scale var(--m-spring), background-color var(--m-motion);
}
.mh-gallery__controls button:is(:hover, :focus-visible) {
  border-radius: 16px;
  color: var(--m-on-action);
  background: var(--m-action);
}
.mh-gallery__controls button:active { border-radius: 10px; scale: .9; }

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

/* Download */

.mh-cta {
  padding: clamp(65px, 8vw, 100px) 0 22px;
}

.mh-cta__panel {
  position: relative;
  overflow: hidden;
  border-radius: var(--m-radius);
  padding: clamp(38px, 6vw, 80px) 24px;
  background: color-mix(in srgb, var(--vp-c-brand-3) 75%, #21134d);
  text-align: center;
}
.mh-cta__panel::before, .mh-cta__panel::after {
  content: '';
  position: absolute;
  width: 38%;
  aspect-ratio: 1;
  background: #ffffff16;
  clip-path: var(--shape-sunny);
  transition: clip-path var(--m-morph), rotate var(--m-spring);
}
.mh-cta__panel::before { left: -21%; top: -15%; }
.mh-cta__panel::after { right: -22%; bottom: -16%; }
.mh-cta__panel:is(:hover, :focus-within)::before, .mh-cta__panel:is(:hover, :focus-within)::after {
  clip-path: var(--shape-clover);
  rotate: 23deg;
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
  font-weight: var(--m-weight-display);
  letter-spacing: -.02em;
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

  .mh-stage { aspect-ratio: 1.45; }
  .mh-phone { width: 28%; padding: .9cqw; border-radius: 4cqw; }
  .mh-phone img { border-radius: 3.1cqw; }
  .mh-float--left, .mh-float--right { top: 30%; border-radius: 12px; }
  .mh-stage-chip { padding: 6px 9px; font-size: 10px; gap: 4px; }
  .mh-stage-chip--top { left: 3%; top: 5%; }
  .mh-stage-chip--bottom { right: 3%; bottom: 5%; }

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
  .mh-hero h1 { font-size: clamp(28px, 9.2vw, 52px); }
  .mh-actions { gap: 8px; }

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
  .mh-stage { aspect-ratio: 1.05; }
  .mh-stage__bloom { width: 100%; }
  .mh-phone { width: 36%; top: 10%; padding: 1.2cqw; border-radius: 5cqw; }
  .mh-phone img { border-radius: 4cqw; }
  .mh-phone__island { top: 2.6cqw; height: 2cqw; }
  .mh-float { width: 52%; }
  .mh-float--left { left: 3%; }
  .mh-float--right { right: 3%; }
  .mh-tab { gap: 8px; padding: 14px 12px; }
  .mh-tab__icon { width: 38px; font-size: 19px; }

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

</style>
