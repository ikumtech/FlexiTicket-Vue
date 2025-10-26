<template>
  <div class="tickets-page">
    <header class="tickets-header">
      <h1>Ticket Management</h1>
      <RouterLink to="/dashboard" class="btn ghost">Back to Dashboard</RouterLink>
    </header>

    <section class="app-container">
      <form @submit.prevent="handleSubmit" class="ticket-form">
        <h3>{{ editing ? "Edit Ticket" : "Create New Ticket" }}</h3>

        <label>Title *</label>
        <input v-model="title" placeholder="Enter title" />

        <label>Description</label>
        <textarea v-model="description" placeholder="Enter description"></textarea>

        <label>Status *</label>
        <select v-model="status">
          <option disabled value="">Select status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>

        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit" class="btn">{{ editing ? "Update" : "Create" }}</button>
      </form>

      <hr class="divider" />

      <div class="tickets-list">
        <div v-for="ticket in tickets" :key="ticket.id" class="ticket-card">
          <div class="ticket-info">
            <h3>{{ ticket.title }}</h3>
            <p>{{ ticket.description }}</p>
            <span :class="['status', ticket.status]">{{ formatStatus(ticket.status) }}</span>
          </div>
          <div class="actions">
            <button @click="edit(ticket)" class="btn small">Edit</button>
            <button @click="confirmDelete(ticket.id)" class="btn small danger">Delete</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useTicketStore } from "@/stores/tickets";

const store = useTicketStore();

const title = ref("");
const description = ref("");
const status = ref("");
const error = ref("");
const editing = ref(false);
const editingId = ref(null);

const tickets = store.list;

function resetForm() {
  title.value = "";
  description.value = "";
  status.value = "";
  editing.value = false;
  editingId.value = null;
}

function handleSubmit() {
  error.value = "";
  try {
    if (editing.value) {
      store.update({
        id: editingId.value,
        title: title.value,
        description: description.value,
        status: status.value,
      });
    } else {
      store.create({
        title: title.value,
        description: description.value,
        status: status.value,
      });
    }
    resetForm();
  } catch (err) {
    error.value = err.message;
  }
}

function edit(ticket) {
  editing.value = true;
  editingId.value = ticket.id;
  title.value = ticket.title;
  description.value = ticket.description;
  status.value = ticket.status;
}

function confirmDelete(id) {
  if (confirm("Are you sure you want to delete this ticket?")) {
    store.remove(id);
  }
}

function formatStatus(s) {
  return s === "in_progress"
    ? "In Progress"
    : s.charAt(0).toUpperCase() + s.slice(1);
}
</script>

<style scoped>
.tickets-page {
  min-height: 100vh;
  background: #f9fbff;
  padding-bottom: 3rem;
}

.tickets-header {
  background: white;
  border-bottom: 1px solid #e5eaf2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 2rem;
}

.ticket-form {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  max-width: 600px;
  margin: 2rem auto;
  display: grid;
  gap: 1rem;
}

.ticket-form input,
.ticket-form textarea,
.ticket-form select {
  width: 100%;
  padding: 0.7rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.ticket-form textarea {
  resize: vertical;
}

.error {
  color: crimson;
  text-align: center;
}

.divider {
  margin: 3rem 0;
  border: none;
  border-top: 1px solid #ddd;
}

.tickets-list {
  display: grid;
  gap: 1.5rem;
}

.ticket-card {
  background: white;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ticket-card h3 {
  margin: 0 0 0.3rem;
  font-weight: 700;
}

.ticket-card p {
  margin: 0;
  color: #555;
}

.status {
  display: inline-block;
  padding: 0.2rem 0.7rem;
  border-radius: 20px;
  font-size: 0.85rem;
  margin-top: 0.3rem;
  color: white;
}

.status.open {
  background: #22c55e;
}
.status.in_progress {
  background: #f59e0b;
}
.status.closed {
  background: #9ca3af;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.btn.small {
  padding: 0.4rem 0.8rem;
  font-size: 0.9rem;
}

.btn.danger {
  background: #ef4444;
  color: white;
}
</style>
