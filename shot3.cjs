const { chromium } = require("playwright-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });

  // Desktop: check scroll position + alignment at multiple wait times
  const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
  await page.goto("http://localhost:5199/", { waitUntil: "networkidle" });

  // Try scrollTo with a specific Y position instead of scrollIntoView
  // First, find the section's natural position
  const sectionY = await page.evaluate(() => {
    const sec = document.getElementById("services");
    return sec.getBoundingClientRect().top + window.scrollY;
  });
  console.log("Section natural Y offset:", sectionY);

  // Scroll so section top aligns with viewport top + 60px header clearance
  await page.evaluate((y) => window.scrollTo(0, y - 80), sectionY);
  await sleep(5000);
  const s = await page.evaluate(() => {
    const cyl = document.querySelector(".cyl-cylinder");
    const scrollY = window.scrollY;
    const sectionTop = document.getElementById("services").getBoundingClientRect().top;
    return {
      scrollY: Math.round(scrollY),
      sectionTop: Math.round(sectionTop),
      cylTransform: cyl?.style.transform,
    };
  });
  console.log("AFTER scrollTo:", JSON.stringify(s));

  // Now try scrollIntoView({ block: "center" })
  await page.evaluate(() => document.getElementById("services").scrollIntoView({ block: "center" }));
  await sleep(5000);
  const s2 = await page.evaluate(() => {
    const cyl = document.querySelector(".cyl-cylinder");
    const scrollY = window.scrollY;
    const sectionRect = document.getElementById("services").getBoundingClientRect();
    return {
      scrollY: Math.round(scrollY),
      sectionTop: Math.round(sectionRect.top),
      sectionHeight: Math.round(sectionRect.height),
      cylTransform: cyl?.style.transform,
    };
  });
  console.log("AFTER scrollIntoView center:", JSON.stringify(s2));

  await page.screenshot({ path: "desktop-center.png" });
  await page.close();
  await browser.close();
})().catch((e) => { console.error("DIAG:", e); process.exit(1); });