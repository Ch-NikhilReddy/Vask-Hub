const { chromium } = require("playwright-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });

  // Desktop — card 0 at 0° rotation (no projection skew)
  {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    const sectionY = await page.evaluate(() => {
      const sec = document.getElementById("services");
      return sec.getBoundingClientRect().top + window.scrollY;
    });
    await page.evaluate((y) => window.scrollTo(0, y - 80), sectionY);
    await sleep(5000);
    await page.screenshot({ path: "desktop-card0.png" });
    const info = await page.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const cylRect = cyl.getBoundingClientRect();
      const cylCenter = cylRect.left + cylRect.width / 2;
      const active = document.querySelector(".cyl-card--active");
      const aRect = active?.getBoundingClientRect();
      const cylCyl = document.querySelector(".cyl-cylinder");
      return {
        cylCenterX: Math.round(cylCenter),
        activeTitle: active?.querySelector("h3")?.textContent,
        activeLeft: Math.round(aRect?.left),
        activeW: Math.round(aRect?.width),
        activeCenterX: Math.round(aRect?.left + aRect?.width / 2),
        activeDX: Math.round((aRect?.left + aRect?.width / 2) - cylCenter),
        cylTransform: cylCyl?.style.transform,
      };
    });
    console.log("CARD0:", JSON.stringify(info, null, 2));
    await page.close();
  }

  // Mobile — card 0 at 0° rotation
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    const sectionY = await page.evaluate(() => {
      const sec = document.getElementById("services");
      return sec.getBoundingClientRect().top + window.scrollY;
    });
    await page.evaluate((y) => window.scrollTo(0, y - 80), sectionY);
    await sleep(5000);
    await page.screenshot({ path: "mobile-card0.png" });
    const info = await page.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const cylRect = cyl.getBoundingClientRect();
      const cylCenter = cylRect.left + cylRect.width / 2;
      const active = document.querySelector(".cyl-card--active");
      const aRect = active?.getBoundingClientRect();
      return {
        cylCenterX: Math.round(cylCenter),
        activeTitle: active?.querySelector("h3")?.textContent,
        activeCenterX: Math.round(aRect?.left + aRect?.width / 2),
        activeDX: Math.round((aRect?.left + aRect?.width / 2) - cylCenter),
        cylTransform: document.querySelector(".cyl-cylinder")?.style.transform,
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
      };
    });
    console.log("MOBILE CARD0:", JSON.stringify(info, null, 2));
    await page.close();
  }

  await browser.close();
})().catch((e) => { console.error("SHOT FAILED:", e); process.exit(1); });