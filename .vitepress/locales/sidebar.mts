import type { DefaultTheme } from "vitepress";

const locales = ["root", "en", "ja", "ru", "vi"] as const;
type Locale = typeof locales[number];
type Labels = [string, string, string, string, string];

// Labels follow the order in locales.
function createSidebar(locale: Locale): DefaultTheme.Sidebar {
  const index = locales.indexOf(locale);
  const prefix = locale === "root" ? "/" : `/${locale}/`;
  const page = (path: string, labels: Labels) => ({ text: labels[index], link: prefix + path });
  const organization = page("ecosystem/organization", ["关于 Monica Pass 组织", "About Monica Pass", "Monica Pass について", "Об организации Monica Pass", "Giới thiệu tổ chức Monica Pass"]);
  const user: DefaultTheme.SidebarItem[] = [
    page("reference/catalogue", ["Monica 用户 Wiki", "Monica User Wiki", "Monica ユーザー Wiki", "Вики для пользователей Monica", "Wiki người dùng Monica"]),
    page("reference/library", ["专题资料库", "Reference library", "詳しい資料", "Библиотека материалов", "Thư viện tài liệu"]),
    {
      text: ["开始使用", "Get started", "はじめに", "Начало работы", "Bắt đầu"][index],
      collapsed: false,
      items: [
        page("guide/intro", ["项目介绍", "Project introduction", "プロジェクト紹介", "О проекте", "Giới thiệu dự án"]),
        organization,
        page("guide/quickstart", ["首次安装", "First steps", "初期設定", "Первый запуск", "Thiết lập lần đầu"]),
        page("guide/ui-gallery", ["互动演示", "Interactive demo", "操作デモ", "Демонстрация", "Bản trình diễn"]),
      ],
    },
    {
      text: ["日常使用", "Everyday tasks", "日常の操作", "Каждый день", "Sử dụng hằng ngày"][index],
      collapsed: false,
      items: [
        page("guide/overview", ["条目与回收站", "Entries and trash", "項目とごみ箱", "Записи и корзина", "Mục và thùng rác"]),
        page("guide/otp", ["OTP 验证器", "OTP authenticators", "OTP 認証", "Коды OTP", "Mã OTP"]),
        page("guide/keys", ["生成器与密钥", "Generator and keys", "生成器と鍵", "Генератор и ключи", "Trình tạo và khóa"]),
      ],
    },
    {
      text: ["自动填充", "Autofill", "自動入力", "Автозаполнение", "Tự động điền"][index],
      collapsed: false,
      items: [
        page("reference/autofill", ["设置与排障", "Setup and troubleshooting", "設定と問題の解決", "Настройка и сбои", "Thiết lập và xử lý lỗi"]),
      ],
    },
    {
      text: ["数据库管理", "Vault management", "データベース管理", "Управление базами", "Quản lý cơ sở dữ liệu"][index],
      collapsed: false,
      items: [
        page("guide/databases", ["版本与选库", "Editions and vaults", "配布版とデータベース", "Редакции и базы", "Phiên bản và kho"]),
        page("guide/mdbx", ["MDBX 诊断、快照与冲突处理", "MDBX diagnostics, snapshots and conflicts", "MDBX の診断・スナップショット・競合解決", "Диагностика, снимки и конфликты MDBX", "Chẩn đoán, ảnh chụp và xung đột MDBX"]),
        page("guide/bitwarden", ["Bitwarden / Vaultwarden", "Bitwarden / Vaultwarden", "Bitwarden / Vaultwarden", "Bitwarden / Vaultwarden", "Bitwarden / Vaultwarden"]),
        page("guide/kdbx", ["比较与合并 KDBX", "Compare KDBX files", "KDBX の比較", "Сравнение KDBX", "So sánh KDBX"]),
      ],
    },
    {
      text: ["备份与同步", "Backup and sync", "バックアップと同期", "Копии и синхронизация", "Sao lưu và đồng bộ"][index],
      collapsed: false,
      items: [
        page("guide/backup", ["备份与换机", "Moving to a new phone", "バックアップと移行", "Перенос данных", "Đổi điện thoại"]),
        page("guide/sync-options", ["备份还是同步？", "Backup or sync?", "バックアップと同期の選択", "Копия или синхронизация?", "Sao lưu hay đồng bộ?"]),
        page("guide/nearby", ["附近设备", "Nearby devices", "近くの端末", "Устройства рядом", "Thiết bị ở gần"]),
        page("guide/webrtc", ["WebRTC", "WebRTC", "WebRTC", "WebRTC", "WebRTC"]),
        page("reference/webrtc-deployment", ["WebRTC 服务器部署", "WebRTC deployment", "WebRTC サーバー構築", "Сервер WebRTC", "Máy chủ WebRTC"]),
        page("reference/webdav-backup-specification", ["WebDAV 备份", "WebDAV backups", "WebDAV バックアップ", "Копии WebDAV", "Sao lưu WebDAV"]),
      ],
    },
    {
      text: ["安全与隐私", "Security and privacy", "セキュリティとプライバシー", "Безопасность и приватность", "Bảo mật và quyền riêng tư"][index],
      collapsed: true,
      items: [
        page("reference/android-storage-security", ["主密码与恢复保护", "Master password", "マスターパスワード", "Мастер-пароль", "Mật khẩu chính"]),
        page("guide/passkeys", ["通行密钥与 PRF", "Passkeys and PRF", "パスキーと PRF", "Ключи доступа и PRF", "Passkey và PRF"]),
        page("guide/privacy", ["隐私政策", "Privacy policy", "プライバシーポリシー", "Конфиденциальность", "Chính sách riêng tư"]),
        page("guide/terms", ["服务条款", "Terms of service", "利用規約", "Условия использования", "Điều khoản sử dụng"]),
      ],
    },
    {
      text: ["故障恢复", "Recovery", "トラブル時の復旧", "Восстановление", "Khắc phục sự cố"][index],
      collapsed: true,
      items: [
        page("guide/recovery", ["Root 与 Keystore", "Root and Keystore", "Root と Keystore", "Root и Keystore", "Root và Keystore"]),
      ],
    },
  ];
  const developer: DefaultTheme.SidebarItem[] = [
    page("reference/developer", ["开发者 Wiki", "Developer Wiki", "開発者 Wiki", "Вики для разработчиков", "Wiki nhà phát triển"]),
    organization,
    {
      text: ["MDBX 引擎维护", "MDBX engine maintenance", "MDBX エンジンの保守", "Сопровождение движка MDBX", "Bảo trì lõi MDBX"][index],
      collapsed: false,
      items: [
        page("reference/mdbx-maintenance", ["维护与回归测试", "Maintenance and tests", "保守と回帰テスト", "Поддержка и тесты", "Bảo trì và kiểm thử"]),
        page("reference/mdbx-agent-rules", ["MDBX 客户端维护规则", "Maintaining the MDBX client", "MDBX 保守規則", "Сопровождение MDBX", "Quy tắc bảo trì MDBX"]),
        page("reference/mdbx-migration", ["MDBX3 兼容与迁移", "MDBX3 compatibility and migration", "MDBX3 の互換性と移行", "Совместимость и миграция MDBX3", "Tương thích và chuyển đổi MDBX3"]),
        page("reference/mdbx-abi", ["UniFFI 旧绑定与 ABI 校验", "Legacy UniFFI bindings and ABI checks", "旧 UniFFI バインディングと ABI 検証", "Проверка ABI и старых привязок UniFFI", "Kiểm tra ABI và liên kết UniFFI cũ"]),
        page("reference/mdbx-glitter", ["Glitter 引擎契约与客户端限制", "Glitter engine contract and client limits", "Glitter のエンジン仕様と制限", "Контракт Glitter и ограничения клиентов", "Đặc tả Glitter và giới hạn ứng dụng"]),
      ],
    },
    {
      text: ["客户端接入", "Client integration", "クライアント連携", "Интеграция клиентов", "Tích hợp ứng dụng"][index],
      collapsed: false,
      items: [
        page("reference/mdbx-client", ["Monica 的 MDBX 客户端文档", "MDBX client documentation", "MDBX クライアント資料", "Документация клиента MDBX", "Tài liệu ứng dụng MDBX"]),
        page("reference/mdbx-integration", ["MDBX 客户端接入指南", "Integrating MDBX in Monica", "MDBX クライアント統合ガイド", "Интеграция MDBX в Monica", "Hướng dẫn tích hợp MDBX vào Monica"]),
        page("reference/mdbx-engine-client", ["MDBX 新客户端接入", "Building an MDBX client", "MDBX クライアントの新規実装", "Создание клиента MDBX", "Tích hợp ứng dụng MDBX mới"]),
        page("reference/mdbx-ffi", ["MDBX UniFFI 接口参考", "MDBX UniFFI reference", "MDBX UniFFI リファレンス", "Справочник MDBX UniFFI", "Tham chiếu UniFFI của MDBX"]),
        page("reference/mdbx-android", ["Android 接入与版本核对", "Android integration and version checks", "Android 連携とバージョン確認", "Интеграция с Android и сверка версий", "Tích hợp Android và kiểm tra phiên bản"]),
        page("reference/mdbx-packaging", ["Android 原生库打包与 Kotlin 接口", "Android packaging and Kotlin APIs", "Android パッケージと Kotlin API", "Сборка для Android и Kotlin API", "Đóng gói Android và API Kotlin"]),
      ],
    },
    {
      text: ["数据格式与同步协议", "Data formats and sync protocols", "データ形式と同期プロトコル", "Форматы данных и протоколы синхронизации", "Định dạng dữ liệu và giao thức đồng bộ"][index],
      collapsed: true,
      items: [
        page("reference/mdbx-specs", ["MDBX 与数据格式", "MDBX and data formats", "MDBX とデータ形式", "MDBX и форматы данных", "MDBX và định dạng dữ liệu"]),
        page("reference/mdbx-contract", ["MDBX 跨端存储与兼容契约", "MDBX cross-client storage contract", "MDBX 共通ストレージ仕様", "Контракт хранения MDBX между клиентами", "Quy ước lưu trữ MDBX giữa các ứng dụng"]),
        page("reference/mdbx-lossless", ["无损读写 JSON 字段", "Lossless JSON fields", "JSON フィールドの保持", "Сохранение полей JSON без потерь", "Bảo toàn trường JSON"]),
        page("reference/mdbx-decisions", ["MDBX 兼容性与同步设计决策", "MDBX compatibility and sync decisions", "MDBX の互換性と同期に関する設計判断", "Проектные решения по совместимости и синхронизации MDBX", "Quyết định thiết kế về tương thích và đồng bộ MDBX"]),
        page("reference/backup-zip", ["加密 ZIP 备份格式 V1 与 V2", "Encrypted ZIP backups V1 and V2", "暗号化 ZIP バックアップ V1・V2", "Шифрованные архивы ZIP V1 и V2", "Bản sao ZIP mã hóa V1 và V2"]),
        page("reference/webrtc-integration", ["WebRTC 跨端接入", "WebRTC integration", "WebRTC 連携", "Интеграция WebRTC", "Tích hợp WebRTC"]),
      ],
    },
    {
      text: ["项目与工具", "Projects and tools", "プロジェクトとツール", "Проекты и инструменты", "Dự án và công cụ"][index],
      collapsed: true,
      items: [
        page("reference/monica-cli-installation", ["安装 Monica CLI", "Install Monica CLI", "Monica CLI の導入", "Установка Monica CLI", "Cài Monica CLI"]),
        page("reference/monica-cli-model-proxy", ["本地模型中转", "Local model proxy", "ローカルモデルプロキシ", "Локальный прокси моделей", "Proxy mô hình cục bộ"]),
      ],
    },
    page("reference/mdbx-spec-index", ["MDBX 规范与历史资料", "MDBX references and history", "MDBX 仕様と過去の資料", "Спецификации и история MDBX", "Đặc tả và lịch sử MDBX"]),
  ];

  // VitePress picks the first matching prefix at equal directory depth.
  // Keep published reference URLs while routing technical pages to the developer sidebar.
  return {
    [prefix + "reference/developer"]: developer,
    [prefix + "reference/mdbx-"]: developer,
    [prefix + "reference/monica-"]: developer,
    [prefix + "reference/backup-zip"]: developer,
    [prefix + "reference/webrtc-integration"]: developer,
    [prefix + "ecosystem/"]: [
      organization,
      { text: "Monica for Android", link: prefix + "ecosystem/AndroidReadme" },
      { text: "Monica for iOS", link: prefix + "ecosystem/iOSReadme" },
      { text: "Monica by Avalonia", link: prefix + "ecosystem/WindowsReadme" },
      { text: "Monica Cloud", link: prefix + "ecosystem/MonicaCloudReadme" },
      { text: "Monica for Extension", link: prefix + "ecosystem/BrowserReadme" },
    ],
    [prefix + "guide/"]: user,
    [prefix + "reference/"]: user,
  };
}

export const sidebars = {
  root: createSidebar("root"),
  en: createSidebar("en"),
  ja: createSidebar("ja"),
  ru: createSidebar("ru"),
  vi: createSidebar("vi"),
};
