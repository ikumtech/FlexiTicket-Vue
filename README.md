Flexi Ticketing — Vue.js Implementation

This is the **Vue 3** implementation of the **Flexi Ticketing App**, a complete ticket management system featuring landing, authentication, dashboard, and CRUD ticket functionality.

It is part of a multi-framework challenge (React, Vue.js, and Twig) where the same design and behavior are replicated across all implementations.

---

## 🌐 Project Overview

Flexi Ticketing allows users to:
- Create, view, update, and delete support tickets.
- Track ticket status (`open`, `in_progress`, `closed`).
- Authenticate via mock localStorage session (`ticketapp_session`).
- View analytics in a user dashboard.
- Enjoy a consistent, accessible, and responsive interface.


Built With

| Technology | Purpose |
|-------------|----------|
| [Vue 3](https://vuejs.org/) | Core framework |
| [Vite](https://vitejs.dev/) | Build tool and dev server |
| [Pinia](https://pinia.vuejs.org/) | State management (auth + tickets) |
| [Vue Router](https://router.vuejs.org/) | Client-side routing |
| CSS (Vanilla) | Styling and layout |
| LocalStorage | Authentication & ticket persistence |


Setup & Run

lone the repository
```bash
git clone <https://github.com/ikumtech/FlexiTicket-Vue.git>
cd flexi/vue
npm install
npm run dev

Open the local host in your brower


Design Consistency

Max width: 1440px, centered layout

Hero: Wavy SVG background with floating decorative circles

Cards: Rounded boxes with subtle shadows

Color states:

open → Green

in_progress → Amber

closed → Gray

Accessibility: Semantic HTML, alt text, color contrast, focus states

Responsive: Optimized for mobile, tablet, and desktop


il: user@example.com
Password: 123456
🔄 Switching Between Implementations
This project includes three versions of Flexi Ticketing:

Framework	Folder	README
React	/flexi/react	
Vue	/flexi/vue	(You are here)
Twig	/flexi/twig	


# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).
