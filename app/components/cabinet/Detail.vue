<script setup lang="ts">
import type { AdvertisingRequest, Proposal, Order } from "~/types/models";
const { r, p, o, base, part } = defineProps<{
  r: AdvertisingRequest;
  p?: Proposal;
  o?: Order;
  base: string;
  part: string;
}>();
const s = useAgency(),
  feedback = ref("");
</script>
<template>
  <h3>{{ r.company }}</h3>
  <p>
    {{ r.goal }}<template v-if="r.details"> · {{ r.details }}</template>
  </p>
  <template v-if="part === 'requests'"
    ><UiStatus :value="r.status" /> № {{ r.id }} · {{ dateRu(r.date)
    }}<BriefInfo :data="r" />
    <UiButton v-if="s.db.staff && r.status === 'Новая'" @click="s.take(r)"
      >Взять в работу</UiButton
    >
    <UButton
      v-if="!s.db.staff && r.status === 'Новая'"
      class="btn"
      variant="soft"
      :to="'/request?edit=' + r.id"
      >Редактировать</UButton
    >
    <UButton
      v-if="
        s.db.staff &&
        ['На рассмотрении', 'Требуется доработка'].includes(r.status)
      "
      class="btn"
      :to="base + '/requests/' + r.id + '/proposal'"
      >{{ p ? "Изменить" : "Сформировать" }} предложение</UButton
    >
    <p v-if="!p && !s.db.staff">
      Предложение появится здесь после отправки специалистом.
    </p>
    <p v-else-if="p">
      <NuxtLink :to="base + '/proposals/' + p.id"
        >Открыть предложение · {{ p.status }} →</NuxtLink
      >
    </p></template
  >
  <template v-else-if="p"
    ><NuxtLink :to="base + '/requests/' + r.id"
      >Заявка № {{ r.id }} · {{ money(r.budget) }}</NuxtLink
    >
    <UiCard
      ><div class="between">
        <h3>
          {{ part === "orders" ? "Заказ" : "Предложение" }} №
          {{ part === "orders" ? o?.id : p.id }}
        </h3>
        <UiStatus :value="part === 'orders' ? o!.status : p.status" />
      </div>
      <p>{{ p.solution }}</p>
      <p>{{ p.reason }}</p>
      <div v-for="i in p.items" class="line">
        <div>
          <strong>{{ i.name }}</strong><br />{{ i.description }}
        </div>
        {{ money(i.price) }} × {{ i.qty }} = {{ money(i.price * i.qty) }}
      </div>
      <p>Размещение · {{ money(p.media) }}</p>
      <h3 class="total">Итого {{ money(total(p)) }}</h3>
      <p v-if="p.excess" class="warn">
        Причина превышения бюджета · {{ p.excess }}
      </p>
      <p>Сроки · {{ p.terms }}</p>
      <p v-if="p.tips">Рекомендации · {{ p.tips }}</p>
      <p v-if="p.feedback && p.status === 'Требуется доработка'">
        Комментарий · {{ p.feedback }}
      </p></UiCard
    >
    <template v-if="!s.db.staff && p.status === 'Отправлено'"
      ><div class="row">
        <UiButton @click="s.decide(p, 'Принято')">Принять предложение</UiButton
        ><UiDialog
          title="Отклонить предложение"
          message="Заявка будет закрыта."
          @confirm="s.decide(p!, 'Отклонено')"
        />
      </div>
      <UiField area label="Что нужно доработать?" v-model="feedback" /><UiButton
        variant="soft"
        :disabled="!feedback"
        @click="s.decide(p, 'Требуется доработка', feedback)"
        >Отправить на доработку</UiButton
      ></template
    ></template
  >
  <UButton
    v-if="o && part !== 'orders'"
    class="btn"
    :to="base + '/orders/' + o.id"
    >Открыть заказ</UButton
  >
  <WorkspaceStages v-if="o && part === 'orders'" :o="o" :r="r" />
</template>
