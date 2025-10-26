<template>
  <!--  Header -->
  <Header />

  <!--  Hero Section -->
  <section
    class="hero"
    aria-labelledby="hero-heading"
    role="banner"
  >
    <!-- Decorative Circles -->
    <div
      class="decor-circle float-slow"
      aria-hidden="true"
      style="width:180px; height:180px; top:70px; left:60px; background:rgba(0,74,173,0.12);"
    >
      <span>Smart<br />Automation</span>
    </div>

    <div
      class="decor-circle float-fast"
      aria-hidden="true"
      style="width:160px; height:160px; bottom:180px; right:90px; background:rgba(0,74,173,0.08);"
    >
      <span>Real-Time<br />Insights</span>
    </div>

    <!-- Hero Text -->
    <div class="hero-content">
      <h1 id="hero-heading">
       Flexi<span class="accent">Ticket</span>  <br />
        Simplify Support.
      </h1>
      <p>
        Flexi Ticketing is your all-in-one ticket management solution — track issues,
        resolve faster, and streamline customer support effortlessly.
      </p>

      <div class="hero-buttons">
        <RouterLink to="/auth/login" class="btn">Login</RouterLink>
        <RouterLink to="/auth/signup" class="btn ghost">Get Started</RouterLink>
      </div>
    </div>

    <!-- Hero Wave -->
    <div class="hero-wave">
      <img src="../assets/wave.svg" alt="Decorative wave background" />
    </div>
  </section>

  <!-- ✅ Feature Section -->
  <section class="features app-container">
    <div
      v-for="(feature, i) in features"
      :key="i"
      class="card feature-card"
    >
      <div class="icon">{{ feature.icon }}</div>
      <h3>{{ feature.title }}</h3>
      <p>{{ feature.desc }}</p>
    </div>
  </section>

  <!-- ✅ Footer -->
  <footer role="contentinfo" aria-label="Site footer" class="footer">
  <div class="app-container footer-content">
    <h3>Flexi Ticketing</h3>
    <p>
      Simplifying support management, collaboration, and issue tracking —
      all in one innovative platform.
    </p>
    <small>
      © {{ new Date().getFullYear() }} Flexi Technologies — All Rights Reserved.
    </small>
  </div>

  <!-- Footer Wave -->
  <div class="footer-wave-bottom">
    <img src="../assets/wave.svg" alt="Footer decorative wave" />
  </div>
</footer>

</template>

<script setup>
import Header from "../components/Header.vue";

const features = [
  {
    icon: "🎯",
    title: "Track Effortlessly",
    desc: "Stay on top of every ticket from creation to resolution with real-time updates.",
  },
  {
    icon: "🤝",
    title: "Collaborate Better",
    desc: "Empower teams to communicate and close issues faster with integrated status tracking.",
  },
  {
    icon: "🔒",
    title: "Data You Control",
    desc: "Everything is stored locally or through secure APIs — you’re always in charge.",
  },
];
</script>

<style scoped>
/* ---------------- HERO SECTION ---------------- */
.hero {
  position: relative;
  background: linear-gradient(180deg, #e6f0ff 0%, #ffffff 85%);
  padding: 6rem 1rem 11rem;
  text-align: center;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  margin: 0 auto;
}

.hero h1 {
  font-size: 3rem;
  color: #004aad;
  font-weight: 900;
  letter-spacing: -1px;
  animation: fadeSlideIn 1s ease forwards;
}

.hero p {
  font-size: 1.2rem;
  color: #444;
  margin-top: 1rem;
  line-height: 1.6;
  animation: fadeSlideIn 1s ease forwards;
  animation-delay: 0.2s;
}

.hero-buttons {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  animation: fadeSlideIn 1s ease forwards;
  animation-delay: 0.4s;
}

/* ---------------- FLOATING CIRCLES ---------------- */
.decor-circle {
  position: absolute;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #004aad;
  font-weight: 600;
  font-size: 0.85rem;
  z-index: 1;
  pointer-events: none;
  animation: floatUpDown 10s ease-in-out infinite;
}

.float-fast {
  animation-duration: 6s;
}

/* ---------------- WAVE ---------------- */
.hero-wave {
  position: absolute;
  bottom: -60px;
  left: 0;
  width: 100%;
  z-index: 0;
}

.hero-wave img {
  width: 100%;
}

/* ---------------- FEATURES SECTION ---------------- */
.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  padding: 4rem 1rem;
  text-align: center;
}

.feature-card {
  padding: 2rem 1rem;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
}

.icon {
  font-size: 2rem;
}

/* ---------------- FOOTER ---------------- */
/* ---------------- FOOTER ---------------- */
.footer {
  position: relative;
  background: linear-gradient(90deg, #eaf3ff 0%, #f8fbff 100%);
  border-top: 1px solid #dbeafe;
  margin-top: 3rem;
  padding: 2rem 0 0.5rem; /* smaller vertical spacing */
  color: #444;
  text-align: center;
}

.footer-content {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1rem;
}

.footer-content h3 {
  color: #004aad;
  font-weight: 800;
  margin-bottom: 0.3rem;
  font-size: 1.4rem;
}

.footer-content p {
  font-size: 0.95rem;
  color: #555;
  margin-bottom: 0.5rem;
}

.footer-content small {
  display: block;
  font-size: 0.85rem;
  color: #666;
}

/* Compact Wave */
.footer-wave-bottom {
  position: relative;
  width: 100%;
  margin-top: 0.8rem;
  transform: rotate(0deg);
  opacity: 0.25;
}

.footer-wave-bottom img {
  width: 100%;
  display: block;
  height: 50px; /* was large — now much smaller */
  object-fit: cover;
}


/* ---------------- ANIMATIONS ---------------- */
@keyframes floatUpDown {
  0% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
  100% { transform: translateY(0); }
}

@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .hero {
    padding: 4rem 1rem 8rem;
  }

  .hero h1 {
    font-size: 2.2rem;
  }
}
</style>
