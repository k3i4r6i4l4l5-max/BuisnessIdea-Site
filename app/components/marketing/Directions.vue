<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";
defineProps<{ full?: boolean }>();
const vReveal = useReveal();
let trigger: HTMLElement | undefined;
function show(i: number, event: MouseEvent) {
  trigger = event.currentTarget as HTMLElement;
  selected.value = i;
  open.value = true;
}
function restore(event: Event) {
  event.preventDefault();
  trigger?.focus({ preventScroll: true });
}
const selected = ref<number>();
const open = ref(false);
const service = computed(() => directions[selected.value ?? 0]!);
</script>
<template>
  <section class="band services" :class="{ full }">
    <div class="section-top">
      <span class="kicker">{{ full ? "Услуги агентства" : "Услуги" }}</span>
      <component :is="full ? 'h1' : 'h2'"
        >{{ full ? "Чем мы можем" : "Направления" }}
        <em>{{ full ? "помочь" : "работы" }}</em></component
      >
    </div>
    <div class="directions" v-reveal>
      <article v-for="(d, i) in directions.slice(0, full ? 8 : 5)" :key="d.id">
        <MarketingPrintMark :index="i" />
        <h3>{{ d.name }}</h3>
        <button
          class="tile-button"
          :aria-label="'Подробнее — ' + d.name"
          @click="show(i, $event)"
          aria-haspopup="dialog"
        >
          <span class="more">Подробнее <ArrowUpRight /></span>
        </button>
        <p>{{ d.description }}</p>
      </article>
      <div class="service-note">
        <p>
          Подбираем услуги под задачу. Например, для новой кофейни важнее
          охватить соседние улицы, чем весь город.
        </p>
        <NuxtLink :to="full ? '/request' : '/services'" class="action-link"
          >{{ full ? "Заказать рекламу" : "Все услуги" }} <ArrowUpRight
        /></NuxtLink>
      </div>
    </div>
    <UModal
      v-model:open="open"
      :ui="{ content: 'service-modal' }"
      :content="{ onCloseAutoFocus: restore }"
      :title="service.name"
      :description="service.description"
    >
      <template #body
        ><div class="price">
          <div>
            <small>Ориентировочная стоимость</small
            ><strong>{{ money(service.price) }}</strong>
          </div>
          <MarketingPrintMark :index="selected ?? 0" />
        </div>
        <p class="mt-2">
          Объём работ и расходы на размещение уточним в предложении.
        </p></template
      >
      <template #footer
        ><UButton :to="{ path: '/request', query: { service: service.id } }" @click="open = false"
          >Заказать рекламу <ArrowUpRight /></UButton
      ></template>
    </UModal>
  </section>
</template>

