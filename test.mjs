import { checkTypography } from "./tests/typography.mjs";
import { checkMotion } from "./tests/motion.mjs";
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    if (!path.startsWith("/adfab/")) throw Error();
    const file = path.slice(7) || "index.html";
    const bytes = await readFile(".output/public/" + file);
    res.setHeader(
      "Content-Type",
      {
        js: "text/javascript",
        css: "text/css",
        html: "text/html",
        png: "image/png",
        webp: "image/webp",
        woff2: "font/woff2",
      }[file.split(".").pop()] || "application/octet-stream",
    );
    res.end(bytes);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0, "127.0.0.1");
let browser;
try {
  browser = await chromium.launch({ channel: process.env.BROWSER || "chrome" });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 940 },
  });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("response", (r) => {
    if (r.status() >= 400) console.log(r.url());
  });
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      errors.push(m.text());
      console.log(m.text());
    }
  });
  const click = (t) => page.getByText(t, { exact: true }).first().click();
  const fill = (t, v) => page.getByLabel(t).first().fill(v);
  const see = (t) => page.getByText(t, { exact: false }).first().waitFor();
  const base = "http://127.0.0.1:" + server.address().port + "/adfab/";
  await page.goto(base + "#/design-system");
  await see("Дизайн-система");
  const toggle = page.getByRole("switch");
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-checked"), "false");
  await page.getByRole("combobox").click();
  await page.getByRole("option", { name: "Дизайн" }).click();
  await click("Открыть диалог");
  await click("Подтвердить");
  await see("Изменения сохранены");
  await page.getByRole("slider").press("ArrowRight");
  await see("66 %");
  await page.goto(base + "#/");

  await see("Обсудить проект");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(900);
  await checkTypography(page);
  await page.screenshot({ path: ".preview-adfab.png" });
  await click("Обсудить проект");
  await fill("Название", "Тестовый проект");
  await fill("Сфера", "Книги");
  await fill("Описание", "Книжный магазин");
  await page.reload();
  await see("О бизнесе");
  await click("Далее");
  await click("Увеличение продаж");
  await click("Далее");
  await fill("Бюджет", "19000");
  await fill("География", "Москва");
  await fill("сроки", "Месяц");
  await click("Далее");
  await fill("Имя", "Олег");
  await fill("Email", "demo@example.org");
  await click("Отправить заявку");
  await click("Открыть заявку");
  await click("Стать специалистом");
  await click("Заявки");
  await fill("Поиск", "Тестовый");
  await page.getByRole("link", { name: /Тестовый/ }).click();
  await click("Взять в работу");
  await click("Сформировать предложение");
  await fill("Описание решения", "Реклама книг");
  await page.getByRole("combobox", { name: "Добавить из каталога" }).click();
  await page.getByRole("option", { name: /Контекстная реклама/ }).click();
  await fill("Количество", "2");
  await fill("Размещение рекламы", "1000");
  await fill("Обоснование", "Поиск книг");
  await fill("Сроки", "Месяц");
  await see(/Итого 25.000/);
  assert.equal(
    await page
      .locator(".bar i")
      .last()
      .evaluate((el) => el.style.transform),
    "scaleX(0.96)",
  );
  await click("+ Своя позиция");
  await page
    .locator(".positions .panel")
    .last()
    .getByRole("button", { name: "Удалить" })
    .click();
  await page.waitForFunction(
    () => document.querySelectorAll(".positions .panel").length === 1,
  );
  await click("Сохранить черновик");
  await page.reload();
  await see(/Превышение на 6.000/);
  await click("Отправить предложение");
  await fill("Причина", "Дополнительная кампания");
  await click("Подтверждаю превышение");
  await click("Отправить предложение");
  await see("Открыть предложение");
  await click("Стать клиентом");
  await click("Предложения");
  await page
    .getByRole("heading", { name: "Предложения", exact: true })
    .waitFor();
  await page.getByRole("link", { name: /Тестовый/ }).click();
  await fill("Что нужно", "Изменить срок");
  await click("Отправить на доработку");
  await click("Стать специалистом");
  await page
    .getByRole("link", { name: /Тестовый/ })
    .first()
    .click();
  await click("Изменить предложение");
  await fill("Сроки", "Два месяца");
  await click("Подтверждаю превышение");
  await click("Отправить предложение");
  await see("Открыть предложение");
  await click("Каталог услуг");
  await click("Удалить");
  await click("Подтвердить");
  await click("Стать клиентом");
  await click("Предложения");
  await page
    .getByRole("heading", { name: "Предложения", exact: true })
    .waitFor();
  await page.getByRole("link", { name: /Тестовый/ }).click();
  await see("Два месяца");
  await see("Контекстная реклама");
  await click("Принять предложение");
  await see("Ожидает начала работ");
  const url = page.url();
  assert(url.includes("/adfab/#/cabinet/orders/"));
  await page.reload();
  await see("Тестовый проект");
  await see(/Итого 25.000/);
  await click("Стать специалистом");
  await click("Заказы");
  await page.getByRole("heading", { name: "Заказы", exact: true }).waitFor();
  await page.getByRole("link", { name: /Тестовый/ }).click();
  await click("Начать работы");
  await fill("Комментарий", "Готовим отчёт");
  await click("Добавить комментарий");
  for (const box of await page.getByRole("checkbox").all()) await box.check();
  await click("Передать на проверку");
  await click("Завершить заказ");
  await click("Стать клиентом");
  await click("Заказы");
  await page.getByRole("heading", { name: "Заказы", exact: true }).waitFor();
  await page.getByRole("link", { name: /Тестовый/ }).click();
  await see("Завершён");
  await see("Готовим отчёт");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + "#/");
  await see("Обсудить проект");
  await page.waitForTimeout(900);
  await page.screenshot({ path: ".preview-adfab-mobile.png" });
  await page.locator(".hero .action-link").click();
  await page.waitForTimeout(600);
  assert(await page.evaluate(() => window.scrollY > 100));
  for (const path of [
    "design-system",
    "services",
    "about",
    "auth/login",
    "cabinet",
    "cabinet/profile",
    "workspace/clients",
    "workspace/services",
    "workspace/requests",
    "workspace/orders",
    "request",
  ]) {
    await page.goto(base + "#/" + path);
    await page.waitForTimeout(180);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    );
  }
  await page.goto(base + "#/cabinet/proposals");
  await page.getByRole("link", { name: /Студия дизайна/ }).click();
  await click("Отклонить предложение");
  await click("Подтвердить");
  await see("Отклонено");
  const menu = async (label) => {
    await page.locator(".drawer-trigger").click();
    await page.getByRole("dialog").getByText(label, { exact: true }).click();
  };
  await menu("Сменить профиль");
  await click("Создать локальный профиль");
  await fill("Имя", "Пример");
  await fill("Компания", "Демо");
  await fill("Email", "demo@example.org");
  await click("Создать профиль");
  await see("Изменений пока нет");
  await menu("Сбросить демоданные");
  await click("Подтвердить");
  await see("Вход в AdFAB");
  await click("Клиент");
  await menu("Заказы");
  await see("Интернет-магазин");
  assert.equal(await page.getByText(/Тестовый/).count(), 0);
  await checkMotion(page, base);
  assert.deepEqual(errors, []);
  console.log("OK", url);
} finally {
  await browser?.close();
  server.close();
}
