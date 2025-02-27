
import ReceptionFripeMag from "@/ReceptionFripeMag.vue";
import Fripe from "@/Fripe.vue";
import NotFound from "@/NotFound.vue";
import Produits from "@/Produits.vue";



import { createRouter, createWebHistory } from "vue-router";
import ValidationReception from "@/ValidationReception.vue";
const routes=[

  {path:'/edisac' ,name: 'home', component : Produits},
  {path:'/fripe' , name: 'fripe',component : Fripe},
  {path:'/reception' , name: 'receptionFripeMag',component : ReceptionFripeMag},
  {path:'/validation' ,name: 'validationReception', component : ValidationReception},
  {path:'/' , name: 'reception',component : ReceptionFripeMag},
  {path:'/test' , name: 'test',component : NotFound},
  ]


const router=createRouter({
  history:createWebHistory(import.meta.env.BASE_URL),
  routes});



export default router;