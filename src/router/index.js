import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AdminView from '../views/AdminView.vue'
import ParticipantView from '../views/ParticipantView.vue'
import DisplayView from '../views/DisplayView.vue'
import DashboardView from '../views/DashboardView.vue'

// HashHistory: GitHub Pages has no server rewrites, so #/join/ABC123
// works on refresh and when shared, unlike /join/ABC123.
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/admin/:code', name: 'admin', component: AdminView, props: true },
    { path: '/join/:code?', name: 'join', component: ParticipantView, props: true },
    { path: '/display/:code', name: 'display', component: DisplayView, props: true },
    { path: '/dashboard', name: 'dashboard', component: DashboardView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
