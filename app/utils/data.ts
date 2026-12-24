import type { Service, Proposal, Order } from "~/types/models";
export const uid = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(8)), (v) =>
    v.toString(16).padStart(2, "0"),
  )
    .join("")
    .toUpperCase();
export const money = (v: number | string) =>
  v === "Обсудить" ? "Обсудить со специалистом" : Number(v).toLocaleString("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 0,
  });
export const dateRu = (date: number) =>
  new Date(date).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export const roundMoney = (x: number) => Math.round(x * 100) / 100;
export const fees = (p: Proposal) =>
  roundMoney(p.items.reduce((s, i) => s + i.price * i.qty, 0));
export const total = (p: Proposal) => roundMoney(fees(p) + Number(p.media));
export const directions: Service[] = [
  [
    "Контекстная реклама",
    "Настроим показы в поиске, чтобы привлечь людей, которые уже ищут ваш продукт.",
    12000,
  ],
  [
    "Таргетированная реклама",
    "Подберём аудитории по географии и интересам, чтобы познакомить их с новым продуктом.",
    9000,
  ],
  [
    "SMM",
    "Составим план публикаций и оформим сообщество, чтобы поддерживать связь с покупателями.",
    18000,
  ],
  [
    "SEO-продвижение",
    "Проверим сайт и улучшим страницы для роста переходов из поиска.",
    15000,
  ],
  [
    "Дизайн рекламных материалов",
    "Разработаем баннеры и макеты для печати в едином стиле, чтобы бренд узнавали.",
    6000,
  ],
  [
    "Копирайтинг",
    "Объясним преимущества продукта в объявлениях и на сайте, чтобы упростить выбор.",
    4000,
  ],
  [
    "Маркетинговая аналитика",
    "Настроим отслеживание заявок, чтобы понять, какие каналы окупаются.",
    10000,
  ],
  [
    "Рекламная стратегия",
    "Изучим рынок и распределим расходы между каналами для запуска кампании.",
    20000,
  ],
].map(([name, description, price], i) => ({
  id: String(i),
  name: String(name),
  description: String(description),
  price: Number(price),
}));
export const goals = [
  "Привлечение новых клиентов",
  "Увеличение продаж",
  "Повышение узнаваемости",
  "Продвижение нового продукта",
  "Другая задача",
];
export function newOffer(request: string): Proposal {
  return {
    id: uid(),
    request,
    items: [],
    media: 0,
    solution: "",
    reason: "",
    terms: "",
    tips: "",
    excess: "",
    feedback: "",
    status: "Черновик",
  };
}
export function newOrder(proposal: string): Order {
  return {
    id: uid(),
    proposal,
    status: "Ожидает начала работ",
    stages: ["Подготовка материалов", "Запуск кампании", "Итоговый отчёт"].map(
      (name) => ({ name, done: false }),
    ),
    comments: [],
  };
}

