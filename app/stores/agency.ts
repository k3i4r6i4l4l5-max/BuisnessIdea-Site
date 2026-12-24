import { loadData, seed } from "~/services/repository";
import type { AdvertisingRequest, Proposal, Order } from "~/types/models";
export const useAgency = defineStore("agency", {
  state: () => ({ db: loadData(), notice: "" }),
  getters: {
    client: (s) => s.db.clients.find((c) => c.id === s.db.current)!,
    visible: (s) =>
      s.db.requests.filter((r) => s.db.staff || r.client === s.db.current),
  },
  actions: {
    reset() {
      this.db = seed();
      navigateTo("/auth/login");
    },
    log(
      r: AdvertisingRequest,
      item: AdvertisingRequest | Proposal | Order = r,
    ) {
      const section =
        "proposal" in item
          ? "orders"
          : "request" in item
            ? "proposals"
            : "requests";
      this.db.history.unshift({
        date: Date.now(),
        id: item.id,
        path: section + "/" + item.id,
        status: item.status,
        client: r.client,
      });
    },
    take(r: AdvertisingRequest) {
      if (this.db.staff && r.status === "Новая") {
        r.status = "На рассмотрении";
        this.log(r);
      }
    },
    save(
      r: AdvertisingRequest,
      p: Proposal,
      send: boolean,
      confirmed: boolean,
    ) {
      if (
        !this.db.staff ||
        !["На рассмотрении", "Требуется доработка"].includes(r.status) ||
        p.request !== r.id
      )
        return;
      const i = this.db.proposals.findIndex((x) => x.request === r.id);
      if (send) {
        if (r.budget !== "Обсудить" && total(p) > Number(r.budget) && (!confirmed || !p.excess.trim()))
          return;
        p.status = "Отправлено";
        r.status = "Предложение сформировано";
        this.log(r);
        this.log(r, p);
      } else p.status = "Черновик";
      this.db.proposals.splice(
        i < 0 ? this.db.proposals.length : i,
        1,
        JSON.parse(JSON.stringify(p)),
      );
      this.notice = send ? "Предложение отправлено" : "Черновик сохранён";
      if (send) navigateTo("/workspace/requests/" + r.id);
    },
    decide(
      p: Proposal,
      status: "Принято" | "Отклонено" | "Требуется доработка",
      feedback = "",
    ) {
      const r = this.visible.find((x) => x.id === p.request);
      if (
        !r ||
        this.db.staff ||
        p.status !== "Отправлено" ||
        r.status !== "Предложение сформировано" ||
        this.db.orders.some((o) => o.proposal === p.id) ||
        (status === "Требуется доработка" && !feedback.trim())
      )
        return;
      p.status = status;
      p.feedback = feedback;
      r.status =
        status === "Принято"
          ? "Согласована"
          : status === "Отклонено"
            ? "Закрыта"
            : status;
      this.log(r);
      this.log(r, p);
      if (status === "Принято") {
        const o = newOrder(p.id);
        this.db.orders.unshift(o);
        this.log(r, o);
        navigateTo("/cabinet/orders/" + o.id);
      }
    },
  },
});

