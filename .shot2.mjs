import { chromium } from "file:///C:/Users/nikhi/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs";

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto("http://localhost:5173/showcase", { waitUntil: "networkidle" });
await page.waitForTimeout(500);

// Scroll down slowly to trigger all IntersectionObservers
for (let y = 0; y < 4000; y += 400) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(200);
}
// Scroll to bottom then back to top
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(400);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);

await page.screenshot({ path: "shot-full-scrolled.png", fullPage: true });
console.log("done");
await browser.close();
