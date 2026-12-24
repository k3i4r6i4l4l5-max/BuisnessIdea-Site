export default defineNuxtConfig({
  compatibilityDate: "2025-08-01",
  ssr: false,
  devtools: { enabled: false },
  modules: ["@pinia/nuxt", "@nuxt/ui"],
  router: { options: { hashMode: true } },
  nitro: { preset: "github_pages" },
  app: {
    head: {
      htmlAttrs: { lang: "ru" },
      title: "AdFAB — Фабрика индивидуальных рекламных решений",
    },
  },
  ui: { fonts: false, colorMode: false },
  icon: { provider: "none", clientBundle: { scan: true } },
  css: [
    "~/assets/styles/theme.css",
    "~/assets/styles/main.scss",
    "~/assets/styles/_marketing.scss",
    "~/assets/styles/_application.scss",
    "~/assets/styles/motion.scss",
  ],
});

