<template>
  <div class="auth-bg">
    <div class="auth-box">
      <div class="auth-logo">Flexi<span class="accent">Ticket</span></div>
      <h2>Create Account</h2>

      <form @submit.prevent="handleSignup" class="auth-form">
        <label>Email</label>
        <input type="email" v-model="email" placeholder="you@example.com" />

        <label>Password</label>
        <input type="password" v-model="password" placeholder="••••••••" />

        <label>Confirm Password</label>
        <input type="password" v-model="confirm" placeholder="••••••••" />

        <p v-if="error" class="error">{{ error }}</p>

        <button class="btn" type="submit">Sign Up</button>
      </form>

      <p class="switch">
        Already have an account?
        <RouterLink to="/auth/login">Login</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
// ✅ use @ alias to point to src/stores
import { useAuthStore } from "@/stores/auth.js";

const email = ref("");
const password = ref("");
const confirm = ref("");
const error = ref("");
const router = useRouter();
const auth = useAuthStore();

function handleSignup() {
  error.value = "";
  try {
    auth.signup({
      email: email.value,
      password: password.value,
      confirm: confirm.value,
    });
    router.push("/dashboard");
  } catch (err) {
    error.value = err.message;
  }
}
</script>

<style scoped>
.auth-bg {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #eaf3ff 0%, #ffffff 60%);
}

.auth-box {
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 74, 173, 0.1);
  width: 100%;
  max-width: 420px;
  padding: 2.5rem 2rem;
  text-align: center;
}

.auth-logo {
  font-size: 1.8rem;
  font-weight: 900;
  color: #004aad;
  margin-bottom: 0.5rem;
}

.accent {
  color: #0077ff;
}

.auth-form {
  display: grid;
  gap: 1rem;
  text-align: left;
}

input {
  width: 100%;
  padding: 0.6rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.error {
  color: crimson;
  font-size: 0.9rem;
  text-align: center;
}

.switch {
  margin-top: 1rem;
  font-size: 0.95rem;
}
</style>
