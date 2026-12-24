import assert from "node:assert/strict";

// getComputedStyle lists candidates. Chromium also reports which face drew each glyph.
export async function checkTypography(page) {
  const client = await page.context().newCDPSession(page);
  try {
    await client.send("DOM.enable");
    await client.send("CSS.enable");
    await page.evaluate(async () => {
      const sample = document.createElement("div");
      sample.id = "type-probe";
      sample.style.cssText = "position:fixed;left:-10000px;top:0";
      for (const role of ["title", "body"]) {
        for (const [script, text] of Object.entries({
          cyr: "Реклама Ё ІЇЄ ҐЎ ӘҚ ₽",
          lat: "AdFAB Łódź Šñ Çğİß 123",
          el: "Ελληνικά",
        })) {
          const span = document.createElement("span");
          span.id = role + "-" + script;
          span.textContent = text;
          span.style.fontFamily = "var(--" + role + ")";
          sample.append(span);
        }
      }
      document.body.append(sample);
      sample.getBoundingClientRect();
      await document.fonts.ready;
    });
    const { root } = await client.send("DOM.getDocument");
    for (const [selector, expected] of Object.entries({
      ".services h2": "Onest",
      ".directions p": "Inter",
      "#primary-nav a": "Inter",
      "#title-lat": "Onest",
      "#title-cyr": "Onest",
      "#title-el": "Inter",
      "#body-lat": "Inter",
      "#body-cyr": "Inter",
      "#body-el": "Inter",
    })) {
      const { nodeId } = await client.send("DOM.querySelector", {
        nodeId: root.nodeId,
        selector,
      });
      const { fonts } = await client.send("CSS.getPlatformFontsForNode", {
        nodeId,
      });
      assert(
        fonts.length &&
          fonts.every((f) => f.isCustomFont && f.familyName === expected),
        selector + " " + JSON.stringify(fonts),
      );
    }
    const style = await page.locator(".services h2").evaluate((el) => {
      const s = getComputedStyle(el);
      return [
        s.fontWeight,
        parseFloat(s.lineHeight) / parseFloat(s.fontSize),
        parseFloat(s.letterSpacing) / parseFloat(s.fontSize),
      ];
    });
    assert.equal(style[0], "500");
    assert.equal(style[1], 1);
    assert(Math.abs(style[2] + 0.06) < 0.0001);
  } finally {
    await page.evaluate(() => document.querySelector("#type-probe")?.remove());
    await client.detach();
  }
}
