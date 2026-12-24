<script setup lang="ts">
import type { AdvertisingRequest, Order } from "~/types/models";
const { r, o } = defineProps<{ r: AdvertisingRequest; o: Order }>();
const s = useAgency(),
  note = ref("");
const active = computed(
  () => s.db.staff && !["Завершён", "Отменён"].includes(o.status),
);
const transitions: Record<Order["status"], Order["status"][]> = {
  "Ожидает начала работ": ["В работе", "Отменён"],
  "В работе": ["На проверке", "Отменён"],
  "На проверке": ["В работе", "Завершён", "Отменён"],
  Завершён: [],
  Отменён: [],
};
function change(status: Order["status"]) {
  if (!active.value || !transitions[o.status].includes(status)) return;
  o.status = status;
  s.log(r, o);
  if (!active.value) {
    r.status = "Закрыта";
    s.log(r);
  }
}
</script>
<template>
  <h3>Этапы работ</h3>
  <UProgress
    class="mt-4"
    :model-value="o.stages.filter((stage) => stage.done).length"
    :max="o.stages.length"
    aria-label="Прогресс заказа"
  />
  <UCheckbox
    class="my-4"
    v-for="stage in o.stages"
    v-model="stage.done"
    :disabled="!active || o.status !== 'В работе'"
    :label="stage.name"
  />
  <div v-if="active" class="row">
    <UiButton v-if="o.status !== 'В работе'" @click="change('В работе')">{{
      o.status === "На проверке" ? "Вернуть в работу" : "Начать работы"
    }}</UiButton>
    <UiButton
      v-else
      :disabled="!o.stages.every((x) => x.done)"
      @click="change('На проверке')"
      >Передать на проверку</UiButton
    >
    <UiButton v-if="o.status === 'На проверке'" @click="change('Завершён')"
      >Завершить заказ</UiButton
    >
    <UiDialog
      title="Отменить заказ"
      message="Заявка будет закрыта. Возобновить работы будет нельзя."
      @confirm="change('Отменён')"
    />
  </div>
  <h3>Комментарии специалиста</h3>
  <p v-if="!o.comments.length">Комментариев пока нет</p>
  <p v-for="v in o.comments">{{ v }}</p>
  <form
    v-if="active"
    @submit.prevent="
      o.comments.push(dateRu(Date.now()) + ' · ' + note);
      note = '';
    "
  >
    <UiField area label="Комментарий" v-model="note" /><UiButton
      type="submit"
      :disabled="!note"
      >Добавить комментарий</UiButton
    >
  </form>
</template>
