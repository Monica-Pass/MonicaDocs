<p align="center">
  <b><a href="README.en.md">English</a></b>
  &nbsp;·&nbsp;
  <b>简体中文</b>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Monica Docs: local-first Android password vault documentation">
</p>

<p align="center">
  <a href="https://monica-pass.github.io/MonicaDocs/">浏览文档</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Monica-Pass/Monica">Monica Android</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Monica-Pass/Monica/releases">下载 Releases</a>
</p>

# MonicaDocs

MonicaDocs 是 [Monica](https://github.com/Monica-Pass/Monica) 的独立文档站源码。  
Monica 是一款开源、以本地存储优先的 Android 密码管理器，用于管理密码、TOTP 验证码、银行卡与加密便签；  
文档站提供简体中文、English、日本語、Русский和Tiếng Việt内容。  

## 本地运行文档站

环境要求：Node.js 22+ 与 npm。

```bash
npm ci
npm run docs:dev
```

开发服务器默认地址为 `http://localhost:5173/MonicaDocs/`。发布到不同 GitHub Pages 路径时，请同步调整 `.vitepress/config.mts` 的 `base`。

| 命令 | 用途 |
| --- | --- |
| `npm run docs:dev` | 启动本地开发服务器并启用热更新。 |
| `npm run docs:build` | 生成生产构建产物。 |
| `npm run docs:preview` | 本地预览生产构建产物。 |
| `npm run data:fetch` | 拉取 GitHub 提交与 Release 数据到 `public/`。 |

## 维护说明

- 简体中文内容位于 `01.指南`、`02.配置` 和 `03.生态`；其他语言位于 `en`、`ja`、`ru` 与 `vi`。
- 多语言导航、编辑链接与重写规则位于 `.vitepress/locales/`；主题组件和样式位于 `.vitepress/theme/`。
- GitHub Pages 在推送到 `main` 后通过 Actions 构建 `.vitepress/dist/` 并部署。
- `deploy-website.yml` 在推送到 `main`、`monica-main-updated` / `monica-release-published` 仓库事件、每日定时或手动触发时运行；构建前会在部署工作流中现场拉取最近一年的提交活动和 Releases，随后直接部署 GitHub Pages。
- `public/github-commits.json` 与 `public/github-releases.json` 由构建生成、不纳入 git，因此不会产生数据提交；数据拉取失败时不会部署，线上保留上一版。
- 取数脚本优先使用 `MONICA_SOURCE_REPO_TOKEN`，未配置时使用工作流的 `GITHUB_TOKEN` 读取公开仓库。本地首次运行 `npm run docs:dev` 或 `npm run docs:build` 会自动补齐缺失的数据，也可手动执行 `npm run data:fetch`。
- 各源仓库需要配置通知工作流和对 MonicaDocs 具有 Contents 写权限的 `DOCS_REPO_TOKEN`，才能在提交或发布后即时发送 `repository_dispatch`；未配置时仍由定时任务刷新。

## 致谢
- [Monica](https://github.com/Monica-Pass/Monica)

- [VitePress](https://github.com/vuejs/vitepress)
- [Teek](https://github.com/Kele-Bingtang/vitepress-theme-teek)

## 许可证

本仓库以 [GNU General Public License v3.0](./LICENSE) 发布，与 Monica 主项目保持一致。除非文件另有声明，复制、修改和分发时请遵守 GPL-3.0 条款。
