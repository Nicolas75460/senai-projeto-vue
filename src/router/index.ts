import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SolutionsView from '../views/SolutionsView.vue'
import ContactView from '../views/ContactView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/solucoes', name: 'solutions', component: SolutionsView },
    { path: '/contato', name: 'contact', component: ContactView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
