import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/login.vue'
import TableauDeBord from '../views/TableauDeBord.vue'
import Clients from '../views/Clients.vue'
import Vehicules from '../views/Vehicules.vue'
import Achat from '../views/Achat.vue'
import Facture from '../views/Facture.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: Login,
    },
    
    {
      path:'/tableaudebord',
      name:'tableaudebord',
      component:() => import('../views/TableauDeBord.vue'),
    },
    {
      path:'/clients',
      name:'clients',
      component:() => import('../views/Clients.vue'),
    },
     {
      path:'/vehicules',
      name:'vehicules',
      component:() => import('../views/Vehicules.vue'),
    },
    {
      path:'/achat',
      name:'achat',
      component:() => import('../views/Achat.vue'),
    },
    {
      path:'/facture',
      name:'facture',
      component:() => import('../views/Facture.vue'),
    }



  ],
})

export default router
