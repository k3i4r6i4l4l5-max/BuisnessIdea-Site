<script setup lang="ts">
const model = defineModel<number | string>({ required: true });
const discuss = computed({ get: () => model.value === "Обсудить", set: (value) => { model.value = value ? "Обсудить" : 25000; } });
const number = computed(() => Number(model.value) || 0);
const amount = computed({
  get: () => discuss.value ? "" : number.value ? new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(number.value) : "",
  set: (value: string) => { model.value = value.replace(/[^\d,.]/g, "").replace(",", "."); }
});
</script>
<template>
  <div class="budget-selector">
    <label class="budget-amount"><input aria-label="Бюджет, рублей" v-model="amount" inputmode="decimal" :disabled="discuss" placeholder="25 000" :required="!discuss" /> ₽</label>
    <input class="budget-range" type="range" aria-label="Выбрать бюджет" min="0" max="250000" step="1000" :value="Math.min(number, 250000)" :disabled="discuss" @input="model = Number(($event.target as HTMLInputElement).value)" />
    <div class="budget-presets"><button v-for="value in budgetPresets" :key="value" type="button" :class="{ selected: number === value }" @click="model = value">{{ money(value) }}</button></div>
    <UCheckbox v-model="discuss" label="Хочу обсудить бюджет со специалистом"/>
    <p>Бюджет включает работу специалистов и расходы на размещение рекламы.</p>
  </div>
</template>
