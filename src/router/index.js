import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Favorites from '../pages/Favorites.vue'
import About from '../pages/About.vue'

const routes = [
    { path: '/', component: Home },
    { path: '/favorites', component: Favorites },
    { path: '/about', component: About }
]

export default createRouter({
    history: createWebHistory(),
    routes
})