import { createRouter, createWebHistory } from '@ionic/vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/action-split-button',
    name: 'ActionSplitButtonDemo',
    component: () => import('@/views/ActionSplitButtonDemo.vue'),
  },
  {
    path: '/load-button',
    name: 'LoadButtonDemo',
    component: () => import('@/views/LoadButtonDemo.vue'),
  },
  {
    path: '/list-component',
    name: 'ListComponentDemo',
    component: () => import('@/views/ListComponentDemo.vue'),
  },
  {
    path: '/card-alert',
    name: 'CardAlertDemo',
    component: () => import('@/views/CardAlertDemo.vue'),
  },
  {
    path: '/card-options-expand',
    name: 'CardOptionsExpandDemo',
    component: () => import('@/views/CardOptionsExpandDemo.vue'),
  },
  {
    path: '/card-code',
    name: 'CardCodeDemo',
    component: () => import('@/views/CardCodeDemo.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
