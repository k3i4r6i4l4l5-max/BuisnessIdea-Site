import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { previewServer } from "../pitch/preview.mjs";
const dir = ".preview-pitch";
await mkdir(dir, { recursive: true });
const server = previewServer().listen(0, "127.0.0.1");
const browser = await chromium.launch({
  channel: process.env.BROWSER || "chrome",
});
const errors = [];
function watch(p) {
  p.setDefaultTimeout(5000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
}
try {
  const p = await browser.newPage({ offline: true, reducedMotion: "reduce" });
  watch(p);
  p.on("request", (req) => {
    if (/^https?:/.test(req.url())) errors.push(req.url());
  });
  await p.goto(pathToFileURL("public/pitch/index.html").href);
  await p.waitForSelector(".present");
  await p.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [1280, 720],
    [1366, 768],
    [1920, 1080],
    [2560, 1440],
  ]) {
    await p.setViewportSize({ width, height });
    await p.keyboard.press("Home");
    await p.waitForTimeout(300);
    for (let i = 1; i <= 8; i++) {
      await p.waitForSelector(".s" + i + ".present");
      await p.waitForTimeout(80);
      const issues = await p.evaluate(() => {
        const rect = (x) => x.getBoundingClientRect();
        const slide = document.querySelector("section.present");
        const nav = rect(document.querySelector("nav"));
        return [...slide.querySelectorAll("article *:not(svg *)")]
          .filter((el) => {
            const r = rect(el);
            return (
              r.width &&
              (r.left < -1 ||
                r.right > innerWidth + 1 ||
                r.bottom > nav.top + 1 ||
                r.top < -1)
            );
          })
          .map((el) => el.tagName + "." + el.className);
      });
      assert.deepEqual(
        issues,
        [],
        width + " slide " + i + " " + issues.join(","),
      );
      await p.screenshot({ path: dir + "/" + width + "-" + i + ".png" });
      if (i !== 8) await p.keyboard.press("ArrowRight");
    }
    console.log(width, height, "OK");
  }
  await p.pdf({
    path: dir + "/AdFAB.pdf",
    preferCSSPageSize: true,
    printBackground: true,
  });
  await p.keyboard.press("m");
  await p.waitForSelector("dialog[open]");
  await p.keyboard.press("ArrowRight");
  assert.equal(await p.locator("dialog span").textContent(), "Бриф");
  await p.keyboard.press("Escape");
  await p.close();
  const live = await browser.newPage({
    viewport: { width: 1366, height: 768 },
  });
  watch(live);
  const url = "http://127.0.0.1:" + server.address().port + "/adfab/";
  await live.goto(url + "pitch/#/2");
  await live.waitForSelector(".s2.present");
  await live.click('[data-shot="3"]');
  const demo = live.waitForEvent("popup");
  await live.click(".s2 .action");
  const app = await demo;
  watch(app);
  await app.waitForSelector("main");
  assert.ok(
    (await app.locator("body").innerText()).includes("Заказать рекламу"),
  );
  await app.close();
  await live.bringToFront();
  await live.waitForSelector(".s2.present");
  await live.click("#full");
  await live.waitForFunction(() => !!document.fullscreenElement);
  await live.keyboard.press("f");
  await live.waitForFunction(() => !document.fullscreenElement);
  const popup = live.waitForEvent("popup");
  await live.keyboard.press("s");
  const speaker = await popup;
  watch(speaker);
  assert.equal(await speaker.locator("output").innerText(), "3:00");
  await speaker.locator("button").nth(2).click();
  assert.equal(await speaker.locator("output").innerText(), "0:30");
  await speaker.keyboard.press("ArrowRight");
  await live.waitForSelector(".s3.present");
  await speaker.close();
  await live.keyboard.press("o");
  await live.waitForSelector(".overviewing");
  await live.waitForTimeout(500);
  await live.screenshot({ path: dir + "/overview.png" });
  await live.mouse.click(852, 250);
  await live.waitForSelector(".overviewing", { state: "detached" });
  await live.waitForTimeout(500);
  await live.click("#next");
  await live.waitForSelector(".s4.present");
  for (const key of ["ArrowRight", "ArrowLeft"]) {
    await live.keyboard.press(key);
    await live.waitForSelector(".s5.present");
    assert.ok(
      await live
        .locator(".s5 .axis i")
        .first()
        .evaluate((el) => el.getBoundingClientRect().width < 100),
    );
    await live.waitForTimeout(1000);
    assert.equal(await live.locator(".big strong").innerText(), "18");
    const metrics = live.locator(".metrics b").first();
    await live.click('[data-mode="1"]');
    await live.click('[data-plan="0"]');
    assert.equal((await metrics.innerText()).replace(/\s/g, ""), "−305000₽");
    await live.click('[data-mode="2"]');
    await live.click('[data-plan="2"]');
    assert.equal((await metrics.innerText()).replace(/\s/g, ""), "600000₽");
    await live.click('[data-mode="0"]');
    assert.equal((await metrics.innerText()).replace(/\s/g, ""), "+231500₽");
    await live.click('[data-plan="1"]');
    await live.keyboard.press("ArrowRight");
  }
  assert.deepEqual(errors, []);
  console.log(
    "Offline, app, fullscreen, notes, overview, navigation, motion OK",
  );
} finally {
  await browser.close();
  server.close();
}
