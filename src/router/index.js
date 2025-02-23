// import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [
//     {
//       path: '/',
//       name: 'home',
//       component: HomeView,
//     },
//     {
//       path: '/about',
//       name: 'about',
//       component: () => import('../views/AboutView.vue'),
//     },
//   ],
// })

// export default router
import ReceptionFripeMag from "@/ReceptionFripeMag.vue";
import Fripe from "../Fripe.vue";
import NotFound from "../NotFound.vue";
import Produits from "../Produits.vue";

//  const routes=[
//     {path:'' ,name: 'home', componennt : Produits},
//     {path:'/' , name: 'produits',componennt : Produits},
//     {path:'/:catchAll(.*)' ,name: 'NotFound', componennt : NotFound}

// ]
// export default routes


import { createRouter, createWebHistory } from "vue-router";
const routes=[

  {path:'/edisac' ,name: 'home', component : Produits},
  {path:'/' , name: 'notFound',component : NotFound},
  {path:'/test' , name: 'test',component : NotFound},
  {path:'/fripe' , name: 'produits',component : Fripe},
  {path:'/reception' , name: 'produits',component : ReceptionFripeMag}]

  // ,
  // {path:'/:catchAll(.*)' ,name: 'NotFound', componennt : NotFound}
const router=createRouter({
  history:createWebHistory(import.meta.env.BASE_URL),
  routes});
// const router= createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes ,
// })


export default router;