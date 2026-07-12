import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://localhost:3000";
const OUT = new URL("../.e2e-shots", import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  ["chooser", "/"],
  ["a-home", "/a"],
  ["a-shop", "/a/shop"],
  ["a-group-fridges", "/a/shop/refrigerators"],
  ["a-product", "/a/product/649l-side-by-side-refrigerator-smart-inverter-compressor"],
  ["a-services", "/a/services"],
  ["a-laundry", "/a/laundry"],
  ["a-about", "/a/about"],
  ["a-contact", "/a/contact"],
  ["b-home", "/b"],
  ["b-shop", "/b/shop"],
  ["b-group-fridges", "/b/shop/refrigerators"],
  ["b-product", "/b/product/649l-side-by-side-refrigerator-smart-inverter-compressor"],
  ["b-services", "/b/services"],
  ["b-laundry", "/b/laundry"],
  ["b-about", "/b/about"],
  ["b-contact", "/b/contact"],
];

const failures = [];
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

async function screenshotAll(width, height, tag) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  for (const [name, path] of PAGES) {
    const res = await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 45000 });
    if (!res || res.status() !== 200) failures.push(`${path} -> HTTP ${res?.status()}`);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/${name}-${tag}.png`, fullPage: true });
  }
  if (errors.length) failures.push(`console errors @${tag}: ${errors.slice(0, 5).join(" | ")}`);
  await ctx.close();
  console.log(`✓ screenshots @${tag} done`);
}

await screenshotAll(390, 844, "390");
await screenshotAll(1440, 900, "1440");

// --- cart -> checkout E2E on both designs ---
async function checkoutE2E(designBase, tag) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const productUrl = `${BASE}${designBase}/product/649l-side-by-side-refrigerator-smart-inverter-compressor`;
  await page.goto(productUrl, { waitUntil: "networkidle" });

  // WhatsApp link check on product page
  const waHref = await page.getAttribute('a[href*="wa.me"]', "href");
  if (!waHref || !waHref.includes("wa.me/211926605084") || !waHref.includes("text="))
    failures.push(`${tag}: product WhatsApp link wrong: ${waHref}`);

  await page.click('button:has-text("Add to cart")');
  await page.waitForSelector('text=Added to cart');

  await page.goto(`${BASE}${designBase}/cart`, { waitUntil: "networkidle" });
  const subtotalVisible = await page.isVisible("text=Order summary");
  if (!subtotalVisible) failures.push(`${tag}: cart summary missing`);
  const orderWa = await page.getAttribute('a[href*="wa.me"]:has-text("Order via WhatsApp")', "href");
  if (!orderWa || !decodeURIComponent(orderWa).includes("place this order"))
    failures.push(`${tag}: cart WhatsApp order link wrong`);
  await page.screenshot({ path: `${OUT}/e2e-${tag}-cart.png`, fullPage: true });

  await page.click('a:has-text("Checkout with card")');
  await page.waitForURL(`**${designBase}/checkout`);
  await page.fill('input[autocomplete="name"]', "Test Customer");
  await page.fill('input[autocomplete="tel"]', "+211 900 000 000");
  await page.fill('input[autocomplete="street-address"]', "Hai Malakal, Juba — blue gate");
  await page.click('button:has-text("Continue to payment")');
  await page.waitForSelector('input[autocomplete="cc-number"]');
  await page.fill('input[autocomplete="cc-name"]', "Test Customer");
  await page.fill('input[autocomplete="cc-number"]', "4242 4242 4242 4242");
  await page.fill('input[autocomplete="cc-exp"]', "12/28");
  await page.fill('input[autocomplete="cc-csc"]', "123");
  await page.click('button:has-text("Pay ")');
  await page.waitForSelector("text=Order confirmed", { timeout: 15000 });
  const orderId = await page.textContent("p.font-display");
  if (!orderId || !orderId.trim().startsWith("AG-")) failures.push(`${tag}: order id missing (${orderId})`);
  await page.screenshot({ path: `${OUT}/e2e-${tag}-confirmed.png`, fullPage: true });

  // cart should be empty now
  await page.goto(`${BASE}${designBase}/cart`, { waitUntil: "networkidle" });
  if (!(await page.isVisible("text=Your cart is empty"))) failures.push(`${tag}: cart not cleared after order`);
  console.log(`✓ checkout E2E ${tag} passed (order ${orderId?.trim()})`);
  await ctx.close();
}

await checkoutE2E("/a", "designA");
await checkoutE2E("/b", "designB");

// price-on-request product: add-to-cart must be absent, WhatsApp enquiry present
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/a/product/hp-pavilion-15`, { waitUntil: "networkidle" });
  if (await page.isVisible('button:has-text("Add to cart")'))
    failures.push("price-on-request product shows Add to cart");
  if (!(await page.isVisible('a:has-text("Enquire on WhatsApp")')))
    failures.push("price-on-request product missing WhatsApp enquiry");
  console.log("✓ price-on-request behaviour ok");
  await ctx.close();
}

await browser.close();

if (failures.length) {
  console.error("\nFAILURES:");
  for (const f of failures) console.error(" ✗ " + f);
  process.exit(1);
}
console.log("\nALL CHECKS PASSED");
