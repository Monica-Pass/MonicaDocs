<p align="center">
  <b>English</b>
  &nbsp;·&nbsp;
  <b><a href="README.md">简体中文</a></b>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Monica Docs: local-first Android password vault documentation">
</p>

<p align="center">
  <a href="https://monica-pass.github.io/MonicaDocs/">Browse Docs</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Monica-Pass/Monica">Monica Android</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Monica-Pass/Monica/releases">Download Releases</a>
</p>

# MonicaDocs

MonicaDocs is the source code of the standalone documentation site for [Monica](https://github.com/Monica-Pass/Monica).  
Monica is an open-source, local-first Android password manager for passwords, TOTP codes, bank cards, and encrypted notes;  
the docs site provides Simplified Chinese, English, 日本語, Русский, and Tiếng Việt content.

## Run the docs site locally

Requirements: Node.js 22+ and npm.

```bash
npm ci
npm run docs:dev
```

The dev server defaults to `http://localhost:5173/MonicaDocs/`. When publishing to a different GitHub Pages path, adjust the `base` in `.vitepress/config.mts` accordingly.

| Command | Purpose |
| --- | --- |
| `npm run docs:dev` | Start the local dev server with hot reload. |
| `npm run docs:build` | Generate a production build. |
| `npm run docs:preview` | Preview the production build locally. |
| `npm run data:fetch` | Fetch GitHub commit and release data into `public/`. |

## Maintenance Notes

- Simplified Chinese content lives in `01.指南`, `02.配置`, and `03.生态`; other languages live in `en`, `ja`, `ru`, and `vi`.
- Multilingual navigation, edit links, and rewrite rules live in `.vitepress/locales/`; theme components and styles live in `.vitepress/theme/`.
- GitHub Pages builds `.vitepress/dist/` and deploys via Actions after pushing to `main`.
- `deploy-website.yml` runs on pushes to `main`, `monica-main-updated` / `monica-release-published` repository events, the daily schedule, or manual dispatch. It fetches the past year's commit activity and releases at build time before deploying GitHub Pages directly.
- `public/github-commits.json` and `public/github-releases.json` are generated during the build and are not tracked in git, so no data commits are created. If a data fetch fails, deployment stops and the previous site stays live.
- The fetch scripts prefer `MONICA_SOURCE_REPO_TOKEN` and otherwise use the workflow's `GITHUB_TOKEN` to read public repositories. On a fresh checkout, the first `npm run docs:dev` or `npm run docs:build` fills in missing data automatically; you can also run `npm run data:fetch` manually.
- Each source repository needs a notification workflow and a `DOCS_REPO_TOKEN` with Contents write access to MonicaDocs to dispatch immediate updates after commits or releases; scheduled sync remains available without them.

## Acknowledgements

- [Monica](https://github.com/Monica-Pass/Monica)
- [VitePress](https://github.com/vuejs/vitepress)
- [Teek](https://github.com/Kele-Bingtang/vitepress-theme-teek)

## License

This repository is released under the [GNU General Public License v3.0](./LICENSE), consistent with the Monica main project. Unless a file states otherwise, copy, modify, and distribute in accordance with the GPL-3.0 terms.
