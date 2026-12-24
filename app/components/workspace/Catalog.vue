<script setup lang="ts">
import type { Service } from "~/types/models";
const s = useAgency(),
  services = s.db.services;
const item = ref<Service>();
function edit(v?: Service) {
  item.value = v
    ? { ...v }
    : { id: uid(), name: "", description: "", price: 0 };
  window.scrollTo(0, 0);
}
function save() {
  if (!item.value) return;
  const i = services.findIndex((x) => x.id === item.value!.id);
  services.splice(i < 0 ? services.length : i, 1, item.value);
  item.value = undefined;
  s.notice = "Каталог обновлён";
}
</script>
<template>
  <p>
    Ориентировочные цены для новых позиций в смете. Публичные направления и
    сохранённые сметы останутся прежними.
  </p>
  <UiButton v-if="!item" @click="edit()">Добавить услугу</UiButton>
  <form v-else @submit.prevent="save">
    <UiField label="Услуга" v-model="item.name" /><UiField
      label="Описание"
      area
      v-model="item.description"
    /><UiField
      type="number"
      label="Цена, ₽"
      min="0.01"
      step="0.01"
      v-model="item.price"
    />
    <div class="row">
      <UiButton type="submit">Сохранить</UiButton
      ><UButton variant="ghost" type="button" @click="item = undefined"
        >Отмена</UButton
      >
    </div>
  </form>
  <p v-if="!services.length">Каталог пуст</p>
  <div class="line" v-for="(v, i) in services" :key="v.id">
    <div>
      <strong>{{ v.name }} · {{ money(v.price) }}</strong>
      <p>{{ v.description }}</p>
    </div>
    <div class="row">
      <UButton variant="ghost" @click="edit(v)">Изменить</UButton
      ><UiDialog
        title="Удалить"
        :message="'Удалить услугу «' + v.name + '»?'"
        @confirm="
          services.splice(i, 1);
          item = undefined;
        "
      />
    </div>
  </div>
</template>
