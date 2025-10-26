<template>
  <div class="dashboard">
    <header class="dash-header">
      <h1>Dashboard Overview</h1>
      <button class="btn logout" @click="handleLogout">Logout</button>
    </header>

    <section class="stats app-container">
      <div class="card stat-card total">
        <h3>Total Tickets</h3>
        <p class="value">{{ total }}</p>
      </div>
      <div class="card stat-card open">
        <h3>Open</h3>
        <p class="value">{{ open }}</p>
      </div>
      <div class="card stat-card resolved">
        <h3>Resolved</h3>
        <p class="value">{{ resolved }}</p>
      </div>
    </section>

    <section class="actions app-container">
      <RouterLink to="/tickets" class="btn primary">Manage Tickets</RouterLink>
    </section>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();

const total = 18;
const open = 7;
const resolved = 11;

function handleLogout() {
  auth.logout();
  router.push("/auth/login");
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f9fbff;
  padding-bottom: 2rem;
}

/* Header */
.dash-header {
  background: white;
  border-bottom: 1px solid #e5eaf2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 2rem;
  position: sticky;
  top: 0;
  z-index: 5;
}

.dash-header h1 {
  margin: 0;
  font-size: 1.8rem;
  color: #004aad;
  font-weight: 800;
}

.logout {
  background: #ff4d4d;
  color: white;
}

.app-container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

/* Stats Section */
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.stat-card {
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 18px rgba(0, 0, 0, 0.05);
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.3s;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-card h3 {
  font-weight: 600;
  color: #444;
}

.value {
  font-size: 2rem;
  font-weight: 800;
  color: #004aad;
  margin-top: 0.3rem;
}

.total {
  border-left: 6px solid #0077ff;
}

.open {
  border-left: 6px solid #22c55e;
}

.resolved {
  border-left: 6px solid #9ca3af;
}

/* Actions */
.actions {
  text-align: center;
  margin-top: 2rem;
}

.btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 6px;
  background: #004aad;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
  text-decoration: none;
}

.btn:hover {
  opacity: 0.9;
}

.btn.primary {
  background: #0077ff;
}

.logout:hover {
  opacity: 0.85;
}
</style>
