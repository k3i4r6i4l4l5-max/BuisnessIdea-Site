<script setup lang="ts">
import type { AdvertisingRequest, Proposal, Order } from "~/types/models";
import { ArrowUpRight, Files, Send, Package, Clock3 } from "lucide-vue-next";
const { collection, staff, base } = defineProps<{
  collection: { r: AdvertisingRequest; p?: Proposal; o?: Order }[];
  staff?: boolean;
  base: string;
}>();
const active = computed(() =>
  collection.filter(
    (x) => x.o && !["Завершён", "Отменён"].includes(x.o.status),
  ),
);
const pending = computed(() =>
  collection.filter((x) => x.p?.status === "Отправлено"),
);
const metrics = computed(() => [
  ...(staff
    ? [
        {
          label: "Новые заявки",
          count: collection.filter((x) => x.r.status === "Новая").length,
          icon: Files,
        },
        {
          label: "На рассмотрении",
          count: collection.filter((x) => x.r.status === "На рассмотрении")
            .length,
          icon: Clock3,
        },
      ]
    : [
        {
          label: "Активные заявки",
          count: collection.filter(
            (x) => !["Согласована", "Закрыта"].includes(x.r.status),
          ).length,
          icon: Files,
        },
      ]),
  {
    label: staff ? "Отправленные предложения" : "Полученные предложения",
    count: pending.value.length,
    icon: Send,
  },
  { label: "Активные заказы", count: active.value.length, icon: Package },
]);
const budget = computed(() => {
  const service = roundMoney(
    active.value.reduce((sum, x) => sum + fees(x.p!), 0),
  );
  const media = roundMoney(
    active.value.reduce((sum, x) => sum + Number(x.p!.media), 0),
  );
  return { service, media, sum: roundMoney(service + media) };
});
</script>
<template>
  <div class="metrics" :class="{ staff }">
    <div v-for="m in metrics" :key="m.label">
      <span><component :is="m.icon" />{{ m.label }}</span
      ><strong :key="m.count">{{ m.count }}</strong>
    </div>
  </div>
  <div class="overview" v-if="active.length || pending.length">
    <section v-if="active.length" class="allocation">
      <h3>Бюджет активных заказов</h3>
      <div class="amount">
        <svg viewBox="0 0 42 42" aria-hidden="true">
          <circle cx="21" cy="21" r="17" pathLength="100" />
          <circle
            cx="21"
            cy="21"
            r="17"
            pathLength="100"
            :stroke-dasharray="
              (budget.sum ? (100 * budget.service) / budget.sum : 0) + ' 100'
            "
          />
        </svg>
        <div>
          <strong>{{ money(budget.sum) }}</strong>
          <div class="keys">
            <span>Услуги · {{ money(budget.service) }}</span
            ><span>Размещение · {{ money(budget.media) }}</span>
          </div>
        </div>
      </div>
    </section>
    <section class="projects">
      <h3>{{ active.length ? "Ход работ" : "На согласовании" }}</h3>
      <NuxtLink
        v-for="{ o, r } in active"
        :key="r.id"
        :to="base + '/orders/' + o!.id"
      >
        <div class="between">
          <strong>{{ r.company }}</strong><UiStatus :value="o!.status" />
        </div>
        <UProgress
          :model-value="o!.stages.filter((t) => t.done).length"
          :max="o!.stages.length"
          aria-label="Завершённые этапы"
        />
        <div class="between">
          <span>{{
            o!.stages.find((t) => !t.done)?.name || "Все этапы пройдены"
          }}</span>{{ o!.stages.filter((t) => t.done).length }} из
          {{ o!.stages.length }}
        </div></NuxtLink
      >
      <NuxtLink
        v-for="{ r, p } in pending"
        :key="p!.id"
        class="between"
        :to="base + '/proposals/' + p!.id"
        ><span>{{ r.company }} · {{ money(total(p!)) }}</span
        ><strong
          >{{ staff ? "Открыть предложение" : "Согласовать" }}
          <ArrowUpRight /></strong
      ></NuxtLink>
    </section>
  </div>
</template>
