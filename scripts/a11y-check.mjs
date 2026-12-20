// Accessibility check of the built site with axe-core + the local Chrome.
// Usage: node scripts/a11y-check.mjs [dist]
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import puppeteer from "puppeteer-core";
import { AxePuppeteer } from "@axe-core/puppeteer";

const dist = resolve(process.argv[2] || "dist");
const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium-browser",
  "/usr/bin/chromium",
];
const executablePath = candidates.find((p) => p && existsSync(p));
if (!executablePath) {
  console.error("no Chrome/Chromium found; set CHROME_PATH");
  process.exit(2);
}

function pages(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...pages(p));
    else if (name === "index.html" || name === "404.html") out.push(p);
  }
  return out;
}

const browser = await puppeteer.launch({ executablePath, args: ["--no-sandbox"] });
let failures = 0;
let scanned = 0;
try {
  const targets = pages(dist);
  for (const file of targets) {
    const page = await browser.newPage();
    await page.goto("file:///" + file.replaceAll("\\", "/"), { waitUntil: "load" });
    const results = await new AxePuppeteer(page).withTags(["wcag2a", "wcag2aa"]).analyze();
    scanned += 1;
    const v = results.violations;
    if (v.length) {
      failures += v.length;
      console.log(`\n${file.replace(dist, "dist")}: ${v.length} violation(s)`);
      for (const x of v) {
        console.log(`  [${x.impact}] ${x.id}: ${x.help} (${x.nodes.length} node(s))`);
        for (const n of x.nodes.slice(0, 3)) console.log(`     ${n.target.join(" ")}`);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(`\naxe: ${scanned} page(s) scanned, ${failures} violation(s)`);
process.exit(failures ? 1 : 0);
