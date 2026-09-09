const { chromium } = require("playwright-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const errors = [];

  // --- A. Reduced motion ---
  {
    const ctx = await browser.newContext({
      viewport: { width: 1360, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push("reduce PAGEERROR: " + e.message));
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(1200);
    const r = await page.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const cards = [...document.querySelectorAll(".cyl-card")];
      const cs = getComputedStyle(cyl);
      const c0s = getComputedStyle(cards[0]);
      return {
        cylDisplay: cs.display,
        cylHeight: cs.height,
        cardPosition: c0s.position,
        cardTransform: c0s.transform,
        cardOpacity: c0s.opacity,
        cardWidth: c0s.width,
        cardMarginBottom: c0s.marginBottom,
        cardCount: cards.length,
        allVisible: cards.every((c) => parseFloat(getComputedStyle(c).opacity) >= 0.99),
      };
    });
    console.log("REDUCED MOTION:", JSON.stringify(r, null, 2));
    await ctx.close();
  }

  // --- B. Mobile ---
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push("mobile PAGEERROR: " + e.message));
    await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(4000);
    const m = await page.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const cylRect = cyl.getBoundingClientRect();
      const cards = [...document.querySelectorAll(".cyl-card")];
      const active = document.querySelector(".cyl-card--active");
      const aR = active?.getBoundingClientRect();
      return {
        horizOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        cylInViewport: cylRect.left >= 0 && cylRect.right <= window.innerWidth,
        activeTitle: active?.querySelector("h3")?.textContent,
        activeW: Math.round(aR?.width || 0),
        activeCenterDX: Math.round((aR?.left + aR?.width / 2) - (cylRect.left + cylRect.width / 2)),
        cardCount: cards.length,
      };
    });
    console.log("MOBILE:", JSON.stringify(m, null, 2));
    await ctx.close();
  }

  console.log("ERRORS:", errors.length ? errors.join("\n") : "none");
  await browser.close();
})().catch((e) => { console.error("SMOKE FAILED:", e); process.exit(1); });