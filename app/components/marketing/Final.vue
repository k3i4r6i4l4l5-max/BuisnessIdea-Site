<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";
const vReveal = useReveal();
</script>
<template>
  <section class="final" v-reveal>
    <div>
      <h2>Расскажите о проекте</h2>
      <p>Заполните короткий бриф, чтобы получить план и смету.</p>
    </div>
    <UButton class="cta" to="/request"
      >Заказать рекламу <ArrowUpRight
    /></UButton>
  </section>
</template>

