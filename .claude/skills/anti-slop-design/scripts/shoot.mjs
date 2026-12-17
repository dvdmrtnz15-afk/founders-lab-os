#!/usr/bin/env node
/**
 * shoot: capture mobile and desktop screenshots of a running page.
 *
 * Usage:
 *   node shoot.mjs <url> [outDir]
 *
 * Writes <outDir>/<slug>-mobile.png (390×844) and <slug>-desktop.png
 * (1440×900), both full page, at device scale 1 so the agent can review them
 * cheaply. Uses Playwright if it is installed; it never installs anything.
 * Set PLAYWRIGHT_CHROMIUM_PATH to point at a specific Chromium binary.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const [url, outDirArg] = process.argv.slice(2);
if (!url) {
  console.error("Usage: node shoot.mjs <url> [outDir]");
  process.exit(2);
}

let parsed;
try {
  parsed = new URL(url);
} catch {
  console.error(`Not a valid URL: ${url}`);
  process.exit(2);
}
if (!["http:", "https:", "file:"].includes(parsed.protocol)) {
  console.error("Only http, https, and file URLs are supported.");
  process.exit(2);
}

async function loadPlaywright() {
  const require = createRequire(path.join(process.cwd(), "noop.js"));
  for (const load of [
    () => require("playwright"),
    () => require("@playwright/test"),
    () => import("playwright"),
  ]) {
    try {
      const mod = await load();
      return mod.chromium ?? mod.default?.chromium;
    } catch {
      // try the next loader
    }
  }
  return null;
}

const chromium = await loadPlaywright();
if (!chromium) {
  console.error(
    "Playwright isn't available here. Ask before adding it as a dev dependency, " +
      "or take screenshots manually at 390px and 1440px wide.",
  );
  process.exit(3);
}

const outDir = path.resolve(outDirArg ?? "screenshots");
fs.mkdirSync(outDir, { recursive: true });
const slug =
  (parsed.hostname + parsed.pathname)
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase() || "page";

const launchOpts = process.env.PLAYWRIGHT_CHROMIUM_PATH
  ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
  : {};
const browser = await chromium.launch(launchOpts);
const shots = [
  { name: "mobile", viewport: { width: 390, height: 844 }, isMobile: true },
  { name: "desktop", viewport: { width: 1440, height: 900 }, isMobile: false },
];

try {
  for (const s of shots) {
    const context = await browser.newContext({
      viewport: s.viewport,
      deviceScaleFactor: 1,
      isMobile: s.isMobile,
      hasTouch: s.isMobile,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle", timeout: 30_000 });
    await page.evaluate(() => document.fonts?.ready);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    const file = path.join(outDir, `${slug}-${s.name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(
      `${s.name}: ${file}${overflow ? "  (warning: horizontal overflow)" : ""}`,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
