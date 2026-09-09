const { chromium } = require("playwright-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });

  // Mobile with long settle
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "center" }));
    await sleep(7000);
    await page.screenshot({ path: "mobile-settle2.png" });
    const info = await page.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const cylRect = cyl.getBoundingClientRect();
      const cylCyl = document.querySelector(".cyl-cylinder");
      const active = document.querySelector(".cyl-card--active");
      const aRect = active?.getBoundingClientRect();
      const containerRect = cyl.closest(".container")?.getBoundingClientRect();
      return {
        containerLeft: Math.round(containerRect?.left),
        containerWidth: Math.round(containerRect?.width),
        cylLeft: Math.round(cylRect.left),
        cylWidth: Math.round(cylRect.width),
        cylRight: Math.round(cylRect.right),
        cylCenterX: Math.round(cylRect.left + cylRect.width / 2),
        viewportCenter: Math.round(window.innerWidth / 2),
        cylTransform: cylCyl?.style.transform.slice(0, 80),
        activeTitle: active?.querySelector("h3")?.textContent,
        activeLeft: Math.round(aRect?.left),
        activeW: Math.round(aRect?.width),
        activeCenterX: Math.round(aRect?.left + aRect?.width / 2),
        activeDX: Math.round((aRect?.left + aRect?.width / 2) - (cylRect.left + cylRect.width / 2)),
      };
    });
    console.log("MOBILE LAYOUT:", JSON.stringify(info, null, 2));
    await page.close();
  }

  // Desktop with longer settle
  {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(7000);
    await page.screenshot({ path: "desktop-settle2.png" });
    const info = await page.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const cylRect = cyl.getBoundingClientRect();
      const cylCyl = document.querySelector(".cyl-cylinder");
      const active = document.querySelector(".cyl-card--active");
      const aRect = active?.getBoundingClientRect();
      const containerRect = cyl.closest(".container")?.getBoundingClientRect();
      return {
        containerLeft: Math.round(containerRect?.left),
        containerWidth: Math.round(containerRect?.width),
        cylLeft: Math.round(cylRect.left),
        cylWidth: Math.round(cylRect.width),
        cylCenterX: Math.round(cylRect.left + cylRect.width / 2),
        viewportCenter: Math.round(window.innerWidth / 2),
        cylTransform: cylCyl?.style.transform.slice(0, 80),
        activeTitle: active?.querySelector("h3")?.textContent,
        activeCenterX: Math.round(aRect?.left + aRect?.width / 2),
        activeDX: Math.round((aRect?.left + aRect?.width / 2) - (cylRect.left + cylRect.width / 2)),
        activeW: Math.round(aRect?.width),
      };
    });
    console.log("DESKTOP LAYOUT:", JSON.stringify(info, null, 2));
    await page.close();
  }

  await browser.close();
})().catch((e) => { console.error("SHOT FAILED:", e); process.exit(1); });