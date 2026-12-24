<script setup lang="ts">
definePageMeta({ layout: false });
useHead({ title: "Дизайн-система · AdFAB" });
const toast = useToast();
const alerts = ref(true),
  checked = ref(true),
  goal = ref("Продажи"),
  channel = ref("Поиск"),
  amount = ref(65),
  page = ref(1);
const items = ["Поиск", "Социальные сети", "Дизайн"];
const projects = [
  { project: "Кофейня", budget: "25 000 ₽" },
  { project: "Студия", budget: "45 000 ₽" },
  { project: "Магазин", budget: "80 000 ₽" },
];
const tokens = [
  "bg",
  "surface",
  "elevated",
  "line",
  "primary",
  "hover",
  "active",
  "soft",
  "ink",
  "secondary",
  "muted",
  "paper",
  "on-primary",
  "success",
  "warning",
  "error",
  "info",
];
const colors = ref<{ name: string; value: string }[]>([]);
onMounted(() => {
  const style = getComputedStyle(document.documentElement);
  colors.value = tokens.map((name) => ({
    name,
    value: style
      .getPropertyValue("--" + name)
      .trim()
      .toUpperCase(),
  }));
});
async function copyColor(color: string) {
  try {
    await navigator.clipboard.writeText(color);
    toast.add({ title: color + " скопирован" });
  } catch {
    toast.add({ title: color });
  }
}
function notify() {
  toast.add({
    title: "Изменения сохранены",
    description: "Демонстрационное уведомление",
    icon: "i-lucide-circle-check",
  });
}
</script>
<template>
  <main class="spec">
    <div class="mast">
      <Logo /><UButton
        variant="ghost"
        to="/"
        trailing-icon="i-lucide-arrow-up-right"
        >На главную</UButton
      >
    </div>
    <div class="intro">
      <h1>Дизайн-система</h1>
      <p>Onest для заголовков, Inter для интерфейса и данных.</p>
    </div>
    <div class="palette">
      <UTooltip
        v-for="color in colors"
        :key="color.name"
        text="Скопировать цвет"
      >
        <button @click="copyColor(color.value)">
          <span :style="{ background: color.value }" />{{ color.name
          }}<small>{{ color.value }}</small>
        </button>
      </UTooltip>
    </div>
    <h2>Рабочий интерфейс</h2>
    <div class="samples">
      <UCard
        ><template #header>Кнопки</template>
        <UButton block trailing-icon="i-lucide-arrow-up-right" @click="notify"
          >Обсудить проект</UButton
        >
        <div class="flex flex-wrap gap-4">
          <UButton variant="soft" icon="i-lucide-plus" @click="notify"
            >Добавить</UButton
          ><UButton variant="outline" @click="notify">Сохранить</UButton>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton variant="ghost" icon="i-lucide-undo" @click="amount = 65"
            >Сбросить бюджет</UButton
          ><UButton disabled>Далее</UButton>
        </div>
        <UButton loading block variant="soft">Отправляем</UButton>
      </UCard>
      <UCard
        ><template #header>Поля ввода</template>
        <UFormField label="Название проекта"
          ><UInput placeholder="Например, кофейня" icon="i-lucide-pencil"
        /></UFormField>
        <UFormField label="Направление"
          ><USelect v-model="channel" :items="items"
        /></UFormField>
        <UFormField label="Комментарий"
          ><UTextarea :rows="2" placeholder="Опишите задачу" /></UFormField
      ></UCard>
      <UCard
        ><template #header>Переключатели</template>
        <USwitch v-model="alerts" label="Уведомления" /><UCheckbox
          v-model="checked"
          label="Сохранять черновик"
        />
        <URadioGroup
          v-model="goal"
          legend="Цель кампании"
          :items="['Продажи', 'Узнаваемость']"
        />
        <UTabs
          :items="[{ label: 'Клиент' }, { label: 'Специалист' }]"
          :content="false"
        />
      </UCard>
      <UCard
        ><template #header>Бюджет и прогресс</template>
        <div class="flex items-center justify-between">
          <strong>{{ money(amount * 1000) }}</strong><UBadge
            >{{ amount }} %</UBadge
          >
        </div>
        <USlider v-model="amount" aria-label="Бюджет" /><UProgress
          :model-value="amount"
          aria-label="Доля бюджета"
        />
        <div class="flex gap-2 flex-wrap">
          <UBadge>Новая</UBadge><UBadge color="success">Согласована</UBadge
          ><UBadge color="warning">На проверке</UBadge>
        </div></UCard
      >
      <UCard
        ><template #header>Обратная связь</template>
        <UAlert
          variant="soft"
          title="Бриф готов"
          description="Проверьте данные перед отправкой."
          icon="i-lucide-info"
        />
        <UModal
          title="Отправить бриф?"
          description="В этом примере данные не отправляются."
          ><UButton variant="soft" block>Открыть диалог</UButton
          ><template #footer="{ close }"
            ><UButton
              @click="
                close();
                notify();
              "
              >Подтвердить</UButton
            ><UButton variant="ghost" @click="close()">Назад</UButton></template
          ></UModal
        >
        <UButton variant="outline" block @click="notify"
          >Показать уведомление</UButton
        ></UCard
      >
      <UCard
        ><template #header>Таблица и навигация</template>
        <UTable
          :data="projects.slice((page - 1) * 2, page * 2)"
          :columns="[
            { accessorKey: 'project', header: 'Проект' },
            { accessorKey: 'budget', header: 'Бюджет' },
          ]" />
        <UPagination
          v-model:page="page"
          :total="3"
          :items-per-page="2"
          :show-controls="false"
      /></UCard>
    </div>
    <h2>Панели и состояния</h2>
    <div class="samples">
      <UCard
        ><template #header>Проверка данных</template>
        <UFormField label="Контакт" error="Проверьте формат"
          ><UInput model-value="example@" readonly
        /></UFormField>
        <UiStatus value="Завершён" /><UiStatus value="Отменён" />
      </UCard>
      <UCard variant="subtle"
        ><template #header>Меню и диалоги</template>
        <UPopover
          ><UButton variant="outline" trailing-icon="i-lucide-chevron-down"
            >Открыть панель</UButton
          ><template #content
            ><div class="p-5">Всплывающая панель</div></template
          ></UPopover
        >
        <UDropdownMenu
          :items="
            items.map((label) => ({ label, onSelect: () => (channel = label) }))
          "
          ><UButton variant="outline">Выбрать канал</UButton></UDropdownMenu
        >
        <USlideover title="Параметры" description="Настройки демонстрации"
          ><UButton>Боковая панель</UButton
          ><template #body
            ><USwitch v-model="alerts" label="Уведомления" /></template
        ></USlideover>
      </UCard>
      <UCard variant="solid"
        ><h3>Onest</h3>
        <span class="display-sample">Реклама · AdFAB · Ёж · 0123456789</span
        ><strong>Inter</strong><span>Бюджет · Budget · 12 500 ₽</span
        ><span lang="el">Ελληνικά · Inter</span></UCard
      >
    </div>
    <h2>Публичная часть</h2>
    <MarketingFinal />
  </main>
</template>
<style scoped>
.display-sample {
  font-family: var(--title);
  font-weight: var(--medium);
}
.spec {
  width: min(90%, 1250px);
  margin: auto;
  padding: 20px 0 80px;
}
.mast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);
}
.intro {
  margin: 44px 0 32px;
}
h1 {
  font-size: clamp(34px, 5vw, 76px);
}
.intro p {
  color: var(--secondary);
  margin-top: 12px;
}
h2 {
  font-size: clamp(26px, 3vw, 40px);
  margin: 56px 0 24px;
}
h3 {
  font-size: 36px;
}
.palette,
.samples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 16px;
}
.palette {
  grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
}
.palette button {
  text-align: left;
  font-size: var(--label);
}
.palette small {
  display: block;
  color: var(--secondary);
  font-size: var(--caption);
}
.palette span {
  display: block;
  height: 56px;
  border: 1px solid var(--line);
  border-radius: 10px;
  margin-bottom: 8px;
}
.samples :deep(.af-body) {
  display: grid;
  gap: 20px;
  grid-template-columns: minmax(0, 1fr);
}
.spec :deep(.final h2) {
  margin: 0;
  font-size: clamp(34px, 4vw, 60px);
}
</style>
