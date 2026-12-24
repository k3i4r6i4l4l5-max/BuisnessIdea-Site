<script setup lang="ts">
defineProps<{ step: number; reached: number }>();
defineEmits<{ jump: [step: number] }>();
</script>
<template>
  <div class="brief-progress">
    <div class="between"><span>Ваш рекламный бриф</span><span>Шаг {{ step }} из 7</span></div>
    <div class="brief-track"><button v-for="n in 7" :key="n" type="button" :disabled="n > reached" :aria-label="'Шаг ' + n" :aria-current="n === step ? 'step' : undefined" :class="{ filled: n <= step }" @click="$emit('jump', n)"/></div>
  </div>
</template>
