<script setup lang="ts">
defineProps<{ value: string }>();
</script>
<template>
  <Transition name="status">
    <UBadge
      :key="value"
      :color="
        ['Принято', 'Согласована', 'Завершён'].includes(value)
          ? 'success'
          : ['Требуется доработка', 'На проверке'].includes(value)
            ? 'warning'
            : ['Отклонено', 'Отменён'].includes(value)
              ? 'error'
              : [
                    'На рассмотрении',
                    'Отправлено',
                    'Предложение сформировано',
                  ].includes(value)
                ? 'info'
                : ['Закрыта', 'Черновик'].includes(value)
                  ? 'neutral'
                  : 'primary'
      "
      >{{ value }}</UBadge
    >
  </Transition>
</template>
