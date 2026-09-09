const { chromium } = require("playwright-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
  await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "start" }));
  await sleep(1500);
  const info = await page.evaluate(() => {
    const cyl = document.querySelector(".cyl");
    const cylinder = document.querySelector(".cyl-cylinder");
    const cards = [...document.querySelectorAll(".cyl-card")];
    const c = cards[0];
    const cr = c.getBoundingClientRect();
    const cc = getComputedStyle(c);
    const cylR = cyl.getBoundingClientRect();
    return {
      cylRect: { left: Math.round(cylR.left), right: Math.round(cylR.right), width: Math.round(cylR.width) },
      containerCenter: Math.round(cylR.left + cylR.width / 2),
      vwMid: window.innerWidth / 2,
      card0Rect: { left: Math.round(cr.left), right: Math.round(cr.right), width: Math.round(cr.width) },
      card0Center: Math.round(cr.left + cr.width / 2),
      card0Transform: cc.transform,
      card0TransformOrigin: cc.transformOrigin,
      card0Position: cc.position,
      card0Left: cc.left,
      card0Top: cc.top,
      card0Width: cc.width,
      cylinderTransform: getComputedStyle(cylinder).transform,
      cylPerspective: getComputedStyle(cyl).perspective,
      cylOverflow: getComputedStyle(cyl).overflow,
    };
  });
  console.log(JSON.stringify(info, null, 2));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });