import { createRouter, createWebHashHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import AboutPage from '../pages/AboutPage.vue'

const routes = [
  { path: '/home', component: HomePage },
  { path: '/about', component: AboutPage },

  // { path: '/contact', component: ContactPage },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
