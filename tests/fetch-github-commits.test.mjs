import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fetchCommitSnapshot, fetchOrganizationProfile, resolveRepos, writeSnapshot } from "../scripts/fetch-github-commits.mjs";

const now = new Date("2026-11-01T12:00:00Z");
const commit = (sha, date = "2026-11-01T10:00:00Z", message = sha, login = "alice") => ({
  sha, author: { login }, commit: { author: { name: login, date }, committer: { name: login, date }, message },
});
const response = data => ({ ok: true, json: async () => data });

test("defaults to ten repositories and preserves explicit overrides", () => {
  const repos = resolveRepos({});
  assert.equal(repos.length, 10);
  assert.ok(repos.includes("Monica-Pass/MonicaDocs"));
  assert.deepEqual(resolveRepos({ GITHUB_COMMITS_REPO_OWNER: "x", GITHUB_COMMITS_REPO_NAME: "y" }), ["x/y"]);
  assert.deepEqual(resolveRepos({ GITHUB_COMMITS_REPOS: "a/b, c/d", GITHUB_COMMITS_REPO_NAME: "ignored" }), ["a/b", "c/d"]);
});

test("paginates, aggregates shared commits once and retains each project's recent commits", async () => {
  const requests = [];
  const firstPage = [commit("shared"), commit("automation", undefined, "chore: update github commit data", "github-actions[bot]"), ...Array.from({ length: 98 }, (_, i) => commit(`a${i}`, "2026-10-31T10:00:00Z"))];
  const fetcher = async url => {
    requests.push(url);
    if (url.includes("/a/one/")) return response(url.includes("page=2") ? [commit("newest", "2026-11-01T11:00:00Z")] : firstPage);
    return response([commit("shared"), commit("b", "2026-10-30T10:00:00Z")]);
  };
  const data = await fetchCommitSnapshot({ repos: ["a/one", "a/two"], now, fetcher });
  assert.equal(requests.length, 3);
  assert.equal(data.activity.at(-1).count, 2);
  assert.equal(data.activity.at(-2).count, 98);
  assert.equal(data.latest.filter(item => item.repo === "a/one").length, 10);
  assert.equal(data.latest.filter(item => item.sha === "shared").length, 2);
  assert.equal(data.latest[0].sha, "newest");
  assert.ok(!data.latest.some(item => item.sha === "automation"));
});

test("filters every github-actions[bot] commit regardless of its message", async () => {
  const botEmail = "41898282+github-actions[bot]@users.noreply.github.com";
  const history = [
    commit("bot-login", "2026-11-01T09:00:00Z", "docs: refresh README badges", "github-actions[bot]"),
    {
      sha: "bot-email",
      author: null,
      commit: {
        author: { name: "GitHub", email: botEmail, date: "2026-11-01T08:00:00Z" },
        committer: { name: "GitHub", email: botEmail, date: "2026-11-01T08:00:00Z" },
        message: "release: rebuild site",
      },
    },
    commit("human", "2026-11-01T07:00:00Z", "docs: mention github-actions[bot]", "alice"),
  ];
  const data = await fetchCommitSnapshot({ repos: ["a/one"], now, fetcher: async () => response(history) });

  assert.deepEqual(data.latest.map(item => item.sha), ["human"]);
  assert.equal(data.activity.at(-1).count, 1);
  assert.equal(data.years.find(year => year.year === 2026).total, 1);
});

test("failed fetch leaves existing snapshot intact and unchanged data retains its timestamp", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "monica-commits-"));
  const file = path.join(dir, "snapshot.json");
  try {
    const snapshot = await fetchCommitSnapshot({ repos: ["a/one"], now, fetcher: async () => response([commit("ok")]) });
    assert.equal(writeSnapshot(snapshot, file), true);
    const original = fs.readFileSync(file, "utf8");
    assert.equal(writeSnapshot({ ...snapshot, generatedAt: "2026-11-01T13:00:00Z" }, file), false);
    assert.equal(fs.readFileSync(file, "utf8"), original);
    await assert.rejects(async () => {
      const result = await fetchCommitSnapshot({ repos: ["a/one", "a/two"], now, fetcher: async url => url.includes("/a/one/") ? response([]) : { ok: false, status: 403, statusText: "Forbidden", text: async () => "denied" } });
      writeSnapshot(result, file);
    }, /403 Forbidden/);
    assert.equal(fs.readFileSync(file, "utf8"), original);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("builds full calendar years from the whole default-branch history", async () => {
  const now = new Date("2026-01-02T12:00:00Z");
  const history = [
    commit("jan", "2026-01-02T08:00:00Z"),
    commit("dec", "2025-12-31T20:00:00Z"),
    commit("summer", "2025-06-15T08:00:00Z"),
  ];
  let requestedUrl = "";
  const data = await fetchCommitSnapshot({
    repos: ["a/one"],
    now,
    fetcher: async url => { requestedUrl = String(url); return response(history); },
  });

  assert.deepEqual(data.years.map(year => year.year), [2025, 2026]);
  assert.equal(data.years[0].activity.length, 365);
  assert.equal(data.years[1].activity.length, 365);
  assert.equal(data.years[0].activity.find(day => day.date === "2025-06-15").count, 1);
  assert.equal(data.years[0].total, 2);
  assert.equal(data.years[1].total, 1);
  assert.equal(data.activity.length, 365);
  assert.equal(data.activity.find(day => day.date === "2025-06-15").count, 1);
  assert.equal(data.activity.at(-1).date, "2026-01-02");
  assert.equal(new URL(requestedUrl).searchParams.has("since"), false);
});

test("normalizes the GitHub organization profile used by the wall header", async () => {
  const organization = await fetchOrganizationProfile("Monica-Pass", {
    fetcher: async () => response({
      login: "Monica-Pass",
      name: "Monica Pass",
      avatar_url: "https://example.test/avatar.png",
      description: "这里是Monica Pass的组织",
      html_url: "https://github.com/Monica-Pass",
      followers: 30,
      public_repos: 11,
    }),
  });
  assert.deepEqual(organization, {
    login: "Monica-Pass",
    name: "Monica Pass",
    avatarUrl: "https://example.test/avatar.png",
    description: "这里是Monica Pass的组织",
    url: "https://github.com/Monica-Pass",
    followers: 30,
    publicRepos: 11,
  });
  assert.equal(await fetchOrganizationProfile("not-an-org", { fetcher: async () => ({ ok: false, status: 404, statusText: "Not Found", text: async () => "missing" }) }), null);
});
