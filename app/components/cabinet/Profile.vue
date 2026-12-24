<script setup lang="ts">
const { create } = defineProps<{ create?: boolean }>();
const s = useAgency();
const user = reactive(
  create ? { id: uid(), company: "", name: "", contact: "" } : { ...s.client },
);
function save() {
  Object.assign(user, { prefill: true });
  if (create) {
    s.db.clients.push(user);
    s.db.current = user.id;
    navigateTo("/cabinet");
  } else Object.assign(s.client, user);
  s.notice = "Профиль сохранён";
}
</script>
<template>
  <form @submit.prevent="save">
    <h3>{{ create ? "Новый демопрофиль" : "Данные клиента" }}</h3>
    <p>
      Указывайте только вымышленные данные. Изменения профиля не влияют на
      отправленные заявки.
    </p>
    <UiField label="Имя" v-model="user.name" /><UiField
      label="Компания"
      v-model="user.company"
    /><UiField
      label="Email или Telegram (@username)"
      pattern="(@[A-Za-z0-9_]{5,32}|[^@\s]+@[^@\s]+\.[^@\s]+)"
      v-model="user.contact"
    /><UiButton type="submit">{{
      create ? "Создать профиль" : "Сохранить профиль"
    }}</UiButton>
  </form>
</template>
