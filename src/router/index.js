
import ReceptionFripeMag from "@/ReceptionFripeMag.vue";
import Fripe from "@/Fripe.vue";
import NotFound from "@/NotFound.vue";
import Produits from "@/Produits.vue";
import Login from "@/Login.vue";
import Negoce from "@/NegoceOrder.vue";


import { createRouter, createWebHistory } from "vue-router";
import ValidationReception from "@/ValidationReception.vue";
const routes=[
  // {path:'/' , name: 'reception',component : ReceptionFripeMag},
  {path:'/' , name: 'login',component : Login},
  {path:'/login' , name: 'login1',component : Login},
  {path:'/edisac' ,name: 'produits', component : Produits},
  {path:'/fripe' , name: 'fripe',component : Fripe},
  {path:'/negoce' , name: 'negoce',component : Negoce},
  {path:'/reception' , name: 'receptionFripeMag',component : ReceptionFripeMag},
  {path:'/validation' ,name: 'validationReception', component : ValidationReception},
  {path: '/:pathMatch(.*)*', name: 'NotFound', component: Login}
  ]


const router=createRouter({
  history:createWebHistory(import.meta.env.BASE_URL),
  routes});



export default router;