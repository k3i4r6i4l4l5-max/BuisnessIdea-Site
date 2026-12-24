<script setup lang="ts">
const { staff } = defineProps<{ staff?: boolean }>();
const s = useAgency(),
  db = s.db,
  base = staff ? "/workspace" : "/cabinet";
const [, , part, id, action] = useRoute().path.split("/");
const search = ref(""),
  filter = ref("Все статусы"),
  sort = ref("Сначала новые");
const list = computed(() =>
  s.visible
    .filter(
      (r) =>
        (filter.value === "Все статусы" || filter.value === r.status) &&
        [r.company, r.id, r.goal, r.name]
          .join(" ")
          .toLowerCase()
          .includes(search.value.toLowerCase()),
    )
    .sort((a, b) =>
      sort.value === "Сначала новые"
        ? b.date - a.date
        : sort.value === "Сначала старые"
          ? a.date - b.date
          : (Number(a.budget) - Number(b.budget)) *
            (sort.value === "Бюджет ↑" ? 1 : -1),
    ),
);
const collection = computed(() =>
  s.visible.map((r) => {
    const p = db.proposals.find(
      (p) => p.request === r.id && (staff || p.status !== "Черновик"),
    );
    return { r, p, o: db.orders.find((o) => o.proposal === p?.id) };
  }),
);
const current = computed(() =>
  collection.value.find(
    ({ r, p, o }) =>
      (part === "requests" ? r.id : part === "proposals" ? p?.id : o?.id) ===
      id,
  ),
);
const rows = computed(() =>
  collection.value.filter((x) => (part === "orders" ? x.o : x.p)),
);

const heading = id
  ? action === "proposal"
    ? "Конструктор предложения"
    : part === "orders"
      ? "Заказ"
      : part === "requests"
        ? "Заявка"
        : "Предложение"
  : sections[part || ""] || "Обзор";
const history = computed(() =>
  db.history.filter((h) => h.client === db.current).slice(0, 10),
);
</script>
<template>
  <div class="route-content">
    <div class="between page-head">
      <h1>{{ heading }}</h1>
      <UButton v-if="!staff && !id" to="/request" icon="i-lucide-plus"
        >Новая заявка</UButton
      >
    </div>
    <template v-if="!part">
      <Overview :staff="staff" :base="base" :collection="collection" />
      <h3>{{ staff ? "Последние заявки" : "История статусов" }}</h3>
      <template v-if="!staff">
        <div class="history" v-if="history.length">
          <NuxtLink
            class="line"
            v-for="(h, i) in history"
            :key="i"
            :to="base + '/' + h.path"
          >
            <span
              >{{
                h.path.startsWith("requests")
                  ? "Заявка"
                  : h.path.startsWith("orders")
                    ? "Заказ"
                    : "Предложение"
              }}
              № {{ h.id }}</span
            ><time>{{ dateRu(h.date) }}</time> <UiStatus :value="h.status"
          /></NuxtLink>
        </div>
        <p v-else class="empty-state">Изменений пока нет</p>
      </template>
    </template>
    <WorkspaceCatalog v-if="staff && part === 'services'" /><WorkspaceClients
      v-else-if="staff && part === 'clients'"
    /><CabinetProfile v-else-if="!staff && part === 'profile'" /><template
      v-else-if="id"
      ><p class="empty-state" v-if="!current">Запись не найдена</p>
      <WorkspaceBuilder
        v-else-if="
          staff &&
          action === 'proposal' &&
          ['На рассмотрении', 'Требуется доработка'].includes(current.r.status)
        "
        :r="current.r"
        :existing="current.p" />
      <CabinetDetail v-else v-bind="current" :part="part!" :base="base"
    /></template>
    <template v-else-if="part === 'requests' || (!part && staff)">
      <div class="row filters" v-if="part">
        <UInput
          icon="i-lucide-search"
          placeholder="Поиск по заявкам"
          aria-label="Поиск"
          v-model="search"
        /><USelect
          aria-label="Статус"
          v-model="filter"
          :items="['Все статусы', ...new Set(s.visible.map((r) => r.status))]"
        /><USelect
          aria-label="Сортировка"
          v-model="sort"
          :items="['Сначала новые', 'Сначала старые', 'Бюджет ↑', 'Бюджет ↓']"
        />
      </div>
      <UiTable
        v-if="list.length"
        :heads="['Проект', 'Цель', 'Бюджет', 'Создана', 'Статус']"
        ><tr :key="r.id" v-for="r in list.slice(0, part ? undefined : 5)">
          <td data-label="Проект">
            <NuxtLink :to="base + '/requests/' + r.id"
              ><strong>{{ r.company }}</strong
              ><small>№ {{ r.id }}</small></NuxtLink
            >
          </td>
          <td data-label="Цель">{{ r.goal }}</td>
          <td data-label="Бюджет">{{ money(r.budget) }}</td>
          <td data-label="Создана">{{ dateRu(r.date) }}</td>
          <td data-label="Статус"><UiStatus :value="r.status" /></td></tr
      ></UiTable>
      <p v-else class="empty-state">Заявок не найдено</p></template
    >
    <template v-else-if="part"
      ><p class="empty-state" v-if="!rows.length">Записей пока нет</p>
      <UiTable v-else :heads="['Проект', 'Сроки', 'Сумма', 'Статус']">
        <tr v-for="{ r, p, o } in rows" :key="r.id">
          <td data-label="Проект">
            <NuxtLink
              :to="
                base + '/' + part + '/' + (part === 'orders' ? o?.id : p?.id)
              "
              ><strong>{{ r.company }}</strong
              ><small
                >№ {{ part === "orders" ? o?.id : p?.id }}</small
              ></NuxtLink
            >
          </td>
          <td data-label="Сроки">{{ p?.terms || "—" }}</td>
          <td data-label="Сумма">{{ money(total(p!)) }}</td>
          <td data-label="Статус">
            <UiStatus :value="part === 'orders' ? o!.status : p!.status" />
          </td>
        </tr> </UiTable
    ></template>
  </div>
</template>
