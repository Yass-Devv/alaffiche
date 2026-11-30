import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AccesView from '../views/AccesView.vue'
import DescriptionView from '../views/DescriptionView.vue'
import SelectionView from '../views/SelectionView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/acces',
      name: 'acces',
      component: AccesView
    },
    {
      path: '/film/:id',
      name: 'film',
      component: DescriptionView
    },
    {
      path: '/selection',
      name: 'selection',
      component: SelectionView
    }
  ]
})

export default router