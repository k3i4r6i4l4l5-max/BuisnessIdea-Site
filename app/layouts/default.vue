<script setup lang="ts">
import { Menu, UserRound, X } from "lucide-vue-next";
const open = ref(false);
const menuButton = ref<HTMLButtonElement>();
const route = useRoute();
const navigation = ref<HTMLElement>();
async function toggleMenu(e: MouseEvent) {
  open.value = !open.value;
  if (open.value && e.detail === 0) {
    await nextTick();
    navigation.value?.querySelector("a")?.focus();
  }
}
function dismiss() {
  if (open.value) {
    open.value = false;
    menuButton.value?.focus();
  }
}
const links = [
  ["/", "Главная"],
  ["/services", "Услуги"],
  ["/#process", "Как мы работаем"],
  ["/about", "О компании"],
  ["/#faq", "FAQ"],
];
watch(
  () => useRouter().currentRoute.value.fullPath,
  () => (open.value = false),
);
</script>
<template>
  <div class="wrap">
    <CursorRingBackground />
    <header
      @keydown.esc="dismiss"
      @focusout="
        (e) => {
          if (
            e.relatedTarget &&
            !(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)
          )
            open = false;
        }
      "
    >
      <Logo />
      <nav
        ref="navigation"
        id="primary-nav"
        :class="{ open }"
        @click="open = false"
      >
        <NuxtLink
          v-for="[url, name] in links"
          :class="{ current: route.path + route.hash === url }"
          :to="url"
          >{{ name }}</NuxtLink
        >
      </nav>
      <UButton to="/request" class="header-order">Заказать рекламу</UButton><UButton to="/auth/login" class="account" variant="outline"
        ><UserRound />Личный кабинет</UButton
      ><button
        ref="menuButton"
        aria-controls="primary-nav"
        class="mobile"
        aria-label="Меню"
        :aria-expanded="open"
        @click="toggleMenu"
      >
        <X v-if="open" /><Menu v-else />
      </button>
    </header>
    <main><slot /></main>
    <footer>
      <div><Logo /><span>Фабрика индивидуальных рекламных решений</span></div>
      <nav>
        <NuxtLink v-for="[url, name] in links" :to="url">{{ name }}</NuxtLink>
        <NuxtLink to="/design-system">Дизайн-система</NuxtLink>
        <NuxtLink to="/auth/login">Личный кабинет</NuxtLink>
      </nav>
    </footer>
  </div>
</template>


