const { chromium } = require("playwright-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const URL = "http://localhost:5173/";

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const errors = [];
  const results = {};

  const grab = (doc) =>
    doc.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const cylinder = document.querySelector(".cyl-cylinder");
      const cylR = cyl.getBoundingClientRect();
      const cylCenterX = cylR.left + cylR.width / 2;
      const cards = [...document.querySelectorAll(".cyl-card")];
      const active = document.querySelector(".cyl-card--active");
      const activeR = active?.getBoundingClientRect();
      // Front-most card = largest projected (3D-rendered) width.
      const frontIdx = cards.reduce(
        (best, c, i) => {
          const r = c.getBoundingClientRect();
          return r.width > best.width ? { i, width: r.width } : best;
        },
        { i: -1, width: -1 }
      ).i;
      return {
        cylinderTransform: getComputedStyle(cylinder).transform,
        cards: cards.map((c) => {
          const r = c.getBoundingClientRect();
          return {
            w: Math.round(r.width),
            h: Math.round(r.height),
            cx: Math.round(r.left + r.width / 2 - cylCenterX),
            op: parseFloat(getComputedStyle(c).opacity).toFixed(2),
            blur: getComputedStyle(c).filter,
            cls: c.className,
          };
        }),
        activeIdx: active ? [...cards].indexOf(active) : -1,
        activeTitle: active?.querySelector("h3")?.textContent || null,
        frontIdx,
        horizOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
      };
    });

  const segmentInfo = (page) =>
    page.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const r = cyl.getBoundingClientRect();
      const vh = window.innerHeight;
      const trigTop = r.top + window.scrollY;
      const trigBottom = trigTop + r.height;
      const start = trigTop - vh; // "top bottom"
      const end = trigBottom; // "bottom top"
      const n = document.querySelectorAll(".cyl-card").length;
      const totalRot = 360 * (n - 1);
      const step = 360 / n;
      const scrollSpan = end - start;
      return { pxPerDeg: scrollSpan / totalRot, step, n };
    });

  // 1. Desktop — settled at top of section
  {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    page.on("pageerror", (e) => errors.push("DESKTOP PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(1600);
    results.desktopSettled = await grab(page);
    await page.screenshot({ path: "verify-desktop-settle.png" });
    await page.close();
  }

  // 2. Desktop — scroll DOWN a full card step → next card should snap center
  {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    page.on("pageerror", (e) => errors.push("DESKTOP-DOWN PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(1200);
    const seg = await segmentInfo(page);
    const down = Math.round(seg.step * seg.pxPerDeg);
    await page.evaluate((d) => window.scrollBy(0, d), down);
    await sleep(2600);
    results.desktopScrolledDown = await grab(page);
    results.segDown = { down };
    await page.screenshot({ path: "verify-desktop-down.png" });
    await page.close();
  }

  // 3. Desktop — scroll UP (reverse direction)
  {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    page.on("pageerror", (e) => errors.push("DESKTOP-UP PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(1200);
    await page.evaluate(() => window.scrollBy(0, 300));
    await sleep(2200);
    await page.evaluate(() => window.scrollBy(0, -500));
    await sleep(2200);
    results.desktopScrolledUp = await grab(page);
    await page.screenshot({ path: "verify-desktop-up.png" });
    await page.close();
  }

  // 4. Mobile — settled + overflow + after scroll
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push("MOBILE PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(1600);
    results.mobileSettled = await grab(page);
    await page.screenshot({ path: "verify-mobile-settle.png" });
    await page.mouse.wheel(0, 240);
    await sleep(2400);
    results.mobileScrolled = await grab(page);
    await page.screenshot({ path: "verify-mobile-scrolled.png" });
    await ctx.close();
  }

  // 5. Reduced motion — plain stacked layout, all content visible
  {
    const ctx = await browser.newContext({
      viewport: { width: 1360, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push("REDUCE PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(1200);
    results.reduced = await page.evaluate(() => {
      const cyl = document.querySelector(".cyl");
      const cards = [...document.querySelectorAll(".cyl-card")];
      const cs = getComputedStyle(cyl);
      const c0s = getComputedStyle(cards[0]);
      return {
        cylPosition: cs.position,
        cylHeight: cs.height,
        cardPosition: c0s.position,
        cardOpacity: c0s.opacity,
        allVisible: cards.every((c) => parseFloat(getComputedStyle(c).opacity) >= 0.99),
      };
    });
    await page.screenshot({ path: "verify-reduced.png" });
    await ctx.close();
  }

  // 6. Fast scroll — no errors, cards still render centered
  {
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    page.on("pageerror", (e) => errors.push("FAST PAGEERROR: " + e.message));
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
    await sleep(800);
    await page.evaluate(() => {
      for (let i = 0; i < 14; i++) window.scrollBy(0, 140);
    });
    await sleep(1400);
    results.fastScroll = await grab(page);
    await page.screenshot({ path: "verify-fast.png" });
    await page.close();
  }

  console.log("===== RESULTS =====");
  console.log(JSON.stringify(results, null, 2));
  console.log("===== ERRORS =====");
  console.log(errors.length ? errors.join("\n") : "none");
  await browser.close();
})().catch((e) => { console.error("VERIFY FAILED:", e); process.exit(1); });