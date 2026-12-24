<script setup lang="ts">
import {
  LayoutDashboard,
  Files,
  ClipboardList,
  Package,
  Layers,
  Users,
  UserRound,
  ArrowLeftRight,
  LogOut,
} from "lucide-vue-next";
const { staff, compact } = defineProps<{
  staff?: boolean;
  compact?: boolean;
}>();
defineEmits(["navigate"]);
const s = useAgency(),
  route = useRoute();
const base = staff ? "/workspace" : "/cabinet";
const links = staff
  ? ["", "requests", "orders", "services", "clients"]
  : ["", "requests", "proposals", "orders", "profile"];
const icons: Record<string, typeof LayoutDashboard> = {
  "": LayoutDashboard,
  requests: Files,
  proposals: ClipboardList,
  orders: Package,
  services: Layers,
  clients: Users,
  profile: UserRound,
};
const active = computed(() => route.path.split("/")[2] || "");
</script>
<template>
  <div class="side">
    <Logo />
    <small>{{ staff ? "Специалист" : "Клиент" }} · Демо</small>
    <nav aria-label="Разделы">
      <NuxtLink
        v-for="k in links"
        :key="k"
        :to="base + (k ? '/' + k : '')"
        :aria-label="sections[k]"
        :title="sections[k]"
        :class="{
          current:
            active === k ||
            (staff && active === 'proposals' && k === 'requests'),
        }"
        @click="$emit('navigate')"
        ><component :is="icons[k]" /><span>{{ sections[k] }}</span></NuxtLink
      >
    </nav>
    <div class="side-end">
      <NuxtLink
        :to="staff ? '/cabinet' : '/workspace'"
        :aria-label="staff ? 'Стать клиентом' : 'Стать специалистом'"
        :title="staff ? 'Стать клиентом' : 'Стать специалистом'"
        @click="$emit('navigate')"
        ><ArrowLeftRight /><span>{{
          staff ? "Стать клиентом" : "Стать специалистом"
        }}</span></NuxtLink
      >
      <NuxtLink
        to="/auth/login"
        aria-label="Сменить профиль"
        title="Сменить профиль"
        @click="$emit('navigate')"
        ><LogOut /><span>Сменить профиль</span></NuxtLink
      >
      <UiDialog
        v-if="!compact"
        title="Сбросить демоданные"
        message="Все локальные изменения, включая черновики, будут удалены."
        @confirm="s.reset()"
      />
    </div>
  </div>
</template>
