<template>
  <header
    role="banner"
    aria-label="Main navigation"
    class="header"
  >
    <div class="app-container header-inner">
      <h1 class="logo">
        <RouterLink
          to="/"
          aria-label="Go to Flexi Ticketing homepage"
          class="logo-link"
        >
          Flexi<span class="accent">Ticket</span>
        </RouterLink>
      </h1>

      <nav
        aria-label="Primary navigation"
        class="nav"
      >
        <RouterLink to="/auth/login" class="btn ghost" aria-label="Login">
          Login
        </RouterLink>
        <RouterLink to="/auth/signup" class="btn" aria-label="Sign up">
          Get Started
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  width: 100%;
  background: white;
  border-bottom: 1px solid #eee;
  z-index: 50;
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  padding: 1rem 0;
}

.logo {
  margin: 0;
  font-size: 2rem;
  font-weight: 900;
  color: #004aad;
}

.logo-link {
  color: inherit;
  text-decoration: none;
}

.accent {
  color: #0077ff;
}

.nav {
  display: flex;
  align-items: center;
  gap: 1rem;
}
</style>
