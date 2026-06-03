import { createRouter, createWebHashHistory } from 'vue-router'

import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Contact from '../views/Contact.vue'
import Services from '../views/Services.vue'
import Kigali from '../views/Kigali.vue'
import NorthP from '../views/NorthP.vue'
import SouthP from '../views/SouthP.vue'
import WestP from '../views/WestP.vue'
import EastP from '../views/EastP.vue'
import Photo from '../views/Photo.vue'
import Video from '../views/Video.vue'
import Register from '../views/Register.vue'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },

  {
    path: '/about',
    name: 'About',
    component: About,
  },

  {
    path: '/Contact',
    name: 'Contact',
    component: Contact,
  },

  {
    path: '/Services',
    name: 'Services',
    component: Services,
  },

  {
    path: '/WestP',
    name: 'WestP',
    component: WestP,
  },

  {
    path: '/EastP',
    name: 'EastP',
    component: EastP,
  },

  {
    path: '/NorthP',
    name: 'NorthP',
    component: NorthP,
  },

  {
    path: '/Kigali',
    name: 'Kigali',
    component: Kigali,
  },

  {
    path: '/SouthP',
    name: 'SouthP',
    component: SouthP,
  },
  {
    path: '/Photo',
    name: 'Photo',
    component: Photo,
  },
  {
    path: '/Video',
    name: 'Video',
    component: Video,
  },
  {
    path: '/Register',
    name: 'Register',
    component: Register,
  },
  {
    path: '/Login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/Dashboard',
    name: 'Dashbord',
    component: Dashboard,
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router