import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("dist/client/index.html", root), "utf8");

test("the stored theme is applied before the page content", () => {
  const script = html.match(/<body[^>]*>\s*<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script?.includes("klimatologie.vzhled"), "The theme script must be the first element of body");
  assert.ok(script.includes("not all"));
  assert.doesNotThrow(() => new Function(script));
});

test("the theme script works outside the bundle", () => {
  const script = html.match(/<body[^>]*>\s*<script>([\s\S]*?)<\/script>/)[1];
  const applied = (stored) => {
    class CSSMediaRule { constructor(text) { this.media = { mediaText: text }; } }
    const dark = new CSSMediaRule("screen and (prefers-color-scheme: dark)");
    const narrow = new CSSMediaRule("(max-width: 700px)");
    const metas = ["light", "dark"].map((own) => ({ dataset: {}, media: `(prefers-color-scheme: ${own})` }));
    const document = { styleSheets: [{ cssRules: [dark, narrow] }], querySelectorAll: () => metas };
    new Function("document", "localStorage", "CSSMediaRule", script)(document, { getItem: () => stored }, CSSMediaRule);
    assert.equal(narrow.media.mediaText, "(max-width: 700px)");
    return [dark.media.mediaText, ...metas.map((meta) => meta.media)];
  };
  assert.deepEqual(applied(null), ["screen and (prefers-color-scheme: dark)", "(prefers-color-scheme: light)", "(prefers-color-scheme: dark)"]);
  assert.deepEqual(applied("dark"), ["screen", "not all", "all"]);
  assert.deepEqual(applied("light"), ["not all", "all", "not all"]);
});

test("the footer offers three choices", () => {
  const footer = html.slice(html.indexOf('<footer class="site-footer"'));
  assert.deepEqual([...footer.matchAll(/name="vzhled"[^>]*value="([a-z]+)"/g)].map((match) => match[1]), ["system", "light", "dark"]);
});
