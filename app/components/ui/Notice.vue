<script setup lang="ts">
const props = defineProps<{ text: string }>();
const toast = useToast();
watch(
  () => props.text,
  (title) => {
    if (title) toast.add({ title, duration: 3500 });
  },
);
</script>
<template><slot /></template>
