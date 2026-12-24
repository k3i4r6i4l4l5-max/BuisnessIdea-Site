<script setup lang="ts">
import { ru } from "@nuxt/ui/locale";
import { persist } from "~/services/repository";
useHead({ link: [{ rel: "icon", href: useRuntimeConfig().app.baseURL + "favicon.png" }] });
const s = useAgency();
watch(
  () => s.db,
  (db) => {
    try {
      persist(db);
    } catch {
      s.notice = "Не удалось сохранить данные браузера";
    }
  },
  { deep: true, immediate: true },
);
let timer: ReturnType<typeof setTimeout>;
watch(
  () => s.notice,
  () => {
    clearTimeout(timer);
    timer = setTimeout(() => (s.notice = ""), 3500);
  },
);
</script>
<template>
  <UApp :locale="ru"
    ><div :class="{ site: $route.path !== '/design-system' }">
      <NuxtLayout
        ><NuxtPage
          :page-key="(route) => route.fullPath.split('#')[0]!" /></NuxtLayout
      ><UiNotice :text="s.notice" /></div
  ></UApp>
</template>

