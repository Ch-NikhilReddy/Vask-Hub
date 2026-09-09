import { chromium } from "file:///C:/Users/nikhi/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs";

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

await page.goto("http://localhost:5173/showcase", { waitUntil: "networkidle" });
await page.waitForTimeout(500);

// Scroll down to trigger all Reveal animations
for (let y = 0; y < 6000; y += 400) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(200);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);

await page.screenshot({ path: "shot-full-final.png", fullPage: true });
// Hero crop
await page.screenshot({ path: "shot-hero-final.png" });
// Scroll to websites section
await page.evaluate(() => document.getElementById("web")?.scrollIntoView());
await page.waitForTimeout(300);
await page.screenshot({ path: "shot-web-section.png" });
// Scroll to marketing
await page.evaluate(() => document.getElementById("marketing")?.scrollIntoView());
await page.waitForTimeout(300);
await page.screenshot({ path: "shot-marketing-section.png" });
// Scroll to schools
await page.evaluate(() => document.getElementById("schools")?.scrollIntoView());
await page.waitForTimeout(300);
await page.screenshot({ path: "shot-schools-section.png" });
// Scroll to docs
await page.evaluate(() => document.getElementById("docs")?.scrollIntoView());
await page.waitForTimeout(300);
await page.screenshot({ path: "shot-docs-section.png" });

console.log("done");
await browser.close();
