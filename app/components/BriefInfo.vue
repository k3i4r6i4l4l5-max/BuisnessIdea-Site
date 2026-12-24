<script setup lang="ts">
import type { Brief } from "~/types/models";
defineProps<{ data: Brief }>();
const labels: Partial<Record<keyof Brief, string>> = {
  company: "Проект",
  industry: "Сфера",
  description: "Бизнес",
  url: "Сайт или соцсети",
  goal: "Задача",
  details: "Подробности",
  budget: "Бюджет",
  geo: "География",
  terms: "Сроки",
  extra: "Требования",
  name: "Клиент",
  direction: "Направление",
  geoDetails: "Место",
  audience: "Аудитория",
  audienceExtra: "Дополнительно об аудитории",
  startDate: "Дата запуска",
  duration: "Продолжительность",
  materials: "Материалы",
  email: "Email",
  phone: "Телефон",
  telegram: "Telegram",
  preferredContact: "Предпочтительный способ связи",
  contact: "Контакт",
};
</script>
<template>
  <dl>
    <template v-for="(label, key) in labels"
      ><dt>{{ label }}</dt>
      <dd>
        {{ key === "budget" ? money(data.budget) : data[key] || "—" }}
      </dd></template
    >
  </dl>
</template>

