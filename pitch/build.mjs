import { build } from "esbuild";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";
import qr from "qrcode";
import { images, links } from "./config.ts";
const read = (path) => readFileSync(path, "utf8");
const data = (path, type) =>
  "data:" + type + ";base64," + readFileSync(path).toString("base64");
async function component(path, bindings) {
  const template = read("app/components/" + path + ".vue")
    .split("<template>")[1]
    .split("</template>")[0];
  return renderToString(
    createSSRApp({
      template,
      setup: () => bindings,
      components: {
        NuxtLink: {
          render() {
            return h("div", this.$slots.default());
          },
        },
      },
    }),
  );
}
const onDark = data("app/assets/brand/on-dark.png", "image/png");
const onLight = data("app/assets/brand/on-light.png", "image/png");
const assets = {
  logo: await component("Logo", { logo: onDark }),
  lightLogo: await component("Logo", { logo: onLight }),
  art: await component("marketing/Voice", { onDark, onLight }),
  shots: images.map(([, path]) => data("pitch/" + path, "image/jpeg")),
  qr: links.verifiedMvp
    ? await qr.toDataURL(links.verifiedMvp, { width: 360 })
    : "",
};
const js = await build({
  entryPoints: ["pitch/main.ts"],
  write: false,
  bundle: true,
  minify: true,
  format: "iife",
  define: { ASSETS: JSON.stringify(assets) },
});
let fonts = "";
for (const family of ["onest", "inter"])
  for (const script of ["latin", "cyrillic"]) {
    const path =
      "node_modules/@fontsource-variable/" +
      family +
      "/files/" +
      family +
      "-" +
      script +
      "-wght-normal.woff2";
    fonts +=
      '@font-face{font-family:"' +
      family +
      ' Variable";font-weight:100 900;src:url(' +
      data(path, "font/woff2") +
      ");" +
      (script === "cyrillic" ? "unicode-range:U+0400-052F,U+20BD;" : "") +
      "}";
  }
const tokens = read("app/assets/styles/theme.css").match(
  /:root\s*\{[^}]+\}/,
)[0];
const html = read("pitch/index.html")
  .replace(
    "/* bundle:styles */",
    () =>
      fonts +
      tokens +
      read("node_modules/reveal.js/dist/reveal.css") +
      read("pitch/style.css"),
  )
  .replace("/* bundle:script */", () =>
    js.outputFiles[0].text.replaceAll("</script", "<\\/script"),
  );
mkdirSync("public/pitch", { recursive: true });
writeFileSync("public/pitch/index.html", html);

