<script setup lang="ts">
import type { Brief } from "~/types/models";
definePageMeta({ layout: "brief" });
const s = useAgency(), db = s.db, route = useRoute();
const old = db.requests.find(r => r.id === route.query.edit && r.client === db.current && r.status === "Новая");
const key = db.current + "-" + (old?.id || "new");
const saved = db.drafts[key];
const fresh = (): Brief => ({
  company: s.client.prefill ? s.client.company : "", industry: "", description: "", url: "",
  goal: route.query.consult ? "Нужна консультация" : "", details: "", budget: "", geo: "", terms: "", extra: "",
  name: s.client.prefill ? s.client.name : "", contact: "", email: s.client.prefill && s.client.contact.includes("@") && !s.client.contact.startsWith("@") ? s.client.contact : "", phone: s.client.prefill && !s.client.contact.includes("@") ? s.client.contact : "", telegram: s.client.prefill && s.client.contact.startsWith("@") ? s.client.contact : "",
  direction: directions.find(d => d.id === route.query.service)?.name || ""
});
const b = reactive<Brief>({ ...fresh(), ...old, ...saved?.data });
if (route.query.service) b.direction = fresh().direction;
if (!b.email && b.contact?.includes("@") && !b.contact.startsWith("@")) b.email = b.contact;
if (!b.telegram && b.contact?.startsWith("@")) b.telegram = b.contact;
const step = ref(Math.min(7, saved?.step || 1));
const reached = ref(step.value), created = ref(""), backwards = ref(false), editing = ref(false);
const heading = ref<HTMLElement>(), error = ref(""), resetOpen = ref(false);
const profile = ref(s.client.prefill ? db.current : "new");
const groups: { title: string; fields: (keyof Brief)[] }[] = [
  { title: "Бизнес", fields: ["company", "industry", "description", "url", "direction"] },
  { title: "Цель", fields: ["goal", "details"] },
  { title: "Аудитория", fields: ["geo", "geoDetails", "audience", "audienceExtra"] },
  { title: "Бюджет", fields: ["budget"] },
  { title: "Сроки и пожелания", fields: ["terms", "startDate", "duration", "extra", "materials"] },
  { title: "Контакты", fields: ["name", "email", "phone", "telegram", "preferredContact"] }
];
watch([b, step], () => { if (!created.value) db.drafts[key] = { step: step.value, data: { ...b } }; }, { deep: true, flush: "sync" });
watch(step, (now, prev) => { backwards.value = now < prev; error.value = ""; reached.value = Math.max(reached.value, now); window.scrollTo(0,0); });
function focusHeading() { heading.value?.focus({ preventScroll: true }); }
function reset() { Object.assign(b, fresh()); step.value = reached.value = 1; editing.value = false; resetOpen.value = false; }
function jump(n: number) { if (n <= reached.value) step.value = n; }
function next() {
  error.value = "";
  if (step.value === 4 && b.budget !== "Обсудить" && (!Number.isFinite(Number(b.budget)) || Number(b.budget) < minimumBudget)) { error.value = "Укажите положительную сумму или выберите обсуждение бюджета."; return; }
  if (step.value === 6) {
    b.contact = b.email || b.phone || b.telegram || "";
    if (!b.contact) { error.value = "Укажите хотя бы один способ связи."; return; }
  }
  if (step.value < 7) { step.value = editing.value ? 7 : step.value + 1; editing.value = false; return; }
  if (created.value || (old && old.status !== "Новая")) return;
  if (!old && profile.value === "new") {
    const client = { id: uid(), name: b.name, company: b.company, contact: b.contact, prefill: true };
    db.clients.push(client); db.current = client.id;
  } else if (!old) db.current = profile.value;
  db.staff = false;
  const r = old || { ...b, id: uid(), client: db.current, date: Date.now(), status: "Новая" as const };
  if (old) Object.assign(old, b); else { db.requests.unshift(r); s.log(r); }
  created.value = r.id; delete db.drafts[key]; window.scrollTo(0,0);
}
</script>
<template>
  <div class="interactive-brief">
    <section v-if="created" class="brief-success">
      <UIcon name="i-lucide-check-circle-2" class="success-icon"/>
      <h1>Заявка отправлена</h1><p>№ {{ created }} · {{ b.company }} · Статус: Новая</p>
      <p>Специалист AdFAB изучит вашу задачу и подготовит индивидуальное рекламное предложение. Следить за статусом можно в личном кабинете.</p>
      <p class="brief-note">Демонстрационная заявка сохранена в браузере и доступна в кабинете специалиста.</p>
      <div class="row"><UButton :to="'/cabinet/requests/' + created">Перейти к заявке <UIcon name="i-lucide-arrow-up-right"/></UButton><UButton variant="outline" to="/">На главную</UButton></div>
    </section>
    <p v-else-if="route.query.edit && !old">Редактирование недоступно</p>
    <template v-else>
      <BriefProgress :step="step" :reached="reached" @jump="jump"/>
      <form class="brief-form" @submit.prevent="next">
        <Transition :name="backwards ? 'brief-back' : 'brief-forward'" mode="out-in" @after-enter="focusHeading">
          <section :key="step" class="brief-screen">
            <h1 ref="heading" tabindex="-1">{{ briefQuestions[step - 1]?.[0] }}</h1>
            <p class="brief-description">{{ briefQuestions[step - 1]?.[1] }}</p>
            <BriefFields v-if="step < 7" :step="step" v-model="b"/>
            <div v-else class="brief-review">
              <article v-for="(group, i) in groups" :key="group.title">
                <div><h2>{{ group.title }}</h2><p>{{ group.fields.map(field => field === 'budget' ? (b.budget === 'Обсудить' ? 'Обсудить со специалистом' : money(b.budget)) : b[field]).filter(Boolean).join(' · ') || '—' }}</p></div>
                <UButton type="button" variant="ghost" @click="editing = true; step = i + 1" :aria-label="'Изменить: ' + group.title">Изменить</UButton>
              </article>
              <UFormField v-if="!old" label="Локальный профиль"><USelect v-model="profile" :items="[{label:'Создать профиль из моих данных', value:'new'}, ...db.clients.map(c => ({ label: c.name + ' · ' + c.company, value: c.id }))]"/></UFormField>
              <p>Специалист подготовит предложение после рассмотрения заявки. Оплата и запуск рекламы потребуют вашего согласования.</p>
            </div>
            <p v-if="error" role="alert" class="brief-error">{{ error }}</p>
          </section>
        </Transition>
        <div class="brief-navigation">
          <UButton type="button" variant="outline" :disabled="step === 1" @click="step--; editing = false"><UIcon name="i-lucide-arrow-left"/> Назад</UButton>
          <UButton type="submit">{{ step === 7 ? "Отправить заявку" : editing ? "Вернуться к проверке" : "Продолжить" }} <UIcon :name="step === 7 ? 'i-lucide-arrow-up-right' : 'i-lucide-arrow-right'"/></UButton>
        </div>
      </form>
      <div class="brief-note between"><span>Черновик сохраняется автоматически</span><button type="button" @click="resetOpen = true">Начать заново</button></div>
      <UModal v-model:open="resetOpen" title="Начать заново?" description="Текущие ответы будут удалены."><template #footer><UButton variant="outline" @click="resetOpen = false">Отмена</UButton><UButton @click="reset">Удалить черновик</UButton></template></UModal>
    </template>
  </div>
</template>

