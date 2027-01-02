import test from "node:test";
import assert from "node:assert/strict";

import {
  describeDownload,
  detectDeviceArch,
  getAssetBitness,
  listDownloadAssets,
  mapUaDataToArch,
} from "../.vitepress/theme/releaseAssets.mjs";

const arm64Asset = {
  name: "Monica-Android-arm64-v8a-1.0.303.APK",
  size: 45_600_000,
  downloadCount: 112,
  url: "https://example.com/monica-arm64.apk",
  contentType: "application/vnd.android.package-archive",
};

const arm32Asset = {
  name: "Monica-Android-armeabi-v7a-1.0.303.APK",
  size: 41_100_000,
  downloadCount: 49,
  url: "https://example.com/monica-arm32.apk",
  contentType: "application/vnd.android.package-archive",
};

const release = {
  assets: [arm64Asset, arm32Asset],
};

test("lists both 64-bit and 32-bit installers for the latest release", () => {
  const assets = listDownloadAssets(release);

  assert.deepEqual(assets.map((asset) => asset.name), [arm64Asset.name, arm32Asset.name]);
});

test("keeps every architecture visible while putting the detected device first", () => {
  const assets = listDownloadAssets(release, "arm");

  assert.deepEqual(assets.map((asset) => asset.name), [arm32Asset.name, arm64Asset.name]);
});

test("filters non-installable release artifacts", () => {
  const assets = listDownloadAssets({
    assets: [
      arm64Asset,
      { ...arm32Asset, name: "Monica-Android-debug.APK" },
      { ...arm32Asset, name: "Monica-Android.APK.sha256" },
    ],
  });

  assert.deepEqual(assets.map((asset) => asset.name), [arm64Asset.name]);
});

test("keeps different installers and archives while excluding source and checksums", () => {
  const names = ["Monica-v0.3.1-win-x64-AOT.zip", "Monica-v0.3.1-linux-x64-JIT.tar.gz", "Monica-v0.3.1-macos-arm64.dmg", "Monica-source.zip", "checksums.txt", "Monica.zip.sha256"];
  const assets = names.map((name) => ({ ...arm64Asset, name }));
  assert.deepEqual(new Set(listDownloadAssets({ assets }).map((asset) => asset.name)), new Set(names.slice(0, 3)));
  assert.deepEqual(listDownloadAssets({ assets: assets.slice(3) }), []);
});

test("maps Android APK architectures to user-facing bitness", () => {
  assert.equal(describeDownload(arm64Asset.name).label, "Android ARM64");
  assert.equal(describeDownload(arm32Asset.name).label, "Android ARM32");
  assert.equal(getAssetBitness(arm64Asset.name), 64);
  assert.equal(getAssetBitness(arm32Asset.name), 32);
  assert.equal(getAssetBitness("Monica-Android-universal.APK"), null);
});

test("lists Chromium and Firefox downloads before the optional native host", () => {
  const chrome = "monica-extension-1.0.108.zip";
  const firefox = "monica-extension-1.0.108-firefox-unsigned.xpi";
  const host = "monica-mdbx2-host-windows-x64-0.1.7.zip";
  const assets = [host, firefox, chrome, firefox + ".sha256"].map(name => ({ name, url: name }));
  const downloads = listDownloadAssets({ assets }, "x64").map(asset => describeDownload(asset.name));
  assert.deepEqual(downloads.map(item => item.label), ["Chrome / Edge", "Firefox", "MDBX Host Windows x64"]);
  assert.equal(downloads[1].format, "XPI");
  assert.equal(downloads[1].unsigned, true);
  assert.equal(downloads[2].helper, true);
  assert.equal(describeDownload("monica-extension-1.0.109-firefox-signed.xpi").unsigned, false);
  assert.equal(describeDownload("monica-extension-1.0.107-firefox-unsigned-preview-abc.xpi").unsigned, true);
  assert.equal(describeDownload("Monica-portable.zip").label, "Monica-portable.zip");
});

test("groups desktop runtimes by OS and architecture and labels CLI archives", () => {
  const assets = [
    "Monica-0.5.2-osx-arm64-jit.dmg",
    "Monica-0.5.2-linux-x64-aot.deb",
    "Monica-0.5.2-windows-x64-jit-setup.exe",
    "Monica-0.5.2-osx-x64-jit.dmg",
    "Monica-0.5.2-windows-x64-aot-setup.exe",
    "Monica-0.5.2-osx-arm64-aot.dmg",
  ].map(name => ({ name, url: name }));
  assert.deepEqual(listDownloadAssets({ assets }).map(asset => describeDownload(asset.name).label), [
    "Windows x64 · AOT", "Windows x64 · JIT", "Linux x64 · AOT",
    "macOS x64 · JIT", "macOS ARM64 · AOT", "macOS ARM64 · JIT",
  ]);
  const cli = describeDownload("monica-cli-1.0.101-linux-x86_64.tar.gz");
  assert.equal(cli.label, "Linux x64");
  assert.equal(cli.format, "TAR.GZ");
});

