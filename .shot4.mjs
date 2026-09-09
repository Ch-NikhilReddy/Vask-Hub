import { chromium } from "file:///C:/Users/nikhi/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs";

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto("http://localhost:5173/showcase", { waitUntil: "networkidle" });
await page.waitForTimeout(400);

// Trigger reveals
for (let y = 0; y < 6000; y += 500) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(150);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(200);

await page.screenshot({ path: "shot-final-hero.png" });
await page.screenshot({ path: "shot-final-full.png", fullPage: true });

console.log("done");
await browser.close();
