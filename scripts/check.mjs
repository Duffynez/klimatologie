// Všechny povinné kontroly najednou:  pnpm check
// Vypíše jen výsledek každé kontroly a u chyby její podstatnou část. Celé výpisy
// uloží do outputs/check/. Stejné kontroly spouští workflow na GitHubu.

import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const logs = join(root, "outputs/check");
mkdirSync(logs, { recursive: true });

// Z výpisu testů vybere názvy neúspěšných testů, místo a začátek chyby.
function failedTests(output) {
  const blocks = output.split(/^(?=not ok )/m).slice(1).map((block) => {
    const [title, ...lines] = block.split("\n");
    const end = lines.findIndex((line) => /^ {2}(code|stack|expected):/.test(line));
    return [title, ...lines.slice(0, end < 0 ? 15 : end).filter((line) => line.trim() && !/^ {2}(---|duration_ms|type|failureType)/.test(line)).slice(0, 15)]
      .map((line) => line.slice(0, 240)).join("\n");
  });
  return blocks.length ? blocks.join("\n") : output.split("\n").slice(-30).join("\n");
}

const tail = (output) => output.split("\n").slice(-40).join("\n");

function run(name, script, summary = tail) {
  return new Promise((done) => {
    const started = Date.now();
    let output = "";
    const child = spawn("pnpm", ["run", script], { cwd: root, shell: process.platform === "win32" });
    child.stdout.on("data", (data) => { output += data; });
    child.stderr.on("data", (data) => { output += data; });
    child.on("error", (error) => { output += error.message; done(false); });
    child.on("close", (code) => {
      const log = join("outputs/check", script.replace(":", "-") + ".log");
      writeFileSync(join(root, log), output);
      const seconds = Math.round((Date.now() - started) / 1000);
      console.log((code === 0 ? "✓ " : "✗ ") + name + " (" + seconds + " s)" + (code === 0 ? "" : ", celý výpis: " + log + "\n" + summary(output)));
      done(code === 0);
    });
  });
}

const results = await Promise.all([
  run("lint", "lint"),
  run("typy", "typecheck"),
  run("zdroje", "audit:sources"),
  (async () => await run("sestavení", "build") && await run("testy", "test:built", failedTests))(),
]);
if (results.includes(false)) process.exit(1);
console.log("Všechny kontroly prošly.");
