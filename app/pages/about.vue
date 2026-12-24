<script setup lang="ts">
const vReveal = useReveal();
const principles = [
  [
    "От задачи к каналу",
    "Для новой кофейни важны жители района. Для магазина с доставкой по стране — те, кто ищет конкретный товар. Начинаем с того, кто и почему покупает.",
  ],
  [
    "Открытая смета",
    "Отдельно показываем стоимость услуг и расходы на размещение. Объясняем, зачем нужен каждый инструмент.",
  ],
  [
    "Решение за клиентом",
    "План можно обсудить и вернуть на доработку. Работу начинаем после согласования.",
  ],
];
</script>
<template>
  <div class="route-content">
    <section class="band about">
      <span class="kicker">О компании</span>
      <h1>AdFAB <em>Ad For Any Budget</em></h1>
      <div class="about-copy">
        <img
          :src="useRuntimeConfig().app.baseURL + 'studio.webp'"
          width="724"
          height="724"
          alt="Пример рекламного изображения для студии интерьеров"
        />
        <div>
          <h2>Кто работает<br />над проектом</h2>
          <p>
            Мы помогаем бизнесу планировать рекламу в пределах доступного
            бюджета. Состав команды зависит от вашей задачи.
          </p>
          <p>
            Стратег и аналитик изучают аудиторию. Специалисты по поисковому
            продвижению, рекламе и соцсетям планируют запуск. Дизайнер и
            редактор готовят материалы.
          </p>
        </div>
      </div>
    </section>
    <section class="band editorial">
      <h2>Принципы <em>работы</em></h2>
      <div class="process" v-reveal>
        <article v-for="([name, text], i) in principles" :key="name">
          <span>0{{ i + 1 }}</span>
          <div>
            <h3>{{ name }}</h3>
            <p>{{ text }}</p>
          </div>
        </article>
      </div>
    </section>
    <MarketingFinal />
  </div>
</template>
