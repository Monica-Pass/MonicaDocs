import { defineConfig } from "vitepress";
import { excludedDocs, teekConfig } from "./teekConfig";
import shared from "./locales/shared.mjs";
import { locales, rewrites } from "./locales/index.mts";

export default defineConfig({
  extends: teekConfig,
  base: "/MonicaDocs/",

  srcExclude: excludedDocs,

  ...shared,

  rewrites,

  locales,
});
