const { chromium } = require("playwright-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });

  // Desktop settled
  {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(4500);
    await page.screenshot({ path: "desktop-settle.png" });
    await page.close();
  }

  // Desktop mid-rotation
  {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(4500);
    await page.evaluate(() => window.scrollBy(0, 160));
    await sleep(800);
    await page.screenshot({ path: "desktop-rotate.png" });
    await page.close();
  }

  // Mobile settled
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(4500);
    await page.screenshot({ path: "mobile-settle.png" });
    await page.close();
  }

  await browser.close();
})().catch((e) => { console.error("SHOT FAILED:", e); process.exit(1); });