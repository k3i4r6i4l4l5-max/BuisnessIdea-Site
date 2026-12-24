<script setup lang="ts">
import type { AdvertisingRequest, Proposal } from "~/types/models";
const { r, existing } = defineProps<{
  r: AdvertisingRequest;
  existing?: Proposal;
}>();
const s = useAgency(),
  p = reactive<Proposal>(
    existing ? JSON.parse(JSON.stringify(existing)) : newOffer(r.id),
  );
const figures = useBudgetDisplay(p, Number(r.budget) || 0);
const diff = computed(() => roundMoney(r.budget === "Обсудить" ? 0 : Number(r.budget) - total(p))),
  confirmed = ref(false);
watch(diff, () => (confirmed.value = false));
function add(id = "") {
  const item = s.db.services.find((x) => x.id === id);
  p.items.push({
    ...(item || { name: "", price: 0, description: "" }),
    id: uid(),
    qty: 1,
  });
}
function send() {
  if (!p.items.length || !Number.isFinite(total(p)) || total(p) <= 0) return;
  if (diff.value >= 0) p.excess = "";
  s.save(r, p, true, confirmed.value);
}
</script>
<template>
  <h3>Предложение · {{ r.company }}</h3>
  <details>
    <summary>Посмотреть бриф</summary>
    <BriefInfo :data="r" />
  </details>
  <p v-if="p.feedback">На доработку · {{ p.feedback }}</p>
  <form class="builder" @submit.prevent="send">
    <div>
      <UiField area label="Описание решения" v-model="p.solution" />
      <div class="row">
        <USelect
          aria-label="Добавить из каталога"
          placeholder="Добавить из каталога"
          model-value=""
          :items="
            s.db.services.map((d) => ({
              label: d.name + ' · ' + money(d.price),
              value: d.id,
            }))
          "
          :disabled="!s.db.services.length"
          @update:model-value="
            (id) => {
              if (id) add(id);
            }
          "
        /><UiButton variant="soft" @click="add()">+ Своя позиция</UiButton>
      </div>
      <TransitionGroup
        @before-leave="
          (el) =>
            el
              .querySelectorAll('input,textarea,button')
              .forEach((field) => field.setAttribute('disabled', ''))
        "
        tag="div"
        name="position"
        class="positions"
        ><UiCard v-for="(item, i) in p.items" :key="item.id"
          ><UiField label="Название услуги" v-model="item.name" /><UiField
            area
            label="Описание позиции"
            v-model="item.description"
          />
          <div class="pair">
            <UiField
              type="number"
              min="0"
              step="0.01"
              label="Цена, ₽"
              v-model="item.price"
            /><UiField
              type="number"
              min="1"
              label="Количество"
              v-model="item.qty"
            />
          </div>
          <div class="between">
            {{ money(item.price * item.qty)
            }}<UButton
              variant="ghost"
              type="button"
              @click="p.items.splice(i, 1)"
              >Удалить</UButton
            >
          </div></UiCard
        ></TransitionGroup
      >
      <UiField
        type="number"
        min="0"
        step="0.01"
        label="Размещение рекламы, ₽"
        v-model="p.media"
      /><UiField area label="Обоснование выбора" v-model="p.reason" /><UiField
        label="Сроки выполнения"
        v-model="p.terms"
      /><UiField
        area
        optional
        label="Рекомендации (необязательно)"
        v-model="p.tips"
      />
    </div>
    <UiCard class="summary"
      ><h3>Смета</h3>
      <p>Бюджет · {{ money(r.budget) }}</p>
      <div class="bar" aria-hidden="true">
        <i :style="{ transform: 'scaleX(' + figures.used + ')' }" /><i
          :style="{ transform: 'scaleX(' + figures.agency + ')' }"
        />
      </div>
      <p class="keys">
        <span>Услуги · {{ money(figures.fees) }}</span
        ><span>Размещение · {{ money(figures.media) }}</span>
      </p>
      <strong>Итого {{ money(figures.total) }}</strong>
      <div v-if="diff < 0" class="warn">
        Превышение на {{ money(Math.max(0, -figures.balance))
        }}<UiField label="Причина превышения" v-model="p.excess" /><UCheckbox
          required
          v-model="confirmed"
          label="Подтверждаю превышение"
        />
      </div>
      <p v-else-if="r.budget !== 'Обсудить'">Остаток · {{ money(Math.max(0, figures.balance)) }}</p>
      <p v-if="!p.items.length || total(p) <= 0">
        Добавьте услугу и укажите положительную сумму.
      </p>
      <UiButton type="submit" :disabled="!p.items.length || total(p) <= 0"
        >Отправить предложение</UiButton
      ><UiButton variant="soft" @click="s.save(r, p, false, false)"
        >Сохранить черновик</UiButton
      ></UiCard
    >
  </form>
</template>

