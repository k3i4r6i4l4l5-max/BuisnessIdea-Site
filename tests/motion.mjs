import assert from "node:assert/strict";
export async function checkMotion(page, base) {
  const go = async (path) => {
    await page.goto(base + "#/" + path);
    await page.waitForLoadState("networkidle");
  };
  const css = (selector, key) =>
    page
      .locator(selector)
      .first()
      .evaluate((el, k) => getComputedStyle(el)[k], key);
  await page.setViewportSize({ width: 1366, height: 850 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await go("");
  const times = await page.locator(".hero h1 b").evaluateAll((nodes) =>
    nodes.map((el) => {
      const s = getComputedStyle(el);
      return parseFloat(s.animationDelay) + parseFloat(s.animationDuration);
    }),
  );
  assert.equal(times.length, 3);
  assert(times.every((t, i) => t > 0 && t <= 0.8 && (!i || t > times[i - 1])));
  for (const selector of [".hero p", ".hero .row", ".voice .layer-3"]) {
    const duration = parseFloat(await css(selector, "animationDuration"));
    assert(duration > 0 && duration <= 0.9);
  }
  const button = page.locator(".hero .af-btn");
  const settleButton = () =>
    button.evaluate(async (el) => {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      await Promise.all(el.getAnimations().map((a) => a.finished));
    });
  await button.hover();
  await settleButton();
  assert.match(await css(".hero .af-btn", "transform"), /-1.5/);
  await page.mouse.down();
  await settleButton();
  assert.match(await css(".hero .af-btn", "transform"), /0\.97/);
  assert.equal(await css(".hero .af-btn", "boxShadow"), "none");
  await page.mouse.move(0, 0);
  await page.mouse.up();
  await page.locator("#process").scrollIntoViewIfNeeded();
  await page.waitForTimeout(750);
  await page.locator(".process article").last().scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => document.querySelectorAll(".process .af-reveal").length === 6,
  );
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector(".process article:last-child"))
        .getPropertyValue("--extent")
        .trim() === "1",
  );
  await page.screenshot({ path: ".preview-adfab-process.png" });
  await page.locator(".af-faq").scrollIntoViewIfNeeded();
  const question = page.locator(".af-question").first();
  await question.press("Enter");
  await page.waitForTimeout(300);
  assert.equal(await question.getAttribute("aria-expanded"), "true");
  await page.screenshot({ path: ".preview-adfab-faq.png" });
  await question.press("Enter");
  await page.waitForTimeout(290);
  assert.equal(await question.getAttribute("aria-expanded"), "false");
  await page.setViewportSize({ width: 390, height: 844 });
  await go("services");
  const menu = page.locator(".mobile");
  await menu.press("Enter");
  await page.locator("header nav").waitFor();
  await page.waitForTimeout(240);
  assert(
    await page.evaluate(() => document.activeElement.matches("header nav a")),
  );
  await page.screenshot({ path: ".preview-adfab-menu.png" });
  await page.keyboard.press("Escape");
  await page.locator("header nav").waitFor({ state: "hidden" });
  const tile = page.locator(".tile-button").first();
  await tile.click();
  const modal = page.getByRole("dialog");
  await modal.getByText(/₽/).waitFor();
  await modal.evaluate(async (el) =>
    Promise.all(el.getAnimations().map((a) => a.finished)),
  );
  assert((await modal.boundingBox()).width <= 358);
  assert(
    await modal.evaluate(
      (el) =>
        el.contains(document.activeElement) &&
        getComputedStyle(document.body).overflow === "hidden",
    ),
  );
  await page.keyboard.press("Escape");
  await page.waitForFunction(() =>
    document.activeElement?.matches(".tile-button"),
  );
  await go("request");
  const title = page.getByLabel("Название компании");
  await title.waitFor();
  await page.locator(".brief").evaluate(async (el) => {
    await Promise.all(
      el.getAnimations({ subtree: true }).map((a) => a.finished),
    );
  });
  // Compare document coordinates because Playwright scrolls to the submit button.
  const fieldPosition = () =>
    page
      .getByLabel("Сфера деятельности")
      .evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  const before = await fieldPosition();
  await page.getByText("Далее", { exact: true }).click();
  await page.locator(".checked-field [data-slot=error]").first().waitFor();
  assert.equal(await fieldPosition(), before);
  assert(await title.evaluate((el) => el === document.activeElement));
  await title.fill("Проект");
  await page.keyboard.press("Tab");
  assert.equal(await title.inputValue(), "Проект");
  await page.waitForTimeout(220);
  await page.screenshot({ path: ".preview-adfab-fields.png" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await go("");
  assert.equal(await css(".hero h1 b", "animationName"), "none");
  assert.equal(await css(".hero .af-btn", "transitionDuration"), "0s");
  assert.equal(await css(".examples article", "opacity"), "1");
  await question.click();
  await page.locator(".af-answer").first().waitFor();
  assert.equal(await css(".af-answer", "animationName"), "none");
  await go("design-system");
  await page.getByText("Открыть панель", { exact: true }).click();
  await page.getByText("Всплывающая панель", { exact: true }).waitFor();
  assert.equal(await css(".af-dropdown", "animationName"), "none");
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "no-preference" });
}
