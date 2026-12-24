<script setup lang="ts">
import type { Brief } from "~/types/models";
const b = defineModel<Brief>({ required: true });
defineProps<{ step: number }>();
const options = (values: string[]) => values.map(value => ({ title: value, value }));
</script>
<template>
  <div class="brief-fields">
    <template v-if="step === 1">
      <UiField label="Название компании или проекта" placeholder="Например, кофейня «Зерно»" v-model="b.company"/>
      <UiField label="Сфера деятельности" placeholder="Например, общепит или частные услуги" v-model="b.industry"/>
      <UiField area label="Расскажите о продукте или услуге" placeholder="Что вы предлагаете клиентам?" v-model="b.description"/>
      <UiField optional label="Сайт или социальные сети (необязательно)" placeholder="https://…" v-model="b.url"/>
    </template>
    <template v-else-if="step === 2">
      <BriefChoice label="Цель рекламы" :options="goalChoices" v-model="b.goal"/>
      <UiField area :optional="b.goal !== 'Другая задача'" label="Расскажите подробнее о задаче" v-model="b.details"/>
    </template>
    <template v-else-if="step === 3">
      <BriefChoice label="География продвижения" :options="options(geoChoices)" v-model="b.geo"/>
      <UiField v-if="b.geo && !['По всей стране', geoChoices[5]].includes(b.geo)" label="Уточните место" placeholder="Город, район или регионы" v-model="b.geoDetails"/>
      <UiField optional area label="Кто ваши клиенты? (необязательно)" placeholder="Например, жители соседних домов. Можно оставить пустым." v-model="b.audience"/>
      <UiField optional area label="Дополнительная информация" v-model="b.audienceExtra"/>
    </template>
    <BriefBudget v-else-if="step === 4" v-model="b.budget"/>
    <template v-else-if="step === 5">
      <BriefChoice label="Когда начать" :options="options(scheduleChoices)" v-model="b.terms"/>
      <UiField v-if="b.terms === 'К определённой дате'" type="date" label="Дата запуска" v-model="b.startDate"/>
      <UiField optional label="Продолжительность кампании" v-model="b.duration"/>
      <UiField optional area label="Пожелания и ограничения" v-model="b.extra"/>
      <UiField optional label="Ссылки на рекламные материалы" v-model="b.materials"/>
    </template>
    <template v-else-if="step === 6">
      <p class="brief-note">Демонстрационный режим. Используйте вымышленные контакты.</p>
      <UiField label="Имя" v-model="b.name"/>
      <UiField optional label="Электронная почта" type="email" placeholder="name@example.org" v-model="b.email"/>
      <UiField optional label="Телефон" type="tel" placeholder="+7 900 000 00 00" pattern="[+0-9 ()-]{7,20}" v-model="b.phone"/>
      <UiField optional label="Telegram" placeholder="@username" pattern="@[A-Za-z0-9_]{5,32}" v-model="b.telegram"/>
      <UiField optional label="Предпочтительный способ связи" v-model="b.preferredContact"/>
    </template>
  </div>
</template>
