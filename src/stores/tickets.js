import { defineStore } from "pinia";

export const useTicketStore = defineStore("tickets", {
  state: () => ({
    list: JSON.parse(localStorage.getItem("tickets")) || [],
  }),
  actions: {
    save() {
      localStorage.setItem("tickets", JSON.stringify(this.list));
    },
    create(ticket) {
      if (!ticket.title || !ticket.status)
        throw new Error("Title and status are required");
      const newTicket = {
        id: Date.now(),
        title: ticket.title,
        description: ticket.description || "",
        status: ticket.status,
      };
      this.list.push(newTicket);
      this.save();
    },
    update(updated) {
      const index = this.list.findIndex((t) => t.id === updated.id);
      if (index !== -1) {
        this.list[index] = updated;
        this.save();
      }
    },
    remove(id) {
      this.list = this.list.filter((t) => t.id !== id);
      this.save();
    },
  },
});
