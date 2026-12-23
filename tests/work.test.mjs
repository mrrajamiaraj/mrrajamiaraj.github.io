import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = readdirSync(join(root, "work"), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]));
const read = (path) => readFileSync(path, "utf8");
const home = read(join(root, "index.html"));

test("every case study is linked from the home page and the sitemap", () => {
  assert.equal(pages.length, 5);
  const sitemap = read(join(root, "sitemap.xml"));
  for (const page of pages) {
    assert.ok(home.includes(`href="work/${page}/"`), `${page} has no card`);
    assert.ok(sitemap.includes(`https://mrrajamiaraj.github.io/work/${page}/`), `${page} is not in the sitemap`);
  }
});

test("local files named in the pages exist", () => {
  const missing = [];
  for (const page of pages) {
    const folder = join(root, "work", page);
    const html = read(join(folder, "index.html")).replace(/<script[\s\S]*?<\/script>/g, (tag) => tag.slice(0, tag.indexOf(">") + 1));
    for (const [, link] of html.matchAll(/\s(?:src|href|poster)="([^"]+)"/g)) {
      if (/^(?:https?:|data:|#|mailto:)/.test(link)) continue;
      const target = normalize(join(folder, link.split("#")[0]));
      if (!existsSync(target)) missing.push(`${page}: ${link}`);
    }
    for (const file of walk(folder).filter((path) => extname(path) === ".js")) {
      for (const [path] of read(file).matchAll(/assets\/[\w./-]+\.(?:jpg|webp|png|svg|mp4|webm)/g)) {
        if (!existsSync(join(folder, path))) missing.push(`${page}: ${path}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test("nothing private or unfinished is published", () => {
  // Private apps keep no public address here, and drafts never ship.
  const blocked = [/\w+\.vercel\.app/i, /to confirm ·/i, /class="draft"/, /not yet applied/i, /status: "planned"/];
  for (const file of walk(join(root, "work")).filter((path) => [".html", ".js", ".css"].includes(extname(path)))) {
    const text = read(file);
    for (const pattern of blocked) assert.doesNotMatch(text, pattern, file);
  }
  const names = walk(join(root, "work")).map((path) => path.split("/").at(-1));
  assert.ok(!names.includes("desktop.ini") && !names.includes("README.md"));
});

test("files stay small enough to load", () => {
  for (const file of walk(join(root, "work"))) {
    const limit = extname(file) === ".mp4" ? 25 : 1.5;
    assert.ok(statSync(file).size < limit * 1024 * 1024, `${file} is over ${limit} MB`);
  }
});
