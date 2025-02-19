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
  {path:'' ,name: 'home', component : Produits},
  {path:'/' , name: 'produits',component : Produits},
  {path:'/test' , name: 'produits',component : NotFound}]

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