<script setup lang="ts">
defineProps<{ title: string; message: string }>();
defineEmits(["confirm"]);
</script>
<template>
  <UModal :title="title" :description="message"
    ><UButton variant="ghost">{{ title }}</UButton
    ><template #footer="{ close }"
      ><UButton variant="soft" @click="close()">Назад</UButton
      ><UButton
        @click="
          close();
          $emit('confirm');
        "
        >Подтвердить</UButton
      ></template
    ></UModal
  >
</template>
