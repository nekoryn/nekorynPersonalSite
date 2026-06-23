import AppMain from '@/views/AppMain.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: AppMain,
      meta: { title: 'Главная | nekoryn'},
      name: 'Home'}
  ],
})

router.beforeEach((to, from, next) => {
  const routeTitle = to.meta.title as string;

  document.title = routeTitle || 'nekoryn | Portfolio'

  next()
})

export default router
