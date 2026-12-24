<script setup lang="ts">
const s = useAgency();
function order(id: string) {
  return s.db.orders.find(
    (o) => o.proposal === s.db.proposals.find((p) => p.request === id)?.id,
  );
}
</script>
<template>
  <UiCard v-for="c in s.db.clients" :key="c.id" class="client">
    <div class="between">
      <h3>{{ c.name }} · {{ c.company }}</h3>
      <span>{{ c.contact }}</span>
    </div>
    <p v-if="!s.visible.some((r) => r.client === c.id)">Заявок пока нет</p>
    <div
      class="line"
      v-for="r in s.visible.filter((r) => r.client === c.id)"
      :key="r.id"
    >
      <NuxtLink :to="'/workspace/requests/' + r.id">{{ r.company }}</NuxtLink>
      <time>{{ dateRu(r.date) }}</time>
      <UiStatus :value="r.status" />
      <NuxtLink v-if="order(r.id)" :to="'/workspace/orders/' + order(r.id)?.id"
        >Заказ · {{ order(r.id)?.status }} ↗</NuxtLink
      >
    </div>
  </UiCard>
</template>
