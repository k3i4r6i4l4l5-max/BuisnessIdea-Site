export type User = { id: string; name: string; contact: string };
export type Client = User & { company: string; prefill?: boolean };
export type Employee = User & { role: "specialist" };
export type Brief = Omit<Client, "id" | "prefill"> & {
  industry: string;
  description: string;
  url: string;
  goal: string;
  details: string;
  budget: number | string;
  geo: string;
  terms: string;
  extra: string;
  geoDetails?: string;
  audience?: string;
  audienceExtra?: string;
  startDate?: string;
  duration?: string;
  materials?: string;
  email?: string;
  phone?: string;
  telegram?: string;
  preferredContact?: string;
  direction?: string;
};
export type AdvertisingRequest = Brief & {
  id: string;
  client: string;
  date: number;
  status:
    | "Новая"
    | "На рассмотрении"
    | "Предложение сформировано"
    | "Требуется доработка"
    | "Согласована"
    | "Закрыта";
};
export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
};
export type ProposalItem = Service & { qty: number };
export type Proposal = {
  id: string;
  request: string;
  items: ProposalItem[];
  media: number;
  solution: string;
  reason: string;
  terms: string;
  tips: string;
  excess: string;
  feedback: string;
  status:
    "Черновик" | "Отправлено" | "Требуется доработка" | "Принято" | "Отклонено";
};
export type OrderStage = { name: string; done: boolean };
export type Order = {
  id: string;
  proposal: string;
  status:
    | "Ожидает начала работ"
    | "В работе"
    | "На проверке"
    | "Завершён"
    | "Отменён";
  stages: OrderStage[];
  comments: string[];
};
export type StatusHistoryEntry = {
  date: number;
  id: string;
  status: string;
  path: string;
  client: string;
};
