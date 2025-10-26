import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    session: JSON.parse(localStorage.getItem("ticketapp_session")) || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.session,
  },
  actions: {
    login({ email, password }) {
      if (!email || !password) throw new Error("Email and password are required");
      const token = { user: { email }, token: "mock_token" };
      this.session = token;
      localStorage.setItem("ticketapp_session", JSON.stringify(token));
    },
    signup({ email, password, confirm }) {
      if (!email || !password) throw new Error("All fields are required");
      if (password !== confirm) throw new Error("Passwords do not match");
      this.login({ email, password });
    },
    logout() {
      this.session = null;
      localStorage.removeItem("ticketapp_session");
    },
  },
});
