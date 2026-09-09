import { chromium } from "file:///C:/Users/nikhi/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs";

const url = "http://localhost:5173/showcase";
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(900);

// Full-page desktop shot
await page.screenshot({ path: "shot-showcase-full.png", fullPage: true });
// Above-the-fold hero shot
await page.screenshot({ path: "shot-hero.png" });

// Mobile shot
const mp = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mp.goto(url, { waitUntil: "networkidle" });
await mp.waitForTimeout(900);
await mp.screenshot({ path: "shot-mobile.png", fullPage: true });
await mp.close();

console.log("CONSOLE_ERRORS:", JSON.stringify(errors));
await browser.close();
