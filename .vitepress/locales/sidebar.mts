import type { DefaultTheme } from "vitepress";

const locales = ["root", "en", "ja", "ru", "vi"] as const;
type Locale = typeof locales[number];
type Labels = [string, string, string, string, string];

// Labels follow the order in locales. Both URL families use the same Wiki navigation.
function createSidebar(locale: Locale): DefaultTheme.Sidebar {
  const index = locales.indexOf(locale);
  const prefix = locale === "root" ? "/" : `/${locale}/`;
  const page = (path: string, labels: Labels) => ({ text: labels[index], link: prefix + path });
  const groups: DefaultTheme.SidebarItem[] = [
    page("reference/catalogue", ["Monica 用户 Wiki", "Monica User Wiki", "Monica ユーザー Wiki", "Вики Monica", "Wiki người dùng Monica"]),
    page("reference/library", ["专题资料库", "Reference library", "詳しい資料", "Библиотека материалов", "Thư viện tài liệu"]),
    {
      text: ["开始使用", "Get started", "はじめに", "Начало работы", "Bắt đầu"][index],
      collapsed: false,
      items: [
        page("guide/intro", ["项目介绍", "Project introduction", "プロジェクト紹介", "О проекте", "Giới thiệu dự án"]),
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
    {
      text: ["开发者中心", "Developer center", "開発者向け", "Разработчикам", "Dành cho nhà phát triển"][index],
      collapsed: true,
      items: [
        page("reference/mdbx-specs", ["MDBX 与数据格式", "MDBX and data formats", "MDBX とデータ形式", "MDBX и форматы данных", "MDBX và định dạng dữ liệu"]),
        page("reference/monica-cli-installation", ["安装 Monica CLI", "Install Monica CLI", "Monica CLI の導入", "Установка Monica CLI", "Cài Monica CLI"]),
        page("reference/monica-cli-model-proxy", ["本地模型中转", "Local model proxy", "ローカルモデルプロキシ", "Локальный прокси моделей", "Proxy mô hình cục bộ"]),
      ],
    },
  ];
  return { [prefix + "guide/"]: groups, [prefix + "reference/"]: groups };
}

export const sidebars = {
  root: createSidebar("root"),
  en: createSidebar("en"),
  ja: createSidebar("ja"),
  ru: createSidebar("ru"),
  vi: createSidebar("vi"),
};
