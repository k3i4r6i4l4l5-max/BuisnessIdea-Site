<script setup lang="ts">
import { ArrowUpRight, ArrowDown } from "lucide-vue-next";

const root = usePrintMotion();
const vReveal = useReveal();
const faq = [
  [
    "Нужно ли заранее выбирать услуги?",
    "Достаточно рассказать о бизнесе и задаче. Специалист подберёт инструменты и объяснит свой выбор.",
  ],
  [
    "С каким бюджетом можно обратиться?",
    "Укажите любую доступную сумму. Если план выходит за её пределы, специалист объяснит причину в предложении.",
  ],
  [
    "Можно ли изменить предложение?",
    "Да. В личном кабинете отправьте предложение на доработку и уточните, что изменить.",
  ],
];

const steps = [
  ["Вы рассказываете о задаче", "О бизнесе, цели и доступной сумме."],
  ["Мы подбираем решение под ваш бюджет", "Специалист готовит план и подробную смету."],
  ["Вы согласовываете предложение", "Мы запускаем рекламу и показываем ход работ."]
];
const cases = [
  [
    "coffee",
    "Кофейня",
    "25 000 ₽",
    "Привлечь соседей на завтраки. Локальная таргетированная реклама: 9 000 ₽ работа, 16 000 ₽ размещение.",
  ],
  [
    "studio",
    "Студия дизайна",
    "45 000 ₽",
    "Получить заявки на консультацию. Поисковая реклама: 12 000 ₽ работа, 33 000 ₽ размещение.",
  ],
  [
    "shop",
    "Интернет-магазин",
    "80 000 ₽",
    "Вернуть покупателей к незавершённым заказам. Ретаргетинг и дизайн: 15 000 ₽ работа, 65 000 ₽ размещение.",
  ],
];
const base = useRuntimeConfig().app.baseURL;
</script>
<template>
  <div ref="root">
    <section class="hero">
      <div class="copy">
        <span class="kicker">Рекламное агентство</span>
        <h1>
          <span><b>Реклама </b></span><span><b>под ваши задачи </b></span
          ><span
            ><b><em>и бюджет.</em></b></span
          >
        </h1>
        <p>
          Расскажите о своём бизнесе и бюджете. Наша команда подберёт рекламные инструменты и подготовит индивидуальное предложение.
        </p>
        <div class="row">
          <UButton to="/request" class="cta"
            >Заказать рекламу <ArrowUpRight
          /></UButton>
          <NuxtLink class="action-link" to="/#process"
            >Как это работает <ArrowDown
          /></NuxtLink>
        </div>
      </div>
      <MarketingVoice />
    </section>

    <section class="band editorial" id="process">
      <div>
        <span class="kicker">Процесс</span>
        <h2>Как мы<br /><em>работаем</em></h2>
      </div>
      <div class="process" v-reveal>
        <article v-for="([title, description], i) in steps" :key="title">
          <span>0{{ i + 1 }}</span>
          <div>
            <h3>{{ title }}</h3>
            <p>{{ description }}</p>
          </div>
        </article>
      </div>
    </section>
    <section class="band portfolio" id="examples">
      <div class="section-top">
        <h2>Задачи <br />и бюджеты</h2>
        <span class="kicker">Демонстрационные примеры</span>
      </div>
      <div class="examples" v-reveal>
        <article v-for="[img, name, budget, task] in cases" :key="img">
          <div>
            <img
              :src="base + img + '.webp'"
              width="724"
              height="724"
              loading="lazy"
              alt=""
            />
          </div>
          <small>{{ name }}</small>
          <h3>{{ budget }}</h3>
          <p>{{ task }}</p>
        </article>
      </div>
    </section>
    <MarketingDirections />
    <section class="band editorial" v-reveal>
      <h2>Работаем <em>под вашу задачу</em></h2>
      <div class="process">
        <article><div><h3>Одна команда</h3><p>Специалисты агентства подбирают инструменты, готовят материалы и ведут кампанию.</p></div></article>
        <article><div><h3>Понятная смета</h3><p>До запуска согласуем работу команды и расходы на размещение.</p></div></article>
        <article><div><h3>Прозрачный процесс</h3><p>В личном кабинете видны статус заказа и предложение специалиста.</p></div></article>
      </div>
    </section>
    <section class="band editorial" id="faq" v-reveal>
      <h2>Частые<br /><em>вопросы</em></h2>
      <UAccordion
        trailing-icon="i-lucide-plus"
        :items="faq.map(([label, content]) => ({ label, content }))"
      />
    </section>
    <MarketingFinal />
  </div>
</template>