test("maps browser architecture hints and legacy user agents", () => {
  assert.equal(mapUaDataToArch("arm", "64"), "arm64");
  assert.equal(mapUaDataToArch("arm", "32"), "arm");
  assert.equal(mapUaDataToArch("x86", "64"), "x64");
  assert.equal(mapUaDataToArch("x86", "32"), "x86");
  assert.equal(mapUaDataToArch("mips", "64"), null);
  assert.equal(detectDeviceArch({ userAgent: "Android armv7", platform: "Linux" }), "arm");
  assert.equal(detectDeviceArch({ userAgent: "Desktop x86_64", platform: "Linux" }), "x64");
  assert.equal(detectDeviceArch(null), null);
});

test("handles empty, fallback, and architecture-neutral release assets", () => {
  assert.deepEqual(listDownloadAssets(null), []);
  assert.deepEqual(listDownloadAssets({ assets: [] }), []);

  const debugOnly = { ...arm32Asset, name: "Monica-debug.APK" };
  assert.deepEqual(listDownloadAssets({ assets: [debugOnly] }), []);
  assert.deepEqual(listDownloadAssets({ assets: [{ ...debugOnly, url: "" }] }), []);

  const smallerZip = { ...arm32Asset, name: "Monica-portable.zip", size: 10 };
  const largerZip = { ...arm64Asset, name: "Monica-universal.zip", size: 20 };
  assert.deepEqual(
    listDownloadAssets({ assets: [smallerZip, largerZip] }).map((asset) => asset.name),
    [largerZip.name, smallerZip.name],
  );
});

test("drops stale older-version assets so a release never shows duplicate buttons", () => {
  const stale304 = { ...arm64Asset, name: "Monica-Android-arm64-v8a-1.0.304-26081712-01.APK" };
  const current305 = { ...arm64Asset, name: "Monica-Android-arm64-v8a-1.0.305-26081712-01.APK" };
  const stale304arm = { ...arm32Asset, name: "Monica-Android-armeabi-v7a-1.0.304-26081712-01.APK" };
  const current305arm = { ...arm32Asset, name: "Monica-Android-armeabi-v7a-1.0.305-26081712-01.APK" };

  // Old (1.0.304) + new (1.0.305) for both ABIs used to render 4 buttons;
  // only the newest build of each architecture should remain.
  assert.deepEqual(
    listDownloadAssets({ assets: [stale304, current305, stale304arm, current305arm] }).map((asset) => asset.name),
    [current305.name, current305arm.name],
  );
});

test("dedupes across differing build dates, not just identical suffixes", () => {
  const olderBuild = { ...arm64Asset, name: "Monica-Android-arm64-v8a-1.0.304-26081612-01.APK" };
  const newerBuild = { ...arm64Asset, name: "Monica-Android-arm64-v8a-1.0.305-26081712-01.APK" };

  assert.deepEqual(listDownloadAssets({ assets: [olderBuild, newerBuild] }).map((asset) => asset.name), [
    newerBuild.name,
  ]);
});

test("keeps distinct products that share an architecture", () => {
  const phone = { ...arm64Asset, name: "Monica-Android-arm64-v8a-1.0.305-26081712-01.APK" };
  const wear = { ...arm64Asset, name: "Monica-wear_arm64_V1.1.2.apk", size: 6_900_000 };

  assert.deepEqual(listDownloadAssets({ assets: [phone, wear] }).map((asset) => asset.name), [
    phone.name,
    wear.name,
  ]);
});

test("shows all Wear OS APKs with the universal build first regardless of the browsing device", () => {
  const assets = ["x86", "armeabi-v7a", "x86_64", "arm64-v8a", "universal"].map(abi => ({
    ...arm64Asset,
    name: "Monica-Wear-" + abi + "-1.0.0-build.202612190746.APK",
  }));
  for (const device of [null, "x64", "arm64"]) {
    const downloads = listDownloadAssets({ assets }, device).map(asset => describeDownload(asset.name));
    assert.deepEqual(downloads.map(item => item.label), [
      "Wear OS", "Wear OS ARM64", "Wear OS ARM32", "Wear OS x64", "Wear OS x86",
    ]);
    assert.equal(downloads[0].universal, true);
    assert.ok(downloads.slice(1).every(item => !item.universal));
  }
});
