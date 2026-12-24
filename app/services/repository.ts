import type {
  Client,
  Brief,
  AdvertisingRequest,
  Proposal,
  Order,
  StatusHistoryEntry,
} from "~/types/models";
export function seed() {
  const clients: Client[] = [
    {
      id: "demo",
      company: "Кофейня «Зерно»",
      name: "Анна",
      contact: "demo@example.org",
    },
  ];
  const requests: AdvertisingRequest[] = [
    "Кофейня «Зерно»",
    "Студия дизайна",
    "Интернет-магазин",
  ].map((company, i) => ({
    company,
    client: "demo",
    name: "Анна",
    contact: "demo@example.org",
    industry: ["Общепит", "Интерьеры", "Торговля"][i]!,
    description: [
      "Кофейня рядом с парком",
      "Дизайн квартир под ключ",
      "Онлайн-продажа мебели",
    ][i]!,
    goal: goals[i === 2 ? 1 : 0]!,
    details: "",
    budget: [25000, 45000, 80000][i]!,
    geo: "Казань",
    terms: "Месяц",
    extra: "",
    url: "",
    date: Date.now() - i * 86400000,
    id: uid(),
    status:
      i === 0 ? "Новая" : i === 1 ? "Предложение сформировано" : "Согласована",
  }));
  const proposals: Proposal[] = requests.slice(1).map((r, i) => ({
    ...newOffer(r.id),
    items: [{ ...directions[0]!, id: uid(), qty: 1 }],
    media: i ? 60000 : 30000,
    solution:
      "Запустим поисковую кампанию в Казани по запросам о " +
      (i ? "покупке мебели" : "дизайне квартир"),
    terms: "4 недели",
    reason:
      "Поиск позволит обратиться к людям, которые уже выбирают подрядчика или товар.",
    status: i ? "Принято" : "Отправлено",
  }));
  const orders: Order[] = [newOrder(proposals[1]!.id)];
  orders[0]!.status = "В работе";
  const second = {
    id: "local",
    company: "Книжная лавка",
    name: "Максим",
    contact: "books@example.org",
  };
  clients.push(second);
  requests.push({
    ...requests[0]!,
    ...second,
    client: second.id,
    id: uid(),
    status: "На рассмотрении",
    industry: "Книжная торговля",
    description: "Независимый магазин и читательский клуб",
    budget: 32000,
    date: Date.now() - 3 * 86400000,
  });
  const history: StatusHistoryEntry[] = requests.map((r) => ({
    date: r.date,
    id: r.id,
    path: "requests/" + r.id,
    status: r.status,
    client: r.client,
  }));
  return {
    clients,
    requests,
    proposals,
    orders,
    history,
    services: structuredClone(directions),
    current: "demo",
    drafts: {} as Record<string, { step: number; data: Brief }>,
    staff: false,
  };
}
const key = "adfab:v1";
export function loadData(): ReturnType<typeof seed> {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : seed();
}
export function persist(data: ReturnType<typeof seed>) {
  localStorage.setItem(key, JSON.stringify(data));
}
