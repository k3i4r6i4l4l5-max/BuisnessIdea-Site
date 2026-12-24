<script setup lang="ts">
import { PanelLeft, Menu, ChevronRight, ChevronDown } from "lucide-vue-next";
const { staff } = defineProps<{ staff?: boolean }>();
const s = useAgency(),
  route = useRoute(),
  compact = ref(false),
  open = ref(false);
const base = staff ? "/workspace" : "/cabinet";
const user = computed(() => (staff ? "Специалист" : s.client.name));
const part = computed(() => route.path.split("/")[2]);
const parent = computed(() =>
  part.value === "proposals" && staff ? "requests" : part.value,
);
watch(
  () => route.fullPath,
  () => (open.value = false),
);
</script>
<template>
  <div class="desk" :class="{ compact }">
    <aside><DeskNav :staff="staff" :compact="compact" /></aside>
    <div class="stage">
      <header class="topbar">
        <button
          class="collapse-nav"
          aria-label="Свернуть или раскрыть меню"
          :aria-expanded="!compact"
          @click="compact = !compact"
        >
          <PanelLeft />
        </button>
        <USlideover
          v-model:open="open"
          side="left"
          title="Навигация"
          description="Разделы AdFAB"
        >
          <button class="drawer-trigger" aria-label="Меню"><Menu /></button>
          <template #body
            ><DeskNav :staff="staff" @navigate="open = false" /></template
        ></USlideover>
        <div class="crumb">
          <NuxtLink :to="base">{{
            staff ? "Рабочая область" : "Личный кабинет"
          }}</NuxtLink>
          <template v-if="parent"
            ><ChevronRight /><NuxtLink :to="base + '/' + parent">{{
              sections[parent]
            }}</NuxtLink></template
          >
        </div>
        <UDropdownMenu
          :items="[
            {
              label: 'Сменить профиль',
              to: '/auth/login',
              icon: 'i-lucide-user-round',
            },
            { label: 'На главную', to: '/', icon: 'i-lucide-house' },
          ]"
        >
          <button class="person" :aria-label="'Меню профиля · ' + user">
            <span>{{ user.slice(0, 1).toUpperCase() }}</span><strong>{{
              user
            }}</strong
            ><ChevronDown />
          </button>
        </UDropdownMenu>
      </header>
      <main><slot /></main>
    </div>
  </div>
</template>
